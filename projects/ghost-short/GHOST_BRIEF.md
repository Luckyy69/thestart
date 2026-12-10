# "Ghost Colours" (THE NEGATIVE AFTERIMAGE: stare at an inverted BEAN, look at white, see him in real colours): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 37.63 s (TOTAL **1129 frames @ 30 fps** = `GHOST_FRAMES`; voice 36.63 s, the last word
"facts." ends at frame 1096, then a ~1.1 s loop tail), final render 2K (1440x2560). Comp **GhostShort**, folder **src/videos/ghost**, sandbox
prefix **gh**, typecheck config **tsconfig.gh.json**. TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Two Noses" (src/videos/twonose, brief TWONOSE_BRIEF.md). **READ THE TWONOSE QA FIRST:
/home/user/lookmatch/TWONOSE_QA_A.md + TWONOSE_QA_B.md and the "Lessons" below. Every finding there is a mistake you must not repeat.**

It shares twonose's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and every kit (sets_garden = the twonose
FINAL garden; cast_rl_limb + cast_rl_bean + **cast_tn_hand (THE finger-level hand)** + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*,
props_*, body_*, lightfx_kit). Dropped from the copy (twonose-only): sets_hq / sets_stoa / sets_booth, body_tn, props_tn, cast_tn_chars,
ov_prompt / ov_timer / ov_photo. **READ-ONLY sources to copy from (under your own prefix `*_gh*`)**: src/videos/twonose FINAL (cast.ts: the
BEAN plan, the point, mixArmS, the FOLLOW sign + the loop; cast_tn_chars.ts: the map-reader + philosopher = the crew + painter starting
point; lightfx_place.ts GardenFx; fx.ts).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. The eye's sensor room and the brain studio are cosy cartoon ROOMS, never real anatomy.

**Every character is GENERIC.** THE SENSOR CREW = three little generic bean workers in coveralls + RED / GREEN / BLUE hard hats (colour is the
only code: no letters on them). THE PAINTER = a generic bean with a dark beret, a paint-smeared smock, a little moustache, a palette (no
likeness of any real painter, no famous painting). No real people, logos, brands, product names or platform UI: **the phone is a plain dark
generic slab, its screen plain WHITE + the dot**. The FOLLOW sign is a generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE: no other words anywhere): **YELLOW!**, **Zzz**, **I'M NOT REAL?!**, **FOLLOW**.
(Drawn "?" / "!" squiggles in fx shock puffs are allowed.)

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Ghost.tsx): CAP_Y per range (0-563 = IN THE BAND),
CAP_WORDS snaps the cut words onto the cuts, `CAP_ISSUES` stays empty, captions HIDDEN 250-457 (the silent stare), `strong` halo everywhere.
Cuts: **458, 563, 857, 893, 938, 985, 1039** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (1128 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation (EXCEPT in THE STARE), SFX on every impact, music never over the voice, no black frames,
no accidental hard cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird
body facts" ending STAY.**

## THE AFTERIMAGE MECHANIC (lead-owned in Ghost.tsx + story.ts; EVERYONE must understand it)
The viewer actually experiences it. Nothing may break it.
- **0-104 THE HOOK animates, already COLOUR-INVERTED** (Ghost.tsx: `filter: invert(1)` on the 3D layer). **Draw everything in NORMAL colours:
  the inversion is a post effect.** By **108 BEAN has SETTLED into THE STARE PORTRAIT** (hookAt.settle 86-108).
- **110-457 THE STARE: Ghost.tsx draws shot 1 FROZEN at frame STARE.f0 = 110** (layersAt -> `fr`; world.update(1, 110) every frame) =
  PIXEL-STATIC by construction (verified: stills 130 vs 440 at 1440x2560 differ by 0 above the caption band). Consequences for YOU:
  - **Frame 110 of shot 1 IS the stare image.** Whatever your module draws at f = 110 stays on screen for 11.5 s, inverted, and then appears
    to the viewer as a ghost on the white. It must be BEAN's best, cleanest, most SATURATED portrait: red + cream stripes, peach skin, brown
    hair, the red nose, a smooth warm gold sky (inverted: cyan stripes, blue skin, light-blue hair, a blue sky).
  - At f = 110: **no blink (blinkOK = 0 from 98), no mid-wobble line, no mote / particle / bird / butterfly in front of or around him, no fx
    card at all, no hard high-contrast clutter behind his head** (every edge becomes a ghost edge on the white). A calm closed smile, eyes
    wide open to the lens, head level, arms down (no tangle).
  - The fixation DOT (dark, 15 px final) is drawn by Ghost.tsx at **cast's `noseAt(1, 110/30, 0)` projected through camAt(1, 110)** (contract
    STARE_DOT = [720, 1280] = frame centre: C1stare looks straight at NOSE_L). **cast: noseAt MUST return the DRAWN nose tip;** keep the
    nose's specular highlight small (inverted, a big highlight becomes a dark blob that competes with the dot).
- **458 HARD CUT -> PURE #FFFFFF** + the watermark + the SAME dot + captions. Nothing else. The canvas stays mounted at alpha 0.
- **515-560 THE REVEAL:** the same frozen frame 110, NOT inverted, fades in very softly (stareAt.reveal) to confirm what they saw; the dot fades
  out 548-560. 563 HARD CUT.
