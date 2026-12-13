# "Face Glow" (ULTRAWEAK PHOTON EMISSION: YOUR FACE IS GLOWING): build brief (shared by all agents)

Comp **GlowShort** (src/videos/glow, Glow.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 723 frames = 24.1 s**,
mix **exactly 1156800 samples @ 48 kHz**. Voice /home/user/glow-short/voice/{voice.wav, words.json} (23.09 s, 68 words, the 0.8 s pause
already in it before "Now"; IGNORE voice_raw / words_raw). Output /home/user/glow-short/face_glow_2k.mp4 via **out/runglow.sh** (chunks
out/chunks_glow, seams on the cuts 0 / 86 / 207 / 420 / 634 / 723). Script + sources: /home/user/glow-short/SCRIPT.md.

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.**

## THE CHANNEL UPDATE (third use, after "Home Smell" + "Foot Six")
1. **HOOK TEXT (lead-owned, DONE, wired in Glow.tsx exactly like six): "YOUR FACE / IS GLOWING"** ("GLOWING" yellow), TWO lines,
   `HOOK_SIZE 150`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (a punch-in scale, never a fade-in), "GLOWING" punches on 18, gone by
   **HOOK_OUT 70** (the cheek push starts 68). Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .28**.
   **Everyone: nothing important under it 0-70**: BEAN's hair top below **HOOK_CLEAR_Y .31** in C1hook. No face, glow aura, sun disc, lamp
   or bright window edge behind the letters (the CLOCK's top edge currently peeks under the right end of "GLOWING": cam pass / sets fix it).
   Captions are off 0-28 (CAP_OFF), because the hook already says "Your face is glowing".
2. **LENGTH 24.1 s**, 5 shots, 4 hard cuts, a gag on every key word. The pause (389-443) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; the six QA lessons are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.**
- **There is NO pointing in this short.** If a beat ever needs one: a clear INDEX, the THUMB visible, the other three fingers CURLED.
- Every hand is OPEN (surprised palms, wonder palms, the shrug, the wave), a GRIP (the magnifier handle, the blind's pull ring, the wall
  switch, the shutter bulb, the furnace lever, a food item in BOTH hands, the FOLLOW pole) or a FIST. Blend poses PER JOINT, all four fingers
  together (never a frame with one finger out). safeTurn whenever a hand passes edge-on.
- **Nothing lewd or phallic.**
  - **No long rounded skin-coloured shapes at hip level; no hands at the crotch or lap.** BEAN's resting hands hang OUT at his sides.
  - **No baguette, no shovel handle at the hips:** the workers carry ROUND food (apple, round roll, cheese wedge, pear) at CHEST height; the
    lever is pulled from ABOVE.
  - **No stretched forearms:** clamp every IK reach; the projected forearm >= 0.7 x the upper arm (six QA A2). If a contract point is out of
    reach, TELL THE LEAD (the lead moves it).
  - **No tube-, worm-, tadpole- or sperm-like fx.** The PHOTONS are ROUND DOTS, sparkles and little 4-point stars (never comets, tails or
    streaks); the glow is a soft ROUND aura; the moth's body is a round fluff ball.
- **Arms never tangle across the chest.** Each hand stays on its own side; moves go out through the sides. Re-solve targets; never mix
  far-apart arm solutions (six QA B13).
- **Faces are never cropped in close-ups** (the cheek push, THE MEME, every glide).

## THE FACT (everyone must understand it)
1. The body really emits light: **ultraweak photon emission**, ~**1000x** too dim for the eye, made by metabolism (free radicals as cells
   burn food). Kobayashi, Kikuchi & Okamura imaged it in **total darkness** with an ultra-sensitive cooled CCD camera (PLoS ONE 2009).
2. **THE TWIST:** it follows a daily rhythm, **brightest ~4 pm** (lowest ~10 am), and the **face, the CHEEKS most**, glows more than the body.

How we show it:
- **THE GLOW (glowAt):** a soft warm ROUND aura on BEAN's face (fx) + rosy cheeks (cast). Dim enough at dusk to read as a glow; FAINT in the
  dark (the eye can't see it: the point); BRIGHT at 4 pm; the cheeks become little lit BULBS on "cheeks" 585.
- **THE CELL (shot 2):** a cosy furnace room inside a cheek cell: food rides a conveyor into a round potbelly furnace; a lever PULL ->
  the ROAR on "light" 119 -> round PHOTON sparkles puff out of the chimney. "cells" 165: the portholes show every neighbouring cell puffing too.
- **TOO WEAK (shot 3):** BEAN squints into his mirror through a big magnifying glass; THE GLOW-O-METER's needle is stuck near the bottom far
  under the "EYE" line; "×1000" grows between them on "thousand" 232.
- **THE PROOF (shot 3):** the glide reveals a SCIENTIST with a giant boxy camera on a tripod; he pulls the blackout blind, CLICKS the
  lights off on "darkness" 347; "camera" 374: CLICK + flash, and the camera's back screen shows BEAN's face in glowing FALSE COLOUR.
- **THE TURN (443):** the wall clock spins forward to 4:00 (DING), the blackout blind SNAPS UP by itself, the 4 pm sun floods in.
- **4 PM + THE CHEEKS (shot 4):** the clock's "4 PM" pulses on "four" 533 as his glow brightens; "cheeks" 585: the cheek bulbs + THE MEME.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact in line one ("Your face is glowing right now."), "Not a joke." (deadpan), one explanation (the cell furnace),
   why we can't see it, the proof, ONE twist (4 pm brightest -> the cheeks glow the most), the follow line.
2. **CAMERA:** few cuts (4 hard cuts). Travel, LAND, then the key word on a STILL camera:
   - **glowing 18, light 119, cells 165, thousand 232, darkness 347, camera 374, four 533, cheeks 585.**
   - Glides are >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Bedroom "dusk":** the last low pink-gold sun (345 / 5) through the window on BEAN's LEFT (screen-right): a warm FEATHERED strip across
     him + the floor, long shadows toward the lens, blue shade, haze + motes, the warm bedside lamp + the fairy lights. DIM enough for the aura.
   - **Cell "cell":** the furnace fire (flicker; the ROAR flush at 119), a hanging bulb, the low sun through two round portholes (265 / 8):
     feathered beams + haze, soft violet-blue shade.
   - **LIGHTS OUT 343-352 (dusk -> dark) with a VISIBLE cause:** the scientist pulls the blackout blind down (336-343) and flips the wall
     switch (CLICK 347): the lamp + fairy lights die. "dark" = deep moonlit blue-black that still READS (never pure black, never muddy).
   - **THE TURN 466-490 (dark -> afternoon) with a VISIBLE cause:** the clock hits 4:00 (DING 466), the blind snaps up (466-474) and the low
     gold 4 pm sun (345 / 12) floods in. Cause + effect in ONE frame (C4turn). FOLLOW = the hook's "dusk" (THE LOOP).
   - All bedroom shots freeze their sun from shot 1's view (story SUN_FROM 3, 4, 5 -> 1): one world bearing, no swings at the cuts.
4. **FACES:** one feeling per line. **THE MEME only at 577-633: "THE PROUD NIGHTLIGHT"** (new; story header + memeAt):
   - Cheeks puffed + lit like two round BULBS (spring on 585), chin up, eyes CLOSED, a smug pursed little smile ("I am a lamp").
   - A fluffy round MOTH flutters in (590-618) and LANDS on his LEFT cheek bulb (618).
   - ONE EYE (the moth side) pops open (612-620) and stares DEAD at the lens; the other stays shut; a second moth circles in (622-633).
   - NOT cross-eyed (nose), NOT a side-eye (six), NOT a two-eyed deadpan (twonose). Head ~40 % of the frame height (C4meme).

## Lessons (six QA, binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4 scale: the surprised palms (0-34, 694-723), the wonder palms (29-50,
  482-578), the magnifier grip (207-300), the scientist's wave, ring reach + pull, switch flip, bulb squeeze (316-380), WORKER A's lifts
  (86-207), WORKER B's lever (100-150), the FOLLOW sign (636-646) and the settle back (694-716).
- **No 1-frame pops / flips.** Never switch a layer or branch mid-motion. Pop-ins scale from 0 (the gauge, the "×1000", the sign). The
  POOF (690-696) shrinks the WHOLE sign uniformly inside puffs (six QA C17: "OLLOW"). The false-colour image develops over 9 frames.
- **No stretched or tangled limbs.** Clamp every IK reach (the scientist to the ring + switch; BEAN's magnifier arm).
- **Hands sit ON their grip points**: `blindAt.ring`, `switchAt.C`, `leverAt.grip`, story `foodAt` (WORKER A, both hands), the magnifier
  handle, the sign pole. The gripping hand draws IN FRONT of what it grips. Everyone reads the same story / body points; never offset locally.
- **Faces never cropped, including during glides.** Land characters well inside the frame.
- **Gags must READ at phone size:** the "×1000" label >= 6 % in C3mirror; the false-colour screen >= 10 % in C3dark; the clock BIG in
  C4clock (4:00 + "4 PM" readable); the cheek bulbs + the moth (>= 5 % of the frame width) in C4meme; the photons visible as a sparkling
  stream against the dome / sky in C2furnace + C2wide.
- **Frame 0 is a scroll-stopper.** BEAN BIG, centred, WHOLE, below the hook text, his face softly GLOWING in the dim dusk room, SURPRISED
  (brows up, eyes wide, small "o" mouth), both open palms raised beside his face OUT at his sides, eyes on the lens. Motion from frame 1
  (the aura shimmer + breathing: cyc).
- **Labels and signs appear only after the camera LANDS** (the gauge pops 222 after the 207 cut; FOLLOW after 634), >= 6 % of the frame
  height, never over a face, spelled exactly as in fx.ts's text list. Signs have poles (the gauge stands on a pole; FOLLOW on its pole).
- **The watermark corner stays CLEAR on EVERY frame, including glides:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermarkOf`). No
  window glare, sun disc, poster, fairy light, porthole, photon or chimney there.
- **Lighting rules:** no hard light-shaft lines (the strip, the flood, the porthole beams are FEATHERED); no floating box sets (the bedroom +
  the cell are closed); every set has a VISIBLE light source (window + sun + lamp + fairy lights; furnace + bulb + portholes; "dark": the
  camera's screen + its REC lamp + a faint line of light round the blind).
- **No dark disc / halo round heads** (the aura only ADDS light). **No haze veil over a face, the label, the screen, the clock or the sign.**
- **The camera never passes through anything** (the mirror, the gauge, the tripod, the scientist, the furnace, the chimney).
- **Long holds need secondary life:** the aura shimmer, the fairy-light twinkle, the furnace flicker, the belt, the photons, breathing,
  the moth's wings.
- **Eyes look at their subject.** BEAN: the lens, his palms, the mirror, the scientist, the screen, the clock. Workers: the food / lever.
- **THE LOOP is seamless (722 -> 0).** 723 = 9 x 80.33: periodic motion uses `cyc(f)` / `cycSin(f)` (LOOP_N 9, GLOW_P 80.33) or is still at
  0 and 723. `pair()` is never used in frame 0. The settle back lands ON frame 0's pose, pump and glow.

## Read first
- **Words:** /home/user/glow-short/voice/words.json -> **words.ts** (generated by src/videos/glow/genwords.py).
  - Exports W / WE (s) and WF / WEF (frames). Repeats are suffixed: `your2..your6`, `a2/3`, `it2`, `in2/3`, `now2`, `face2`, `the2/3`,
    `weird2`, `body2`. The last word "facts." ends at frame 688.
- **Timeline + contracts: src/videos/glow/story.ts.** Key everything off it. NEVER hard-code seconds. It holds:
  - the header (CHANNEL UPDATE, RULES, SAFETY, the meme spec, the cast)
  - BEAT (a commented beat per word), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM
  - the state functions (frame ranges in their doc comments)
  - the contract points per place, GL_PAL (+ compat palettes), CAMS / KICKS / dofAt
- **world.ts / Glow.tsx (lead):** the same pipeline as six. Glow.tsx draws the 3D layer, the hook text, captions (CAP_Y) and the
  watermark; props `noHook` / `noCaptions` / `noWatermark` switch those overlays off for stills.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. Read your headers: they are part of this brief.
  **The first-pass cameras are rough** (C2furnace is too close, C3dark has the scientist + tripod too near the lens): frame your work
  against the CONTRACT points; the lead's cam pass reframes.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| HOME (the bedroom) | (0,0,0) | 1, 3, 4, 5 | room x -2.4..1.35, z -1.6..4.4, ceiling 2.6; BEAN STANDING at BEAN_L (0,0,0) facing +z (his RIGHT = -x = screen-left); **the WINDOW in the x1 wall** WIN_C (1.35,1.4,-.55) 1.0 x 1.2 + **the BLACKOUT BLIND** (BLIND_TOP, BLIND_X, RING_Z, RING_DROP .3: `blindAt`); **the WALL SWITCH** SWITCH_L (1.33,1.18,.42); the BED BED_L (-1.45,0,-.55) 1.05 x 2.0 h .5; the NIGHTSTAND + LAMP LAMP_L (-.72,0,-1.3) h .55 / shade 0.95; FAIRY_Y 1.85 on the back wall; **the CHEVAL MIRROR** MIRROR_L (-.66,0,.5), glass MIRROR_C y 1.12, .55 x 1.3, yaw .75 (`mirrorReflect`); **the GLOW-O-METER** GAUGE_L (.5,0,.55), board GAUGE_C y 1.22, .3 x .85; **the SCIENTIST** SCI_L (.95,0,.1); **the SUPER CAMERA** RIG_L (.5,0,.8), lens RIG_LENS, back screen SCREEN_C (.56,1.3,.93) .46 x .34 yaw -.32; **the WALL CLOCK** CLOCK_C (.72,1.78,-1.57) r .3; MOTH_LAND (cheek offset); sun dusk 345 / 5, afternoon 345 / 12 |
| CELL (the furnace room) | (1000,0,0) | 2 | a round chamber x -3..3, z -2.2..5.4, domed ceiling 3.6; **THE FURNACE** FURNACE_L (0,0,-.7) r .5 h 1.25, mouth FURNACE_MOUTH, **CHIMNEY_TOP** (0,3.85,-.7); **THE CONVEYOR** BELT_A (-1.7,.62,-.05) -> BELT_B (-.42,.62,-.2) (`foodAt`, ITEM_GAP .42); **THE LEVER** LEVER_L (.75,.55,-.45) len .55 (`leverAt`); CRATE_L (-2.05,0,.25); WORKER_A_L (-1.55,0,.42), WORKER_B_L (1.05,0,-.1), WORKER_SC .72; **PORTHOLES** PORT_C (+-1.6,1.95,-2.2) d 1.0; NEIGHBOURS (4 domes behind); CELL_BULB; sun 265 / 8 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-86 | home / dusk | **C1hook STILL 0-68** -> push -> **C1cheek 86** | THE HOOK under the hook text: BEAN surprised, palms up beside his face, the soft glow aura (swell on "glowing" 18); "right now" 29-50 he looks down at his glowing palms (wonder); **"Not a joke" 52: the DEADPAN** (hands down, flat face, slow blink 63); the push toward his glowing cheek 68-86 (face whole) |
| 2 | 86-207 | cell / cell | **C2furnace STILL 86-128** -> glide -> **C2wide STILL 150-207** | HARD CUT (match cut: cheek glow -> furnace mouth) into THE CELL: the belt carries food into the furnace, WORKER A loads, WORKER B PULLS the lever 106-118; **"light" 119: THE ROAR + the PHOTON burst out of the chimney**; the crew cheers; the apple drops in 141 ("burning"); glide back + up; **"cells" 165: the portholes show every neighbour cell puffing photons** |
| 3 | 207-420 | home / dusk -> **dark 343-352** | **C3mirror STILL 207-300** -> glide -> **C3dark STILL 334-420** | HARD CUT: BEAN at the cheval mirror, squinting through the MAGNIFIER (his eye huge), his reflection in the glass; THE GLOW-O-METER pops 222-230, **"thousand" 232: the "×1000" arrow label**; "too weak" 255+: deflate; gauge away 290-300; the glide REVEALS THE SCIENTIST + the super camera (startle 308, wave 316-326); the blind pulled 336-343, **"darkness" 347: CLICK, lights out**; goggles down 362, the bulb up; **"camera" 374: CLICK + flash; the screen develops BEAN's false-colour face 375-384**; peek 378, "cheese" 384+; hold to the cut in the pause |
| 4 | 420-634 | home / dark -> **afternoon 466-490** | **C4turn STILL 420-492** -> glide -> **C4clock STILL 516-556** -> push -> **C4meme STILL 578-634** | HARD CUT in the pause: dark wide; **THE TURN 443: the clock spins to 4:00 (DING 466), the blind SNAPS UP, the 4 pm sun floods in**; squint 468-480, awe 482-516; **"four" 533: the clock + "4 PM" pulse, his glow brightens (533-560)**, proud palms; push in; **THE MEME 577-633: the cheek BULBS on "cheeks" 585, the moth lands 618, one eye opens 612-620** |
| 5 | 634-723 | home / dusk (SUN_FROM 5:1) | **C5follow STILL 634-690** -> glide -> **C1hook STILL 714-723** | HARD CUT FOLLOW: the sign up in his LEFT hand (636-646), high beside his head; the glow; wink on "facts" 673; **POOF 690-696**; settle back into the hook pose 694-716 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
- **Shot 1:** your 0, face 7, is 15, **glowing 18**, right 29, now 35, **not 52**, a 58, joke 61 (ends 74)
- **Shot 2 (HARD CUT 86):** your 86, body 92, gives 99, off 106, real 111, **light 119**, from 134, burning 141, food 151, in 158, your 161,
  **cells 165** (ends 180)
- **Shot 3 (HARD CUT 207):** your 207, eyes 214, are 220, just 223, a 229, **thousand 232**, times 244, too 253, weak 259, to 265, see 269,
  it 275 | scientists 304, filmed 320, it 329, in 333, total 337, **darkness 347**, with 358, a 363, super 365, **camera 374** (ends 389)
- **[PAUSE 389-443; HARD CUT 420]** **now 443**, the 450, weird 453, part 460 | your 492, face 499, glows 506, brightest 517, at 529,
  **four 533**, in 538, the 541, afternoon 544 (ends 563) | and 577, your 581, **cheeks 585**, glow 595, the 601, most 604 (ends 617)
- **Shot 5 (HARD CUT 634):** **follow 634**, for 644, more 648, weird 655, body 665, **facts 673** (ends 688), then the loop 688-723.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** the hook crisp; BEAN whole BELOW it (hair below .31), big + centred; the glow aura readable as a glow in the dim room;
  surprised; both palms fully in frame; the window + dusk strip screen-right; motion from frame 1.
- **68-86:** the push keeps his face whole; the cheek glow grows toward the cut (match cut into the furnace mouth).
- **119 (C2furnace):** the lever down, the ROAR, the photon burst out of the chimney top (round dots + stars), both workers + their faces in
  frame, the food on the belt.
- **165 (C2wide):** the whole room + both portholes with the neighbours' puffing chimneys.
- **232 (C3mirror):** the magnified eye funny; the gauge whole, the needle low, the EYE line high, "×1000" >= 6 %, not covered.
- **334-420 (C3dark):** BEAN whole; the scientist + the tripod camera NOT too close to the lens; the blind + the switch; the CLICK 347; the
  room dark but readable; the false-colour face on the screen >= 10 %, glowing.
- **443-490 (C4turn):** the clock spin, the blind snap AND the flood in one frame; BEAN whole; no hard shaft edge.
- **533 (C4clock):** 4:00 + "4 PM" readable; BEAN's brightening face in frame.
- **585-633 (C4meme):** head ~40 %, the cheek bulbs bright, the moth landing on the screen-right cheek (not covering the open eye), the
  one-eye stare.
- **634-690 (C5follow):** FOLLOW whole, >= 6 %, never across his face; the wink at 673.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead).**
  - Basics: FPS, TOTAL, MIX_SAMPLES, V3, HOME, CELL, HOOK_*, PAUSE, CAP_OFF, LOOP_N, GLOW_P (RING_P compat).
  - Timeline: BEAT, SHOTS, XFADE, CUTS, LOOK_RAMPS, SUN_FROM, shotAt / shotStart / inHook / inPlace / inHome / layersAt.
  - Helpers: cyc / cycSin / keys / popAt / wob / spring / grow / along3 / pair / hash2.
  - State functions:
    - **hookAt** {surprise, wonder, deadpan, blink, pump, swell}
    - **glowAt(id,t)** {face, cheeks, pulse, bright, swell} (THE GLOW contract: cast cheeks, fx aura, lightfx spill, body screen)
    - **cellAt** {belt, loadPh, lever, roar, fire, puff, cheer, neighbours}, **foodAt(id,t,k)** {kind, u, P}, ITEM_GAP, FOOD_KINDS
    - **mirrorAt** {lean, glass, squint, gauge, times, deflate, startle}
    - **lightsOutAt(id,t)** {blind, spin, sw, lamp, dark, click} (LIGHTS OUT + the snap: body blind / switch / lamp, lightfx, looks)
    - **superCamAt** {reveal, pull, flip, goggles, bulb, click, screen, cheese, peek}
    - **turnAt** {hour, ding, squint, awe, flood}, **fourAt** {clockPulse, proud}
    - **memeAt** {puff, bliss, eyeOpen, meme}, **mothAt(id,t,0|1)** {C, flap, on, landed, yaw}
    - **endAt** {sign, grin, wink, poof, host, pump, surprise}
  - Soles: beanSoles, scientistSoles, workerSoles(id,t,"A"|"B"); mirrorReflect(p).
  - Every ROOM_* / WIN_* / BLIND_* / RING_* / SWITCH_L / BED_* / LAMP_* / NIGHTSTAND_H / FAIRY_Y / MIRROR_* / GAUGE_* / SCI_* / RIG_* /
    SCREEN_* / CLOCK_* / MOTH_LAND / CL_* / FURNACE_* / CHIMNEY_TOP / BELT_* / LEVER_* / CRATE_L / WORKER_* / PORT_* / NEIGHBOURS / CELL_BULB
    / *_SUN_* constant.
  - The BEAN body consts, **GL_PAL** (+ compat palettes incl. SX_PAL), camAt / dofAt / CAMS / RIDE / KICKS.
- **common/HookText.tsx (lead):** HookText (+ `wordGap`), hookTextState.
- **sets.ts (a):** Sets, ROOMD, CELLD, worldSun, rigAt. sets_layout: inWatermarkOf, inWatermark (home shots 1, 3, 4, 5), duskAt.
- **looks.ts (a):** LOOKS (dusk, dark, afternoon, cell), LookDef, SunKey, SUN_BEARING / SUN_EL, sunTravel, sunKeyOf.
- **lightfx.ts (a):** LightFx, fkAt, FK {winGlow, motes, haze, strip, flood, lamp, fairy, spill, fire, ports, bulb}.
- **body.ts (b):** Body, **blindAt(id,t)** {down, bar, ring, spin, C}, **switchAt** {C, on}, **clockAt** {C, hour, hourAng, minAng, ding,
  pulse, pm}, **mirrorGlassAt** {C, yaw, w, h}, **gaugeAt** {pop, C, needle, eye, times, label}, **camRigAt** {lens, screen, yaw, on, glow,
  flash}, **furnaceAt** {mouth, fire, roar, chimney}, **leverAt** {ang, grip}.
- **props.ts (b):** Props (bed, nightstand + lamp, fairy lights, rug, dressing; crate). **props_glphoton.ts (b):** Photons.
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "scientist" | "workerA" | "workerB" | "moth"), safeTurn, headAt, noseAt, eyesAt,
  **cheekAt(id,t,"R"|"L")**, handAt, headScr, **signAt**.
- **cast_gl_chars.ts (c):** glChars, glCharHead.
- **fx.ts (c):** fxAt (aura, cheek-bulb glints, sparkles, click, flash, ding, roar, poof). Its header holds the exhaustive text list: the hook
  lines, "×1000", "4 PM" + the clock numerals 12 / 3 / 4 / 6 / 9, "FOLLOW". No other text anywhere.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| dusk | 1, 3 to 343, 5 | the last low pink-gold sun through the window on screen-right (345 / 5): a warm feathered strip across BEAN + long shadows toward the lens; blue shade; the bedside lamp + fairy lights on; haze + motes; dim enough for the aura; FOLLOW == the hook (THE LOOP) |
| dark | 3 from 343-352, 4 to 466 | the blind down + the lights off: deep moonlit blue-black that still reads (cool fill, crisp ink), BEAN's faint glow, the camera's screen the brightest thing; a thin dim line of light round the blind |
| afternoon | 4 from 466 (ramp 466-490) | the blind up: the low gold 4 pm sun (345 / 12) floods the room, long shadows toward the lens, warm haze (no milky veil: six QA B12), blue shade in the corners; the cheek bulbs still pop |
| cell | 2 | the furnace fire (flicker, the ROAR flush 119), the hanging bulb, the low sun through the portholes (265 / 8) = feathered backlight + haze, soft violet-blue shade |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/gl_<name>/videos/glow/` (with videos/bridge and videos/common; entry
`src/sandboxes/gl_<name>/index.tsx`). The merge base is **/home/user/lookmatch/glow_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_gl*` / `lightfx_gl*`, `body_gl*` / `props_gl*` / `ov_*`,
  `cast_gl*` / `fx_gl*`).
- Do NOT edit story.ts, world.ts, Glow.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/glow, src/videos/six or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | gl_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_room** (bedroom), **sets_cell** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, sets_mat, sets_paint, ... + new sets_gl*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays (incl. THE PHOTONS) | gl_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (**props_glphoton** + new props_gl*), `ov_*.tsx` |
| c CAST + FX | gl_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_kit, cast_nb, ..., **cast_gl_chars** (placeholder) + new cast_gl*), `fx.ts`, `fx_*.ts` (+ new fx_gl*) |
| lead | (src/videos/glow) | `story.ts`, `world.ts`, `Glow.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox gl_sets)
The sets_room / sets_cell / lightfx_place headers are the spec.
- **THE BEDROOM:** closed and cosy: lilac walls with a star / cloud pattern (no words), skirting, honey floor, a cornice, posters + frames
  WITHOUT text, a bookshelf with toys, a dresser. **The WINDOW opening in the x1 wall** with frame + sill and a garden + rooftops + the low
  dusk sun outside (never in the watermark corner). Body owns the blind, switch, clock, mirror, gauge, rig; props own the bed / lamp / fairy.
- **THE CELL:** a round, rosy-peach furnace room (quilted membrane-cushion walls: cute, never anatomical), a ribbed DOME with an open roof
  hatch for the chimney, two brass-rimmed round PORTHOLES with the low sun + the NEIGHBOUR cells (domes + chimneys) outside, pipes + dials,
  the bulb's cord + socket.
- **Lightfx:** dusk strip + motes + lamp pool + fairy halos + the face-glow spill; LIGHTS OUT (follow lightsOutAt.blind / lamp); **the 4 pm
  FLOOD 466-490 (feathered, follows the blind's snap)**; the cell's fire pool + ROAR flush + porthole beams + bulb.
- Tune the 4 looks to RULE 3 (faces warm + clean; "dark" readable; the aura must read in "dusk"). Check the watermark corner in every
  camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox gl_interior)
The body.ts / props.ts / props_glphoton.ts headers are the spec.
- **THE BLACKOUT BLIND + ring** (copy six's Blind from src/videos/six/body_sx.ts): rolled up; pulled down 336-343; SNAPS UP 466-474 + spin.
- **THE WALL SWITCH** (flips on 347). **THE WALL CLOCK** (12 ticks, numerals 12 / 3 / 4 / 6 / 9, hands from turnAt.hour, THE SPIN 443-466,
  DING, the "4 PM" window lit from 466, pulsing on 533).
- **THE CHEVAL MIRROR** (frame + semi-transparent silver glass over the cast's reflection card).
- **THE GLOW-O-METER** on its pole (pop 222-230, the EYE line + icon, the low needle, the "×1000" arrow label on 232, away 290-300).
- **THE SUPER CAMERA** on its tripod + **the FALSE-COLOUR SCREEN** (develops 375-384; purple -> yellow -> white-hot cheeks; >= 10 %).
- **THE FURNACE** (potbelly, glowing mouth, chimney through the roof hatch), **THE CONVEYOR + THE FOOD** (story foodAt; ROUND food only),
  **THE LEVER** (leverAt).
- **Props:** the bed + quilt + plush, the nightstand + **THE LAMP** (off on 347), **THE FAIRY LIGHTS** (round bulbs, twinkle on cyc, off on
  347), rug + toys; the cell's food crate + dressing.
- **THE PHOTONS (props_glphoton):** round dots + 4-point stars out of the chimney: a burst on 119, steady puffs; the neighbours' puffs
  150+. Never streaks / tails / tubes. Nothing in the watermark corner.

### c. CAST + FX (sandbox gl_cast)
The cast.ts / cast_gl_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (the smell standing BEAN; grey socks). **Frame 0 == 723** (hookAt at 0 / endAt at 723).
  - The surprised palms (hair below HOOK_CLEAR_Y 0-70, the palms inside the frame), wonder, the DEADPAN + blink.
  - The cheek tint / BULBS from glowAt.cheeks (on the head card); `cheekAt` for fx + the moth.
  - The mirror: the MAGNIFIER in his right fist (huge eye), squint, deflate; his MIRRORED reflection card at `mirrorReflect`.
  - The startle, the dark, the flash freeze, peek, "cheese".
  - The squint in the flood, awe, the proud palms at 4 pm.
  - **THE MEME** (big and bold; one eye open; the moth on the screen-right cheek).
  - The FOLLOW sign (left hand, high), the poof, the settle back.
- **THE SCIENTIST** (wave; left hand ON blindAt.ring -> pull -> ON switchAt.C -> flip; goggles; the bulb squeeze on 374).
- **THE WORKERS** (A: load cycle with ROUND food in both hands at chest height on foodAt; B: fists ON leverAt.grip, pull 106-118, cheer).
- **THE MOTHS** (round fluffy, flap on mothAt.flap; moth 0 lands on cheekAt "L" at 618; moth 1 orbits).
- **FX:** the glow AURA (round, additive, loop-safe shimmer, faint in the dark), cheek-bulb glints, sparkles, the click star, the camera
  flash, the clock DING stars, the ROAR flash + embers (dots), the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN big + whole below a two-line hook, the clock clear of the letters, the palms in frame.
- **C1cheek:** the push lands with the face whole for the match cut.
- **C2furnace / C2wide:** the furnace + chimney top + both workers + the belt (first pass is far too close); the portholes in C2wide.
- **C3mirror:** BEAN + mirror + the gauge whole, the scientist out of frame. **C3dark:** the reveal; the tripod + scientist not too near.
- **C4turn:** the clock, the blind and the flood in one frame. **C4clock:** the clock BIG. **C4meme:** head ~40 %, room for the moth.
- The C1hook <-> C5follow loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/glow-short/audio/mix.wav, muxed by out/runglow.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/six-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/glow-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand / TV / studio
  jingles, no OS or notification sounds, no real camera-brand shutter sounds. ORIGINAL melody + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 723, DUR 24.1 s, N = 1156800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1156800` and `abs(DUR - 24.1) < 1e-3`
  - **CUTS = [0, 86, 207, 420, 634, 723]**; cues keyed off this brief, story.ts BEAT, and cyc 80.33 (GLOW_P = 723 / 9)
- Voice = ../voice/voice.wav (23.09 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("camera." ends 389, "Now" 443). Words come from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1156800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1156800).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit. Its peak is in the first 40 ms: a tight
kick, a bright glassy "shimmer-stab" transient (a sparkly bell cluster) and a tiny riser tail, over 0-8 frames. It is ALSO the loop
landing: the settle back (694-716) builds into it.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- your face is glowing, right now, not a joke
- real light, burning food, cells
- a thousand times too weak, total darkness, super camera
- now the weird part, four in the afternoon, cheeks glow the most, follow

**Cuts and the loop:**
- Gate everything at the hard cuts with a 3-4 ms gate.
- **THE LOOP:** the last 0.3 s flows into frame 0's sound. Frame 0 = THE HIT + the bedroom dusk bed (soft room tone, a far bird, a faint
  clock tick) + the theme's downbeat + THE GLOW HUM already sounding. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "A COSY MAGICAL NIGHTLIGHT + A LITTLE STEAM-PUNK FURNACE IN YOUR CHEEK".** Motifs (own compositions):
1. **THE GLOW HUM (the signature):** a soft, warm, magical hum (a detuned sine / glass-harmonica pad with a slow shimmer, cyc-locked to
   GLOW_P 80.33, a tiny sparkle twinkle on its peak) whenever BEAN glows; it SWELLS on "glowing" 18, thins to a whisper in the dark (the eye
   can't see it), blooms on "four" 533 (glowAt.bright) and becomes TWO bright little bulb "pings" + a warm buzz on "cheeks" 585.
2. **A curious, twinkly theme** (music-box / celesta lead, soft plucked bass, brushed light groove, a glassy marimba counter-line).
   - In the cell it becomes a chugging little STEAM-WORKS march (low brass-ish synth, a woodblock chug in time with the belt, a tiny anvil
     clink).
   - Lights out: the theme drops to a held low suspense note + a single music-box line, sparse.
   - After the turn: a bright golden "sun-up" bloom; a proud warm reprise for 4 pm; THE MEME gets its own tiny gag cue; the warm proud
     reprise for FOLLOW.

Sound worlds:
- the bedroom at dusk: room tone, a far bird, a faint clock tick, the fairy lights' tiny shimmer
- the cell: a warm furnace crackle + roar, the conveyor's rattle + roller squeak, steam hisses, distant chimney puffs from the neighbours
- the dark: near-silence, a low cool room tone, the camera's soft electronic whine
- the 4 pm flood: outdoor air + birds, warm

**THE PAUSE (389-443) IS NEAR-SILENT.** The camera's screen hums softly; a tiny "beep" as the image finishes developing (~386). The HARD CUT
420 into the dark wide: a cool room tone + the clock tick, slow. No melody. Then **443: THE CLOCK SPIN**: a fast accelerating RATCHET
whirr (clock-spin ratchets, rising pitch, 443-466) -> **the DING on 4:00 (466)** -> the blind's snap-up rattle + roller "brrrrrt" (466-474)
-> the sun "whoomph" (a warm swelling pad + a bright chord bloom) + birds. The theme kicks back in, under "the weird part".

| frame | cue |
|---|---|
| **0-17** | **THE HIT on frame 0** + the theme downbeat (already sounding for the loop); the dusk bed; **THE GLOW HUM** (cyc-locked) |
| **18-28** | **"glowing" 18: the glow hum SWELLS + a sparkle chime cluster** (the hook word punch) |
| 29-51 | "right now": a soft rising "ooh" pad (no voice) as he looks at his palms; a tiny twinkle |
| **52-85** | **"Not a joke" 52: THE DEADPAN: the music cuts to a dry beat of silence** + a single low "bonk" (comic deadpan) and a slow-blink "tink" (63); then the push to his cheek (68-86): a rising whoosh + the hum swelling into the cut |
| **86-118** | HARD CUT THE CELL: the steam-works march starts; the furnace crackle + the belt's rattle + roller squeak; WORKER A's little food "plonks" on the belt; WORKER B's lever: a creaky ratchet pull 106-118 |
| **119-140** | **"light" 119: THE FURNACE WHOOSH: a big warm roar-whoosh + a bright sparkle burst (the photons) + a chimney "puff-puff"**; the crew's tiny cheer (two-note toy-horn, no voice) 121-140 |
| 141-164 | "burning food" 141: the apple drops in: a "plop" + a fiery flare "fwoosh"; the glide back: a soft whoosh |
| **165-206** | **"cells" 165: a widening chord + the neighbours' distant chimney puffs** (soft sparkle pops, panned left / right) |
| **207-252** | HARD CUT THE MIRROR: the dusk bed + the hum (quieter); the magnifier "glint" (210); BEAN's squint creak (a comic stretched-rubber squeak); THE GAUGE pops 222-230 (a springy "boing-up"); **"thousand" 232: the "×1000" arrow: a rising slide-whistle-like synth zip up + a "ding"** |
| 253-299 | "too weak": a deflating slide-down "pwoo" (255-275), the needle's tiny twitch ticks; the gauge shrinks away (290-300: a reverse "boing") |
| **300-346** | the glide reveal: a "da-dum?" two-note question sting on the startle (308); the scientist's wave: a light pizz; **the blackout blind pulled 336-343: a fabric zip-rattle down** |
| **347** | **"darkness": the LAMP-OFF CLICK (a chunky switch click) + the lamp + fairy lights' power-down "fwmm" + the hum drops to a whisper; the music drops out to a held low suspense tone** |
| 348-373 | the dark: near-silence, the low cool tone, a music-box line (sparse); goggles down 362 (a rubbery "snap"); the bulb raised: the camera's power-up whine rising |
| **374-389** | **"camera" 374: THE CAMERA SHUTTER (a big chunky mechanical shutter "ka-CHUNK" + a flash "fzzt" whine-pop)**; the screen develops 375-384: a rising electronic shimmer + a tiny "beep" (~386); "cheese": a squeaky comic grin "eek" |
| **389-442** | **THE PAUSE (see above)**: the screen hum; HARD CUT 420: the dark wide, the slow clock tick |
| **443-490** | **THE TURN: the clock-spin RATCHETS 443-466 (accelerating) -> the DING 466 -> the blind's snap-up rattle + roller spin -> the sun "whoomph" + birds; the theme back**; the squint (468-480: a bright shimmer) |
| 491-532 | the awe: a warm rising pad; the glide to the clock: a soft whoosh; a gentle tick-tock |
| **533-576** | **"four" 533: the clock "chime" (two warm bell notes) + THE GLOW HUM BLOOMS** (glowAt.bright 533-560); the proud reprise; the push-in 556-578: a soft whoosh |
| **577-633** | **THE MEME: "THE PROUD NIGHTLIGHT": "cheeks" 585: two bright bulb "PING-PING"s + a warm electric buzz; the puff: a little cheek-inflate squeak (581-588); a smug soft "mmm" synth chord; THE MOTH FLUTTER (590-618: a soft papery wing flutter, panned from screen-right in); the landing "tik" (618); the ONE EYE pops open (612-620): a single deadpan "boop" + the music stops dead; the second moth's flutter circles (622-633)** |
| **634** | HARD CUT FOLLOW: the warm proud reprise + the dusk bed + the hum; the sign "bloop" + sparkle (636-646); **a wink "tink" (673)** |
| **688-722** | **the POOF (690-696: two soft "pff" puffs)**; the settle back into the hook pose (694-716: a rising whoosh + the theme's pickup) building into frame 0's HIT (THE LOOP) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (86, 207, 420, 634).
- **THE PAUSE (389-443):** shot 3 holds the dark room + the screen on a still camera to 420; then C4turn's dark wide holds still; only
  breathing, the screen glow and the clock's second hand move until 443.
- **THE LOOP 722 -> 0:** every module draws as a function of the global frame (hookAt / endAt / glowAt). Frame 722 + 1 == frame 0.
  Periodic motion uses cyc() (LOOP_N 9 cycles of GLOW_P 80.33 frames).
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). BEAN stays below the hook text 0-70.
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character, the label, the screen or the sign. No dark
  disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:**
  - No z-fighting. Transparent effects on NOINK.
  - Deterministic: pure functions of (id, t); seeded randomness only (the photons, the flicker).
  - frustumCulled = false on big or animated meshes.
  - Textures <= 2048; canvases redraw only when their content changes (the false-colour screen: redraw per development step only).
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.gl.json 2>&1 | grep "sandboxes/gl_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/gl_<name>/index.tsx COMP=GlowShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/glow/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-70 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 10, 18, 24, 29, 40, 52, 63, 70, 78, 85
  - cell: 86, 95, 106, 112, 118, 119, 122, 130, 141, 150, 165, 180, 206
  - mirror: 207, 212, 222, 226, 230, 232, 238, 255, 270, 290, 300
  - super camera: 308, 316, 320, 334, 338, 343, 346, 347, 350, 362, 368, 374, 376, 380, 384, 400, 419
  - turn: 420, 443, 450, 460, 466, 468, 472, 476, 482, 490, 500
  - 4 pm: 516, 533, 540, 556, 566, 578
  - meme: 581, 585, 590, 600, 612, 618, 622, 630, 633
  - follow: 634, 636, 642, 646, 660, 673, 690, 693, 696, 704, 714, 722 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
