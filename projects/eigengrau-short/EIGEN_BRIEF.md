# "Own Grey" (eigengrau: when you close your eyes you don't see black, and black needs light): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 38.93 s (TOTAL **1168 frames @ 30 fps** = `EIGENGRAU_FRAMES`; voice 37.91 s, last word
"facts." ends at frame 1134, plus a ~1 s loop tail), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Trapdoor Throat" (src/videos/swallow, brief /home/user/lookmatch/SWALLOW_BRIEF.md). **READ THE QA:
/home/user/lookmatch/SWALLOW_QA_A.md + SWALLOW_QA_B.md. Every finding there is a mistake you must not repeat.** The "Lessons" list below is
the short version.

It shares swallow's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN, and kits. These were copied in from
swallow's FINAL versions (story-free kits; read them, extend them under your own prefix):
- sets_kit / sets_tex / sets_btex / sets_wtex / sets_ftex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph / sets_cut
- lightfx_kit / body_kit / body_mat / body_tex / body_art / body_glyph / body_swkit / props_tex / props_draw / props_sw
- cast_kit / cast_bean / **cast_nb** / **cast_bsb** (yaw turn, followSign) / **cast_p3** (REAL 3D arms) / **cast_hmb** (balloon cheeks,
  red face) / **cast_hmini** (little beans) / cast_hmx / cast_hb / cast_yawn / cast_crew / cast_ptr / cast_fgb / cast_body / cast_folk /
  cast_officer / cast_editor / cast_wt / **cast_swb** (reachArm, the cheek)
- fx_draw / fx_pop / fx_cards / fx_nose / **fx_port** (drawIris: BEAN's eye) / fx_cam / fx_wt / fx_nc

**Copy in** whatever else fits from these READ-ONLY sources, under your own prefix (`*_eg*.ts`):
- **swallow** FINAL: cast.ts (windowed cards, THE REAL 3D POINT: pointK / armPlan / pushArm / pointTipAt, the curtain reach, the follow
  sign), sets_nursery.ts (THE WINDOW + CURTAINS on curtainAt + the slit + the sun beyond), lightfx_place.ts NurseryFx (THE TURN's shaft
  growing with the curtains + motes + guards), body_swair.ts (THE INSTANCED CROWD: the model for the light catchers), fx.ts.
- **floaters** FINAL: the portal into BEAN's eye (cast: the eye drawn EXACTLY on the portal face, noBlink near it; fx EYEPORT card; sets: the
  IRIS gate seen from inside). **chili / hangry**: Brain HQ rooms, monitors, sirens.

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly: inside the eye is a cosy cartoon STADIUM + a cosy Brain HQ, never real anatomy, nothing gross (the peak's open head
is a clean cartoon lid: no brain matter). Every character is GENERIC (the scientist too: no likeness of any real scientist). **No real
people, no likenesses, no real logos, brands, product names or platform UI.** That covers the paint-chip stand + chips (generic), the
paint can (no brand), the plain black tee (no print), the hourglass, the monitor (no OS UI), and the FOLLOW sign as a generic pink pill with
a drawn "+". ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.** On-screen text,
spelled exactly: **CLOSE +**, **COVER**, **BLACK**, **GREY**, **EIGENGRAU**, **= OWN GREY**, **LIGHT!**, **POP!**, **SHIRT IN SUN**,
**BLACKER!**, **TOTAL DARKNESS**, **FOLLOW**.

Watermark + captions are ON (common/Watermark.tsx and common/Captions.tsx, wired in Eigengrau.tsx):
- CAP_Y sets the caption height per frame range. CAP_WORDS snaps every word that starts within 1.5 frames of ANY boundary (a hard cut or a
  CAP_Y switch) onto that boundary, and trims the hang of the word before it only when its spoken end is at or before the boundary.
