# "Spare Part" (THE PALMARIS LONGUS: A SPARE TENDON SURGEONS BORROW): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 32.8 s (TOTAL **984 frames @ 30 fps** = `SPARE_FRAMES`; voice 31.79 s, the last word
"facts." ends at frame 938, then a ~1.5 s loop tail), final render 2K (1440x2560). Comp **SpareShort**, folder **src/videos/spare**, sandbox
prefix **sp**, typecheck config **tsconfig.sp.json**, render script **out/runspare.sh**. TOP MODEL: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Mirror Eyes" (src/videos/mirror, brief MIRROR_BRIEF.md). **READ THE QA FIRST:
/home/user/lookmatch/MIRROR_QA_A.md + MIRROR_QA_B.md and the "Lessons" below. Every finding there is a mistake you must not repeat.**

It shares mirror's post chain (Ink -> LensBlur -> Bloom / Tone / Grade), look/light system, captions (+ the `strong` halo), watermark, BEAN and
every kit (cast_rl_limb + cast_rl_bean + **cast_tn_hand (THE finger-level hand)** + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*,
props_*, body_*, lightfx_kit, sets_kit, sets_ghkit, sets_ph). Dropped from the copy (mirror-only): sets_bath / sets_booth / sets_mitex,
body_mi*, cast_mi_chars. **READ-ONLY sources to copy from (under your own prefix `*_sp*`)**: src/videos/mirror FINAL (cast.ts: the BEAN plan,
safeTurn, the FOLLOW sign + the loop; cast_mi_chars.ts: the friend + crew; lightfx_place.ts; fx.ts); src/videos/ruler (sets_garden.ts +
sets_gdtex.ts: a park / lawn / hedge / trees); src/videos/jerk (jungle.ts: a canopy jungle + the ancestor ape).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. Medical content is a cartoon "SPARE PARTS" garage gag, never real anatomy and never surgery.

