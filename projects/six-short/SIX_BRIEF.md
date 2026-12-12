# "Foot Six" (IPSILATERAL HAND-FOOT COUPLING: YOUR FOOT CAN'T DO THIS): build brief (shared by all agents)

Comp **SixShort** (src/videos/six, Six.tsx), 1440x2560 render (comp 1080x1920), 30 fps, **TOTAL 753 frames = 25.1 s**, mix **exactly 1204800
samples @ 48 kHz**. Voice /home/user/six-short/voice/{voice.wav, words.json} (24.1 s, 71 words, the 0.6 s pause already in it; IGNORE the
*_raw files). Output /home/user/six-short/foot_six_2k.mp4 via **out/runsix.sh** (chunks out/chunks_six, seams on the cuts 0 / 346 / 448 /
662 / 753). Script + sources: /home/user/six-short/SCRIPT.md.

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.**

## THE CHANNEL UPDATE (second use, after "Home Smell")
1. **HOOK TEXT (lead-owned, DONE, wired in Six.tsx): "YOUR FOOT / CAN'T DO / THIS"** ("THIS" yellow), THREE lines, `HOOK_SIZE 128`,
   `HOOK_WORD_GAP 0.2` em (smell QA: the word gaps vanished at phone size; HookText now takes `wordGap`). **Fully visible ON FRAME 0** (a
   punch-in scale, never a fade-in), "THIS" punches on 26, gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .32**.
   **Everyone: nothing important under it 0-75**: BEAN's hair top below **HOOK_CLEAR_Y .34** in C1hook. No face, foot trail, sun disc or
   bright window edge behind the letters. Captions are off 0-40 (CAP_OFF), because the hook already says those words.
2. **LENGTH 25.1 s**, 4 shots, 3 hard cuts, a gag on every key word. The pause is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.**
- **THE ONLY EXTENDED FINGER in this short is the INDEX of the hand drawing THE SIX.**
  - Pose "point": index out, **THUMB VISIBLE**, the other three fingers CURLED.
  - The index always points along the trail, never straight up at the lens with the hand edge-on. Use `safeTurn(keepIndex)`, and blend
    finger poses per joint.
  - Every other hand is OPEN (the presenting palm), a GRIP (the seat edge beside his hip, the blind's pull ring, the puppet bars, the
    FOLLOW pole) or a FIST.
- **Nothing lewd or phallic.**
  - **No hands at the crotch or lap.** The resting hands GRIP THE SEAT EDGE OUT AT HIS HIP SIDES (`chairAt.gripR/gripL`).
  - The raised foot is a SOCKED FOOT in front of him at shin height, never between his legs.
  - **No stretched limbs** (clamp every IK reach, including the leg to the foot circle and the left arm to the ring).
  - **No tube- or worm-like fx.** The trails are DOTTED / DASHED light-painting with sparkles, never a fat rounded tube. The puppet strings
    are thin straight lines.
- **Arms never tangle.** Each hand stays on its own side; moves go out through the sides, never across the chest or face. Re-solve targets;
  never mix far-apart arm solutions.

## THE MECHANIC (everyone must understand it)
1. Lift your right foot and circle it CLOCKWISE. Then draw a 6 (a counter-clockwise loop) with your RIGHT hand, and the foot SWITCHES
   direction: same-side hand + foot are coupled (Baldissera et al. 1982, 1991).
2. **THE TWIST:** with the LEFT hand it is easy. The opposite-side coupling is weak (Swinnen 2002).

How we show it:
- **THE TRAILS (shots 1, 3, 4).**
  - The foot paints a glowing cyan CW circle with a big ARROW (`footAt`). The hand paints a gold "6" (`sixAt`; lime for the left hand).
  - At the switch (288-297) the arrow squashes through edge-on and flips to CCW red-pink.
  - The trails are drawn to read correctly ON SCREEN (the camera faces BEAN), so the left-hand 6 is NOT mirrored.
- **THE BRAIN (shot 2):** a puppet-theatre attic in his head. The PUPPETEER works TWO crossbars.
  - The RED "R" bar holds BOTH the marionette's right-hand AND right-foot strings (ONE bar = locked together). The BLUE "L" bar is the
    left side, separate.
  - On "locks" a brass PADLOCK snaps onto the R bar. He strains to pull hand and foot apart and fails; the L bar wiggles freely.
