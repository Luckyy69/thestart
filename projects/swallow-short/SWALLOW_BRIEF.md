# "Trapdoor Throat" (you can't breathe and swallow at the same time + babies almost can): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 34.67 s (TOTAL **1040 frames @ 30 fps** = `SWALLOW_FRAMES`; voice 33.72 s, last word
"facts." ends at frame 1009, plus a ~1 s loop tail), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Nose Hum" (src/videos/hum, brief /home/user/lookmatch/HUM_BRIEF.md). **READ THE QA:
/home/user/lookmatch/HUM_QA_A.md + HUM_QA_B.md + BLIND_QA_A.md + BLIND_QA_B.md. Every finding there is a mistake you must not repeat.**
The "Lessons" list below is the short version.
It shares hum's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN, and kits. These were copied in from hum's
FINAL versions:
- sets_kit / sets_tex / sets_btex / sets_wtex / sets_ftex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph
- lightfx_kit / body_kit / body_mat / body_tex / body_art / body_glyph / props_tex / props_draw
- cast_kit / cast_bean / **cast_nb** / **cast_bsb** / **cast_p3** (REAL 3D arms) / **cast_hmb** (balloon cheeks, red face) /
  **cast_hmini** (little beans) / **cast_hmx** (the cloud AIR BEAN drawing) / cast_hb / cast_yawn / cast_crew / cast_ptr / cast_fgb /
  cast_body / cast_folk / cast_officer / cast_editor / cast_wt
- fx_draw / fx_pop / fx_cards / fx_nose / fx_port / fx_cam / fx_wt / fx_nc