- `CAP_ISSUES` must stay empty (it is now). Cuts: **48, 86, 744, 983, 1081**; one extra CAP_Y switch at **226** (the portal, in a gap).
  `capStrong` (the dark halo) 0-1081.

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), 2-8 s build-up,
8-20 s escalation (unexpected visual jokes), a final payoff, a SEAMLESS LOOP (1167 flows into 0), perfect character consistency,
anticipation / impact / follow-through on every action, deliberate comic pauses (no constant jitter), show-don't-explain, BACKGROUND GAGS,
secondary animation everywhere, SFX on every impact, music never over the voice, no black frames / freezes / accidental cuts, all text
spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.**

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "When you close your eyes... you don't see black."
   - **THE TEST (the viral read, shot 3):** the viewer closes + covers their eyes during the pause already in the voice (**160-197**,
     after "cover them."). It's grey.
   - The cause: the eye makes its own light: a light catcher (rod) is flipped by body heat, "Pop!", the brain thinks "light!": eigengrau =
     "own grey".
   - ONE twist: **to see real black you need light**: a black shirt in the sun looks blacker than total darkness: black only exists next
     to light.
   - Facts: /home/user/eigengrau-short/SCRIPT.md. In the cartoon: rods = "light catchers" (tiny beans with catcher MITTS in a stadium =
     the retina), thermal isomerisation = a BACKFLIP from body heat, the optic nerve = "the cable", the visual brain = BRAIN HQ.
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a still camera: **"grey" 205, "Pop!" 535, "light!" 594, "eigengrau" 665,
   "blacker" 917** all land on STILL cameras. Glides are **>= 18 frames and eased, the subject in frame on EVERY frame: no whips.**
   - 5 HARD CUTS: **48** "you don't see black" (the push onto his clamped palms 30-48 lands in the EYELID VIEW), **86** "Try it." (back
     in the bedroom), **744** "Now" (THE TURN), **983** "Black only exists" (THE PEAK), **1081** "Follow".
   - **THE PORTAL (212-250):** the push into BEAN's screen-right EYE (story EYEP_L) dissolves (230-242) into **THE PUPIL GATE** (the giant
     iris ring at the stadium's front, story GATE_L) at the SAME screen spot + size, then flies on through the pupil hole (RIDE4a 250-268).
     **Never a flat single-colour portal frame** (swallow QA): both faces are fully painted irises.
   - **THE RIDE (548-590):** the spark zips up the optic cable; the camera follows it to BRAIN HQ (RIDE4b). The spark stays in frame.
   - 1 SEAMLESS change (**870** turn -> shirt) + THE LOOP (1167 flows into 0).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - THE BEDROOM AT DUSK: blackout curtains shut (navy, a thin gold slit), cool BLUE shade, **ONE low warm bedside lamp**.
   - THE EYELID VIEW: a soft fuzzy charcoal GREY (NOT black), warm pink lid rims.
   - THE RETINA STADIUM: dark violet-blue, lit ONLY by a LOW warm glow through the pupil gate behind the camera: long rod shadows running
     away from the lens, blue shade, faint grey haze. Dim, NEVER black ("never see true black").
   - BRAIN HQ: a warm low lamp-lit control room, blue shade in the corners, the red siren.
   - **THE TURN "Now the weird part" (744, HARD CUT, a STILL camera C5turn):** the dusk bedroom; BEAN (back 3/4 to the camera) at the
     window, both hands ON the blackout-curtain edges; he YANKS them apart (745-754, overshoot 750). **A LOW GOLDEN SUN BEAM BLASTS IN**:
     a hot window-shaped shaft across the floor onto BEAN's spot + the stand, dust motes, long shadows. LOOK_RAMPS dusk -> sun 747-763.
     **Cause (BEAN's hands + the curtains + the sun beyond the glass) and effect (shaft, warm room) in ONE frame.**
   - THE SHIRT + THE PEAK in the beam. FOLLOW = exactly the hook's dusk light (curtains shut, the lamp), for the loop.
4. **FACES:** one feeling per line. THE MEME ONLY at the peak.
   - **HARD CUT in at 983 ("Black", snapped from 983.19): BEAN MIND-BLOWN** in the sun beam: both hands on his temples, eyes HUGE, a head
     tremble (frame pairs), then on "exists" (1000) **KA-BOOM: the top of his head POPS UP LIKE A LID** (hinged at the back, overshoot
     1004) and **a tiny swirling BLACK HOLE ringed with GOLDEN LIGHT** rises out in star confetti (black, next to light: the twist made
     visible); jaw dropped; a deadpan slow blink in the gap (1026-1032); on "next to light" (1043-1058) the golden ring BLAZES.
   - **New:** no earlier short used a mind-blown / head-lid / black-hole meme (swallow: sunglasses baby; hum: the cold; blind: the
     hands-on-cheeks shock; finger, weight, floaters, deja, shower, ... all different). Do NOT reuse hands-on-CHEEKS (blind): hands on
     TEMPLES.
   - **HARD CUT OUT at 1081, gone by 1080 (never fades, no double exposure).**

## Lessons from the swallow + earlier QA (binding)
- **FRAME 0 HOOK (it was weak on the last two shorts):** BEAN BIG (~50 % of the frame height), **CENTRED, FULLY IN FRAME** (>= 80 px
  clear of every edge at 1440 wide: never cropped at the left edge), MID-GAG: both palms clamped over his eyes, a HUGE squished grin,
  leaning toward the lens, grey-white FIZZ SPARKLES puffing out between his fingers. A calm, dark-blue background behind his head so it
  READS at phone size. Check frame 0 at 0.4 scale on a phone-sized view before reporting.
- **Try-it gags:** props never cross BEAN's face (only his own palms cover his eyes). **The HOURGLASS sits BESIDE his head**
  (screen-left), never on his belly or face. The slate is the upper band, off his head.
- **Captions** off faces, off his palms + pointing hand, the hourglass, the chip stand + swatches + tags, the tee, the hero, the "LIGHT!"
  bubble, the can, the black hole. Every caption word shows for its full spoken span. Caption Y changes ONLY in word gaps (frames):
  38-48, 76-86, 101-120, 160-197, 219-233, 278-284, 325-344, 405-413, 440-447, 483-490, 516-535, 549-558, 585-594, 608-622, 648-653,
  685-705, 725-744, 772-791, 823-835, 857-876, 964-983, 1020-1043, 1065-1081. **If the cam pass moves a CAP_Y switch, it stays in a gap.**
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 200-290 at 1440x2560 (x < 420, y 150-215 at 1080x1920).
  Nothing readable or busy there: no curtain rail, picture frame, shelf, poster, lid lashes, stadium stands' edge, HQ poster, sign,
  SFX word, FOLLOW sign or slate.
- **Everything readable, every bubble ("LIGHT!") and every character is fully INSIDE the frame** on every frame it is on, held >= 10
  frames. Signs + labels >= 6 % of the frame height. Never two signs stacked or overlapping. **Feet on the ground.**
- **REAL 3D ARM for "Try it." (86-112)** (swallow QA-A 1 + 2): a foreshortened arm + hand pointing DOWN THE LENS AXIS, centred (the hand
  >= 18 % of the frame width), the forearm visible from the shoulder, ONE arm; it ends its return exactly on the 2D hang pose (no 1-frame
  swap) by 110, and the 2D right arm is not drawn while the 3D one is up.
- **Key actions READ at phone size, staged in silhouette:** the palm clamp, the point, the cover + peek, the stamp, the backflip (side
  on), the POP, the jump + "LIGHT!", the label slap, the curtain yank, the tee held up, the head lid pop.
- **CUMULATIVE effects only GROW, never flicker back:** the hourglass sand, the thermometer line, the hero's warmth (until it flips), the
  grey paint on the monitor, the GREY swatch once stamped (shots 3 from 205, 5, 6, 7).
- **Speech-bubble tails go to the mouth** ("LIGHT!": cast mouthAt(id, t, "brain")). **A WINK closes ONE eye only.**
- **Clean meme exits:** hard cut in at 983, hard cut out at 1081. Two-drawing alternations only on frame PAIRS, never a strobe.
- **THE FOLLOW GESTURE IS CLEAN** (swallow's arm swing + sign toss read odd, QA-B 6 + 18): the sign pops up from LOW (chest height) in ONE
  hand 1081-1093 (dip, up, overshoot, settle), held still; the loop lowers it STRAIGHT DOWN out of the frame bottom with the hand on the
  pole (1136-1146: no toss, no swing, never through a character), then both palms rise and clamp over his eyes (1146-1157) = frame 0.
- **A visible cause for every light change:** the curtains + BEAN's hands + the sun beyond the glass (744).
- **THE TWIST MUST READ IN PIXELS:** the tee in the sun must RENDER clearly DARKER than the GREY swatch ("TOTAL DARKNESS") and the lids'
  fuzz. Measure it in the still (the tee's mean luma < the swatch's by a big margin). No haze, bloom or glow over the tee or the BLACK chip.
- No murky light: faces never grey, haze never milky over the upper frame. No near-lens fly-bys (BEAN's "bean*" cards are exempt for the
  palm push + the portal). No fx over eyes or mouths. Every show condition is a closed frame range. No coplanar faces (labels sit >= 1-2 cm
  off their cards).

## Read first
- **Script / facts:** /home/user/eigengrau-short/SCRIPT.md.
- **Words:** /home/user/eigengrau-short/voice/words.json → **words.ts** (generated by /home/user/lookmatch/eigen_base/genwords.py).
  Exports W (starts, s), WE (ends), WF (start frames), WEF (end frames). Keys ASCII-folded + lower-cased; repeats get suffixes (`you2`,
  `grey2`, `light3`, `black5`, ...).
- **Timeline + contracts: src/videos/eigengrau/story.ts.** It holds the header, BEAT (every gag frame documented), SHOTS, XFADE, LOOK_RAMPS,
  SUN_FROM, PROMPT / popAt / layersAt, the state functions (frame ranges in their doc comments), the contract points + routes, palettes
  (EG_PAL), CAMS + RIDE + the PORTAL. Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead-owned) calls Sets, Body and Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` cards and `fxAt()` cards. Card near-cull: cards closer than 0.6 m to the camera are dropped, EXCEPT keys starting "bean". No
  character card receives sun shadows. A card key containing "|noshadow" casts none.
- **Eigengrau.tsx** composes the layers (two canvases during the portal dissolve 230-242), PromptCard, the peak flash, captions, watermark.
  Grades: shot 4 = EYE_GRADE (firm darks), shot 7 = MEME_GRADE, else gradeFor(light).
- **One timeline per run:** the bedroom before the turn (1 + 3: hookAt), the turn + shirt (5-6: turnAt, seamless at 870: check 869/870).
- **THE LOOP: frame 1167 → frame 0.** endAt at 1168 == hookAt at 0: the camera C1hook, BEAN's palms-over-eyes grin + lean, the fizz
  (story fizzPh), the shut curtains + slit + lamp, the stand with ONLY the BLACK chip + the tee on its hook, the light, every periodic
  background gag. **Periods must divide 1168 = 2^4 * 73: 8, 16, 73, 146, 292, 584** (use loopF(f)).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every
  item. Read your headers: they are part of this brief.
- **The first-pass cameras are rough.** Frame your work against the CONTRACT points, not the current framing. The cam pass fixes them.

## Places (separate world offsets; the full layout is in the story.ts contract block + sets_layout.ts HOMED / LIDSD / EYED)
| place | offset | what |
|---|---|---|
| HOME | (0,0,0) | **THE BEDROOM** (shots 1, 3, 5-8). Floor GROUND_Y 0, back wall ROOM_WALL_Z -2.0. **THE WINDOW** WINDOW_L (-0.6,1.3) 1.3 x 1.25 (top <= 1.95: the rail stays below the watermark band) with **THE BLACKOUT CURTAINS** (`curtainAt`: edgeL / edgeR = BEAN's hand points 744-752; open 0 → 1.08 → 1). BEAN's soles BEAN_L (0,0,0) facing the lens; at the window BEANW_L (-0.6,0,-1.35) for the turn (`beanSoles`, `beanFace`). Head centre BEAN_HEAD_Y 1.34. **His screen-right eye EYEP_L (0.085,1.39,0.06), EYEP_D 0.1** (the portal's out face). The BED BED_L (1.05,0,-1.3), the LAMP bulb LAMP_L (0.55,0.78,-1.75). **THE PAINT-CHIP STAND** STAND_L (0.5,0,-0.15): CHIP_BLACK_L (0.5,1.5), CHIP_GREY_L (0.5,1.22), CHIP_W 0.2, STAND_HOOK_L (the tee's hook). The tee held up at SHIRT_UP_L (-0.42,1.62,0.12). CAMERA SPACE z > 0.5 EMPTY. |
| LIDS | (1000,0,0) | **THE EYELID VIEW** (shot 2). Camera LIDS_CAM_L (0,1.5,1.6) looking -z at the fuzz dome LIDS_SCREEN_L (0,1.5,-2.5). The chip slides CHIP_IN_L → CHIP_PARK_L. |
| EYE | (2000,0,0) | **INSIDE THE EYE** (shot 4). **THE PUPIL GATE** GATE_L (0,1.6,6.0) facing +z, GATE_D 1.6 (iris outer diameter), pupil hole PUPIL_FR 0.4. **THE RETINA STADIUM** field FIELD_Y 0, x ±FIELD_X 6, z FIELD_Z0 4.2 .. FIELD_Z1 -7; rods ROD_H 0.3, ROW_DZ 0.42, ROD_DX 0.24. **THE HERO** HERO_L (0.36,0,2.4), his mitt `heroMitt()`, THERMO_L, SOCKET_L. **THE OPTIC CABLE** CABLE_PATH (socket → floor → up + back → the monitor). **BRAIN HQ** floor HQ_Y 6 around HQ_L (0,6,-22.5): MONITOR_L (-0.1,7.35,-23.6) 2.0 x 1.25, BRAINB_L, SIREN_L, DESK_L, CAN_L, the scientist SCI_IN_L → SCI_L. CAMERA SPACE: the portal corridor (z > 4.4), THE RIDE's route, HQ z > -20.5 EMPTY. |

## Shot table
| id | frames | look | place | cut in | camera (story CAMS, first pass) | what |
|---|---|---|---|---|---|---|
| 1 HOOK | 0-48 | dusk | home | (THE LOOP) | C1hook still 0-30 → push onto his palms C1hands 30-48 | "When you close your eyes..." Palms clamped, grin, fizz; squish 10-24 |
| 2 LIDS | 48-86 | lids | lids | HARD (the palm push lands in the POV) | C2lids, a slow drift | "you don't see black." The grey fuzz; the BLACK chip slides in 50-62; sparkles 66-86 |
| 3 TRY | 86-236 | dusk | home | HARD | C3try STILL 86-212 (looks EXACTLY at EYEP: the portal's rest pose) → PORTAL push 212-250 | "Try it. Close them, and cover them. [PAUSE 160-197] It's grey." The 3D POINT 86-112; slate 103-199; shut 121; cover 143-150 + pat 151; hourglass 158-200; peek 176-190; **GREY stamp 205**; told-you 207-226; eye wide + still 212-242 |
| 4 EYE | 236-744 | retina → hq (562-590) | eye | THE PORTAL (dissolve 230-242) | PORTAL inn side → RIDE4a → C4field 268-330 → C4rows 352-408 → C4hero 428-548 (STILL) → RIDE4b 548-590 → C4hq 590-612 → C4lab 634-744 | "Your eyes never see true black... because they make their own light. Your eye is full of tiny light catchers... and sometimes, body heat flips one, all by itself. **Pop!** Your brain thinks: **light!** Scientists call this grey **eigengrau**... own grey." Twinkles 284-330; wave 380-402; heat 440-480; thermometer 445-516; **FLIP 464-476**; shrug 490-516; **POP 535**; zip 548-588; blip 588; **jump + LIGHT! 594**; siren 594-622; scientist 612-646; roll 650-700; **EIGENGRAU label 665**; = OWN GREY 705; thumbs 712 |
| 5 TURN | 744-870 | dusk → sun (747-763) | home | HARD | C5turn STILL 744-774 → glide to C5mid 774-796, held | "Now the weird part. To see real black... you need light." **Yank 745-754** (the light change); squint 752-770; turn 758-772; walk into the beam 774-794; palms in the light 838-862 |
| 6 SHIRT | 870-983 | sun | home | SEAMLESS | glide to C6shirt 854-874, STILL to 983 | "A black shirt in the sun looks blacker than total darkness." Grab 862-872; tee up 872-884; SHIRT IN SUN 902; **BLACKER! 917**; TOTAL DARKNESS 934; point 944-964; realise 966-983 |
| 7 PEAK | 983-1081 | meme | home | HARD (+ flash) | C7meme (close, still, headroom for the lid) | "Black only exists... next to light." THE MEME (rule 4) |
| 8 FOLLOW | 1081-1168 | dusk | home | HARD | C8follow still → glide back to C1hook 1132-1168 | "Follow for more weird body facts." Sign 1081-1093; wink 1124-1134; sign straight down 1136-1146; palms up + clamp 1142-1157 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF; word ends in WEF)
when 0 · close 11 · eyes 25 · **CUT 48 you** · don't 52 · see 58 · black 63 · **CUT 86 try** · it 94 · close 121 · cover 143 · them 151 ·
[pause 160-197] · it's 197 · **grey 205** · your 233 (portal) · never 247 · true 259 · black 266 · because 284 · own 309 · light 314 · your
344 · eye 351 · full 360 · tiny 370 · light 380 · catchers 387 · sometimes 419 · body 447 · heat 457 · flips 463 · one 473 · all 490 ·
itself 502 · **pop 535** · your 558 · brain 564 · thinks 573 · **light 594** · scientists 622 · grey 653 · **eigengrau 665** · own 705 ·
grey 713 · **CUT 744 now** · weird 753 · part 760 · to 791 · real 802 · black 809 · you 835 · need 840 · light 846 · a 876 · black 879 ·
shirt 888 · sun 902 · **blacker 917** · than 929 · total 934 · darkness 945 · **CUT 983 black** · only 993 · exists 1000 · next 1043 ·
light 1054 · **CUT 1081 follow** · facts 1121 (ends 1134).

## Key reads (minimum sizes at phone size; check in the named cameras)
- Frame 0 (C1hook): BEAN ~50 % of the frame height, centred, fully in frame; the palms + grin + fizz read; calm dark background behind his head.
- "you don't see black" (C2lids): the BLACK chip >= 12 % of the frame width; the field obviously GREY next to it.
- "Try it." (C3try 88-104): the 3D pointing hand >= 18 % of the frame width, centred.
- The PROMPT slate (103-199): caps >= 150 px of 2560 (6 %), upper band, off his head.
- The hourglass >= 8 % of the frame height, BESIDE his head. The BLACK chip + the GREY swatch >= 6 % each, side by side / stacked, labels readable.
- The portal dissolve (230-242): BEAN's iris and the pupil gate at the same screen spot + size (± 3 %).
- C4rows: individual light catchers + their mitts readable (each >= 4 % of the frame height). C4hero: the hero >= 20 % of the frame height; the thermometer >= 8 %.
- C4hq: "LIGHT!" bubble >= 8 % of the frame height, fully in frame. C4lab: the "EIGENGRAU" label >= 6 %, "= OWN GREY" >= 5 %.
- C5turn: the window + both curtains + BEAN's hands + the shaft all in ONE frame.
- C6shirt: the tee >= 18 % of the frame height, the GREY swatch + tags >= 6 %, BLACKER! >= 6 %, tee | BEAN | swatch all inside.
- C7meme: BEAN's head >= 40 % of the frame height; the lid + the black hole + the ring fully in frame.
- C8follow: the FOLLOW sign >= 6 %, IN his hand.

## Contract exports (code against these names; the lead merges)
- **story.ts:**
  - Basics: FPS, TOTAL (1168), MIX_SAMPLES (1868800), BEAT, FLASHES, SHOTS, XFADE, LOOK_RAMPS, SUN_FROM, shotAt, layersAt, inHook, inTurn, inRoom, inPlace.
  - Helpers: keys, along3, polyLen3, beat2, pair, loopF, FIZZ_P, fizzPh.
  - Prompt: PROMPT, popAt.
  - State: hookAt, lidsAt, eyeAt, turnAt, memeAt, endAt, curtainAt, sparkAt, heroMitt.
  - BEAN geometry: beanSoles, beanFace, beanEye (EYEP_L / EYEP_D).
  - Contract points + routes as in the Places table (CABLE_PATH); palettes EG_PAL (+ EYE_PAL, SW_PAL ... compat); camAt, CAMS, RIDE, PORTAL_SPANS, dofAt.
- **sets.ts / sets_layout.ts (a):** Sets, HOMED, LIDSD, EYED, worldSun, rigAt.
- **lightfx.ts (a):** LightFx, FK / fkAt.
- **body.ts (b):** ROWS / PER_ROW / ROD_N / `rodSlot(i)` (the crowd; the hero's slot skipped), `thermoAt` → {base, top, line, s, on}, `cableAt` → {socket, u, on}, `monitorAt` → {c, w, h, grey, blip, rollerP, on}, `sirenAt` → {P, ang, on}, `canAt` → {P, grip, carried, label, own, hit, on}, `Body`.
- **props.ts (b):** `standAt` → {base, black, grey, greyOn, hit, darkTag, hook, on}, CHIP, `shirtAt` → {P, grip, held, sunTag, on}, `lidsChipAt` → {P, grip, on}, `Props`.
- **ov_prompt.tsx (b):** PromptCard.
- **cast.ts (c):** castAt, Who, BEAN_SC, beanAt (= beanSoles), HERO_AT, ROD_SC, BRAINB_AT, BRAIN_SC, SCI_SC, sciAt, headAt, mouthAt, eyeAt3, handAt.
- **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally):
  - BEAN's palms ON his eye line (the hook, the cover, the loop); his screen-right eye ON EYEP_L for the portal.
  - BEAN's hands ON curtainAt().edgeL / edgeR (744-752).
  - BEAN's right hand ON shirtAt().grip (862-983).
  - The lids hand ON lidsChipAt().grip.
  - The spark born at heroMitt (cast's mitt drawn there), riding sparkAt (fx) + cableAt (body glow).
  - The brain bean's roller head ON monitorAt().rollerP; the scientist's hand ON canAt().grip while carrying.
  - "LIGHT!"'s tail ON mouthAt(id, t, "brain").

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `dusk` | 1, 3, 5 (744-747), 8 | the dusk bedroom: cool blue, the gold slit, ONE warm lamp (sun group "room", bearing 235°, el 14°) |
| `lids` | 2 | the fuzzy grey + warm lid glow |
| `retina` | 4 | dark violet-blue, the low warm glow through the gate behind the camera (group "eye", bearing 85°, el 8°) |
| `hq` | 4 (from 562-590) | warm lamp-lit Brain HQ |
| `sun` | 5 (from 747-763), 6 | the low golden sun beam in the bedroom |
| `meme` | 7 | punchy grade (Eigengrau.tsx MEME_GRADE) |

Tune all six to RULE 3. Every bedroom shot shares shot 5's sun (SUN_FROM), so the slit, the shaft, the shirt and the loop agree.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/gy_<name>/videos/eigengrau/` (with videos/bridge and videos/common). The merge
base is /home/user/lookmatch/eigen_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Eigengrau.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/eigengrau, src/videos/swallow or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | gy_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_home / sets_lids / sets_eye (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS + THE OVERLAY | gy_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw), **`ov_prompt.tsx`, `ov_*.tsx`** |
| c CAST + FX | gy_cast | `cast.ts`, `cast_*.ts` (cast_nb, cast_bsb, cast_p3, cast_hmb, cast_hmini, cast_hmx, cast_kit, cast_bean, cast_swb, ...), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox gy_sets)
Story state you read: curtainAt, turnAt (open, sun, dust), lidsAt (drift, breathe), eyeAt (glow, twinkle, siren), LOOK_RAMPS, the contract
points. sets_home / sets_lids / sets_eye / lightfx / lightfx_place carry BUILD headers: follow them.
- **THE BEDROOM (sets_home.ts):** a cosy kid's bedroom at dusk (periwinkle star wallpaper, skirting, rug, toys, the bed, the nightstand +
  ONE warm lamp), THE WINDOW + **THE BLACKOUT CURTAINS** (navy, heavy, swinging on curtainAt; the gold slit while shut; they CAST the sun's
  shadow: THE TURN's cause), the low sun + an evening garden beyond the glass (SHARP). **Frame 0: a calm dark-blue background behind his
  head.** **Watermark corner = plain wallpaper.** Background gags (periods dividing 1168): a slowly swaying curtain hem (146), a toy
  mobile / night-light star turning (292), the lamp's moth (73)... never in the top-left.
- **THE EYELID VIEW (sets_lids.ts):** the concave fuzz dome (an animated noise shader: soft charcoal GREY, drifting blobs, a gentle grain;
  never a per-frame flicker), the warm pink lid rims + lashes top + bottom.
- **INSIDE THE EYE (sets_eye.ts):** **THE PUPIL GATE** (BEAN's iris seen from inside: EYE_PAL fibres, flecks, limbal rim, the pupil hole
  PUPIL_FR: it must MATCH his drawn eye at the dissolve), **THE RETINA STADIUM** (a dark bowl field with chalk row lines, curving up into
  tiered stands fading into violet haze; dim but never black), the cable's floor channel + exit arch, **BRAIN HQ** (a cosy warm control
  room: the monitor frame, the console, the siren mount, the desk, drawn-eye posters (no words), a small warm window).