**Every character is GENERIC.** BEAN (the mirror BEAN: striped tee, messy hair, red nose). THE FRIEND (the mirror friend: curly ginger hair,
round glasses, green hoodie, + long navy track pants + a striped sock in the garage): the lineup's 7th bean AND the patient. THE ROW: six
generic folk beans, all different. THE APE: a generic cartoon ancestor-ape bean (warm brown fur, big friendly face). THE CHIEF + THE NURSE:
generic surgeon beans, teal scrubs with a chequered pit-crew stripe, surgical caps (the chief: grey moustache; the nurse: purple cap). THE
CORD: the spare palmaris as a thin glowing GOLD cord with a tiny sleepy face. No real people, logos, brands, products or platform UI. The
FOLLOW sign is a generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE): **PALMARIS LONGUS** (the park label stand, two lines), **SPARE PARTS** (the garage
shelf sign), **SPARE** (the price tag), **FOLLOW** (the sign) and ONE drawn **"?"** (fx, over the friend, shot 2 only). No "BOING", no
"POP", no "ZZZ", no numbers. The placeholder labels in the skeleton (body phLabel texts other than the final ones; cast_sp_chars "FRIEND",
"ROW", "APE", "CHIEF", "NURSE") must ALL be gone at merge.

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Spare.tsx): CAP_Y per range (C1hand 101-289 sits at .86),
CAP_WORDS snaps the cut words onto the cuts, `CAP_ISSUES` stays empty, CAP_OFF is EMPTY, `strong` halo everywhere. Cuts: **357, 471, 556, 797,
889** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (983 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation, SFX on every impact, music never over the voice, no black frames, no accidental hard
cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending
STAY.**

## CHANNEL SAFETY (the HIGHEST priority, above everything else)
- **No obscene hand pose in ANY frame, blends and flips included.** Never a lone upright middle finger. **THE TEST HAND keeps the INDEX,
  MIDDLE and RING up TOGETHER** (small even gaps, the middle never standing out) while the thumb sweeps across the palm to the pinky. There
  is NO single-finger point in this short. Every other hand is OPEN, a FIST (the flex) or a GRIP. Every twist through edge-on goes through
  `safeTurn`; finger poses blend per joint (`mixTn`).
- **Arms never tangle.** The flex: fists by the ears, elbows OUT (arms rise/lower through the SIDES, never across the chest). The meme: the
  tagged arm goes BEHIND his back (hidden), the other hand rests on his belly or swings free.
- **Nothing lewd or phallic: no long, rounded, skin-coloured shapes at hip level; no hands meeting at the crotch.** NO bananas (the ape eats
  a round MANGO), no pickles / hot dogs / sausages. The CORD is GOLD (never skin-coloured), carried by the crew at CHEST height, laced round
  an ANKLE in a sock. The patient wears long track pants (never a bare leg). The tape measure is a yellow reel held at chest height. The
  FOLLOW pole is held high beside his head.
- **NON-GORY:** no blood, no red drops, no wounds, no scalpels, no needles, no cutting skin on screen. The cord simply LIVES on the SPARE
  PARTS shelf; the surgeons are pit-crew beans who fetch it. The mango juice is ORANGE.

## THE MECHANIC (everyone must understand it)
1. Touch your thumb to your pinky and bend your wrist up a little: about 6 in 7 people see a thin cord stand up in the MIDDLE of the wrist:
   the palmaris longus tendon.
2. About 1 in 7 people don't have it (one or both sides), and they're totally fine: no loss of grip.
3. It was more useful to our tree-climbing ancestors. **THE TWIST:** because it's expendable, surgeons take it out and use it as a graft to
   fix other parts of the body: "You're walking around with a spare part... built into your arm."

How we show it:
- **THE TEST HAND (shot 1, C1hand 106-288, THE most important visual):** BEAN's RIGHT hand out to his side (screen-left), palm to the lens,
  hand + wrist ~45-50 % of the frame height, his face fully OUT of that frame (never partly). Thumb sweeps to the pinky (contact 128 on
  "pinky"), the wrist flexes up (158-180), on "cord" (222) a soft skin RIDGE + a GLOWING GOLD LINE springs up in the middle of the wrist
  (overshoot, 2nd bounce 231, glow pulse 249). The renderer is cast_sp_hand.ts (`testHandP`, `tendonOver`), shared by the row + the friend.
- **THE FRIEND'S FLAT WRIST (shot 2, C2friend 424-471):** the same pose, NOTHING pops (a sad tiny puff at 390), then a drawn "?" (427), a big
  shrug (430-444) and the cookie-jar lid POP on "fine" (449): totally fine.
- **THE APE (shot 3):** the tendon glows gold on his gripping wrist as he swings (the ancestors used it).
- **THE GARAGE (shot 4):** the spare part as a character: the cord lounging in a hammock on the SPARE PARTS shelf; the crew fetch it and lace
  it round the friend's wobbly ankle like a shoelace: fixed.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact in line one ("You might have a muscle other people don't."), the viewer TRIES IT (76-301), ONE twist ("You're
   walking around with a spare part... built into your arm.").
2. **CAMERA:** few cuts; travel, LAND, then the key word on a STILL camera: **muscle 19, pinky 129, wrist 169, cord 222, palmaris 314, seven
   378, fine 449, ancestors 496, nothing 662, surgeons 696, spare 828.** Glides >= 18 frames, eased, never a whip, never through a wall or prop.
3. **LIGHT:** low sun, long shadows, blue shade, haze. Park = the low golden sun behind BEAN (bearing 285, el 9), warm rim, long shadows
   toward the lens. Jungle = low sun through the canopy (280 / 12), green-gold dapple. Garage = dim cool blue, only the warm slit under the
   roller door. **The light changes at "Now the weird part" (585-602) with a VISIBLE cause:** the chief SLAPS the button (585), the roller door
   rolls up (586-604), the low sun floods in (LOOK garage -> shop 586-606): cause + effect in ONE frame (C4door).
4. **FACES:** one feeling per line (proud / suspicious / concentrating / amazed / proud exhibit / puzzled-then-shrug / joyful ape / sneaky
   chief / blissful lazy cord / busy crew / relieved patient / HORRIFIED -> FAKE-INNOCENT / proud). **THE MEME only at 797-888: "THE
   SHOPLIFTER WHISTLE"** (a "SPARE" price tag on his wrist; horror on "spare" 828; then the arm whipped behind his back + a guilty
   whistle with drawn music notes, darting side-eyes, sweat bead, while the crew rise behind the hedge with a basket + tape measure). New vs
   every earlier meme (list in the story header).

## Lessons (mirror QA, binding)
- **HAND SAFETY IS THE TOP PRIORITY.** Check every hand pose AND every in-between at 0.4 scale: the thumb sweep 103-128, the flex 156-180,
  the arm returning after the test, the friend's shrug, the meme hide 854-860, the flex rise 950-976.