**Copy in** whatever else fits from these READ-ONLY sources, under your own prefix (`*_sw*.ts`):
- **hum**: body_air.ts (THE INSTANCED AIR CROWD: the model for this short's air beans + pile); props_peg.ts (a small articulated rig: the
  mini crossing's barrier); sets_head.ts (the cut-away head: the model for THE THROAT + THE BABY THROAT shells).
- **hum cast.ts**: pointK / armPlan / pushArm / pointTipAt (~ lines 267-360): THE REAL 3D POINTING ARM for "Try it."
- **blind**: body_proj.ts (a hinged lever: THE TRAPDOOR); sets_street / lightfx_place (low-sun haze + motes + guards).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly: the throats are cosy CUT-AWAY cartoon sets (a level crossing, a river valley), never real anatomy, no gore,
nothing gross. Every character is GENERIC. **No real people, no likenesses, no real logos, brands, product names or platform UI.** That
covers a generic juice glass + jug, a generic baby bottle (no brand, no numbers), generic crossing signs, a generic STOP sign, a generic
rubber duck, and the FOLLOW sign as a generic pink pill with a drawn "+". ZERO glitches (renders unattended). **Backgrounds SHARP, not
blurry.** **Emoji are DRAWN, never typed.**

Watermark + captions are ON (common/Watermark.tsx and common/Captions.tsx, wired in Swallow.tsx):
- CAP_Y sets the caption height per frame range.
- **CAP_WORDS snaps every word that starts within 1.5 frames of ANY boundary (a hard cut or a CAP_Y switch) onto that boundary.**
- It trims the hang of the word before each boundary **only when that word's spoken end is at or before the boundary.** This fixes hum
  QA-A1, where a word was cut to a 1-frame flash.
- `CAP_ISSUES` (exported, plus a console.warn) lists any word that straddles a boundary. It must stay empty.
- Cuts: 277, 568, 660, 884, 954. `capStrong` gives the dark halo on busy backgrounds (0-954).

**The director standard (/home/user/templates/director_standard.txt) applies:**
- a scroll-stopping frame 0 (no intro), then 2-8 s of build-up, 8-20 s of escalation (unexpected visual jokes), and a final payoff
- a SEAMLESS LOOP (1039 flows into 0) and perfect character consistency
- anticipation, impact and follow-through on every action
- deliberate comic pauses (no constant jitter), show-don't-explain, BACKGROUND GAGS, secondary animation everywhere
- SFX on every impact, and music never over the voice
- no black frames, freezes or accidental cuts; all text spelled right and readable

Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.**

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact ("You can't breathe and swallow at the same time.").
   - **THE TEST (the viral read, shot 2, 100-277):** the viewer SWALLOWS AND TRIES TO BREATHE IN during the two pauses already in the
     voice (126-156 and 184-214). It can't be done.
   - It climbs to ONE twist: babies ALMOST can. Their voice box sits so high that milk flows around it like a river around a rock: "You
     could too... once."
   - Facts are in /home/user/swallow-short/SCRIPT.md. In the cartoon: the epiglottis is "the trapdoor", the larynx is "the voice box
     rock", the pharynx is "the level crossing", airflow is "air beans".
   - Say "air", "food", "milk", "windpipe", "trapdoor". Nothing gross.
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a still camera. Glides are **>= 18 frames and eased, with the subject in frame
   on EVERY frame: no whips.**
   - 5 HARD CUTS:
     - **277** "Your throat": a MATCH CUT. The push onto BEAN's GULP LUMP (260-277) lands on the round orange JUICE BLOB in the cut-away
       mouth, at the same screen spot and size.
     - **568** "Now": THE TURN.
     - **660** "Their voice box": a MATCH CUT. The push onto the baby's milk gulp (645-660) lands on the round white MILK DROP at the teat.
     - **884** "You": THE PEAK.
     - **954** "Follow".
   - 1 SEAMLESS change (**100** hook -> try) + THE LOOP (1039 flows into 0).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - THE PICNIC on a meadow hilltop in the LOW GOLDEN SUN: long shadows across the grass, blue shade under the table, warm haze over the
     valley.
   - THE THROAT: a warm hazy sky, low sun front-right, blue shade down the pipes.
   - **THE TURN "Now the weird part" (568, HARD CUT, a STILL camera):**
     - The NURSERY at dusk, curtains SHUT, cool blue shade, one thin gold slit.
     - BEAN grabs both curtain edges (568-571) and FLINGS them apart (571-578, overshoot 576). The LOW SUN POURS IN: a hot window-shaped
       shaft across the floor and the crib, long shadows, dust motes.
     - LOOK_RAMPS dusk -> nursery 572-586.
     - **Cause (BEAN's hands + the curtains + the sun beyond the window) and effect (shaft, warm room) are in ONE frame.**
   - THE BABY THROAT is warm and milky. THE PEAK is the sunny nursery. FOLLOW = exactly the hook's light, for the loop.
4. **FACES:** one feeling per line. THE MEME ONLY at the peak.
   - **HARD CUT in at 884 ("You", snapped from 883.98): BABY BEAN (BEAN's hair tuft + red nose, chubbier, a striped onesie: clearly baby
     BEAN) in TINY SUNGLASSES, SMUGLY drinking his bottle AND breathing (nose puffs) at the same time.**
   - A tiny bicep FLEX on "too..." (896-904, bump 906). On "once." he slides the shades down his nose with ONE finger (926-932): a smug
     look over them, one brow up.
   - Deadpan, held. **HARD CUT OUT at 954, gone by 953 (never fades, no double exposure).**

## Lessons from the hum + blind QA (binding)
- **Captions:**
  - Every caption word shows for its FULL spoken span (hum QA-A1).
  - Caption Y changes ONLY in word gaps. Gaps (frames): 65-72, 90-107, 126-156, 184-214, 242-246, 264-277, 347-350, 377-382, 422-428,
    490-500, 537-568, 595-609, 644-660, 711-719, 789-805, 875-884, 910-929, 946-954.
  - Captions stay off faces, BEAN's hand + glass, the nose barrier, the STOP sign, the crib rail and the shades. **If the cam pass moves a
    CAP_Y switch, it must stay inside a gap.**
- **The watermark corner stays CLEAR on EVERY frame.** It is the top-left: x < 420, y 150-215 at 1080x1920, which is x < 560, y 200-290
  at 1440x2560. Nothing readable or busy goes there: no tree, kite, bunting, sign, SFX word, curtain edge, mobile, pipe sign, FOLLOW sign
  or the prompt slate.
- **Frame 0 is BIG and BOLD:** BEAN ~50 % of the frame height, in 3/4 profile gulping from the huge glass. The mini crossing's striped
  barrier is DOWN in front of his nose, its lamps red, and two air beans wait outside it. Everything reads at phone size.
- **Everything readable, every bubble and every character is fully INSIDE the frame** on every frame it is on, held >= 10 frames.
  - **Signs >= 6 % of the frame height:** SWALLOW + / BREATHE IN, AIR, FOOD, STOP, FOLLOW, the crossbuck.
  - Never two signs stacked or overlapping. **Feet on the ground.**
- **REAL 3D ARMS for the point (70-100)**, from hum's cast.ts: a foreshortened arm + hand at the lens, centred, ONE arm. It is never a
  stretched 2D arm and never a ghost / cross-faded arm, and the 2D right arm is not drawn while the 3D one is up.
- **Stage key actions in PROFILE:**
  - the gulp lump in his neck (3/4 profile)
  - the barrier arm dropping in front of his nose (side-on)
  - THE TRAPDOOR SLAM (profile: the hinge axis is z)
  - the air pile-up behind the stop line
  - the blob sliding over the shut trapdoor
  - the curtain fling
  - the rock rising
  - the milk splitting round the rock (C5river from above-front)
- **CUMULATIVE effects only GROW, never flicker back:** BEAN's strain (homeAt.strain), the air pile (throatAt.pile: a fixed fill order),
  blue faces (throatAt.blue), the milk front (babyAt.milk), the rock once risen. The glass's juice level is CONSTANT (0.7), and the
  bottle's milk only drops.
- **Speech-bubble tails go to the mouth** (none planned; if you add one, its tail is on mouthAt). **A WINK closes ONE eye only.**
- **Eased orbits, no whips:** THE LOOP's glide back to C1gulp (1008-1040) is one eased glide.
- **Clean meme exits:** hard cut in at 884, hard cut out at 954. Two-drawing alternations only on frame PAIRS, never a strobe.
- **A visible cause for every light change:** the low sun (picnic), the hazy sky (throat), **the CURTAINS + BEAN's hands + the sun beyond
  the window (568)**.
- **Match cuts land on the same-reading thing**: the round orange gulp lump → the round orange juice blob (277), and the round white milk
  lump → the round white milk drop (660). Same screen spot, same size, same colour.
- No murky light: faces never grey, haze never milky over the upper frame. Haze and glow never wash out characters (guard a cylinder
  round every character).
- No near-lens fly-bys (BEAN's "bean*" cards are exempt for the neck push). No fx over eyes or mouths. Every show condition is a closed
  frame range. No coplanar faces (signs sit >= 1-2 cm off their boards).

## Read first
- **Script / facts:** /home/user/swallow-short/SCRIPT.md.
- **Words:** /home/user/swallow-short/voice/words.json → **words.ts** (generated by /home/user/lookmatch/swallow_base/genwords.py).
  - Exports: W (starts, s), WE (ends), WF (start frames), WEF (end frames).
  - Keys are ASCII-folded and lower-cased; repeats get suffixes (`you2`, `swallow2`, ...).
- **Timeline + contracts: src/videos/swallow/story.ts.** It holds:
  - the header, BEAT (every gag frame documented), SHOTS, LOOK_RAMPS, SUN_FROM, PROMPT / popAt / layersAt
  - the state functions, with frame ranges in their doc comments
  - the contract points and routes, palettes (SW_PAL), and CAMS

  Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead-owned) calls Sets, Body and Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` cards and `fxAt()` cards.
  - The composition is Swallow.tsx: layersAt, PromptCard over the layer, the meme grade + flash in shot 6.
  - Card near-cull: cards closer than 0.6 m to the camera are dropped, EXCEPT keys starting "bean".
  - No character card receives sun shadows. A card key containing "|noshadow" casts none.
- **One timeline per run of seamless shots:** the picnic 1-2 (`inHome`, seamless at 100). Check the pair 99/100.
- **THE LOOP: frame 1039 → frame 0.** endAt at 1040 == homeAt at 0. This covers:
  - the camera C1gulp
  - BEAN's 3/4 gulp pose (head tipped back, glass at his lips, cheeks full, the glug cycle period 13)
  - the mini crossing out with its barrier DOWN and its lamps (period 16)
  - the two waiting air beans, the light, and every periodic background gag

  Periods must divide 1040 = 2^4 * 5 * 13: 8, 10, 13, 16, 20, 26, 40, 52, 65, 80, 104, 130, 208, 260, 520.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every
  item. Read your headers: they are part of this brief.
- **The first-pass cameras are rough.** Frame your work against the CONTRACT points, not the current framing. The cam pass fixes them.

## Places (separate world offsets; the full layout is in the story.ts contract block + sets_layout.ts HOMED / THROATD / NURSERYD / BABYD)
| place | offset | what |
|---|---|---|
| HOME | (0,0,0) | **THE PICNIC on a sunny meadow hilltop** (shots 1-2, 7). Ground GROUND_Y 0, a checked blanket. BEAN's soles BEAN_L (0,0,0); his head centre is at y BEAN_HEAD_Y 1.34. **His nose tip = `beanNose(id,t)`** (the barrier drops in front of it; the air beans wait at it). **His neck lump = `beanThroat(id,t)`**. In the hook he is in 3/4 PROFILE facing screen-right (+x); from ~50 he faces the lens. THE TABLE is screen-right (TABLE_L (0.85,0.72,-0.25)): the JUG at JUG_L, the glass rest spot at GLASS_REST_L, THE SQUIRREL at SQUIRREL_L. The BASKET is screen-left behind him. The valley + hills fall away beyond (-z) into the low sun + haze. Cameras at +z. |
| THROAT | (1000,0,0) | **THE TRAPDOOR THROAT** (shot 3): BEAN's head + neck as a giant CUT-AWAY in PROFILE facing +x, cut face on z = 0, rooms ~1.2 m deep. Nose tunnel from NOSE_IN_L (1.75,3.5); MOUTH_IN_L (1.85,2.55) + the tongue slide (the blob waits at BLOB_REST_L). **THE CROSSING** at CROSS_L (-0.05,2.05); the CROSSBUCK post at CROSSBUCK_L (0.75,2.0,-0.05), in front. **The WINDPIPE hole** WIND_TOP_L (0,1.88), half width WIND_R 0.3, "AIR" down-front to WIND_BOT_L. **THE TRAPDOOR** hinged at TRAP_HINGE_L (0.32,1.92), length TRAP_LEN 0.66, hinge axis z. **The FOOD PIPE** behind: FOOD_TOP_L (-0.7,1.78) → FOOD_BOT_L, "FOOD". STOP_LINE_L (-0.32,2.3); the guard's soles GUARD_L. Routes: AIR_PATH (AIR_STOP_U 0.56), FOOD_PATH (FOOD_HOLE_U 0.42). CAMERA SPACE z > 0.4 EMPTY. |
| NURSERY | (2000,0,0) | **THE NURSERY** (shots 4, 6). Floor y 0, back wall at NURSERY_WALL_Z -1.6. **THE WINDOW** WINDOW_L (-0.55,1.55), 1.3 x 1.5, with **THE CURTAINS** (`curtainAt`: edgeL / edgeR = BEAN's hand points; open 0 → 1.06 → 1). BEAN's soles at BEANN_L (-0.55,0,-0.95). **THE CRIB** at CRIB_L (0.95,0,-0.55): mattress MATTRESS_Y 0.42, rail CRIB_RAIL_Y 0.92. Baby BEAN's soles BABY_L; the MOBILE at MOBILE_L. CAMERA SPACE z > 1.0 EMPTY (C4push / C6meme sit in front of the crib: keep x 0.5..1.4, z -0.3..0.6 clear). |
| BABY | (3000,0,0) | **THE BABY THROAT** (shot 5): a chubbier cut-away in PROFILE facing +x, rooms ~1.4 m deep, the throat floor a river valley at RIVER_Y 1.55. **THE TEAT** at TEAT_L (1.55,2.2,-0.6); the nose at NOSE_IN_B. **THE VOICE BOX ROCK** (`rockAt`): ROCK_LOW_L (-0.05,1.2) → ROCK_HIGH_L (-0.05,2.05), radius ROCK_R 0.42, its chimney top reaching the nose tunnel. **THE MILK RIVER**: MILK_PATH_F (front channel, z -0.08) + MILK_PATH_B (back channel, z -1.12) around the rock, rejoining into the food pipe BFOOD_L. The air route BAIR_PATH: nose → chimney → through the rock → windpipe BWIND_L. CAMERA SPACE z > 0.4 EMPTY; C5river looks down from above-front, so keep y > 3.6 above the cut face clear. |

## Shot table
| id | frames | look | place | cut in | camera (story CAMS, first pass) | what |
|---|---|---|---|---|---|---|
| 1 HOOK | 0-100 | sun | home | (THE LOOP) | C1gulp still 0-44 → glide to C1front 44-64 → still to 88 | "You can't breathe and swallow at the same time. Try it." Gulp + mini crossing + barrier at the nose; BONK 15-21; the big swallow 28-34; barrier lifts 33-38; air rushes in, HAAH 40-52; turn to the lens 48-62; THE POINT 70-100 |
| 2 TRY | 100-277 | sun | home | SEAMLESS | push to C2try 88-108, STILL 108-260, push onto his NECK 260-277 | "Swallow... and breathe in. At the same time. You can't." PROMPT slate 102-246. Pause 1 126-156 (squirrel gag); the barrier drops again 166-170; pause 2 184-214 FROZEN (buffering spinner); strain 214-246; PAH 250; gulp lump 266-277 (the match) |
| 3 THROAT | 277-568 | throat | throat | HARD (match: juice blob) | C3in 277 → pull back to C3wide 298, glide to C3cross 375-395, held | "Your throat has one pipe for air and one for food, and they cross. So every time you swallow, a little trapdoor slams over your windpipe, and your breathing stops." Air crowd from 280; AIR 301 / FOOD 324 signs; crossbuck 360; lamps 410-540; **SLAM 455**; pile 456-500; STOP 503; hold + blue 510-540; reopen 540-548; rush 546 |
| 4 TURN | 568-660 | dusk→nursery | nursery | HARD | C4turn STILL 568-598 → glide to C4crib 598-618, held → C4push 645-660 | "Now the weird part. Babies almost can." Curtain fling 571-578 (the light change); baby wakes; BEAN turns 586-598; baby drinks + breathes; BEAN peeks over the rail 622-645; milk gulp 648-653 (the match) |
| 5 BABY | 660-884 | baby | baby | HARD (match: milk drop) | C5in 660 → C5wide 682-712 → C5river 732-790 → C5both 808-884 | "Their voice box sits so high, milk flows around it like a river around a rock. So a baby can drink and breathe almost at once." Rock RISES 684-700 (ghost 690-760); milk splits 719-745; duck 748-800; air through the rock from 790; green lamps 826 |
| 6 PEAK | 884-954 | meme | nursery | HARD (+ flash) | C6meme (close, still) | "You could too... once." THE MEME (rule 4) |
| 7 FOLLOW | 954-1040 | sun | home | HARD | C7follow still → glide back to C1gulp 1008-1040 | "Follow for more weird body facts." Sign 954-966; wink 998-1008; sign down 1010-1018; pick the glass 1014-1024; turn back + tip 1016-1034; crossing 1028; barrier 1034-1040 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / W / WF; word ends in WEF)
breathe 15 · swallow 28 · time 53 · try 72 · it 83 · swallow 107 · [pause 126-156] · breathe 163 · in 173 · [pause 184-214] · at 214 ·
time 231 · you 246 · can't 251 · **CUT 277 your** · throat 282 · pipe 301 · air 313 · food 333 · cross 360 · so 382 · swallow 408 ·
trapdoor 438 · slams 453 · windpipe 473 · breathing 510 · stops 520 · **CUT 568 now** · weird 576 · part 584 · babies 609 · can 630 ·
**CUT 660 their** · voice box 668 · sits 684 · high 697 · milk 719 · flows 727 · river 757 · rock 777 · so 805 · drink 826 · breathe 837 ·
once 861 · **CUT 884 you** · too 896 · once 929 · **CUT 954 follow** · facts 994 (ends 1009).

## Key reads (minimum sizes at phone size; check in the named cameras)
- Frame 0 (C1gulp): BEAN ~50 % of the frame height; the barrier arm >= 12 % of the frame width; the lamps visibly red; the lump visible.
- "Try it." (C1front 72-92): the 3D pointing hand >= 18 % of the frame width, centred.
- The PROMPT slate (102-246): caps >= 150 px of 2560 (6 %).
- C3wide: the AIR + FOOD signs >= 6 %; the air beans >= 2.5 % tall each; the trapdoor >= 12 % of the frame width.
- C3cross: the STOP sign >= 6 %; the SLAM readable in profile.
- C4turn: the window + both curtains + BEAN's hands + the shaft all in ONE frame.
- C5river: the rock + both milk channels + the duck.
- C6meme: baby BEAN's head >= 35 % of the frame height; the shades and the flexed arm fully in frame.
- C7follow: the FOLLOW sign >= 6 %, IN his hand.

## Contract exports (code against these names; the lead merges)
- **story.ts:**
  - Basics: FPS, TOTAL (1040), MIX_SAMPLES (1664000), BEAT, FLASHES, SHOTS, LOOK_RAMPS, SUN_FROM, shotAt, inHome, inPicnic, inPlace.
  - Helpers: keys, along3, polyLen3, beat2, pair, glugAt (period 13), lampAt (period 16).
  - Prompt: PROMPT, popAt.
  - State: homeAt, noseAir, throatAt, blobAt, turnAt, curtainAt, babyAt, rockAt, memeAt, endAt.
  - BEAN geometry: beanNose, beanThroat.
  - Contract points and routes as in the Places table; palettes SW_PAL, EYE_PAL; camAt, dofAt, KICKS.
- **sets.ts / sets_layout.ts (a):** Sets, HOMED, THROATD, NURSERYD, BABYD, worldSun, rigAt.
- **lightfx.ts (a):** LightFx, FK / fkAt.
- **body.ts (b):**
  - THE TRAPDOOR: `trapAt(id,t)` → {hinge, ang, shut, hit}.
  - THE CROSSING POST: `lampsAt` → {c, red, green, pop, on}.
  - THE PILE: `PILE_N`, `pileSlot(i)`, `pileAt` → {n}.
  - THE TEAT: `teatAt` → {tip, suck, drop}.
  - THE MILK RIVER: `milkAt` → {front, ph}.
  - THE DUCK: `duckAt` → {P, on}.
  - `Body`.
- **props.ts (b):**
  - `glassAt` → {P (base), tilt, level 0.7, grip, on}; GLASS_H / GLASS_R.
  - `miniCrossingAt` → {base, armPivot, arm, lamp, out, on}.
  - `bottleAt` → {P (teat tip), tilt, level, grip, on}.
  - JUG_AT, `Props`.
- **ov_prompt.tsx (b):** PromptCard.
- **cast.ts (c):** castAt, Who, BEAN_SC, BEANN_SC, beanAt, BABY_SC, babySoles, SQUIRREL_AT, GUARD_AT, headAt, noseAt (= beanNose),
  mouthAt, handAt.
- **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally):
  - BEAN's left hand ON glassAt().grip.
  - The glass rim at mouthAt.
  - The barrier arm in front of beanNose.
  - BEAN's hands ON curtainAt().edgeL / edgeR (568-578).
  - Baby BEAN's hands ON bottleAt().grip, the teat at mouthAt.
  - The guard's STOP sign beside lampsAt().c.
  - The blob ON FOOD_PATH (blobAt).
  - The air beans on AIR_PATH (body) and noseAir (cast).

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `sun` | 1, 2, 7 | the picnic low golden sun (bearing 259°, el 9°) |
| `throat` | 3 | warm hazy sky |
| `dusk` | 4 (568-572) | dim blue, the gold slit |
| `nursery` | 4 (from 586), 6 | warm low sun through the window |
| `baby` | 5 | warm milky |
| `meme` | 6 | punchy grade (Swallow.tsx MEME_GRADE) |

Tune all six to RULE 3.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/sw_<name>/videos/swallow/`. These already exist, with videos/bridge and
videos/common. The merge base is /home/user/lookmatch/swallow_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Swallow.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/swallow, src/videos/hum or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sw_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_home / sets_throat / sets_nursery / sets_baby (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS + THE OVERLAY | sw_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph), `props.ts`, `props_*.ts` (props_tex, props_draw), **`ov_prompt.tsx`, `ov_*.tsx`** |
| c CAST + FX | sw_cast | `cast.ts`, `cast_*.ts` (cast_nb, cast_bsb, cast_p3, cast_hmb, cast_hmini, cast_hmx, cast_kit, cast_bean, ...), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox sw_sets)
Story state you read: turnAt (open, sun, dust), curtainAt, LOOK_RAMPS, throatAt (airSign, foodSign), babyAt (rise for the chimney
opening), and the contract points. sets_home / sets_throat / sets_nursery / sets_baby / lightfx / lightfx_place carry BUILD headers:
follow them.
- **THE PICNIC (sets_home.ts):**
  - a meadow hilltop (painted grass with tufts + flowers, the checked red blanket, THE TABLE with a cloth, the basket), the valley + hills
    + a lake glint into the low sun + haze, SHARP
  - **Frame 0 must STOP THE SCROLL:** a clean glowing sky behind BEAN's head and the barrier (open sky above-right).
  - **Watermark corner = clean sky.**
  - Background gags (periods dividing 1040): grass sway (80), a far kite (260)... never in the top-left; butterflies (52).
- **THE THROAT (sets_throat.ts):** the cut-away (BEAN's profile silhouette: hair, ear, the red nose, chin; inked skin wall at the cut)
  - the nose tunnel, the mouth + a glossy tongue slide, the back wall
  - THE CROSSING floor (painted rail-crossing planks + road stripes where the AIR lane and FOOD lane cross)
  - the windpipe hole (rim) + the AIR pipe (blue, rings) down-front
  - the FOOD pipe (orange) down-back
  - **the "AIR" + "FOOD" signs** (>= 6 %, popping on airSign / foodSign)
  - the stop line, the collar plinth, a warm hazy sky
- **THE NURSERY (sets_nursery.ts):** a cosy room (wallpaper, skirting, rug, toys)
  - **THE WINDOW + THE CURTAINS** (blue, heavy, swinging on curtainAt; the thin gold slit while shut; THE TURN's cause)
  - the low sun + a garden beyond the glass
  - THE CRIB (bars, mattress, a striped blanket), the MOBILE turning slowly (period 130)
- **THE BABY THROAT (sets_baby.ts):** the chubbier cut-away, the river valley floor (pebbles, reeds, banks), the rock's bed, the nose
  tunnel down to the chimney top, the windpipe below the rock, the food pipe at the back, soft milky light.
- **LIGHTFX** (all NOINK, transparent, depthWrite false):
  - the picnic haze + sun bars + motes (periodic over 1040)
  - the throat's warm haze
  - **THE TURN's window shaft** (growing with turnAt.sun; dust motes; long shadows) + the warm room bounce
  - the baby throat's milky glow
  - **Guards: never over a face, a sign, the prompt box, or the watermark corner.**

### b. INTERIOR / PROPS + THE OVERLAY: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox sw_interior)
See the body.ts, props.ts and ov_prompt.tsx headers for every item. Musts:
- **THE AIR CROWD:** instanced fluffy cloud beans on AIR_PATH. THE PILE behind the stop line only grows, in a fixed fill order. Freeze,
  blue, rush. The baby air beans go through the rock.
- **THE TRAPDOOR:** a pink wooden flap, a striped edge, big bolts. Anticipation, then the SLAM at 455 in profile, a squash + bounce, then
  it reopens.
- **THE CROSSING POST:** a crossbuck (no words), two lamps alternating 410-540 (4-frame steps), GREEN in shot 5.
- **THE VOICE BOX ROCK** (rises 684-700, with the dashed ghost), **THE TEAT + the match-cut milk drop**, **THE MILK RIVER** (glossy white,
  split round both sides, front only grows), **THE DUCK**.
- **Props:**
  - **THE JUICE GLASS:** huge, orange, level constant, IN his hand, the rim at his mouth.
  - **THE MINI LEVEL CROSSING:** springs out of his collar, the barrier DOWN in front of his nose, lamps on lampAt. It reads at frame 0.
  - The jug + sandwiches + the acorn.
  - **THE BOTTLE:** generic, held by the baby, the teat at his mouth.
- **THE OVERLAY:** ov_prompt.tsx is the "SWALLOW +" / "BREATHE IN" chalk slate (PROMPT.box upper band [120,330,1380,830]: pop 102-108,
  STILL to 240, out 240-246). Static SVG; only the pop transform changes. Its caps are >= 150 px.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox sw_cast)
See the cast.ts and fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb + cast_bsb + cast_hmb; striped tee, messy hair, red nose, IDENTICAL in every shot):
  - **The 3/4-profile GULP at frame 0** (head tipped back, the glass at his lips, cheeks full, **the lump bobbing ON beanThroat**). **His
    nose tip is EXACTLY at beanNose.**
  - The big swallow, the gasp, the turn.
  - **"Try it." = a REAL 3D arm + pointing hand at the lens** (hum cast.ts pointK / armPlan / pushArm), with the glass in the other hand.
  - The sip, the stuck lump, eyes squeezed, the blink.
  - The inhale try + eyes pop; FROZEN in pause 2.
  - The strain (cumulative); PAH; the nervous gulp (the match).
  - The nursery: hands ON the curtain edges, THE FLING, the turn, the jealous peek over the rail.
  - FOLLOW: the sign IN his hand (>= 6 %), the ONE-EYE wink.
  - THE LOOP: sign down with the hand on it, pick up the glass, turn back, tip into the gulp = frame 0.
- **BABY BEAN:** wakes, beams, drinks + breathes, the milk gulp. **THE MEME:** shades, suck, puff, flex, the shades slide.
- **THE SQUIRREL** (pause gag), **THE HOOK AIR BEANS** (noseAir: wait, BONK, rush in), **THE JUICE BLOB** (blobAt; a cute face, flinches
  at the slam, "wheee"), **THE CROSSING GUARD** (hi-vis, the STOP sign >= 6 %, goes blue).
- **FX** (fx.ts header): glug squiggles, BONK!, dings, swooshes, HAAH, **THE BUFFERING SPINNER** (continuous turn, never a strobe; pops to
  an X at 250), sweat, PAH!, **SLAM!** + dust, held-breath puffs, phew, nose puffs, zzz, hmph, the rock ding, milk splashes, quack, the
  shades glint, the flex boing, the wink sparkle.
  - Nothing over faces, nothing in the watermark corner.
  - No fx 1010-1029. From 1030, only the gulp squiggles (identical to frame 0).

**cam (lead, second wave, not a build agent):** story.ts CAMS + RIDE, and Swallow.tsx CAP_Y after the merge. It covers:
- frame 0, the glide to the front, the point
- C2try (PROMPT clear of his head), the neck push + MATCH CUT at 277
- the throat wide / cross, the turn still
- the crib push + MATCH CUT at 660, the river glides
- the meme, and the follow + THE LOOP glide

## AUDIO (sound agent; audio = /home/user/swallow-short/audio/mix.wav, muxed by out/runswallow.sh with -shortest)
**Pipeline:**
- Copy the synth pipeline from **/home/user/hum-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into
  /home/user/swallow-short/audio/. Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs,
  no real brand jingles, notification sounds or railway-company chimes.
- Retarget build.py to FPS 30, **TOTAL 1040, DUR 34.6667 s, N = 1664000 samples, 48 kHz stereo**, and assert
  `TOTAL * SR // FPS == N == 1664000`.
- Voice = ../voice/voice.wav (33.72 s, 48 kHz MONO, centred). The two pauses (126-156, 184-214) are already in it. Words come from
  ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1664000 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1664000).