- **THE CAPTION BAND:** a solid dark band from BAND_Y0 2196 px to the bottom fades in 88-104 (during the glide) and holds to 457; captions sit
  in it (outside the portrait). No countdown ring, no moving UI.
- **THE LOOP RIPPLE (1100-1124):** a `backdrop-filter: invert(1)` circle grows from WIPE.c [720, 1500] (his raised hands in the loop pose) with
  a soft 70 px feather + a thin bright ring; full inversion from 1124 = frame 0.
- **Contract exports (story.ts):** `STARE` {f0 110, dotIn, band, capOff, white 458, reveal, dotOut, end 563}, `stareAt(f)` {frozen, fr, dot, band,
  caps, white, reveal, layer3d}, `invertAt(f)` {k, full, c, r}, `WIPE`, `layersAt(f)`, `DOT_PX`, `BAND_Y0`, `STARE_DOT`. Ghost.tsx exports
  `stareDot()` (the dot's final px).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "Your eyes can see colours that aren't there." The viewer TRIES IT (THE
   STARE 106-457 + THE WHITE 458-563), and it climbs to ONE twist: **the BEAN you saw was never on your screen; your brain painted him.**
   Facts: /home/user/ghost-short/SCRIPT.md (Helmholtz 1867; Hering 1878; Hurvich & Jameson 1957; Zaidi et al. 2012). THE SCIENCE ON SCREEN:
   the BLUE sensor gets tired staring at BLUE; on WHITE the red + green channels win = YELLOW (red + green light = yellow).
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a STILL camera:
   - **"Stare" 106, "white" 475, "tired" 644, "quiet" 765, "yellow" 829, "screen" 959, "painted" 1000** all land on STILL cameras.
   - Glides are **>= 18 frames, eased, the subject in frame on EVERY frame: no whips.** No camera kick in shots 1 + 2.
   - 7 HARD CUTS: **458** THE WHITE, **563** "Your eyes have" THE SENSOR ROOM, **857** "Now the weird part" THE TURN, **893** "The BEAN you
     just saw" THE DEN, **938** "was never" THE MEME (in), **985** "Your brain painted" THE STUDIO (meme out), **1039** "Follow". No dissolves.
   - THE LOOP: 1128 flows into 0 (camera C8follow -> C1hook(TOTAL) == C1hook(0); the ripple; endAt(1129) == hookAt(0)).
3. **LIGHT:** low sun, long shadows, blue shade, haze in the explanation + turn shots.
   - THE GARDEN at golden hour (hook + stare + follow; the twonose gold, sun disc OFF: it must never sit behind the portrait).
   - THE SENSOR ROOM: a low warm sun slanting in UNDER the half-lowered EYELID SHUTTER of the round pupil window: long window shadows toward the
     camera, blue shade, a warm haze.
   - **THE TURN "Now the weird part" (857, HARD CUT, C4shutter STILL): THE EYELID SHUTTER SNAPS FULLY OPEN (858-864, bounce to 868) and a
     GOLDEN SUNBEAM FLOODS the room (LOOK_RAMPS eye -> flood 860-878). Cause (the shutter) + effect (the flood) in ONE frame.**
   - THE DEN at dusk: a warm table lamp (visible bulb) + the phone's white glow + a blue dusk window. THE MEME: the den + a cool ghostly fill.
   - THE STUDIO: a low sun through a round window + a hanging lamp (visible bulb), blue shade.
   - FOLLOW = exactly the hook's golden light.
4. **FACES:** one feeling per line. THE MEME appears ONLY at the peak.
   - **HARD CUT in at 938 ("was never on your screen"), out at 985 (HARD CUT, no fade, no double exposure).**
   - **BEAN DISCOVERS HE IS A HALLUCINATION:** cheerful at the cut -> he turns TRANSLUCENT from the feet up (942-952: the den's sofa + lamp read
     THROUGH him, a cool rim glow) -> lifts his see-through hands (948-956) -> HORRIFIED (953-958: jaw drops LONG, eyes huge, pupils tiny, hair
     straight up) -> the bubble **"I'M NOT REAL?!"** (958-964, held) -> on "screen" (959-967) his outline breaks into loose PAINT strokes and
     snaps back -> he pokes his own forearm and his finger goes THROUGH it (970-980).
   - **New:** do NOT reuse twonose's deadpan mugshot, ruler's swoon, eigengrau's head lid, swallow's sunglasses, nose's cross-eyes, onion's
     tear fountains, blind's hands-on-cheeks or finger's x-ray bones.

## Lessons (twonose QA + earlier, binding)
- **HAND POSES MUST NEVER READ AS AN OBSCENE GESTURE, IN ANY FRAME (blends included).** Twonose QA-A 1: the rub read as a raised middle finger
  at phone size. **No lone upright MIDDLE finger, ever.** The POINT (74) = index + thumb out, the other three curled; the crew's yawn stretch =
  both open hands; cheers = fists; the painter presents with an open palm, fingers together; the meme poke = INDEX. Curls blend per joint so
  the middle finger never leads. Check every hand pose AND every in-between at 0.4 scale.