- **LIGHTFX** (all NOINK, transparent, depthWrite false): the dusk slit + the lamp pool; **THE TURN's sun shaft** (growing with
  turnAt.open; dust motes; long shadows) + the warm bounce; the lids' warm rim glow; the stadium's low pupil glow + grey-violet haze +
  motes; HQ's lamp pool + the siren's sweeping beam. **Guards: never over a face, the BLACK chip, the black tee, a sign/label, the
  prompt box, or the watermark corner.**

### b. INTERIOR / PROPS + THE OVERLAY: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox gy_interior)
See the body.ts, props.ts and ov_prompt.tsx headers for every item. Musts:
- **THE LIGHT-CATCHER CROWD:** instanced tiny lilac-blue beans with orange catcher MITTS in rows (rodSlot); idle sway, the mitt WAVE
  (380-402), sparse seeded twinkles (held >= 6 frames; a starfield on "own light" 306-326), the neighbours looking at the hero after the
  flip. They READ as little characters at phone size in C4rows.
- **THE THERMOMETER** (pops 445-450, the red line only grows), **THE SOCKET + THE OPTIC CABLE** (a glossy cable along CABLE_PATH, a
  travelling glow packet with the spark 548-588), **THE MONITOR** (dark → the blip 588 → the grey paint rolling on 650-700: the paint is the
  lids' fuzz grey), **THE SIREN**, **THE PAINT CAN** (carried in, set down 636-646, the **EIGENGRAU** label slap 665, **= OWN GREY** 705).
- **Props:** **THE PAINT-CHIP STAND** (the BLACK chip always; the GREY swatch STAMPS on at 205 and stays in 3, 5, 6, 7; NOT in 1 + 8; the
  **TOTAL DARKNESS** tag 934), **THE BLACK TEE** on its hanger (on the hook; lifted 862-872; held up in the beam 872-983; the **SHIRT IN
  SUN** tag 902) **rendering TRUE BLACK, darker than the GREY swatch**, THE LIDS CHIP on its stick (slides in 50-62).
- **THE OVERLAY:** ov_prompt.tsx is the "CLOSE +" / "COVER" chalk slate (PROMPT.box upper band [190,330,1250,760]: pop 103-109, STILL
  through THE PAUSE, out 193-199). Static SVG; only the pop transform changes. Caps >= 150 px. A drawn closed eye + a drawn palm.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox gy_cast)