**Voice on top:**
- Duck music and sfx under every word (-6..-9 dB). Keep sfx short and punchy. No reverb on the narration.
- Never mask a key word: can't breathe, swallow, try it, breathe in, you can't, one pipe, air, food, cross, trapdoor, slams, windpipe,
  breathing stops, now the weird part, babies almost can, voice box, sits so high, milk, river, rock, drink, breathe, once, you could too,
  follow.

**Cuts and the loop:**
- **Cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 277, 568, 660, 884, 954, 1040]).** 100 is seamless (no gate).
- The match cuts at 277 and 660 may carry a gulp "glunk" ACROSS the cut (start 268 / 650, land 280 / 663).
- **THE LOOP:** the last 0.3 s must flow into frame 0's sound. The gulp glugs and the crossing's "ding-ding" bell are already sounding at
  frame 0; the loop tail's glugs (1030-1040, period 13) and bell (1028-1040, period 16) continue straight into them. No hard tail, no fade
  to silence.

**THE GULPS MUST BE SYNTHESIZED, NEVER A REAL VOICE OR A RECORDED SWALLOW.** Build each one as a short "glunk": a low resonant pitched
drop (a damped sine ~180 → 90 Hz over 80 ms through a bandpass ~300-600 Hz) plus a soft wet click (filtered noise burst, 10 ms) plus a
tiny bubble "blip" (a sine chirp up 600 → 1200 Hz, 25 ms, low). Variants:
1. **THE GLUG CYCLE** (0-28 + the loop 1030-1040): rhythmic glunks every 13 frames, happy, light.
2. **THE BIG SWALLOW** (28-34): a deeper, longer GULP (~150 ms, a bigger pitch drop + a "thoomp").
3. **THE STUCK SWALLOW** (107-250): one glunk at 108 that stops halfway: a held low tense hum-tone (a filtered sine at ~110 Hz, very quiet)
   under the hold.