- **Arms never tangle across the chest.** Both forearms always drawn, continuous from the sleeves (twonose QA-A 2: a sleeveless skin stick).
- **Faces never cropped in close-ups** (C1stare: the whole head + both ears + hair tuft inside, >= 60 px margin; C3blue; C6meme).
- **Frame 0 is a scroll-stopper:** BEAN BIG (~60 % of the frame height), CENTRED, FULLY IN FRAME (>= 80 px clear of every edge incl. both raised
  hands), shocked at his blue hands. Check frame 0 at 0.4 scale before reporting.
- **Slates / signs / bubbles never pop in over faces;** they appear only after the camera LANDS (twonose QA-A 3).
- **Signs have poles or handles** (the FOLLOW pill on a pole IN his fist; the YELLOW! light-box on two drop rods); **labels >= 6 % of the
  frame height, never blocked** (YELLOW!, Zzz, I'M NOT REAL?!, FOLLOW), **no stray letters beside stamped / lit words**.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 190-300 at 1440x2560: nothing readable or busy there.
- **No hard light-shaft lines** (every beam, flood, glow feathered). **No floating box sets** (every room closed, every exterior continues to
  the horizon). **Sets have VISIBLE light sources** (the sun in the pupil window, the den lamp bulb, the studio lamp + window).
- **Captions off faces and hands; the meme bubble beside his head, never over it.**
- **CUMULATIVE things only GROW:** the dials once dimmed / cranked, the YELLOW! sign once lit, the canvas strokes, the translucency.
- **THE LOOP is seamless (1128 -> 0)** and **1129 is PRIME**: no periodic idle gag can loop; every garden idle motion is still (amplitude 0) at
  both 0 and 1129. Blinks held open from 1094.
- No murky light (faces never grey), no near-lens fly-bys, no fx over eyes or mouths, every show condition a closed frame range, no coplanar
  faces (labels >= 1-2 cm off their boards), mirrored / instanced meshes with correct materials.

## Read first
- **Script / facts:** /home/user/ghost-short/SCRIPT.md. **Words:** /home/user/ghost-short/voice/words.json -> **words.ts** (generated by
  /home/user/lookmatch/ghost_base/genwords.py; 84 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`your2`..`your5`, `stare2`,
  `blue2`, `now2`, `colours2`, `see2`, `see3`, ...).
- **Timeline + contracts: src/videos/ghost/story.ts** (the header, BEAT (every gag frame), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, THE AFTERIMAGE
  CONTRACT, the state functions (frame ranges in their doc comments), the BODY + HAND CONTRACT, the contract points, GH_PAL (+ compat palettes),
  CAMS + KICKS + dofAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows; a key containing "|noshadow" casts none.
- **Ghost.tsx** (lead): the 3D layer (+ invert), the ripple, the band, the dot, captions, watermark.
- **One timeline:** hookAt (1; 2 reads the frozen pose) -> sensorAt (3; 4 reads its end state) -> turnAt (4) -> screenAt (5, 6) -> memeAt (6)
  -> paintAt (7) -> endAt (8) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures, a standing BEAN) with a detailed BUILD header. Read
  your headers: they are part of this brief. **The first-pass cameras are rough:** frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts GARDEND / EYED / DEND / STUDIOD)
**GARDEN = HOME (0,0,0)** (shots 1, 8; 2 reads 1's frozen frame). The twonose garden. BEAN_L (0,0,0), hedge HEDGE_Z -2.6; NOSE_L (0, 1.25, 0.02)
= the stare's nose tip (C1stare looks straight at it from z +1.55); HANDS_L (0, 1.0, 0.22) = his raised hands in frame 0. Camera space z > 0.3
in front of BEAN_L stays EMPTY.

**EYE (1000,0,0): THE SENSOR ROOM** (shots 3, 4). Back wall EYE_BACK_Z -2.6, walls +-EYE_HW 2.8, ceiling EYE_CEIL 3.6. THE PUPIL WINDOW WIN_L
(0, 2.0, -2.58), WIN_R 1.15; THE EYELID SHUTTER's bottom edge LID_Y0 2.35 (half down) -> LID_Y1 3.25 (open). Sun EYE_SUN_BEARING 270 (out
through the window), el 6. THE CREW soles RED_L (-0.95, 0, -0.55), GREEN_L (0, 0, -0.85), BLUE_L (0.95, 0, -0.55), CREW_SC 0.72; desks DESK_H
0.62; DIALS at dialOf(P) (DIAL_D 0.3). THE "YELLOW!" sign YELLOW_L (0, 2.95, -1.3), 1.5 x 0.5.

**DEN (2000,0,0): THE DEN** (shots 5, 6). Back wall -2.4, walls +-2.6, ceiling 2.7. COFFEE TABLE TABLE_L (0,0,0), top 0.42; THE PHONE screen
PHONE_L (0, 0.52, 0.02), 0.085 x 0.17; LAMP_L (1.55, 0, -1.6); BEAN in the meme DEN_BEAN_L (0.55, 0, 0.35).

**STUDIO (3000,0,0): THE STUDIO** (shot 7). Back wall -2.2, walls +-2.4, ceiling 3.0. THE CANVAS CANVAS_L (-0.35, 1.3, -0.4), 0.72 x 0.9; the
last stroke at paintTip() = canvasPt(NOSE_UV); THE PAINTER PAINTER_L (0.5, 0, -0.15), PAINTER_SC 0.9.