See the cast.ts and fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb + cast_bsb + cast_hmb; striped tee, messy hair, red nose, IDENTICAL in every shot):
  - **Frame 0: BIG, CENTRED, FULLY IN FRAME, palms clamped over his eyes (forearms continuous to the sleeves), a HUGE squished grin,
    leaning in.** The palm push 30-48 stays sharp (windowed card).
  - **"Try it." = a REAL 3D arm + pointing hand at the lens** (swallow cast.ts; fix QA-A 1 + 2), the shut eyes, the cover + pat, the
    PEEK (one eye through two parted fingers), "told you", and **the portal eye: open + still 212-242, the iris centre EXACTLY on EYEP_L**.
  - The turn: hands ON the curtain edges, THE YANK, squint, the turn (arms visible in front in the back view), the walk into the beam,
    palms in the light; the tee IN his right hand; the point at the swatch; the realise.
  - **THE MEME** (memeAt): temples, huge eyes, tremble, the HEAD LID pop (outline intact, a clean cartoon interior), the deadpan blink.
  - FOLLOW: the sign IN his left hand popping from low, the ONE-EYE wink, THE LOOP: sign straight down, palms up + clamp = frame 0.
- **THE LIDS HAND**, **THE HERO LIGHT CATCHER** (blush, BACKFLIP 464-476 side-on with anticipation + squash, the shrug, the POP pose),
  **THE BRAIN BEAN** (a cute cartoon-brain head: the blip, the JUMP + "LIGHT!", the roller, the thumbs-up), **THE SCIENTIST** (generic
  lab-coat bean: walk in with the can, the label SLAP, the point).