4. **THE FINAL GULP** (250-256): released.
5. **THE NERVOUS GULP** (266-277): small, with a cartoon "gulp" pitch drop, leading the match cut into THE BLOB's "bloop" (277).
6. **THE BABY's tiny sucks + glugs** (604-660, 884-954): higher pitch (~2x), quicker, cute; a soft "squeak" of the teat.

**Breaths are synthesized too** (filtered noise envelopes, no voice): BEAN's "HAAH" gasp (40-52), the failed inhale (160-176: a breath
that STOPS dead with a little "hk"), "PAH" (250), the baby's nose puffs (soft, every 15 or 20 frames).

**THE BED IS QUIET IN BOTH PAUSES (126-156 and 184-214)** so the viewer can try it:
- No music melody and no sfx. Only very soft outdoor room tone, a faint breeze and far birds (~ -38 LUFS short-term).
- One tiny squirrel "nom-gulp" (140) at most in pause 1.
- In pause 2, a very soft "buffering" tick-loop (a gentle 2-note filtered blip every 10 frames, ~ -36 LUFS) to sell the frozen video joke.
- No swells, no risers.

**THE SLAM (455) must be the loudest hit of the short** (heavy wooden "KA-THUNK" + a short low boom + a rattling hinge + dust hiss). The
music cuts out under it and the air beans' march stops dead. The held breath (510-540) is a tense silence with a tiny high-pitched strain
squeak; then a big relief "WHOOSH" + "haaah" (synth) at 546.