- **No blend flips (QA A1/B6):** blend wrist TARGETS and re-solve the arm; NEVER mixArmS two far-apart solutions. No alpha-blended hands.
- **Hands sit ON their grip points (QA B9/B10):** the ape's hands ON `vineAt.grip`, the chief's palm ON `buttonAt.C`, the crew's hands ON
  `cordAt.ends`, the friend's hands ON the jar, BEAN's on the pole. Draw order: the gripping hand IN FRONT of what it grips.
- **Faces never cropped** (C1hand frames the hand ALONE: face fully out; C2row: all seven heads whole; C4fix: patient + crew heads whole).
- **Frame 0 is a scroll-stopper:** BEAN BIG (~62-68 % of the frame height), CENTRED, FULLY IN FRAME (>= 80 px from every edge incl. fists +
  elbows), the proud double-biceps flex, a huge cocky grin, the pump moving from frame 1.
- **Slates / signs / labels appear only after the camera LANDS** (label 307 after the land at 306; "?" 427 after 424; FOLLOW after 889).
  **Signs have poles or handles; labels >= 6 % of the frame height, never blocked, no stray letters.**
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (incl. glides): no sun disc, tree crown
  edge, sign, shelf sign or vine there.
- **No hard light-shaft lines** (the doorway flood is feathered; canopy dapple soft). **No floating box sets** (the garage closed; the park
  continuous to the horizon; the jungle canopy wraps the camera). **Every set has a VISIBLE light source** (the sun / the sky glow; the
  door slit then the open door; a hanging bulb in the garage).