- **FX** (fx.ts header): THE FIZZ (frame 0 + loop, period 16), the hourglass BESIDE his head, the stamp dust, the curtain whoosh, BLACKER!,
  the lids sparkles, the twinkles, the heat shimmer, POP! + THE SPARK (+ its comet tail along the ride), the blip ring, "LIGHT!" (tail on
  the brain's mouth), siren lines, the label ticks, **KA-BOOM + THE BLACK HOLE + GOLDEN RING + star confetti**, the wink sparkle.
  - Nothing over faces (except his own palms), nothing in the watermark corner. THE PAUSE (160-197) is calm: only the hourglass + fizz.
  - No fx 1136-1155. From 1156, only the fizz (identical to frame 0).

**cam (lead, second wave, not a build agent):** story.ts CAMS + RIDE + the PORTAL, and Eigengrau.tsx CAP_Y after the merge. It covers frame
0 + the palm push + cut 48, the lids drift, C3try (the slate clear of his head, the hourglass beside it, the portal rest pose ON his eye),
the portal dissolve match, the stadium + rows + hero, THE RIDE (the spark in frame), HQ + lab, the turn still, the glide to the shirt, the
meme, and the follow + THE LOOP glide.

## AUDIO (sound agent; audio = /home/user/eigengrau-short/audio/mix.wav, muxed by out/runeigen.sh with -shortest)
**Pipeline:**
- Copy the synth pipeline from **/home/user/swallow-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into
  /home/user/eigengrau-short/audio/. Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs,
  no real brand jingles, OS / notification sounds or real alarm tones.
- Retarget build.py to FPS 30, **TOTAL 1168, DUR 38.9333 s, N = 1868800 samples, 48 kHz stereo**, and assert
  `TOTAL * SR // FPS == N == 1868800`.
- Voice = ../voice/voice.wav (37.91 s, 48 kHz MONO, centred; the 0.8 s pause is already in it at 160-197: use voice.wav / words.json, NOT
  the *_raw files). Words come from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1868800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1868800).