**THE BODY + HAND CONTRACT (story.ts, metres):** the twonose BEAN unchanged (BEAN_H 1.56, head centre 1.28, R 0.22, SHOULDER_Y 1.02, UPPER_M
0.26, FOREARM_M 0.24, HAND_M 0.135, PALM_M 0.067, MID_M 0.068, FING_M 0.062, FING_W 0.021, NOSE_D 0.085).

## Shot table
| id | frames | look | place | cut in | camera (story CAMS, first pass) |
|---|---|---|---|---|---|
| 1 HOOK + STARE | 0-458 | gold (INVERTED) | home | (THE LOOP) | C1hook STILL 0-86 -> glide 86-104 -> **C1stare STILL 104-458 (FROZEN 110-457)** |
| 2 WHITE | 458-563 | (white) / gold | (none) | HARD | no live camera: pure white 458-514; shot 1 frozen (C1stare) fading in 515-560, NOT inverted |
| 3 SENSORS | 563-857 | eye | eye | HARD | C3crew STILL 563-614 -> glide -> **C3blue STILL 632-772** -> glide -> **C3win STILL 790-857** |
| 4 TURN | 857-893 | eye -> flood (860-878) | eye | HARD | **C4shutter STILL** (the whole window + shutter + crew + floor) |
| 5 SCREEN | 893-938 | den | den | HARD | C5room STILL 893-906 -> glide -> C5screen STILL 926-938 |
| 6 MEME | 938-985 | meme | den | HARD | **C6meme STILL** (BEAN + raised hands + the bubble; the room behind him) |
| 7 PAINTED | 985-1039 | studio | studio | HARD | **C7studio STILL** (painter + whole canvas + window + lamp) |
| 8 FOLLOW | 1039-1129 | gold | home | HARD | C8follow STILL -> glide to C1hook 1098-1129 (+ the ripple 1100-1124) |

What happens in each shot (voice in quotes):
1. **HOOK + STARE** — "Your eyes can see colours that aren't there. Try it. Stare at the dot on BEAN's nose... and don't look away. Keep staring."
   - Frame 0: BEAN big, centred, INVERTED, both hands up in front of his chest staring at his BLUE hands, SHOCKED ("why am I blue?!").
   - "colours" (24-32) the hands flip palms -> backs; a cheek pat (34-42); looks UP at the lens, baffled (44-52).
   - **"Try it." (74): THE POINT at the viewer (70-78, overshoot 76: index + thumb, TOP layer), cheeky grin; held to 86.**
   - 86-108: the glide to C1stare + he SETTLES into THE STARE PORTRAIT; the band fades in (88-104); **the dot (112-118)**. 110-457 FROZEN.
2. **WHITE** — "Now look at the white! See him? In his real colours?" Pure white + the dot (458); the real-colour portrait 515-560.
3. **SENSORS** — "Your eyes have colour sensors... and they get tired. Stare at blue long enough... and your blue sensors go quiet... so you see the
   opposite: yellow."
   - The crew at their desks; the dials light R / G / B (591, 596, 601) + salutes. **"tired" (644): the BLUE worker YAWNS (640-662).**
   - "Stare at blue": the window floods BLUE (682-690); **THE BLUE BLAST** on him (686-726): braces, hat tilted, sweat, needle pinned.
   - **"quiet" (765): he slumps ASLEEP (758-770), dial dark, "Zzz" (766+), snoring.**
   - "so you see the opposite": the window turns WHITE (785-792); RED + GREEN crank up together (795-815); **"yellow" (829): the "YELLOW!"
     light-box SLAMS on (827-833)**; the two cheer (832-850); blue snores on.
4. **TURN** — "Now the weird part." **The eyelid shutter SNAPS open (858-864) + THE FLOOD (860-878)**; the crew squint + shield (864+); blue jolts
   awake (868).
5. **SCREEN** — "The BEAN you just saw..." The den; the phone shows plain WHITE + the dot; the push-in (906-926) until the white fills the frame.
6. **MEME** — "was never on your screen." (rule 4).
7. **PAINTED** — "Your brain painted him." The painter's LAST STROKE lands on "painted" (1000: the red nose dab on the canvas of BEAN in real
   colours); proud step back (1002-1010); presents it, open palm (1010-1020); smug nod (1022).
8. **FOLLOW** — "Follow for more weird body facts." The FOLLOW sign IN his left fist beside him (1039-1051); thumbs-up (1049-1090); THE LOOP: the
   sign STRAIGHT DOWN (1086-1096), hands up to frame 0's pose (1096-1108), looks at them (1098-1106), **the inversion ripples out from his hands
   (1100-1124)**, the SHOCK lands (1110-1120) = frame 0.