- **No dark disc / halo round heads. No haze veil over a face, the test hand, a label or a sign.**
- **No 1-frame pops between state branches.** Pop-ins scale from 0. The POOF (946-952) shrinks things inside puffs. No z-fighting.
- **Contact shadows** under every character + prop on the ground (QA: no floating feet).
- **Long holds need secondary life** (C1hand: tiny breathing + tremble before the pop; the pause: the chief's tiptoe; hammock sway).
- **Eyes look at their subject** (BEAN at his wrist / the tag / the lens; the row at the friend; the crew at the cord / ankle / his arm).
- **THE LOOP is seamless (983 -> 0):** 984 = 24 x 41, so periodic idles in shots 1 + 6 use `cyc(f)` / `cycSin(f)` (LOOP_N 24, RING_P 41)
  or are still at 0 and 984. `pair()` never in frame 0. NO dead-freeze tail: the flex rise lands ON the pump phase of frame 0.
- **The meme must READ at phone size** (QA: unreadable meme): the tag "SPARE" big (>= 6 %), the hidden-arm silhouette clear, the whistle
  notes + side-eyes obvious.

## Read first
- **Script / facts:** /home/user/spare-short/SCRIPT.md. **Words:** /home/user/spare-short/voice/words.json -> **words.ts** (generated by
  src/videos/spare/genwords.py; 99 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`your2`..`your7`, `wrist2`, `it2`..`it6`,
  `part2`, `weird2`, `body2`, ...).
- **Timeline + contracts: src/videos/spare/story.ts** (the header incl. THE TEST HAND, BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state
  functions (frame ranges in their doc comments), the BODY consts, the contract points per place, SP_PAL (+ compat palettes), CAMS + KICKS +
  dofAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows.
- **Spare.tsx** (lead): the 3D layer, captions (CAP_Y), watermark.
- **One timeline:** hookAt + testAt + nameAt (1) -> rowAt (2) -> swingAt + apeAt (3) -> turnAt + cordStateAt + fixAt (4) -> memeAt (5) ->
  endAt (6) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. Read your headers: they are part of this brief.
  **The first-pass cameras are rough** (C2row, C3jungle, C4fix especially): frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts PARKD / JUNGLED / GARAGED)
| place | offset | shots | what |
|---|---|---|---|
| PARK (= HOME) | (0,0,0) | 1, 2, 5, 6 | golden-hour park: lawn, a low hedge behind BEAN (z -1.7, h 1.05, x -4.5..12.5), a path (z -0.4), trees, hills, the low sun behind him (285 / 9); BEAN_L (0,0,0); the label stand LABEL_L (.66,0,.12); THE LINEUP on a diagonal from ROW0 (7.2,0,-3.6) step (.42,0,.5) x7 (the friend = i 6, nearest); the picnic table TABLE_L (10.3,0,-.4) + cookie jar; CREW_PEEK_L behind the hedge |
| JUNGLE | (1000,0,0) | 3 | canopy jungle: the vine from VINE_PIVOT (0,4.2,-1.6), length 2.6 (a damped pendulum in the screen plane, period 60), the mango on its branch at MANGO_L (1.42,2.05,-1.5); low sun through the trees (280 / 12) |
| GARAGE | (2000,0,0) | 4 | a pit-stop garage x -3..3, z -3..4.5, ceiling 3.2: the ROLLER DOOR in the back wall (centre x -0.7, 2.4 x 2.45; an outside forecourt + low sun behind it), the BUTTON (.82,1.15,-2.92), the blue SPARE PARTS shelf (1.95,0,-2.7; shelves .4/.85/1.3/1.55) + red sign (1.95,1.8,-2.94; 1.25 x .34) + THE HAMMOCK (1.95,1.02,-2.58), the stool (-1.9,0,.4) + tyre stack (-1.25,0,.75) + ANKLE_L |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-356 | park / park | C1hook STILL 0-86 -> glide -> **C1hand STILL 106-288** -> glide -> C1name STILL 306-357 | THE HOOK (flex, frame 0), suspicious inspect, "try it", **THE TEST HAND** (thumb-pinky 128, flex 169, POP 222/231, glow 249), THE NAME label springs up 307-315 |
| 2 | 357-470 | park / park | C2row STILL 357-404 -> glide -> C2friend STILL 424-471 | THE LINEUP: 7 wrists, pops wave 364-384, the friend's dud 390, the stare 398; the friend's flat wrist, "?" 427, shrug, jar POP 449 |
| 3 | 471-555 | jungle / jungle | C3jungle STILL | THE APE swings (glowing tendon), plucks a mango 511, bites 530, chews through the pause |
| 4 | 556-796 | garage / garage -> shop 586-606 | C4door STILL 556-608 -> glide -> C4hammock STILL 628-720 -> glide -> C4fix STILL 740-797 | dark tiptoe; **SLAP 585 + door + sun flood (THE TURN)**; the cord in the hammock (shades, sip, YAWN 662); crew zip 688, grab 710, lift; lace the ankle 742-766, bow 766-772, jig |
| 5 | 797-888 | park / park | C5meme STILL | THE MEME: stroll in with the tag; notice; "spare" 828 horror; hide + whistle 854+; crew rise behind the hedge 864-874 |
| 6 | 889-983 | park / park | C6follow STILL 889-950 -> glide -> C1hook 972-984 | FOLLOW sign (left hand, high) + tag; wink 925; POOF 946-952; rise into the flex = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, **muscle 19**, other 37, don't 54, try 76, it 85 | touch 101, thumb 114, **pinky 129**, bend 158, **wrist 169**, see 205, **cord 222**,
pop 231, middle 249 | that's 302, **palmaris 314**, longus 327 || about 357, one 368, **seven 378**, missing 398, and 425, totally 437,
**fine 449** || your 471, tree-climbing 478, **ancestors 496**, used 512, more 530 (ends 541) || [PAUSE 542-584; HARD CUT 556] now 585, weird 594,
part 602, today 628, almost 652, **nothing 662**, so 690, **surgeons 696**, take 710, out 719, fix 742, parts 756, body 770 || you're 797,
walking 804, **spare 828**, built 854, arm 874 || follow 889, facts 925 (ends 938) | loop 946-984.

## Key reads (at phone size; check in the named cameras)
- frame 0 (C1hook): BEAN whole, centred, the double-biceps flex + cocky grin, sun behind; motion from frame 1.
- 128-288 (C1hand): THE TEST HAND: three fingers up together, thumb ON the pinky tip, the wrist flexed; from 222 the gold tendon line in the
  MIDDLE of the wrist, unmistakable. No face fragment at any frame edge.
- 314 (C1name): "PALMARIS / LONGUS" >= 6 %, fully clear of BEAN's arm + head, BEAN proud beside it.
- 378 (C2row): seven wrists, six gold lines; 390: the friend's flat wrist + puff. 398: six heads turned to him. All heads whole.
- 427-449 (C2friend): the flat wrist big + the "?" + the shrug; 449 the lid POP.
- 496 (C3jungle): the ape at the bottom of the swing, both hands on the grip, the gold wrist glow; 530 the mango bite. Ape whole at the extremes.
- 585-606 (C4door): the chief's palm ON the button + the door rising + the flood: ONE frame.
- 662 (C4hammock): the cord's yawn in sunglasses, the "SPARE PARTS" sign >= 6 % above it. 696-719: both crew faces + the cord ends in their hands.
- 742-772 (C4fix): the ankle in the striped sock, the cord criss-crossed + bow; patient + crew heads whole.
- 828 (C5meme): "SPARE" readable on the tag + the horror face. 860-888: the hide + whistle + side-eye + the crew peeking.
- 889-946 (C6follow): FOLLOW whole, >= 6 %, never across his face; the tag still on his wrist.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** FPS, TOTAL, MIX_SAMPLES, V3, PARK/HOME, JUNGLE, GARAGE, PAUSE, CAP_OFF, LOOP_N, RING_P, BEAT, SHOTS, XFADE, CUTS,
  LOOK_RAMPS, SUN_FROM, shotAt, inHook, inPlace, inPark, layersAt; **TestPose, TEST_ZERO, testAt(id,t)** {present, thumb, pinky, touch, flex,
  tendon, glow, tremble}; hookAt {flex, flexL, pump, bulge, gleam, grin, suspicious, inspect, nod}; nameAt; ROW_N, FRIEND_I, ROW_POPS,
  **rowAt** {test(i), stare, dud, question, shrug, jar, lid, munch, wristUp}; SWING_P, **swingAt** {ang, grip}; apeAt {glow, joy, oneArm, mango,
  bite, chew}; **turnAt** {tiptoe, hover, slap, door, flood, shield, grin}; **cordStateAt** {shades, sip, yawn, doze, zip, grab, lift, carry, lace, bow, happy}; fixAt {wobble,
  worry, hop, jig}; **memeAt** {walk, walkPh, tag, notice, horror, hide, meme, dart, peek, sideEye, sweat}; endAt {sign, grin, wink, poof,
  flex, pump, cocky}; beanSoles, rowSoles(i), friendSoles(id,t), apeSoles(t), chiefSoles(id,t), nurseSoles(id,t); every *_L / HEDGE_* /
  LABEL_* / VINE_* / DOOR_* / SHELF_* / SIGN_* / HAMMOCK_* / STOOL_* / TYRE_* constant, TEST_WRIST, TEST_FWD, CHIEF_PATH, NURSE_PATH; BEAN body
  consts; SP_PAL (+ compat palettes); camAt, dofAt, CAMS, KICKS; cyc / cycSin / keys / popAt / wob / spring / grow / pair.
- **sets.ts (a):** Sets, PARKD, JUNGLED, GARAGED, worldSun, rigAt (sets_layout: inWatermarkOf, inWatermark (park shots 1, 2, 5, 6), duskAt).
- **looks.ts (a):** LOOKS (park, jungle, garage, shop), LookDef, SUN_BEARING / SUN_EL (park 285/9, jungle 280/12, garage 272/8), sunTravel,
  sunKeyOf. **lightfx.ts (a):** LightFx, fkAt, FK {sunGlow, motes, haze, dapple, slit, flood}.
- **body.ts (b):** Body, **labelAt(id,t)** {foot, C, rise, w, h, tilt}, **vineAt** {pivot, grip, ang}, **doorAt** {open, bottom, C, w, h},
  **buttonAt** {C, press, lit}, **hammockAt** {C, span, sway, tip}, CREW_HOLD, **cordAt** {pts, ends, face, state, laced, bow, show}, SIGN_C.
  **props.ts (b):** Props (picnic table + jar, stool, tyre stack, park benches/bins, garage clutter, the hedge-peek basket if not cast's).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who, safeTurn, **headAt(id,t,who,i)**, mouthAt, noseAt, eyesAt, handAt, **wristAt** (the test
  wrist, world), **tagAt** (the price tag, world), headScr, **signAt**. **cast_sp_hand.ts (c):** **testHandP(pose, side)**, **tendonOver(pose)**.
  **cast_sp_chars.ts (c):** spChars, spCharHead. **fx.ts (c):** fxAt.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| park | 1, 2, 5, 6 | the low golden sun behind BEAN (285 / 9, sun disc on, kept out of the watermark corner), warm rim, long shadows toward the lens, blue shade, haze; FOLLOW == the hook (THE LOOP) |
| jungle | 3 | low sun through the canopy (280 / 12), green-gold dapple (soft), warm haze, sun disc between trunks |
| garage | 4 to 586 | dim cool blue (sunI .6), the warm slit under the roller door + its window panes, one hanging bulb; faces still readable |
| shop | 4 from 586 (ramp 586-606) | the low golden sun FLOODING in through the open door (sunI 4.4), long shadows toward the lens, motes in the doorway light |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/sp_<name>/videos/spare/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/spare_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_sp*`, `body_sp*` / `props_sp*`, `cast_sp*` / `fx_sp*`).
- Do NOT edit story.ts, world.ts, Spare.tsx, words.ts or genwords.py (lead-owned). If you need a state value story.ts lacks, derive it locally
  from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/spare, src/videos/mirror or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sp_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_jungle**, **sets_garage** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut, sets_tnmat + new sets_sp*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | sp_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl + new body_sp*), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl, props_hand + new props_sp*), `ov_*.tsx` (none planned) |
| c CAST + FX | sp_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, cast_kit, ..., **cast_sp_hand**, **cast_sp_chars** (placeholders) + new cast_sp*), `fx.ts`, `fx_*.ts` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/spare) | `story.ts`, `world.ts`, `Spare.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS (sandbox sp_sets)
Musts (sets_park / sets_jungle / sets_garage headers are the spec): **THE PARK** continuous to the horizon (lawn with mown stripes, the low
hedge, trees, a path, hills, a warm sky with the low sun disc behind BEAN: never in the watermark corner), lit sky + sun = the visible source;
the lineup stretch further along the hedge; no lawn edge in any park camera incl. glides. **THE JUNGLE** wrapping the camera (canopy, trunks,
ferns, hanging vines, the sun glinting between trunks), the vine's anchor branch at VINE_PIVOT, the mango branch. **THE GARAGE** closed (walls,
ceiling beams, a hanging bulb, oil-stained floor, pegboard), the roller-door OPENING cut in the back wall with a sunny forecourt + sky behind
it (body owns the door itself), the button box mount, shelf wall. Lightfx: park sun glow + feathered haze + motes; jungle soft dapple; garage
door SLIT glow (before 586) -> the feathered doorway FLOOD + motes (586+). Tune the four looks to RULE 3 (faces warm + clean). Check the
watermark corner in every camera incl. glides (inWatermarkOf, still variant).