**Voice on top:**
- Duck music and sfx under every word (-6..-9 dB). Keep sfx short and punchy. No reverb on the narration.
- Never mask a key word: close your eyes, don't see black, try it, close them, cover them, it's grey, never see true black, own light,
  light catchers, body heat, flips one, pop, brain, light, eigengrau, own grey, now the weird part, real black, need light, black shirt,
  sun, blacker, total darkness, black only exists, next to light, follow.

**Cuts and the loop:**
- **Cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 48, 86, 744, 983, 1081, 1168]).** The portal (212-250) and 870 are
  continuous (no gate): the portal gets a rising "whoomp" swirl INTO the eye (212-242) that lands soft in the stadium's room tone.
- **THE LOOP:** the last 0.3 s must flow into frame 0's sound. Frame 0 already has the dusk room tone + the soft FIZZ crackle (period 16
  frames: tiny bright synth "tsss-pip" sparkles); the loop tail's fizz (from 1156) + the palm "pat" (1157) continue straight into it. No
  hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: A COSY BEDTIME MYSTERY → A DISCO OF LIGHT.** Two motifs (own compositions):
1. **THE FIZZ:** the eigengrau sound: a soft, warm, filtered pink-noise "hiss" with tiny random bright "pips" (sine blips 2-5 kHz, very
   quiet, seeded) like a fizzy drink or a dark room's silence made audible. It is THE sound of eyes-shut grey: frame 0 + the loop, the lids
   (48-86, a touch louder, wide stereo), THE PAUSE (very soft), the retina's room tone, the grey paint (650-700).