## Beat list (frame per key word; story.ts BEAT / WF)
your 0 · eyes 8 · colours 25 · there 47 · **try 74** · it 83 · **stare 106** · dot 120 · nose 144 · away 188 · staring 219 · [silent stare 250-457] ·
**CUT 458 now** · **white 475** · see 495 · him 502 · in 515 · real 525 · colours 533 · **CUT 563 your** · sensors 593 · **tired 644** · stare 682 ·
blue 694 · sensors 748 · **quiet 765** · so 789 · opposite 807 · **yellow 829** · **CUT 857 now** · weird 866 · part 874 · **CUT 893 the** · bean 899 ·
saw 917 · **CUT 938 was** · never 945 · **screen 959** · **CUT 985 your** · brain 991 · **painted 1000** · him 1010 · **CUT 1039 follow** · facts 1082
(ends 1096).

Caption word gaps (CAP_Y may change ONLY inside these): 60-74, 89-106, 158-170, 200-212, 234-458, 487-495, 509-515, 549-563, 612-629, 659-682,
722-730, 780-789, 823-829, 845-857, 885-893, 930-938, 973-985, 1017-1039.

## Key reads (at phone size; check in the named cameras)
- **Frame 0 (C1hook):** BEAN ~60 % of the frame height, centred, fully in frame, both raised hands >= 80 px from the edges; blue hands + the
  shock read instantly.
- **C1stare (frame 110 = THE STARE):** head + shoulders, the head ~40-45 % of the frame height, the whole head inside (>= 60 px margin), the
  shoulders ending above BAND_Y0; the nose tip under the dot (within 20 px of STARE_DOT); calm warm sky behind; nothing else.
- **C3blue:** the blue worker's yawn, the blast and the sleep all read big; the window's blue glow edge in frame; "Zzz" >= 6 %.
- **C3win:** "YELLOW!" >= 6 %, the two cheering workers + the sleeping blue one, the white window.
- **C4shutter:** the shutter + the window + the flood landing on the floor + the crew, in ONE frame.
- **C5screen:** the white screen fills ~70 % of the frame width; plain white + the dot; the slab edges crisp.
- **C6meme:** BEAN's head + raised see-through hands + "I'M NOT REAL?!" (>= 6 %) in frame; the sofa / lamp readable THROUGH him.
- **C7studio:** the canvas reads as BEAN in real colours at phone size; the brush tip ON the nose at 1000.
- **C8follow:** FOLLOW >= 6 %, IN his hand, beside him.

## Contract exports (code against these names; the lead merges)
- **story.ts:** FPS, TOTAL (1129), MIX_SAMPLES (1806400), BEAT, SHOTS, CUTS, XFADE (none), LOOK_RAMPS, SUN_FROM, shotAt, inHook, inGarden (=
  inRoom), inPlace; places HOME/GARDEN, EYE, DEN, STUDIO; helpers keys, along3, polyLen3, beat2, pair, loopF, popAt, smooth, glide, clamp01;
  **THE AFTERIMAGE: STARE, stareAt, invertAt, WIPE, layersAt, DOT_PX, BAND_Y0, STARE_DOT**; state: **hookAt, sensorAt, turnAt, screenAt, memeAt,
  paintAt, endAt**; the body + hand contract; contract points (NOSE_L, HANDS_L, WIN_*, LID_*, RED_L / GREEN_L / BLUE_L, CREW_SC, DESK_H, DIAL_D,
  dialOf, YELLOW_*, TABLE_*, PHONE_*, LAMP_L, DEN_BEAN_L, ST_*, CANVAS_*, NOSE_UV, canvasPt, PAINTER_L, PAINTER_SC), beanSoles, crewAt, paintTip;
  GH_PAL (+ compat palettes); camAt, CAMS, RIDE (empty), PORTAL_SPANS (empty), dofAt.
- **Ghost.tsx (lead):** GhostShort, GHOST_FRAMES, stareDot(), CAP_ISSUES.
- **sets.ts / sets_layout.ts (a):** Sets, GARDEND, EYED, DEND, STUDIOD, worldSun, rigAt (+ duskAt (always 0), inWatermark, blocksSunset (none)
  for sets_garden).
- **looks.ts (a):** looks gold / eye / flood / den / meme / studio; LookDef, LOOKS, sunTravel, sunKeyOf, SUN_BEARING, SUN_EL.
- **lightfx.ts (a):** LightFx, FK / fkAt (sunGlow, motes, haze, beam, flood, lamps, screen, ghost); lightfx_place: GardenFx, EyeFx, DenFx, StudioFx.
- **body.ts (b):** `windowAt` -> {C, r, blue, white, flood, shutterY, on}, `dialAt(id, t, who)` -> {C, d, lit, needle, knob}, `yellowAt` -> {C,
  w, h, on}, `phoneAt` -> {C, w, h, on}, `Body`. **props.ts (b):** `canvasAt` -> {C, w, h, done, on}, `Props`.