**THE PEAK (884) is LOUD and COMEDIC, deadpan:**
- At the hard cut everything cuts dead, then a cool sunglasses "shing" glint (888-896), a smug little bass + funk-guitar-style synth vamp
  (own, 2 bars), baby sucks + nose puffs in rhythm, a "boing" on the flex bump (906), a slide whistle down on the shades slide (926-932).
- CUT DEAD at 954.

**THE CONCEPT FOR THE SOUND: A LEVEL-CROSSING MARCH.** Two motifs:
1. **THE CROSSING BELL:** a generic, own 2-tone "ding-ding" (two bell partials, alternating every 8 frames = lampAt). It carries the hook,
   returns in the throat (410-540) and at the loop.
2. **A bouncy oom-pah / pizzicato picnic march:** tuba, pizz strings, glock, woodblock "tick-tock" (own composition). After THE TURN it
   turns into a warm lullaby music-box version (celesta + soft pads) for the nursery and the baby throat.

Sound world:
- The picnic: skylarks, a light breeze, grass rustle.
- The throat: a cosy wet "inside" room tone (a soft low rumble, no heartbeat), the air beans' tiny marching "tip-tip" feet.
- The nursery: a ticking clock, a mobile's soft chime.
- The baby throat: a gentle babbling river (filtered noise + bubble blips) and a tiny duck squeak.