2. **A tiptoeing pizzicato + celesta "bedtime mystery" theme** (sneaky, playful, low) in the bedroom + the eye; it turns into **a bouncy
   warm funk-lite groove** (own synth bass + clavinet-ish pluck + claps) at Brain HQ ("LIGHT!"), and after THE TURN into **a bright golden
   version** (brass-ish synth pads + glock) for the sun.

Sound world: the dusk bedroom: a soft room tone, a far evening bird or two beyond the glass, the lamp's tiny electric hum. The lids: the
fizz, a faint heartbeat-free low hush. The retina stadium: a big soft "stadium in the dark" air (a low wide pad, a faint crowd murmur of
tiny beans, synthesized, never real crowd recordings). Brain HQ: console beeps (own), a cosy hum. The sunny bedroom: warm, airy.

**THE PAUSE IS QUIET (160-197)** so the viewer can try it: no melody, no sfx except the soft fizz bed (~ -38 LUFS short-term) and ONE tiny
"tick-tick" of the hourglass sand (soft, every 8 frames) + a tiny "ding" when it runs out (194). The peek (176-186) gets at most a whisper
"creak" of fingers. No swells, no risers.

**THE PEAK (983) is LOUD and COMEDIC:** at the hard cut everything cuts dead, a rising "uh-oh" whine under the tremble (983-998), **KA-BOOM
(1000): the loudest hit of the short** (a big soft cartoon boom + a bottle-cork "POP" for the lid + a cosmic shimmer sweep), then a
swirling "cosmic" synth pad (a slow phasing chord, own) under the black hole, a deadpan blink "plink" (1029), a bright angelic shimmer
swell as the ring BLAZES on "next to light" (1043-1058, ducked under the words). CUT DEAD at 1081.