- **cast.ts (c):** castAt, Who ("bean" | "R" | "G" | "B" | "painter"), BEAN_SC, beanAt, crewAt, CREW_SC, painterAt, PAINTER_SC, headAt, mouthAt,
  **noseAt (the DOT reads it)**, handAt, headScr, signAt. **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally): the dot ON cast's noseAt(1, 110/30); a crew
  hand ON dialAt(who).knob while cranking (795-815); the brush tip ON paintTip() at 1000 (the dab appears there: props); the FOLLOW sign IN his
  left fist; the bubble's tail at mouthAt(6).

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `gold` | 1, 2 (frozen), 8 | the twonose golden garden; sky re-tuned WARM top to bottom (it inverts to blue); **sun disc OFF**; THE STARE saturated + clean |
| `eye` | 3, 4 (to 860) | the low sun out through the pupil window (bearing 270, el 6) slanting under the half shutter: long shadows, blue shade, warm haze |
| `flood` | 4 (from 860-878) | the shutter up: a full golden flood, lit way up, shade lifted gold |
| `den` | 5 | dusk: the lamp key, the phone's white glow (lightfx), blue shade |
| `meme` | 6 | the den + a cool ghostly fill (his translucency reads), punchy |
| `studio` | 7 | a low sun through the round window + the hanging lamp, blue shade |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/gh_<name>/videos/ghost/` (with videos/bridge and videos/common). The merge base is
/home/user/lookmatch/ghost_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Ghost.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/ghost, src/videos/twonose or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | gh_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_garden** (inherited), **sets_eye**, **sets_den**, **sets_studio** (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_gdtex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut, sets_tnmat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | gh_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl, props_hand), `ov_*.tsx` (none yet; add only if needed) |
| c CAST + FX | gh_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_nb, cast_kit, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, ... + your new cast_gh_*), `fx.ts`, `fx_*.ts` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/ghost) | `story.ts`, `world.ts`, `Ghost.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox gh_sets)
State you read: sensorAt (blueWin, whiteWin, yellow), turnAt (shutter, flood), screenAt, LOOK_RAMPS, the contract points. sets_eye / sets_den /
sets_studio / lightfx / lightfx_place carry BUILD headers: follow them.
- **THE GARDEN (sets_garden.ts, inherited):** **THE STARE BACKGROUND (C1stare, frame 110) is your #1 job:** behind his head + shoulders only a
  smooth, saturated warm gold sky + the hedge top (the first-pass still shows a busy speckled magenta = inverted lawn/flower texture behind his
  shoulders: replace with something calm and smooth there: raise the hedge line or calm that band). No sun disc, no bird, no tree crown, no
  roof, no cloud edge crossing his head. Frame 0 (C1hook): a calm hedge + sky behind his head. Background life (the robin etc.): OFF in shot 1
  (or provably still at 0 and frozen at 110) and still at both 0 and 1129 (1129 is PRIME).
- **THE SENSOR ROOM (sets_eye.ts):** a closed cosy control room: peach-pink rounded walls, wood floor, rug; the round PUPIL WINDOW with its chunky
  iris-ring frame + glass + the OUTSIDE (gold sky, far hills, the low SUN = the visible source); the eyelid-shutter housing; three chunky desks
  with red / green / blue stripes; the YELLOW! frame on two drop rods; pipes, a clock, wall lamps (visible bulbs).
- **THE DEN (sets_den.ts):** dusk wallpaper, a plump sofa (readable THROUGH translucent BEAN in C6meme), a blue dusk window, the TABLE LAMP (a
  visible bulb under a shade), a rug, the coffee table, the phone stand + slab (no logo, no UI), crisp at C5screen.
- **THE STUDIO (sets_studio.ts):** a brain attic: warm plaster, wood floor with paint drips, a pink brain-fold ceiling (cute), a ROUND WINDOW
  with a low sun, a hanging lamp, paint pots + brush jars, blank canvases (NO pictures, NO text), the EASEL.
- **LIGHTFX** (NOINK, additive, feathered: **no hard lines**): GardenFx (port twonose; NOTHING in front of BEAN in C1stare), EyeFx (the slanted
  beam under the shutter, THE BLUE BLAST, the white window glow, the YELLOW! glow pool, THE FLOOD 860-878), DenFx (lamp + phone glow; never over
  the screen in C5screen), StudioFx (window beam + lamp). Guards: faces, dial faces, YELLOW!, the phone screen, the canvas, FOLLOW, the bubble,
  the watermark corner.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox gh_interior)
See the body.ts + props.ts headers. Musts:
- **THE PUPIL WINDOW's view** (sun -> BLUE 682-690 -> WHITE 785-792; blazing in the flood) + **THE EYELID SHUTTER** roller blind with lashes
  (half down; SNAPS up 858-864 with an overshoot + bounce, the roller spins).
- **THE DIALS:** three big analogue dials (no numbers, no words): light R/G/B (591-605); BLUE pinned by the blast (686-726) then DARK (760-776);
  RED + GREEN crank to max (795-815). Export the knob points.
- **THE "YELLOW!" LIGHT-BOX:** unlit until 827, SLAMS on bright yellow at 829 (spelled exactly, >= 6 % in C3win, no strobe), held.
- **THE PHONE SCREEN:** plain pure white + the small dark dot, crisp at C5screen; nothing else.
- **THE CANVAS (props):** a painterly BEAN head + shoulders in REAL colours (the stare pose); the red nose dab lands at paintTip() on "painted"
  (1000); only grows. The palette table + brush jars.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox gh_cast)