| frame | cue |
|---|---|
| 0-28 | the picnic: skylarks, breeze; **THE GLUG CYCLE + the crossing bell ding-ding** on from frame 0 (the loop's landing: already sounding); the air bean's BONK (18: a soft rubbery bonk + stars tinkle) |
| 28-100 | **THE BIG SWALLOW (28)**; the barrier lifts "ding" + a ratchet (33-38); the air rush "fwoosh" into the nose (37-44); **"HAAH" (40)**; the crossing folds away with a springy "thwip" (44-52); the march enters low (52); the glide whoosh (44-64); the point "you!" pluck (72) |
| 100-126 | the slate "tok" (102); the sip + **THE STUCK SWALLOW (108)**; the march drops out by 122 |
| 126-156 | **PAUSE 1: QUIET** (room tone + far birds; the squirrel's tiny nom-gulp at 140) |
| 156-184 | the crossing pops out "sproing" (160); the failed inhale (160-176: a breath that stops "hk"); the barrier drops "ding-ding" (166-170); BONK (172); eyes pop "boink" (172) |
| 184-214 | **PAUSE 2: QUIET + the soft buffering tick-loop** (the spinner) |
| 214-277 | a rising strain whine (214-246: only grows, low); the spinner pops to X "bzzt" (250); **PAH + the final gulp (250-256)**; the barrier lifts, the air rushes in; the march returns briefly (256-266); **the nervous gulp (266) + the push whoosh (260-277) across the cut** |
| **277** | HARD CUT (match): the blob "bloop" (277); the throat room tone; the air beans' marching "tip-tip" (from 280); the AIR + FOOD sign pops (301, 324: woodblock "tok"); the crumb's "wheee" slide (328-350); the crossbuck pop "dink" (360); the march returns in a "railway" variation (360-440) |
| 408-455 | the blob slides down "sloop" (388-452); **THE CROSSING BELL** ding-ding (410-540, every 8 frames); the trapdoor creak up (444-450) |
| **455** | **THE SLAM** (see above; loudest hit); the music drops out; the pile-up "squonk"s, rising in density (456-500: only grows); the blob "wheee" over the trapdoor (462-490) + a "gloop" down the food pipe (490) |
| 500-568 | the STOP sign "whip" up (503); **held-breath silence** + strain squeak (510-540); the trapdoor "creak-thunk" open (540-548); **the relief WHOOSH + haaah (546)**; the bells stop (540) |
| **568** | HARD CUT THE TURN: a dim hush, a ticking clock; the curtain grab (568) + **the FLING (571: a heavy cloth "FWUMP" + curtain rings rattle) + THE SUN POURING IN (a warm rising choir-pad shimmer, own synth, 572-586)**; the music-box lullaby version of the march starts under "the weird part" (580); the baby's sucks + puffs (604-660); BEAN's jealous "hmph" (synth, 630); the milk gulp (648) carries across the cut |
| **660** | HARD CUT (match): the milk "plink" drop (660); the babbling river; **the rock RISES (684-700: an elevator "whirr" + a "ding" at 696)**; the milk pour (719-745: a bubbly rising gurgle); the duck squeak (770) + quack (774); the air beans' "tip-tip" through the rock (790+); green lamps "dong" (826: a happy major bell) |
| **884** | HARD CUT THE PEAK (+ the flash): see above; CUT DEAD at 954 |
| **954** | HARD CUT FOLLOW: the march's warm reprise; the FOLLOW sign "bloop" + sparkle (956-966); the wink "ting" (1000); THE LOOP: the sign whoosh down (1010-1018), the glass clink (1018), **the bell ding-ding from 1028 and the glug cycle from 1030 = frame 0's sound** (phase-continuous with frame 0) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (277, 568, 660, 884, 954)
  and at the frame-pair / 4-frame lamp alternations named in story.ts.
- **The seamless boundary 100 + THE LOOP 1039 → 0:** every module draws as a function of the global frame (inHome). Nothing may change
  between frames 99/100 except continuous motion; frame 1039 + 1 == frame 0.
- **BOTH PAUSES (126-156, 184-214) are CALM.** The camera holds (no drift). No new fx except the squirrel gag (pause 1) and the buffering
  spinner + sweat drop (pause 2). The prompt slate is still.
- **Camera clearance:** the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the exception for the neck
  push).
- **Hands meet their things exactly** (see the Contract touch points). Cast and body / props BOTH read story; never offset one locally.
- **Props and effects stay sane:** nothing crosses a face, held signs are drawn IN the hand, no limb is cut by a canvas edge, no floating
  parts.
- **Characters fully in frame on the key words (arms present):**
  - BEAN + glass + barrier on "breathe" / "swallow"; the point on "Try it"
  - the lump on "swallow..."; the barrier on "breathe in"; the strain on "same time"; PAH on "can't"
  - the pipes + signs on "air" / "food"; the crossbuck on "cross"; the trapdoor on "trapdoor" / "slams"; the STOP sign on "stops"
  - the curtains + shaft on "now the weird part"; the baby on "babies"
  - the rock on "sits so high"; the split on "flows around it"; the duck on "river"
  - the meme on "you could too"; BEAN + FOLLOW on "follow"
- **No sun-shadow seams on faces.** No hard lightfx glow edge across a face. No haze over a character.
- **Poses ease:** no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big or animated meshes (frustumCulled = false).
- **Performance:** merge static geometry; INSTANCE repeats (the air crowd, grass tufts, pebbles, motes); textures <= 2048; canvases redraw
  only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.sw.json 2>&1 | grep "sandboxes/sw_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/sw_<name>/index.tsx COMP=SwallowShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/swallow/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"455":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place) or body_kit DEBUG_CAMS (world coordinates: THROAT is x +1000, NURSERY +2000, BABY +3000). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 15, 20, 28, 34, 40, 50, 62, 72, 85, 99/100
  - try: 105, 112, 130, 145, 160, 168, 172, 186, 200, 220, 240, 250, 258, 270, 276
  - throat: 277, 290, 305, 330, 360, 395, 420, 445, 452, 455, 458, 475, 500, 510, 530, 545, 560, 567
  - turn: 568, 571, 574, 578, 586, 600, 620, 635, 650, 659
  - baby: 660, 672, 690, 698, 720, 735, 760, 780, 800, 830, 850, 883
  - peak: 884, 890, 900, 908, 920, 930, 953
  - follow: 954, 962, 980, 1000, 1012, 1020, 1030, 1039 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions
  or contracts you changed or added.