| frame | cue |
|---|---|
| 0-48 | the dusk bedroom room tone + **THE FIZZ** on from frame 0 (the loop's landing: already sounding); the squish "squeak" (10-16); the mystery theme enters very low (6); the push whoosh onto his palms (30-48) rising into the cut |
| **48** | HARD CUT the lids: the fizz louder + wide, a soft hush; the chip slides in "fwip" (50-58) + a tiny "tok" settle (58); faint sparkle "pips" (66-86) |
| **86** | HARD CUT: the point "you!" pluck + a whoosh (86-90); the slate "tok" chalk-thunk (103); eyes shut "squeeze" (121); the palms "pat" (151) |
| 160-197 | **THE PAUSE: QUIET** (the fizz bed, the hourglass flip "clink" (158), soft sand ticks, the empty "ding" 194); the slate shrinks out "fwip" (195) |
| 197-236 | **the GREY STAMP (205): a chunky rubber-stamp "THUNK"** + a dust puff; a smug little "da-dum" (212); **the portal whoomp-swirl INTO the eye (212-242)** |
| 236-344 | the stadium: the big dark air + the fizz bed + the faint tiny-bean murmur; sparse "pip" twinkles (284-330) swelling into a sparkly starfield shimmer on "own light" (306-326); the mystery theme continues |
| 344-413 | the glide whoosh (330-352); on "light catchers" the mitt WAVE: a rippling run of little "pop-pop-pop" mitt claps down the row (380-402) |
| 413-535 | the heat shimmer: a warm wobbly "wooo" (440-458); the thermometer "boing" up (447) + a rising whistle as the line climbs (447-462); the hero's nervous "hm?"; **THE BACKFLIP: a "fwip-fwip" spin + a cartoon landing "boink" (476)**; innocent whistle (490-516); the squeeze "creak" (528-534) |
| **535** | **"POP!": a bright pop + a crystalline "ting" spark** (on a still camera; the music stops for it) |
| 548-594 | **THE RIDE: the spark's zip "zzzzhoooom" up the cable (548-588)**, a rising pitch + doppler, landing in Brain HQ's hum; the monitor blip "bip" (588) |
| **594** | **"LIGHT!": the brain bean's jump "boing" + a siren (own two-tone synth "wee-woo", cartoonish, never a real emergency siren) 594-622** + the funk-lite groove kicks in under it (ducked) |
| 612-744 | the scientist's footsteps (612-634), the can set down "clunk" (642); the roller "squish-squish" (650-700); **the EIGENGRAU label SLAP (665): a big wet "SPLAT-thwack"**; "= OWN GREY" sparkle "ding" (706); the thumbs-up "click" (712); the groove settles into a quiet vamp (725-744) |
| **744** | HARD CUT THE TURN: a dim hush, the slit's thin tone; **the YANK (745-750): a heavy cloth "FWUMP" + curtain rings rattling + THE SUN BLASTING IN (a bright rising choir-pad + a warm "whoosh-shimmer", own synth, 747-763)**; the squint "eek" (752); the golden theme enters under "the weird part" (760) |
| 774-870 | the walk into the beam (soft footsteps 774-794); "you need light": a warm shimmer as he spreads his palms (838-850) |
| 870-983 | the tee lift "swish" (862-872) + a hanger "clack" (880); the "SHIRT IN SUN" tag "tok" (902); **BLACKER! (917): a chalky "SCHWACK" stamp** + a tiny brass sting; "TOTAL DARKNESS" tag "tok" (934); the realise: a rising "uh..." string glissando (966-983) leading into the cut |
| **983** | HARD CUT THE PEAK (+ the flash): see above; CUT DEAD at 1081 |
| **1081** | HARD CUT FOLLOW: the mystery theme's warm reprise (low), the FOLLOW sign "bloop" + sparkle (1083-1093); the wink "ting" (1126); THE LOOP: the sign "swoosh" down (1136-1146), the palms rise "whff" + **"pat" (1157)**, **the FIZZ from 1156 = frame 0's sound** (phase-continuous with frame 0) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (48, 86, 744, 983, 1081)
  and at the frame-pair alternations named in story.ts.
- **The seamless boundary 870 + THE LOOP 1167 → 0:** every module draws as a function of the global frame (turnAt / hookAt / loopF).
  Nothing may change between frames 869/870 except continuous motion; frame 1167 + 1 == frame 0.
- **THE PORTAL (230-242):** both layers render; BEAN's eye card and the pupil gate match in spot, size and colour; no other card or fx
  crosses the eye 196-242; the gate is never a flat disc.
- **THE PAUSE (160-197) is CALM.** The camera holds (no drift). No new fx except the hourglass (+ the fizz). The slate is still.
- **Camera clearance:** the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the exception for the palm
  push + the portal; keep THE RIDE >= 0.6 m above the crowd).
- **Hands meet their things exactly** (see the Contract touch points). Cast and body / props BOTH read story; never offset one locally.
- **Props and effects stay sane:** nothing crosses BEAN's face except his own palms, held signs are drawn IN the hand, no limb is cut by a
  canvas edge, no floating parts (forearms continuous from the sleeves).
- **Characters fully in frame on the key words (arms present):** BEAN + palms + fizz on "close your eyes"; the chip on "black"; the point
  on "Try it"; the cover on "cover them"; the swatch on "grey"; the crowd on "light catchers"; the hero on "flips" + "Pop!"; the brain
  bean + bubble on "light!"; the can + label on "eigengrau"; the curtains + shaft on "now the weird part"; the tee on "black shirt" +
  "blacker"; the swatch on "total darkness"; the meme on "black only exists"; BEAN + FOLLOW on "follow".
- **No sun-shadow seams on faces.** No hard lightfx glow edge across a face. No haze over a character, the tee or the BLACK chip.
- **Poses ease:** no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big or animated meshes (frustumCulled = false).
- **Performance:** merge static geometry; INSTANCE repeats (the light catchers, motes, stars); textures <= 2048; canvases redraw only when
  their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.gy.json 2>&1 | grep "sandboxes/gy_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/gy_<name>/index.tsx COMP=EigengrauShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/eigen/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"535":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place) or body_kit DEBUG_CAMS (world coordinates: LIDS is x +1000, EYE +2000). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 12, 25, 36, 47
  - lids: 48, 56, 62, 75, 85
  - try: 86, 90, 100, 112, 125, 150, 165, 180, 195, 205, 212, 225, 230, 236, 242
  - eye: 250, 268, 300, 318, 360, 390, 430, 450, 458, 466, 470, 476, 500, 532, 535, 540, 555, 570, 588, 596, 610, 630, 650, 665, 680, 708, 720, 743
  - turn: 744, 748, 751, 756, 765, 780, 800, 845, 860
  - shirt: 869/870, 878, 905, 917, 940, 960, 982
  - peak: 983, 995, 1000, 1004, 1012, 1030, 1050, 1080
  - follow: 1081, 1090, 1110, 1128, 1140, 1150, 1158, 1167 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions
  or contracts you changed or added.