See the cast.ts + fx.ts headers. Expressions land 0-3 frames before their word. Musts:
- **BEAN = the twonose BEAN** (cast_rl_bean rlBean + rlHead + cast_tn_hand + cast_rl_limb; IDENTICAL in every shot; draw NORMAL colours: the
  inversion is Ghost.tsx's).
  - **Frame 0:** BIG, centred, hands up staring at them, SHOCKED; the flip, the cheek pat, the baffled look up; **THE POINT (74)**.
  - **THE STARE PORTRAIT at frame 110** (settle 86-108): arms down, no blink, no wobble, eyes wide open to the lens, calm closed smile, small nose
    highlight, **noseAt = the drawn nose tip**. **No fx in shot 1 after 104.**
  - **THE MEME** (memeAt): translucent sweep, see-through hands, horror, the paint-stroke outline beat, the poke-through.
  - **FOLLOW + THE LOOP:** the sign IN his left fist on its pole, the thumbs-up, the sign straight down, the hands up, the look, the shock =
    frame 0 at 1129.
- **THE SENSOR CREW** (generic hard-hat beans; start from twonose cast_tn_chars): salutes, BLUE's yawn (both arms up), brace, sleep (head on folded
  arms), jolt; RED + GREEN crank (hands ON dialAt().knob) + cheer; all squint + shield in the flood.
- **THE PAINTER** (generic beret bean): the last stroke (brush tip ON paintTip() at 1000), proud, presents with an open palm, smug nod.
- **FX** (fx.ts header): hook shock lines + point speed lines (NONE after 104 in shot 1), dial dings, yawn lines, BLUE BLAST streaks, "Zzz",
  crank arcs, YELLOW! sparks (beside, never over the word) + confetti, flood motes, jolt lines, **the bubble "I'M NOT REAL?!"**, ghost shimmer,
  paint flecks, the poke ring, the paint dab, FOLLOW sparkle; from 1096 only what frame 0 has.

**cam (lead, second wave):** story.ts CAMS + KICKS + WIPE.c, and Ghost.tsx CAP_Y after the merge: frame 0, C1stare (+ the dot on the drawn nose),
C3blue, C3win, C4shutter, C5screen, C6meme, C7studio, C8follow + THE LOOP glide + the ripple origin.

## AUDIO (sound agent; audio = /home/user/ghost-short/audio/mix.wav, muxed by out/runghost.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/twonose-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into **/home/user/ghost-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles, OS or
  notification sounds (the "ping" at 458 is an own synthesized bell tone, not a phone notification sound).