### b. INTERIOR / PROPS (sandbox sp_interior)
Musts (body.ts + props.ts headers are the spec): **THE LABEL STAND** (a brass museum stand + dark-green plaque "PALMARIS / LONGUS", >= 6 % in
C1name, springing up out of the lawn 307-315 with an overshoot + a little dirt ring), **THE VINE** (a twisted green vine from the pivot to the
grip, leaves, a gentle bend), **THE ROLLER DOOR** (ribbed steel rolling UP into a drum, 586-604) + **THE BUTTON** (a big red mushroom cap on a
yellow box, presses on 585 and lights), **THE SPARE PARTS SHELF + SIGN** (blue steel shelf, red sign >= 6 % in C4hammock, plain coloured
boxes + jars of springs and bolts, NO letters, nothing anatomical),
**THE HAMMOCK** (a tiny striped hammock strung on the shelf, sways, tips on the lift), **THE CORD** (a thin GOLD cord with a glow, its tiny face
at `cordAt.face`, following cordStateAt: in the hammock -> carried by its ends -> laced criss-cross round ANKLE_L over the sock -> the bow).
Props: the picnic table + cookie jar (the lid that pops is cast's or yours: agree), the stool + tyre stack, park benches/bins away from faces,
garage clutter (toolbox, oil can, tyre rack), nothing in the watermark corner or on anyone's spot.

### c. CAST + FX (sandbox sp_cast)
Musts (cast.ts + cast_sp_hand.ts + cast_sp_chars.ts + fx.ts headers are the spec): BEAN's whole performance incl. **frame 0 == 984** (hookAt
at 0 / endAt at 984), **THE TEST HAND** (cast_sp_hand: build it properly: the thumb across the palm onto the pinky tip, the three fingers up
together, the wrist flex, the raised ridge + gold glow line in the middle of the wrist: THE most important visual), the name pose, the meme
(price tag "SPARE" on a red string, the hide behind the back, whistle + side-eye + sweat), the FOLLOW sign (left hand, high) + the poof; the
ROW (six + the friend, each wrist via cast_sp_hand), THE FRIEND (lineup + patient), THE APE (both hands ON vineAt.grip; the mango), THE CHIEF
+ THE NURSE (hands ON buttonAt.C / cordAt.ends; the hedge peek). FX: pump ticks (cyc), tooth gleam, tap ring, BOING squiggles, pop
sparkles, the dud puff, the "?", the lid POP star, swing speed lines, mango crumbs (orange), the SLAP star, motes, crew speed lines, sweat,
music notes, the poofs.