- **THE TURN (463):** BEAN yanks the roller blind up and the sun floods in.
- **THE TWIST:** the LEFT hand draws the 6 while the foot stays CW: EASY. Then LINK BEADS between his right hand and right foot flash on
  "locks" 599 (the brain's lock, as a callback).
- **Background gag:** the goldfish on the side table swims round its bowl in step with the foot and SWITCHES with it (a double-take turn).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact in line one ("Your foot can't do this."), the viewer TRIES IT (45-266), one explanation (346-426), ONE twist
   (left hand: easy, 503-569 -> "only the same side" 578-632).
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a STILL camera:
   - **clockwise 137, six 221, switched 293, brain 352, locks 361, left 520, easy 555.**
   - Glides are >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Room:** golden hour through the window on BEAN's LEFT (screen-right, x = ROOM_X1) UNDER A HALF-DRAWN ROLLER BLIND (sun 345 / 7). A
     warm feathered strip across him, blue shade elsewhere, haze and motes, a warm table lamp.
   - **Brain:** the low sun through two round EYE WINDOWS behind the puppeteer (262 / 9), a warm hanging bulb, the stage footlights.
   - **THE LIGHT TURN 463-482 (LOOK room -> flood) with a VISIBLE cause:** his LEFT hand on the pull ring YANKS the blind, it snaps up and
     spins, and the sun floods in. Cause and effect in ONE frame (C3turn). FOLLOW = the hook's "room" look, with the blind half down again
     (THE LOOP).
4. **FACES:** one feeling per line. **THE MEME only at 293-345: "THE SIDE-EYE OF BETRAYAL"** (new; see the story header for the full spec
   and the used-memes list).
   - The double-take down at the foot (293-300), then the push-in to his face (**head ~40 % of the frame height**, C1meme 317-346).
   - Both eyes slid hard to the corner toward the foot under heavy flat lids. One brow sky-high, the other crushed. A tight pucker shoved
     into one cheek. A quivering chin and ONE sweat bead.
   - A cold blue rim on the foot side.

## Lessons (smell QA A + B, binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4 scale:
  - the presenting palm (0-62, 722-753)
  - the "your turn" palm (46-62)
  - the right hand rising + the six (205-345)
  - the ring reach + yank + return (448-482)
  - the left six (514-662)
  - the FOLLOW sign (664-672)
  - the swing back (722-746)
- **No 1-frame pops / flips (QA B#1).** Never switch a layer or branch mid-motion. Pop-ins scale from 0. The arrow flip squashes through
  edge-on over 288-297. The POOF (718-724) shrinks the sign inside puffs.
- **No stretched or tangled limbs (QA B#2, B#6).** Clamp every IK reach. If the foot circle is out of reach of BEAN's short legs, MOVE
  FOOT_C (tell the lead) rather than stretch the leg.
- **Hands sit ON their grip points.**
  - BEAN's hands: ON `chairAt.gripR/gripL`, the left hand ON `blindAt.ring`, the drawing index tip ON `sixAt.tip`.
  - The socked toe ON `footAt.tip`.
  - The puppeteer's hands ON `barAt(...).grip`.
  - The gripping hand draws IN FRONT of what it grips. **Trails and cast both read the tips from story; never offset one locally.**
- **Faces never cropped, including during glides (QA A#8, B#4, B#7).** Land characters well inside the frame; THE MEME's push-in keeps the
  whole face in.
- **Gags must READ at phone size (QA A#1, B#3, B#12).** The trails and arrows are BOLD (arrowhead >= 6 % of the frame height in C1foot), the
  padlock is BIG, the fish is visible in C1six + C3twist, the "R" / "L" tags are >= 6 %.
- **Frame 0 is a scroll-stopper.** BEAN BIG (head to the raised foot), centred BELOW the hook text: a cheeky dare, the foot UP and circling
  with the bold CW trail + arrow, the right palm presenting the foot, the left hand on the seat edge. Motion from frame 1.
- **Labels and signs appear only after the camera LANDS.** They are >= 6 % of the frame height and never blocked ("R", "L", FOLLOW).
  Spelled exactly as in fx.ts's text list.
- **The watermark corner stays CLEAR on EVERY frame, including glides:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermarkOf`). No
  window glare, sun disc, eye window, bulb or trail there.
- **Lighting rules:**
  - **No hard light-shaft lines.** The blind strip, the flood and the eye-window beams are FEATHERED.
  - **No floating box sets.** The room and the attic are closed.
  - **Every set has a VISIBLE light source** (the window + blind + sun, the lamp; the eye windows + bulb + footlights).
- **No dark disc / halo round heads. No haze veil over a face, a tag or the sign.** Contact shadows under the chair, the feet and the props.
- **The camera never passes through anything** (the chair, the side table, the gantry, the strings).
- **Long holds need secondary life:** the fish, the blind's ring swinging, breathing, the puppeteer's mustache.
- **Eyes look at their subject.** BEAN looks at the lens, his foot or his hand. The puppeteer looks at the bars, the marionette or the lens.
- **THE LOOP is seamless (752 -> 0).** 753 = 17 x 44.29, so periodic motion (THE FOOT CIRCLE itself, the fish, idles) uses
  `cyc(f)` / `cycSin(f)` (LOOP_N 17, RING_P 44.29 = one foot circle), or is still at 0 and 753. `pair()` is never used in frame 0. The swing
  back lands ON frame 0's pose and pump phase.

## Read first
- **Words:** /home/user/six-short/voice/words.json -> **words.ts** (generated by src/videos/six/genwords.py).
  - Exports W / WE (s) and WF / WEF (frames). Repeated words are suffixed: `your2..your7`, `foot2..4`, `right2/3`, `draw2`, `hand2/3`,
    `it2`, `now2`, `try2`, `brain2`, `locks2`, `side2`, `the2..`.
  - The last word "facts." ends at frame 718.
- **Timeline + contracts: src/videos/six/story.ts.** Key everything off it. NEVER hard-code seconds. It holds:
  - the header (CHANNEL UPDATE, RULES, SAFETY, the meme spec)
  - BEAT (a commented beat per word), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM
  - the state functions (frame ranges in their doc comments)
  - the contract points per place, SX_PAL, CAMS / KICKS / dofAt
- **world.ts / Six.tsx (lead):** the same pipeline as smell.
  - world.ts calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx, then the `castAt()` + `fxAt()` cards.
  - Six.tsx draws the 3D layer, the hook text, captions (CAP_Y) and the watermark. Its props `noHook` / `noCaptions` / `noWatermark` switch
    those overlays off for stills.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. Read your headers: they are part of this brief.
  **The first-pass cameras are rough**: frame your work against the CONTRACT points.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| HOME (the sitting room) | (0,0,0) | 1, 3, 4 | room x -3.4..0.62, z -1.6..4.6, ceiling 2.6; BEAN on a wooden chair at BEAN_L (0,0,0) facing +z (his RIGHT = -x = screen-left); chair seat .46 (W .46, D .44, back .95), SEAT_HIP_Y .51; **the WINDOW in the x1 wall** WIN_C (.62,1.42,-.35) 1.1 x 1.3 + **the ROLLER BLIND** (BLIND_TOP, BLIND_X, its pull ring at RING_Z, RING_DROP .28: `blindAt`); the SIDE TABLE SIDE_L (.3,0,-.95) h .62 + **THE FISHBOWL** FISH_L r .15; the table LAMP LAMP_L (-1.25,0,-1.3) h 1.05; room sun 345 / 7. **THE TRAILS:** the plane yawed TRAIL_YAW -0.4 toward the cameras (TRAIL_U); the foot circle FOOT_C (-.17,.38,.6) r .13 (rest FOOT_REST); the six SIX_C R (-.38,.9,.34) / L (.38,.9,.34), SIX_TOP / SIX_STEM_CTRL / SIX_BOWL / SIX_R .11 |
| BRAIN (the puppet attic) | (1000,0,0) | 2 | a pink cosy attic x -2.4..2.4, z -2..3.4, ceiling 3.4; two round EYE WINDOWS EYE_C (+-.85,2.45,-2) d .95 (sun 262 / 9); the hanging BULB_L; THE STAGE STAGE_L (0,0,-.15) 1.3 x .8 h .55 + THE MARIONETTE on its tiny chair MARI_L (MARI_SC .42; string ends MARI_HAND_R/L, MARI_FOOT_R/L); THE GANTRY GANTRY_L (0,0,-1.1) h .95 + THE PUPPETEER PUPPET_L (PUPPET_SC .85); **THE BARS** BAR_R_C (-.24,1.95,-.55) / BAR_L_C (.24,1.95,-.55), BAR_W .42, tags TAG_D .26 x TAG_H .2; THE PADLOCK LOCK_L |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-346 | home / room | **C1hook STILL 0-58** -> glide -> **C1foot STILL 96-196** -> glide -> **C1six STILL 216-299** -> push -> **C1meme STILL 317-346** | THE HOOK under the hook text (the dare, the foot circling CW + trail + arrow, the presenting palm; flare on "this" 26); "Try it" foot down 47-62 + your-turn palm + nod 54; **LIFT** 71-86; circles 108-124 + **"clockwise" 137** (arrow pulse, proud nod); keep it going (head-bob); the right hand up 203-218 + **THE SIX on "six" 221** (stem 221-235, then the bowl loops); the foot struggles 236+, stalls 276-288, **SWITCHES 288-297 (the arrow flips; "switched" 293)**, the fish double-takes; **THE MEME 293-345** |
| 2 | 346-448 | brain / brain | **C2brain STILL 346-448** | HARD CUT into THE BRAIN: the puppeteer circling the R bar, the marionette's right hand + foot circling together; **"brain" 352**; **"locks" 361: THE PADLOCK snaps onto the R bar** (spring 359, glint 363); the hand string glows 373, the foot string 383; the strain 395-424 (R bar bends, sweat); sheepish shrug 426+, the L bar wiggles free 430-446 |
| 3 | 448-662 | home / room -> **flood 463-482** | **C3turn STILL 448-495** -> glide -> **C3twist STILL 514-662** | HARD CUT in the pause: blue shade, the LEFT hand reaches the ring 448-460; **THE TURN 463: the yank, the blind snaps up + spins, the sun FLOODS in**; squint 468-480, sly grin 482-500; the foot lifts + circles CW 495-510; the LEFT hand up 514-526, **"left" 520**, the left six 527+; **"easy" 555: THE EASY BEAT** (grin, happy closed eyes, bounce, sparkles); smug 578+; **the LINK BEADS on "locks" 599** (pulses 611 / 618) |
| 4 | 662-753 | home / room (SUN_FROM 4:1) | **C4follow STILL 662-718** -> glide -> **C1hook STILL 741-753** | HARD CUT FOLLOW: the blind half down again; the sign up in his LEFT hand (664-672), high beside his head; the foot circling CW; wink on "facts" 703; **POOF 718-724**; swing back into the hook pose 722-746 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
- **Shot 1:** your 0, foot 7, can't 14, do 21, **this 26** | try 45, it 54, **lift 71**, right 82, foot 88, and 111, draw 116, circles 125,
  **clockwise 137**, keep 169, going 179, now 205, draw 211, **six 221**, air 235, right 248, hand 255, your 275, foot 281, just 287,
  **switched 293**, direction 302, **right? 317**
- **Shot 2 (HARD CUT 346):** your 346, **brain 352**, **locks 361**, hand 373, foot 383, same 395, side 402, together 410 (ends 426)
- **[PAUSE 427-463; HARD CUT 448]** **now 463**, weird 474, part 482, try 503, it 510, **left 520**, hand 527, **easy 555**, your 578,
  brain 583, only 591, **locks 599**, same 611, side 618
- **Shot 4 (HARD CUT 662):** **follow 662**, **facts 703** (ends 718), then the loop 718-753.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** the hook crisp; BEAN whole BELOW it (hair below .34), not tiny; the foot UP + the CW trail + arrow bold, clear of the
  letters and the captions; the presenting palm fully in frame; the window + blind strip behind; motion from frame 1.
- **137 (C1foot):** the foot + the full CW circle + the arrowhead BIG, read as "clockwise" without the caption; his proud face in frame.
- **221-290 (C1six):**
  - the hand (index + thumb visible) on the 6, the whole 6 + the whole foot circle in ONE frame, his face in frame, the fish visible
  - the foot's scribble 236-288; **the arrow flip 288-297** (squash, never a 1-frame flip)
- **293-345 (C1meme):** the double-take, then the side-eye face BIG (head ~40 %), the sweat bead, the blue rim; the foot hint at the frame
  edge, still CCW.
- **352-426 (C2brain):**
  - BOTH strings visibly on the ONE red R bar; the "R" / "L" tags >= 6 %
  - the padlock BIG on 361; the marionette's hand + foot circling together
  - the strain; the free L wiggle in the pause
- **448-482 (C3turn):** the hand ON the ring, the yank, the spinning blind AND the flood in one frame; BEAN whole; no hard shaft edge.
- **520-662 (C3twist):** BOTH trails at once (lime 6 + cyan CW arrow, steady); "easy" joy at 555; the link beads 599-640 read as a lock
  between the right hand and foot (the right hand ON the seat edge).
- **662-718 (C4follow):** FOLLOW whole, >= 6 %, never across his face; the wink at 703.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead).**
  - Basics: FPS, TOTAL, MIX_SAMPLES, V3, HOME, BRAIN, HOOK_*, PAUSE, CAP_OFF, LOOP_N, RING_P.
  - Timeline: BEAT, SHOTS, XFADE, CUTS, LOOK_RAMPS, SUN_FROM, shotAt / shotStart / inHook / inPlace / inHome / layersAt.
  - Helpers: cyc / cycSin / keys / popAt / wob / spring / grow / along3 / pair / hash2.
  - State functions:
    - **hookAt** {dare, present, yourTurn, pump, flare, nod, focus, proud, cool}
    - **footAt** {lift, amp, trail, arrow (+1 CW .. -1 CCW, flips 288-297), stall, turns, th, tip}
    - **sixAt(id,t)** {side "R"/"L", up, stem, loops, on, tip, trail}, SIX_STEM_F
    - **memeAt** {take, side, quiver, sweat, focus, meme}
    - **brainAt** {turnR, ampR, lock, glint, glowH, glowF, strain, strainPh, sweat, sheepish, wiggleL}
    - **barAt(id,t,"R"|"L")** {C, grip, ang, hand, foot, tag}
    - **marionetteAt** {handR, footR, handL, footL, soles}
    - **turnAt** {reach, grip, yank, release, blind, spin, flood, squint, sly}
    - **twistAt** {effort, easy, bounce, smug, link, free}
    - **endAt** {sign, grin, wink, poof, host, pump, dare}
  - Soles: beanSoles, puppeteerSoles, marionetteSoles.
  - Every ROOM_* / CHAIR_* / SEAT_HIP_Y / WIN_* / BLIND_* / RING_* / SIDE_* / FISH_* / LAMP_* / TRAIL_* / FOOT_* / SIX_* / BR_* / EYE_* /
    BULB_L / STAGE_* / MARI_* / GANTRY_* / PUPPET_* / BAR_* / TAG_* / LOCK_L / *_SUN_* constant.
  - The BEAN body consts, **SX_PAL** (+ compat palettes), camAt / dofAt / CAMS / RIDE / KICKS.
- **common/HookText.tsx (lead):** HookText (+ `wordGap`), hookTextState.
- **sets.ts (a):** Sets, ROOMD, BRAIND, worldSun, rigAt.
  - sets_layout: inWatermarkOf, inWatermark (home shots 1, 3, 4), duskAt.
- **looks.ts (a):** LOOKS (room, flood, brain), LookDef, SunKey, SUN_BEARING / SUN_EL, sunTravel, sunKeyOf.
- **lightfx.ts (a):** LightFx, fkAt, FK {winGlow, motes, haze, strip, flood, lamp, eyes, bulb, footlights}.
- **body.ts (b):** Body, **blindAt(id,t)** {down, bar, ring, spin, C}, **chairAt** {seat, gripR, gripL}, **lockAt** {C, shut, glint}.
- **props.ts (b):** Props, **fishAt** {C, heading, turns} (side table, bowl, fish, lamp, clutter; the attic clutter).
- **props_sxtrail.ts (b):** Trails (the foot comet + arrow, the six, the link beads).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "puppeteer" | "marionette"), safeTurn, headAt, noseAt, eyesAt, handAt, headScr,
  **signAt**.
- **cast_sx_chars.ts (c):** sxChars, sxCharHead.
- **fx.ts (c):** fxAt (flare, sweat, the lock click spark, easy sparkles, the poof). Its header holds the exhaustive text list: the hook
  lines, "R", "L", "FOLLOW". No other text anywhere.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| room | 1, 3 to 463, 4 | golden hour through the window on screen-right under the HALF-DRAWN blind (345 / 7): a warm feathered strip across BEAN's lower body + long shadows toward the lens; blue shade everywhere else; the warm table lamp on; haze + motes in the strip; FOLLOW == the hook (THE LOOP) |
| flood | 3 from 463 (ramp 463-482) | the blind UP: the low sun floods the whole room, BEAN in warm light, long shadows across the floor toward the lens, haze lit up (feathered, never a shaft edge), the shade still blue in the far corners |
| brain | 2 | the low sun through the two round eye windows (262 / 9) = feathered backlight + haze, the warm hanging bulb, the stage footlights, soft pink shade |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/sx_<name>/videos/six/` (with videos/bridge and videos/common). The merge base
is **/home/user/lookmatch/six_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_sx*` / `lightfx_sx*`, `body_sx*` / `props_sx*` / `ov_*`,
  `cast_sx*` / `fx_sx*`).
- Do NOT edit story.ts, world.ts, Six.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/six, src/videos/smell or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sx_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_room**, **sets_brain** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, ... + new sets_sx*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays (incl. THE TRAILS) | sx_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (**props_sxtrail** + new props_sx*), `ov_*.tsx` |
| c CAST + FX | sx_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_kit, ..., **cast_sx_chars** (placeholder) + new cast_sx*), `fx.ts`, `fx_*.ts` (+ new fx_sx*) |
| lead | (src/videos/six) | `story.ts`, `world.ts`, `Six.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox sx_sets)
The sets_room / sets_brain / lightfx_place headers are the spec.
- **THE SITTING ROOM:** closed and cosy.
  - Warm painted walls with frames WITHOUT text, skirting, a wooden floor, a rug, a ceiling.
  - **The WINDOW opening in the x1 wall** with its frame + sill and a sunny garden + sky behind, the low sun disc visible through it (never in
    the watermark corner). Body owns the blind.
- **THE BRAIN ATTIC:** a closed cosy pink puppet-theatre attic (soft rounded walls, cartoon-cute, never anatomical), with:
  - the two round EYE WINDOWS through the back wall with a sky behind
  - roof beams, a little red curtain at the stage edge, the hanging bulb fixture
- **Lightfx:**
  - room: the window glow, the feathered blind STRIP on BEAN + floor, motes + haze, the lamp pool
  - **the FLOOD 463-482 (feathered)**
  - brain: the eye-window beams (feathered), the bulb glow, the footlights
- Tune the 3 looks to RULE 3 (faces warm + clean). Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox sx_interior)
The body.ts / props.ts / props_sxtrail.ts headers are the spec.
- **THE CHAIR:** wooden, seat edge at `chairAt.gripR/gripL`.
- **THE ROLLER BLIND:** fabric + bottom bar + the pull RING on its cord.
  - Half down in 1 / 3 / 4. It snaps up 466-476 with a bounce and the roller spins (`blindAt`).
  - The ring swings gently on holds (cyc).
- **THE BRAIN RIG:**
  - the stage + the marionette's tiny chair
  - the gantry + rail
  - **the two control bars**: RED "R" with BOTH the hand and foot strings, BLUE "L"; tags >= 6 % in C2brain
  - the strings (thin straight lines from `barAt.hand/foot` to MARI_*)
  - **the brass PADLOCK** snapping onto the R bar at 361
- **Props:** the side table + **THE FISHBOWL + GOLDFISH** (`fishAt`: in step with the foot, the switch double-take, BIG enough to read in
  C1six), the lamp, room clutter (a plant, a cushion), attic clutter.
- **THE TRAILS (props_sxtrail):**
  - **The foot comet:** dotted light-painting along the CW circle with a fading tail + sparkles, plus **the bold ARROW** (flips 288-297
    through edge-on, cyan -> red-pink). During the stall (236-292) it scribbles.
  - **The six:** gold for R, lime for L; it draws itself from s0, then loops the bowl.
  - **The link beads** (599-640): orange, with a tiny padlock icon, from `chairAt.gripR` to the foot tip.
  - Never a fat tube. Never under the hook text 0-75 or in the caption band. Nothing in the watermark corner or on anyone's spot.

### c. CAST + FX (sandbox sx_cast)
The cast.ts / cast_sx_chars.ts / fx.ts headers are the spec.
- **BEAN seated:** the yellow striped socks. **Frame 0 == 753** (hookAt at 0 / endAt at 753).
  - The dare + presenting palm (hair below HOOK_CLEAR_Y 0-75, the palm inside the frame).
  - The right leg lifts and the toe follows `footAt.tip` (clamped, never stretched; tell the lead if FOOT_C is out of reach).
  - The right hand rises OUT through his side to the six. The index tip ON `sixAt.tip`; pose "point", thumb visible.
  - **THE MEME** (big and bold).
  - The left-hand ring reach + yank + return through his side, the squint, the sly grin.
  - The left six, the EASY joy + bounce, smug; the FOLLOW sign (left hand, high), the poof, the swing back.
  - The resting hands GRIP the seat edge at his hip sides.
- **THE PUPPETEER:** hands ON the bars; busy -> CLICK -> strain + sweat -> sheepish shrug.
- **THE MARIONETTE:** wooden mini-BEAN; its hand + foot follow `marionetteAt`.
- **FX:** the hook flare, sweat beads, the lock click spark + glint, the easy sparkles, the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN big below a THREE-line hook AND the raised foot + trail + palm whole, and the trail clear of the captions.
- **C1six:** the 6, the foot circle, the face and the fish in one frame.
- **C1meme:** head ~40 %, never cropped.
- **C3turn:** the ring, the blind and the flood in one frame.
- **C3twist:** both trails + the link beads.
- The C1hook <-> C4follow loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/six-short/audio/mix.wav, muxed by out/runsix.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/smell-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs or
  __pycache__) into **/home/user/six-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand / TV / studio
  jingles, no OS or notification sounds. ORIGINAL melody + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 753, DUR 25.1 s, N = 1204800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1204800` and `abs(DUR - 25.1) < 1e-3`
  - **CUTS = [0, 346, 448, 662, 753]**; cues keyed off this brief, story.ts BEAT, and cyc 44.29 (RING_P = 753 / 17)
- Voice = ../voice/voice.wav (24.1 s, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.6 s pause is already in it
  ("together." ends 426, "Now" 463). Words come from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1204800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1204800).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit. Its peak is in the first 40 ms: a tight
kick, a bright stab / clap transient and a tiny riser tail, over 0-8 frames. It is ALSO the loop landing: the swing back (722-746) builds
into it.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- foot, can't do this, try it, lift your right foot, circles, clockwise, keep it going
- draw a six, right hand, switched direction, right?
- brain, locks, same side together
- now the weird part, left hand, easy, only locks the same side, follow

**Cuts and the loop:**
- Gate everything at the hard cuts with a 3-4 ms gate.
- **THE LOOP:** the last 0.3 s flows into frame 0's sound. Frame 0 = THE HIT + the room bed (a soft room tone, a far clock tick, a bird
  outside) + the theme's downbeat + the foot-circle "whirr" already turning. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "A CHEEKY PARTY TRICK + A CREAKY PUPPET THEATRE IN YOUR HEAD."** Motifs (own compositions):
1. **THE CIRCLE MOTIF (the signature):** a soft looping "whirr-swish" per foot circle (cyc-locked to RING_P 44.29, panned slightly round
   the circle), with a light sparkle tick on the trail head. CW = a bright rising swish; after the switch the same swish REVERSED
   (falling). The six draws with a glassy "tinkle-glide" (a pitched sine glide along the stroke, a tiny "plink" on the stem bottom).
2. **A bouncy, cheeky theme** (plucky pizzicato bass, a clicky brushed groove, a marimba / music-box lead, a woodblock tick on the circle
   beat).
   - It wobbles out of tune as the foot struggles.
   - In the brain it becomes a wooden PUPPET-THEATRE waltz (music box + creaky wood + a toy accordion-ish reed synth).
   - After the turn: a bright golden "sun-up" bloom.
   - A light, easy, smug reprise for the twist; the warm proud reprise for FOLLOW.

Sound worlds:
- the room: room tone, a far clock tick, birds outside, the fishbowl's tiny bubbles
- the brain: a cosy creaky attic, wooden creaks of the bars, the bulb hum, a soft wind past the eye windows
- after the flood: outdoor air + birds a touch louder

**THE PAUSE (427-463) IS NEAR-SILENT.** The waltz stops on "together." (426). Then:
- 427-447: only the puppeteer's sheepish little "heh" shrug (a two-note bassoon-ish synth, no voice) + the L bar's free wooden "clack-clack".
- The HARD CUT 448 into the shady room: a cool room tone + the ring cord's tiny creak (448-460). No melody.
- **463: THE YANK.** A cord snap, then the blind's RATTLING ROLL-UP + a spinning roller "brrrrrt" (466-476), then the sun "whoomph" (a warm
  swelling pad + a bright chord bloom) + birds. The theme kicks back in, under "Now".

| frame | cue |
|---|---|
| **0-25** | **THE HIT on frame 0** + the theme downbeat (already sounding for the loop); the room bed; **the circle whirr** (cyc-locked) + trail sparkles; the presenting "ta-da" pump (soft) |
| **26-44** | **"this" 26: the trail FLARE: a bright sparkle whoosh** + the hook word punch; a cheeky brow "boing" |
| 45-110 | "Try it": the foot down 47-62 (a soft woodblock "tock" as the sock lands, no thud); the "your turn" palm: a two-note keys lick; the nod 54 "tink"; **LIFT 71-86: a rising slide-up "fwip" + a little overshoot wobble** |
| **111-204** | the circles start (108-124: the whirr spins up) + **"clockwise" 137: the ARROW pulse "ding" (a bright bell-ish synth) + a proud brass-ish stab**; "keep it going": the groove settles, the woodblock on every circle |
| **205-275** | the right hand rises (205-218: a soft rising harp-ish gliss); **"six" 221: the SIX draws: the glassy tinkle-glide stem + a "plink"**, then the bowl loops; from 236 the foot STRUGGLES: the whirr wobbles + detunes, the theme wobbles (a seasick pitch bend), little "scribble" scratches (236-288) |
| **276-300** | the foot STALLS (276-288: the whirr winds DOWN like a dying spinning top, the music thins to a held suspended note) -> **THE SWITCH 288-297: a cartoon "boing-flip" + the whirr kicks back REVERSED**; **"switched" 293: a bright "dun!" sting**; the fish double-take "blup" |
| **300-345** | **THE MEME: "THE SIDE-EYE OF BETRAYAL":** a slow dramatic tremolo string swell + a soap-opera-style (original) organ-ish "dun-dun-DUNNN" chord, the push-in a low whoosh; a single "plip" for the sweat bead (322); the chin quiver a tiny warble; the reversed whirr keeps going underneath; hold the tension to the cut |
| **346** | HARD CUT THE BRAIN: the puppet-theatre waltz starts (music box + reed + woodblock), creaky bars; the R-bar circling "creak-creak" in time |
| **352-394** | "brain" 352; **"locks" 361: THE PADLOCK: a big metallic "CLA-CHUNK" + a spring "boing" (359) + a glint "ting" (363)**; the hand string glow (373) and the foot string glow (383): two rising harp "zings" |
| **395-426** | the STRAIN: a stretched creaking wood groan, the R bar bending (a rubbery "wub-wub"), the puppeteer's effort (a rising tense bassoon-ish synth line, no voice), the sweat "plip"; gives up: a deflating slide-down "pwoo" |
| **427-462** | **THE PAUSE (see above)**: the sheepish "heh" + the L bar's free "clack-clack" (430-446); HARD CUT 448: room tone + the cord creak |
| **463-500** | **THE TURN: the yank snap + the rattling roll-up + the roller spin + the sun "whoomph" + birds; the theme back**; the squint (468-480: a bright shimmer); the sly grin (482-500: a sneaky two-note pizz "dee-dum") |
| **501-554** | the foot lifts + circles again (495-512: the whirr spins up, CW = bright); the left hand rises (514-526, a harp gliss mirrored); **"left" 520 + the left SIX: the glassy tinkle-glide (a little higher, lime-bright)**; the whirr stays steady and in tune (no wobble) |
| **555-577** | **"easy" 555: THE EASY BEAT: a bright happy "ta-da!" (major chord stab) + sparkle burst + the seat-bounce "boing" (two soft springs)** |
| 578-661 | the smug, light reprise (both motifs together, in harmony); **"locks" 599: the LINK BEADS: a quick chain "chk-chk-chk" + a small padlock "click"**, two pulses on "same side" (611, 618: soft "dum-dum"); a free sparkle on the left trail |
| **662** | HARD CUT FOLLOW: the warm proud reprise; the sign "bloop" + sparkle (664-672); the circle whirr calm (CW); **a wink "tink" (703)** |
| **718-752** | **the POOF (718-724: two soft "pff" puffs)**; the swing back into the hook pose (722-746: a rising whoosh + the theme's pickup) building into frame 0's HIT (THE LOOP) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (346, 448, 662).
- **THE PAUSE (427-463):**
  - The brain holds the sheepish puppeteer on a still camera until 448.
  - The room is in blue shade but readable, on a still camera; only BEAN's left hand reaching for the ring moves, plus the foot at rest.
- **THE LOOP 752 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 752 + 1 == frame 0. Periodic motion
  uses cyc() (LOOP_N 17 cycles of RING_P 44.29 frames). **The foot circle IS a cyc loop in shots 1 (to 236) and 4.**
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands and feet meet their things exactly** (shared touch points): the cast and body / props / trails ALL read story. Never offset one
  locally.
- **Characters fully in frame on the key words** (see Key reads). BEAN stays below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character, a tag or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:**
  - No z-fighting. Transparent effects on NOINK.
  - Deterministic: pure functions of (id, t); seeded randomness only.
  - frustumCulled = false on big or animated meshes.
  - Textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.sx.json 2>&1 | grep "sandboxes/sx_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/sx_<name>/index.tsx COMP=SixShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/six/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 10, 26, 35, 47, 54, 62, 71, 75, 86, 95
  - foot: 108, 116, 124, 137, 150, 169, 179, 196
  - six: 205, 212, 218, 221, 228, 235, 245, 255, 265, 276, 284, 288, 291, 293, 297, 300
  - meme: 305, 317, 322, 330, 340, 345
  - brain: 346, 352, 359, 361, 363, 373, 383, 395, 405, 415, 424, 430, 440, 447
  - turn: 448, 455, 460, 463, 466, 470, 476, 482, 490, 495
  - twist: 503, 510, 514, 520, 527, 535, 541, 553, 555, 560, 578, 591, 599, 611, 618, 630, 645, 661
  - follow: 662, 664, 672, 690, 703, 718, 721, 724, 730, 741, 752 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