- Retarget build.py to FPS 30, **TOTAL 1129, DUR 37.6333 s, N = 1806400 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N == 1806400`.
- Voice = ../voice/voice.wav (36.63 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT the *_raw files**; the 7.0 s silent stare pause
  is already in it (after "staring.", ~239-449). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1806400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1806400).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: colours
that aren't there, try it, stare, dot, nose, don't look away, keep staring, now look at the white, see him, real colours, colour sensors, tired,
blue, quiet, opposite, yellow, now the weird part, never on your screen, painted, follow.

**Cuts and the loop:** cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 458, 563, 857, 893, 938, 985, 1039, 1129]) EXCEPT that
the stare drone must not click: it ends on the 458 cut under the ping. **THE LOOP:** the last 0.3 s flows into frame 0's sound: frame 0 has
the garden bed + the theme's pickup + a "wah?!" shock sting tail; the loop's ripple shimmer (1100-1124) + the shock sting (1110-1120) land
straight into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: A HYPNOTIC MAGIC TRICK.** Two motifs (own compositions):
1. **THE TRANCE:** a warm, steady, hypnotic drone (a soft detuned pad on one chord + a slow, NON-pulsing low hum) with soft clock "tik"s =
   THE STARE. It must feel calm and steady: no swells, no risers, no sudden hits, no rhythmic pumping.
2. **A curious, playful "optical illusion" theme** (pizzicato + a soft glassy celesta / vibraphone lead + a light muted bass, own melody) in the
   garden + the sensor room (a busy little "control room" groove: soft clicks, a dial-whirr texture) and the studio (a jaunty accordion-ish
   reed variant for the painter); it returns, cheeky, for FOLLOW.

Sound worlds: the garden (synth birdsong (seeded), a breeze, summer insects; **birdsong OFF in the stare**); the sensor room (room tone, dial
hums, little relay clicks, the low sun's warm air tone); the den (a quiet room tone, a ticking wall clock, the lamp's faint buzz); the meme
(a dead hush + a ghostly theremin-ish own wobble); the studio (brush swishes, a creaky floor, a far bird outside the window).

**THE STARE (106-457) IS THE TRANCE:**
- 106-250 (voice "Stare at the dot... Keep staring."): the theme fades out under "Stare" (106-120); the drone fades in (104-130); a soft
  tiny "tik" as the dot appears (116); clock tiks every 15 frames from 130.
- **250-457 (the silent pause): ONLY the drone (~ -36 LUFS short-term, perfectly steady) + soft clock tiks every 15 frames. No melody, no
  birds, no risers, no sudden sounds, no swell toward the end.**
- **458: a bright, clean "PING"** (an own bell / glass tone, bright but not harsh, -6 dB under the loudest hit) exactly on the cut; the drone
  stops dead under it; then a soft airy shimmer bed through the white (458-563, very quiet) so "Now look at the white!" sits clear.
- 515-560: a warm gentle "reveal" chord swell (soft, under the voice: "In his real colours?").

| frame | cue |
|---|---|
| 0-104 | the garden bed + the illusion theme (already sounding at 0 for the loop); **a "wah?!" shock sting + a rubbery "doink" at 0 (the loop tail lands into it)**; a hand-flip "fwip" (24-32); a cheek "pat" (38); a baffled "hm?" woodwind blip (48); **the POINT: a cheeky "boop" pluck + a little swish (74)** |
| 86-130 | the settle: a soft descending "whooo" glide (86-104); the theme fades out under "Stare" (106-120); THE TRANCE drone fades in (104-130); the dot "tik" (116) |
| 130-457 | **THE TRANCE: steady drone + clock tiks every 15 frames; NOTHING else** |
| **458** | **HARD CUT: the bright PING**; the drone stops; the quiet white shimmer bed (458-563); 515-560 the warm reveal chord |
| **563** | HARD CUT THE SENSOR ROOM: room tone + the control-room groove; the dials light: three ascending "bip-bip-bip" (591, 596, 601) + salute "tok"s; **the YAWN: a long comic slide-whistle-ish own yawn "hwaaaaah" (640-662)** |
| 682-730 | **THE BLUE BLAST: a big swelling cool "VWOOOM" wash (686-726) + a pinned-needle buzz; sweat "plip"s** |
| 730-789 | the needle drop "doo-woop" (758); **"quiet": a soft thump onto the desk + the snore loop "hnnk-shoo" (from 765, slow, comedic, low)**; the dial power-down "wmmm" (760-776) |
| 789-857 | the window turns white: a soft airy "fff" (785-792); **the crank: two ratchets cranking up together, rising (795-815)**; **"yellow" (829): a big bright "BWAMP" + light-box "CLUNK-hum" + a sparkle**; cheers + a tiny confetti pop (832-850); the snore continues softly |
| **857** | HARD CUT THE TURN: **the shutter: a roller-blind "RRRIP-CLACK" (858-864) + a spin rattle + a bounce "boing" (866)**; **THE FLOOD: a warm golden choir-like swell (860-878)**; squint "ow" blips (866); the jolt "snrk!?" (868) |
| **893** | HARD CUT THE DEN: a hush, the den room tone + a ticking clock + the lamp buzz; the push-in: a slow soft "whoosh" (906-926) |
| **938** | **HARD CUT THE MEME: a dead hush; a ghostly theremin-ish wobble rises as he turns see-through (942-952); a glassy "shiiing" on the hands (950); the HORROR: a comic "AAAH" brass stab (own) + a cartoon scream-whistle (955-960); the bubble "pop" (960); a wet-paint "splotch-shlup" on "screen" (961-966); the poke: a "fwoop" passing through (974)**; CUT DEAD at 985 |
| **985** | HARD CUT THE STUDIO: the jaunty reed variant; brush swish (993-1000); **"painted": a tiny satisfying "plip" + a "ta-da" sting (1000)**; proud step "tok" (1004); a smug "mm-hm" pluck (1022) |
| **1039** | HARD CUT FOLLOW: the theme's warm reprise; the FOLLOW sign "bloop" + sparkle (1041-1051); thumbs-up "ting" (1052); THE LOOP: the sign "swoosh" down (1086-1096), a hand "fwip" (1100), **the ripple: a rising glassy inverting shimmer (1100-1124)**, the shock sting (1110-1120) = **frame 0's sound** (phase-continuous) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts.
- **THE STARE is FROZEN by Ghost.tsx (110-457).** Your module's job there is ONE perfect frame (110) and a smooth hook (0-110) that SETTLES into it
  by 108 (no motion left at 108-110, or the frozen frame catches a mid-motion pose).
- **THE LOOP 1128 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 1128 + 1 == frame 0.
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props BOTH read story; never offset one locally.
- **Characters fully in frame on the key words:** BEAN on "colours" + "try"; the portrait on "stare"; the blue worker on "tired" + "quiet"; the
  sign on "yellow"; the shutter on "weird"; the phone on "saw"; the meme on "never" / "screen"; the canvas + brush on "painted"; FOLLOW on "follow".
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Merge static geometry; instance repeats; textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.gh.json 2>&1 | grep "sandboxes/gh_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/gh_<name>/index.tsx COMP=GhostShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/ghost/<name>/x_ <frames> 0.4`
  - Inversion: to see the hook / stare in NORMAL colours for checking, look at frame 540 (the reveal: the frozen stare, normal) or 1060
    (FOLLOW); THE STARE's frozen frame is 110 (any frame 110-457 shows it inverted).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"700":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place; for THE STARE key it "110"). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook + stare: 0, 16, 28, 38, 48, 76, 86, 96, 104, 110, 130 (vs 440: identical)
  - white: 458, 475, 520, 540, 562
  - sensors: 563, 595, 605, 620, 644, 652, 690, 710, 740, 765, 775, 790, 800, 815, 829, 840, 856
  - turn: 857, 860, 864, 868, 875, 892
  - screen: 893, 906, 916, 926, 937
  - meme: 938, 944, 950, 956, 960, 964, 972, 976, 984
  - painted: 985, 995, 1000, 1006, 1015, 1025, 1038
  - follow: 1039, 1045, 1051, 1060, 1086, 1092, 1100, 1108, 1116, 1124, 1128 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