### Cam pass (lead, second wave)
Every key word on a still camera, framings against the merged sets + cast. Known weak points: **C2row** (seven beans on a diagonal in a
vertical frame: all heads whole + six gold wrist lines readable), **C3jungle** (the swing extremes vs the frame edges), **C4fix** (patient +
two crew + the ankle in one vertical frame), C1hand (hand alone, no face fragment), CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/spare-short/audio/mix.wav, muxed by out/runspare.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/saccade-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs) into
  **/home/user/spare-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand / studio jingles, no
  OS or notification sounds, no real "shop till" jingles. ORIGINAL melody + synthesized SFX only.
- Retarget build.py to FPS 30, **TOTAL 984, DUR 32.8 s, N = 1574400 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N == 1574400`.
- Voice = ../voice/voice.wav (31.79 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT the *_raw files**; the 1.0 s pause is
  already in it (after "more." ends 541, before "Now the weird part" 585). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1574400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1574400).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: muscle,
other people don't, try it, thumb, pinky, bend your wrist, cord, pop, middle, palmaris longus, one in seven, missing, totally fine,
tree-climbing ancestors, now the weird part, almost nothing, surgeons, take it out, fix, spare part, built into your arm, follow.

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 357, 471, 556, 797, 889, 984]). **THE LOOP:** the last
0.3 s flows into frame 0's sound: frame 0 = the park bed (evening birds, a soft breeze in the hedge) + the theme's pickup + the flex "pump"
squeak; the flex rise (950-976) lands straight into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "A CARTOON PIT-STOP / SPARE-PARTS SHOP."** Motifs (own compositions):
1. **THE TENDON BOING (the signature SFX):** a bright springy "boing" with a guitar-string twang (a plucked, pitch-bent string) on "cord" 222
   + a smaller second bounce on "pop" 231 + a warm shimmer under the glow (249). The row's pop wave (364-384) = the same boing, 6 rising
   pitches (a little arpeggio), and the friend's DUD at 390 = a flat, deflated "pfft" (a muted string, falling).
2. **A bouncy, cheeky theme** (plucked bass, ukulele-like pluck, a whistled lead (synth), light snare brushes): proud-strut in the park; a
   tribal-ish marimba + hand-drum variant in the jungle; a tiptoe pizzicato in the dark garage; a funky "pit-crew" groove (clavinet-ish synth,
   tight hi-hat) after THE TURN; the same theme WHISTLED (guilty, off-key bends) for THE MEME; the warm proud reprise for FOLLOW.

Sound worlds: the park (evening birds, a breeze, a distant dog bark far off, sparse); the jungle (birds + insects + a distant whoop, leaves);
the garage (a cool hum, a slow drip, then outdoor air + birds pouring in when the door opens).

**THE PAUSE (542-584) IS NEAR-SILENT:** the jungle music stops on "more." (541); 542-555 only the ape's chewing + jungle air (low); the hard
cut 556 into the dark garage: a cool room hum + the chief's soft tiptoe squeaks (556-578) + a held-breath "hover" (578-584). No melody.
**585: the button SLAP (a big rubbery "BONK") -> the roller door's rattling ROLL-UP (586-604, a rising metallic clatter) -> the sun
"whoomph" (a warm swelling pad + a bright chord bloom) -> the funky groove kicks in**, then "Now".

| frame | cue |
|---|---|
| 0-36 | the park bed + the theme pickup (already sounding at 0 for the loop); the flex pump squeaks (cyc-timed); **"muscle" 19: a bicep "flex" creak + tooth-gleam "ting" (19-27)** + a tiny hop thump |
| 37-100 | the grin-freeze "hm?" (37: a short bassoon question, synth); the arm lowering whoosh (44-60); a suspicious squint creak (54); "try it": a cheeky wink "tink" (85) |
| 101-221 | THE TEST: the music thins to a concentrating pizzicato; the thumb sweep a soft skin "shff" (104-124); **the thumb-pinky TAP "tik" (128)**; the wrist flex a tiny stretchy creak (158-180); a rising anticipation tremolo (205-221) |
| **222-249** | **THE TENDON BOING (222) + the 2nd bounce (231) + the glow shimmer (249)**; BEAN's amazed "ooh" stays voice-free (a celesta sparkle) |
| 250-356 | a delighted little fanfare (cue under the voice); **the label stand SPRING-up "sproing" + a dirt "pff" (307-315)**; a proud brass "ta-da" stab (synth, ducked) under "palmaris longus" |
| **357** | HARD CUT THE LINEUP: the theme brighter; **the pop wave: six boings rising 364, 368, 372, 376, 380, 384**; **the DUD "pfft" (390)**; the heads-turn "whip" (398-408, 6 soft swishes) |
| 424-470 | the "?" pop "bloop" (427); the SHRUG: a comic two-note "bwoo-bwee" (430-444); **the jar lid POP (449: a cork-pop + spinning-lid whirr)**; cookie crunches (452-470, ducked) |
| **471** | HARD CUT THE JUNGLE: marimba + hand-drum variant + jungle air; **swing WHOOSHES each pass (pendulum period 60: ~471, 501, 531)**; the ape's happy "ooh-ooh" whoops (synth, under the voice gaps); the glow shimmer on his wrist; the mango pluck "pok" (511); **the BITE (530) "chomp"** + juicy chews through 555 |
| **556-584** | **THE PAUSE in the dark garage (see above)** |
| **585-606** | **THE TURN: SLAP "BONK" + door roll-up rattle + sun "whoomph" + groove start** (see above); the chief's "ahh" squint (590-600) |
| 607-689 | the groove; the cord's sunglasses "click" (634-640); a tiny straw sip "slurp" (645-655); **the cord's huge lazy YAWN (660-674: a tiny cartoon yawn, synth vocal-ish formant sweep)**; a snore whistle (676-690) |
| 690-739 | **the crew ZIP-in (688-698: two whooshes from left + right, panned)**; the grab "eep!" (710: a tiny squeak) + a rubber-band "boing" as they lift (714-724); quick footsteps |
| 740-796 | the patient's wobbly-ankle "wub-wub" (740-750); **lacing ZIPS (742-766: 4 quick string zips)**; **the BOW pulled tight "fwip" (766-772)** + a "ding"; the jig: a happy fiddle-ish flourish (774-796) |
| **797** | HARD CUT THE MEME: the theme WHISTLED, strolling; the tag swing "tink"s; the notice "hm?" (818-826); **"spare" 828: a record-scratch-free horror STING (a stab + a high tremolo string)**; **the hide "whip" (854-860) + the guilty off-key WHISTLE (860-888)** + a nervous sweat "plip"; the crew rise behind the hedge: a leafy rustle + a tape-measure "zzzip" (864-874); a side-eye "doink" (874) |
| **889** | HARD CUT FOLLOW: the warm proud reprise; the sign "bloop" + sparkle (889-899); a wink "tink" (925); THE LOOP: **the POOF (946-952: two soft "pff" puffs)**; the flex rise creak + pump squeak building into frame 0's sound (950-984) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts.
- **THE PAUSE (542-584):** the jungle holds still-camera chewing to 556; the garage is dark but readable, a still camera, only the chief moves.
- **THE LOOP 983 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 983 + 1 == frame 0. Periodic motion uses
  cyc() (LOOP_N 24 cycles of 41 frames).
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props / sets BOTH read story; never offset one locally.
- **Characters fully in frame on the key words** (see Key reads).
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.sp.json 2>&1 | grep "sandboxes/sp_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/sp_<name>/index.tsx COMP=SpareShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/spare/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"700":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 10, 19, 24, 37, 48, 54, 66, 76, 85
  - test: 101, 106, 110, 116, 122, 128, 140, 158, 169, 180, 212, 222, 226, 231, 249, 270, 288
  - name: 296, 306, 309, 314, 327, 345, 356
  - lineup: 357, 364, 372, 378, 384, 390, 398, 404, 414, 424, 427, 437, 444, 449, 460, 470
  - jungle: 471, 481, 496, 511, 520, 530, 541, 555
  - garage: 556, 570, 584, 585, 590, 596, 604, 612, 628, 640, 662, 690, 696, 710, 719, 730, 742, 756, 766, 772, 785, 796
  - meme: 797, 810, 820, 828, 840, 854, 858, 864, 874, 888
  - follow: 889, 899, 925, 946, 949, 952, 960, 972, 983 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
