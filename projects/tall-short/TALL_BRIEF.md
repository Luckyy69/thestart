# "Morning Giant" (why you're taller in the morning): build brief (shared by all agents)

Bean Stories short #28. Vertical cartoon science short, 37.0 s (TOTAL **1110 frames @ 30 fps** = `TALL_FRAMES`; voice 35.97 s,
last word "breakfast." 1061-1079 + a ~1 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND
FUNNY. This skeleton is a copy of "Red Alert" (src/videos/blush, brief /home/user/lookmatch/BLUSH_BRIEF.md). **READ THE BLUSH
QA: /home/user/lookmatch/BLUSH_QA_A.md + BLUSH_QA_B.md (and the older FLOATERS_QA_*, YAWN_QA_*, DIZZY_QA_*): every finding
there is a mistake you must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system,
captions, watermark, portals, BEAN (cast_bean.ts), the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex /
sets_paint / lightfx_kit / cast_kit / cast_bean / cast_yawn / cast_folk / cast_kids / fx_draw / fx_pop / fx_cards / body_kit /
body_mat / body_tex / props_tex: already copied in). Copy in from other shorts (READ-ONLY) whatever else fits, under your own
prefix: **jerk/sets.ts = BEAN's MOONLIT BEDROOM** (the barred moonbeam through a big back window, glow stars, the bed) **+
jerk/cast.ts + jerk/fx.ts = BEAN LYING IN BED** (one card rolled into a vertical plane, the pillow + duvet IN the card:
drawBed / BedKit); **asleep / headrush / yawn sets_room.ts = how an interior lights itself through a REAL window hole** (the
imat rig, window apertures, golden rigs); blush sets_head.ts / headrush sets_body.ts = fleshy section-cut interiors (the spine
cavern); blush/yawn fx_vision.tsx = the overlay technique (CurtainWipe); apollo/rocket.ts + apollo/outdoor.ts (a capsule,
a parachute, space + Earth: re-dress GENERIC). House style: flat bean-head characters (Canvas2D cards, ink outlines) in a
colourful, contrasty, painted three.js 3D world with black ink lines. Family-friendly. **Real people only as generic cartoons:
the ASTRONAUT is a generic cartoon astronaut bean (plain white suit or coveralls: NO agency logo, NO flag, NO mission patch,
NO name tag text); the space station, the capsule and the parachute are GENERIC (no real station layout, no insignia, no
lettering). No real logos, brands, cereal boxes, posters of real things.** ZERO glitches (renders unattended). **Backgrounds
SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Tall.tsx; captions take a
per-frame `y`, Tall.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("You wake up taller than you went to bed."). It climbs to ONE twist: **in space
   there's no gravity to squash you, so astronauts grow up to 5 cm taller ... then they come home and shrink right back**.
   Button: "Want to be tall? Measure yourself before breakfast." BEAN marks himself HIGH on the chart, toast in his mouth.
2. CAMERA: few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides (**every glide >= 20
   frames, eased, and the subject stays in frame on EVERY frame of it: NO whips**) + 2 PORTALS (1 the X-RAY disc on BEAN's
   torso -> the hero cushion of the SPINE TOWER, bounce 158-206 | 2 the MOON in the bedroom window -> the station's round
   PORTHOLE, bounce 626-674 = THE TURN) + ONE HARD CUT (445: the peak) + 2 OVERLAY WIPES that each hide one hard cut
   (LIGHTS-OUT 474-492, cut 479 | the re-entry CLOUD WIPE 862-892, cut 878).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden SUNRISE bedroom (the low sun straight through the open back
   window: backlight, window-shaped pools across the bed + floor + up the chart, long shadows toward the camera) -> a sun-sweep
   TIMELAPSE to BLUE EVENING (126-150) -> the warm amber SPINE cavern -> pop-art MEME -> the MOONLIT blue night bedroom ->
   **THE TURN "Now the weird part" (651): cold SPACE: a hard white sun low on Earth's limb rims everything through the
   porthole, blue earthshine, inky shade: a different world the instant the portal lands** -> a pink-gold DAWN (the garden
   through the window + the bedroom).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 445 to BEAN squashed comically SHORT
   (an accordion/concertina squish: his body folded into bellows pleats, his head flattened wide, eyes bulging, cheeks puffed,
   gritted teeth), GRAVITY sitting smugly on his head, the chart's pencil marks way above him, fully on 445 (the FIRST frame of
   shot 3) on "You literally SHRINK." (445-460), held to the LIGHTS-OUT (474)**. It must be HILARIOUS and READ in one glance.

## Lessons from the blush QA (+ floaters, yawn, dizzy) (binding)
- **Captions off faces** (blush B #16): the caption band (Tall.tsx CAP_Y, first pass 0.86-0.9) never sits on a face, the marks,
  the zoom bubble, the x-ray inset, the sign or the tape. Keep those out of the bottom 18 % of the frame.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable: GRAVITY, the sign,
  the "23", the zoom bubble, BOING, the tape, stars, rays, the window's sun disc.
- **Every bubble, burst, label, sign, counter, inset and tape sits fully INSIDE the frame on every frame it is on** (blush B #6
  "SNAP!" half off-frame). Screen-facing words: depthTest off / high renderOrder.
- **Characters fully in frame on their key words** (blush A #1 operator cropped, B #1 the gag played off-screen, B #24): see the
  must-read list in Rules.
- **No flat single-colour portal frames** (blush B #2: 15 frames of plain red): the pushes stop while detail still shows (the
  x-ray disc's ring + the spine drawing; the moon's craters + halo; the porthole rim + Earth). No more than 4 frames where one
  flat colour fills > 70 % of the frame.
- **The key action must READ at phone size** (blush A #2, #9, #10, B #7, #8, #20): the eyes popping, the leap, the new mark
  ABOVE the old one, the 1 cm zoom, the deflate, the x-ray, the 23 cushions, GRAVITY's plop, the squeeze, the droplets, the
  tower sinking, the meme, the flop, the straws + slurp, the feet popping out, the moon push, the astronaut stretching, the
  "OUT OF OFFICE" sign, "+5 cm", the parachute + splash, the boop, the high mark, the toast crunch.
- **Clean meme exit: NO double exposure** (blush B #3: two faces cross-dissolved). The meme is never alpha-faded: it is on from
  445 and the LIGHTS-OUT (opaque by 478) covers its exit; the night starts under the black.
- **No 1-frame shape snaps** (blush A #4, A #8, B #5, B #10): every pose / shape / drawing change morphs or cross-fades over >=
  4-6 frames (the duvet hand-off, the pencil, the toast, GRAVITY's landing, the astronaut's stretch). Steps ONLY at 445 (the
  hard cut), 479 (under the black) and 878 (under the clouds).
- **Props held in hands, not floating** (blush A #23, B #4): the pencil, the toast, the cereal spoon are drawn BY CAST IN THE
  HAND. Hand-offs (the duvet thrown off) share one contract position on the switch frame.
- **No tangents** (blush A #18, B #15, B #23): nothing grows out of a head (a lamp, the clock, the window's mullion, a rib arch,
  a handrail); no prop cuts through a character.
- **No near-lens fly-bys, no camera inside geometry** (the moon push flies THROUGH the open window: nothing in its line).
- Plus: no fx over faces; no sun-shadow seams on faces (world.ts: no character card receives sun shadows); no limb cut by a
  card edge (pad every card that stretches, squashes or flops: BEAN's height stretch + the accordion + the astronaut's stretch
  need headroom); small labels >= 5 % of the frame height or none.

## Read first
- Script/facts: /home/user/tall-short/SCRIPT.md; words: /home/user/tall-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; repeats get suffixes: you..you5, taller2/taller3, and2/and3, the2..the4,
  cushions2, water2, up2/up3, in2, gravity2, to2..to4, shrink2, back2; "twenty-three" = twentythree).
- Timeline + contracts: **src/videos/tall/story.ts** (header = the three places' layout; SHOTS; BEAT = named frames;
  LOOK_RAMPS; SUN_FROM; the state functions (below); contract points; CAMS / RIDE / PORTALS / PORTAL_SPANS). Key everything off
  these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Tall.tsx (captions + watermark + the meme flash at 445 +
  fx_vision.tsx's `LightsOut` (story lightsAt) and `CloudWipe` (story cloudAt) over the 3D layers, under the captions). Card
  near-cull: cards closer than 0.6 m (x their scale) to the camera are dropped EXCEPT keys starting "bean". A card with `yaw`
  undefined faces the camera. **Card shadow rules: NO character card receives sun shadows; "glow*" and "cush*" cards cast
  none.** Name your keys accordingly.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions centred per
  Tall.tsx CAP_Y (every switch on a word gap).
- Quality bar: /home/user/blush-short/red_alert_2k.mp4, /home/user/headrush-short/blood_falls_2k.mp4,
  /home/user/yawn-short/catch_this_yawn_2k.mp4, /home/user/dizzy-short/the_room_spins_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 60 (the chart), 300 (the spine), 455 (THE PEAK). Placeholders
  everywhere (grey boxes, labelled blobs) EXCEPT BEAN standing (blush's drawing).

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| ROOM | (0,0,0) | BEAN's BEDROOM (shots 1, 3, 4, 6) + the back GARDEN through its window. Floor y 0, ceiling ROOM_CEIL 2.7, back wall inner face z ROOM_BACK -2.0 (0.16 thick), side walls x -2.6 / +2.5, open toward +z (cutaway). **The WINDOW: a real hole, WIN_L (-0.55,1.6,-2.0), WIN_W 1.6 x WIN_H 1.4, casements swung OUT, curtains tied back: NOTHING in the opening.** The BED under it: footprint centre BED_L (-0.6,0,-1.4), BED_LEN 2.0 along x (head at -x), BED_WID 0.95, MATTRESS_Y 0.5, a LOW footboard. The DOOR at the right (x 1.42..2.25, h 2.05); **its LEFT casing is the HEIGHT CHART: CHART_L (1.3,0,-1.96) (front face, bottom centre), CHART_W 0.16, painted like a ruler; last night's mark MARK_LO_Y 1.58, this morning's MARK_HI_Y 1.63** (the "1 cm" is drawn as 5 cm; the zoom bubble labels it). BEAN at the chart: soles BEAN_CHART_L (1.3,0,-1.78), facing +z, his HEAD TOP == beanTopY(id,t) (PEAK_TOP_Y 1.0 when squashed); his torso X-RAY disc XRAY_L (1.3,1.02,-1.7), XRAY_D 0.34 (portal 1 out face). In bed: head BEAN_BED_HEAD_L (-1.3,0.72,-1.3), feet FEET_L (0.25,0.62,-1.3) -> FEET_POP_L (0.55,...) on "Boing"; sits up at BED_SIT_L (-1.0,0.5,-1.15) before the leap; stands beside the bed at night at BED_STAND_L (0.75,0,-0.75). The wall CLOCK CLOCK_L (0.55,2.2,-1.98). The X-RAY INSET over the bed INSET_L (0.15,2.05,-1.0), INSET_W 1.3. **The MOON MOON_L (-0.4,2.15,-7.5), MOON_D 0.6 (night only; portal 2 out face)**. The GARDEN (ground y 0, z < -2.16 to the fence at z -11): the paddling POOL POOL_L (-0.45,0,-6.4), POOL_D 1.9; the astronaut's spot ASTRO6_L (0.55,0,-5.9). ROOMD camera space z -0.8..3.8, abs(x) < 1.8, y 0.9..2.2 EMPTY; **the portal-2 push line (C4bed -> MOON_L) and the shot-6 view line (C6window -> POOL_L) stay CLEAR (no tree, washing line, curtain or mullion in them)**. |
| SPINE | (1000,0,0) | INSIDE BEAN'S BACK (shot 2). THE SPINE TOWER on the pelvis floor at x 0, z 0: base TOWER_Y0 0.6, VERT_N 24 vertebrae (VERT_H 0.32, VERT_R 0.5) with CUSH_N 23 jelly cushions between them (CUSH_R 0.46, height CUSH_H_MIN 0.09..CUSH_H_MAX 0.18 by cushAt.fill / squash): **every y comes from spineStack(id,t)** (the top is ~12.4 m plump -> ~11.1 m drained). Faces look +z. **The hero section (portal 1 inn face): cushion CUSH_HERO 11 + its two vertebrae, centre SECT_L (front surface), SECT_D 1.1.** The cavern: walls >= 7 m from the axis, rib arches from y 6, ceiling 18. SPINED camera space z +1..+16, abs(x) < 4 EMPTY. |
| SPACE | (2000,0,0) | the GENERIC SPACE STATION module (shot 5): deck y 0, ceiling 2.5, side walls x +-1.8, back wall z SPACE_BACK -1.6 with **the round PORTHOLE PORT5_L (0.2,1.45,-1.6), PORT5_D 1.0 (portal 2 inn face: a clean round hole in a thick padded rim, the glass clear: EARTH's glowing limb across its lower third, the low hard white sun just above the limb at its right)**. The ASTRONAUT floats round ASTRO_L (-0.45,1.05,-0.55) (astroAt); the sign drifts along SIGN_L (0.1,1.95,-0.3). SPACED camera space z +0.4..+3.2, abs(x) < 1.2 EMPTY. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-182 (portal 1 dissolve 176-188) | ROOM | dawn -> **eve (126-150)** | SUNRISE. C1wake: BEAN asleep in bed (the low gold sun through the window right behind him, dust in the shafts, long shadows): **"You WAKE (6) UP (13)"**: his eyes POP open (wakeAt.wake 5-9: one funny "!" take), he SPRINGS out of bed (spring 12-30: a cartoon leap arc, the duvet flies off and lands rumpled) and lands with his back flat against the HEIGHT CHART on the door casing (30), the camera glides with him (12-36: he stays in frame on every frame); **"taller than you went to BED (42)."**: he lays a pencil flat on his head and scribbles a new MARK (pencil 34-58, the mark draws 40-48) that lands visibly ABOVE last night's; steps aside, double-takes at the two marks (look 52-66); glide (56-76) closer to the marks: **"About a CENTIMETRE (78) taller (92)."**: a big ZOOM BUBBLE pops beside the chart (markAt.zoom 72-122): the two marks HUGE, a little ruler, "1 cm"; BEAN SMUG, puffs up, chest out (tallAt.smug 88-130); **"By TONIGHT (131), it's GONE (144)."**: a sun-sweep TIMELAPSE (126-150, the camera still): the window light races across the floor + up the walls, the clock hands whizz, the sky outside goes from gold to blue evening, a lamp clicks on; BEAN DEFLATES (138-152: a sad "pfff", shoulders slump, he sinks so his head top lands exactly on last night's mark), the "1 cm" POOFS (138-148); the X-RAY disc blooms on his torso (150-160: a glowing cyan circle showing his spine inside); **PORTAL 1 (bounce): push into the x-ray disc (158-182)** |
| 2 THE SPINE | 182-445 (dissolve 176-188; HARD CUT at 445) | SPINE | spine | out of the x-ray's hero cushion the camera pulls back (182-206) to reveal **THE SPINE TOWER** standing in its warm amber cavern: **"Between the bones in your SPINE (208)"**: 24 chunky ivory vertebrae and between them **"sit TWENTY-THREE (225) SQUISHY (240) CUSHIONS (252)"**: 23 aqua jelly cushions with cute faces wave hello one by one bottom-to-top (cushAt.wave 222-252) while a big "23" counter ticks up beside the tower; on "squishy" they jiggle (238-256); glide (268-290) up to the tower top: **"All day, GRAVITY (317)"**: GRAVITY, a grumpy cast-iron WEIGHT guy (a squat black kettlebell/anvil body, stubby legs, a scowl, arms folded: generic, no text), drops in from above and PLOPS on top (306-317: a dust ring, the tower shudders); **"SQUEEZES (331) them..."**: the cushions squash flat and bulge sideways, faces straining, cheeks puffed (squash 328-348); **"and WATER (380) LEAKS (388) OUT (396)"**: fat blue droplets squirt out of the cushions like sweat (leak 378-420), little puddles on the ledges, the cushions go thinner + paler (fill drains 378-444); **"You LITERALLY (431)"**: the whole tower top sinks (the camera drifts down with it 290-444), a ruler beside it with a red arrow sliding down, GRAVITY smug |
| 3 **PEAK** | 445-479 (**HARD CUT in**; LIGHTS-OUT 474-492, cut at 479) | ROOM | peak | **THE PEAK (445): "SHRINK." (445-460): BEAN at his chart, squashed ACCORDION-SHORT (fully on 445, one warm-white flash + a camera kick): body folded into bellows pleats, head squashed wide, bulging eyes, puffed cheeks, gritted teeth, a squeak-bend pulse on "shrink" (peakAt.squeak), two-drawing buzz (peakAt.buzz); GRAVITY sits on his head, arms folded, smug; the pencil marks far above; a pop-art burst behind**; hold; **the LIGHTS-OUT (474-478) clicks the room dark over him** (the exit: no fade, no double exposure) |
| 4 THE NIGHT | 479-646 (under the black; portal 2 dissolve 640-652) | ROOM | night | the moonlight fades up (481-492) on the MOONLIT BEDROOM: the moon in the open window, a cold barred moonbeam across the bed, a warm nightlight, glow stars; C4bed (the whole bed side-on, the window + the moon above it): BEAN beside the bed: **"At NIGHT (485) you lie FLAT (513)"**: a huge yawn (488-504), he FLOPS flat onto the bed (flop 506-516: "flump", the duvet puffs up and settles over him); **"and the CUSHIONS (546) SLURP (560) the water BACK UP (582-598)"**: the X-RAY INSET floats up over the bed (inset 534-542): inside it his spine lies flat, three jelly cushions sip water through bendy straws from fat droplets (slurp 558-580: cheeks hollow, the droplets shrink), and plump up happily (580-600); **"BOING. (617)"**: the cushions spring fat in the inset ("BOING!"), BEAN stretches longer under the duvet and his FEET POP out of the end of the bed (feet 617-622), toes wiggling; the inset shrinks away (622-630); **PORTAL 2 (bounce): push through the open window into the MOON (626-646)** |
| 5 THE TURN: SPACE | 646-878 (dissolve 640-652; CLOUD WIPE 862-892, cut at 878) | SPACE | space | out of the moon's disc the camera pulls back (646-674) out of the station's round PORTHOLE (Earth's blue limb, the hard low sun): **"NOW (651) the weird part."**: the cold space light: a generic station module; **"In SPACE (708),"**: the ASTRONAUT floats in from screen-left doing a slow somersault (astroAt.roll 696-730), lands upright-ish mid-frame, waves; **"there's NO GRAVITY (738) to SQUASH you (752)."**: GRAVITY's "OUT OF OFFICE" sign (a wooden door-hanger, his grumpy face doodle, big letters) drifts through the frame, tumbling slowly (signAt 728-790), maybe his empty little chair drifting behind; glide (772-792) to the astronaut whole: **"So astronauts GROW (807) up to FIVE (823) CENTIMETRES (831) taller (847)."**: he stretches like a cat waking up (arms up, a long "ahh", stretch 800-822) and visibly grows taller (his torso lengthens, a little "boing" in his back); a yellow MEASURING TAPE unrolls beside him, its reading climbing to a big "+5 cm" (tapeAt 816-866); smug on "taller"; **the CLOUD WIPE (862-892): pink-gold dawn clouds billow up the frame (we fall home through them)** |
| 6 HOME + BUTTON | 878-1110 (under the clouds) | ROOM | morning | the clouds part (880-892) on DAWN: C6window looks out of BEAN's open bedroom window at the back GARDEN (dewy lawn, long shadows, mist, the low pink-gold sun): **"Then they come HOME (899)..."**: a generic CAPSULE sways down from the sky under a big striped orange-and-white PARACHUTE (capsuleAt 878-906) and SPLASHES into the kiddie PADDLING POOL (906: a big water crown, the pool sloshes; the canopy collapses over the lawn 906-930); the hatch pops (910-916), the astronaut climbs out, still tall, proud, onto the lawn (astroAt.climb 912-934); **"and SHRINK (940) right BACK (956)."**: GRAVITY, back from holiday (sunhat, a tiny suitcase), drops onto his head: BOOP (936-944), he squashes back to normal height (shrink 938-956), deflated; glide (962-986) from the window to the chart (the window + the garden hand over to BEAN: something on screen every frame): **"Want to be TALL (999)?"**: BEAN at the chart, a slice of TOAST in his hand, up on tiptoe, chin up (tiptoe 994-1014); **"MEASURE (1030) yourself (1040) before BREAKFAST (1061)."**: the pencil on his head, a new mark lands HIGH (1040-1050), he grins proud, takes a huge CRUNCH of toast (1062-1068: crumbs); a wink to camera (1086-1096); hold to 1110 |

Transitions: 1->2 PORTAL 1 (bounce): push into BEAN's X-RAY disc (the crisp XRAYPORT card: fx_port drawXrayFace) -> 12-frame
dissolve at the same screen size into the SPINE TOWER's hero section (vertebra / cushion / vertebra: the SAME drawing as the
disc's inside) -> pull back to the whole tower | 2->3 THE ONE HARD CUT (the shrinking tower -> the squashed meme) | 3->4 the
LIGHTS-OUT (fx_vision LightsOut: dark by 478, the cut at 479, the moonlight fades up 481-492) | 4->5 PORTAL 2 (bounce): push
through the open window into the MOON (MOONPORT card: drawMoonFace) -> dissolve into the station's round PORTHOLE (the same
round shape + size, Earth's limb inside) -> pull back into the station | 5->6 the CLOUD WIPE (fx_vision CloudWipe: covered
872-880, the cut at 878, clears 880-892 on the garden through the window).

## Beat list (frame per key word; story.ts W / WF / BEAT)
you 0, **wake 6, up 13** (eyes pop 5-9, spring 12-30) | glide 12-36 | **bed 42** (mark 40-48, look 52-66) | glide 56-76 |
about 67, **centimetre 78** (zoom 72-122), **taller2 92** (smug 88-130) | **tonight 131** (timelapse 126-150), **gone 144**
(deflate 138-152, poof 138-148) | x-ray 150-160 | portal 1 158-206 (dissolve 176-188) | between 176, bones 191, **spine 208** |
**twentythree 225** (wave 222-252, "23"), **squishy 240** (jiggle 238-256), **cushions 252** | glide 268-290 | all 292, day
301, **gravity 317** (drop 306-317), **squeezes 331** (squash 328-348) | **water 380, leaks 388, out 396** (leak 378-420,
drain 378-444) | you3 424, **literally 431** (sink 400-444) | **cut 445 (HARD CUT): SHRINK 445 (THE PEAK)** | lights-out
474-492 (cut 479) | **night 485** (yawn 488-504), lie 505, **flat 513** (flop 506-516) | **cushions2 546** (inset 534-630),
**slurp 560** (558-580), **back 582, up2 589** (plump 580-600) | **boing 617** (feet 617-622) | portal 2 626-674 (dissolve
640-652) | **now 651 (THE TURN)**, weird 661, part 669 | **space 708** (somersault 696-730) | theres 723, **no 733, gravity2
738** (sign 728-790), **squash 752** | glide 772-792 | so 785, astronauts 792, **grow 807** (stretch 800-822), **five 823,
centimetres 831** (tape 816-866), **taller3 847** | cloud wipe 862-892 (cut 878) | then 880, **home 899** (capsule 878-906,
**splash 906**) | hatch 910-916, climb 912-934 | **shrink2 940** (boop 936-944, shrink 938-956), **back2 956** | glide 962-986 |
want 987, **tall 999** (tiptoe 994-1014) | **measure 1030**, yourself 1040 (mark 1040-1050), **breakfast 1061** (crunch
1062-1068) | wink 1086-1096 | TOTAL 1110.

## THE PEAK: frame 445
The hard cut is at **445** (BEAT.cut, the first frame of shot 3) and the MEME is FULLY on at **445** (BEAT.peakFace, one
warm-white flash + a camera kick), exactly on "shrink" (445). Why here: (1) the line is a wind-up and a punch: "...water leaks
out. You literally" (the tower sinking is the wind-up) "SHRINK." The viewer hears the payoff ON the face; (2) it pays off the
mechanism we just watched (gravity squashing, water leaking) on BEAN himself: the cushions' squash becomes his whole body's
squash, GRAVITY is still sitting on top; (3) it is the biggest jump in the film: a wide warm cavern -> his squashed face in hot
pop-art light; (4) it sits at 40 % and closes act one; the lights clicking off over him is the button on the gag and opens the
night. Make it hilarious: a concertina body with bellows pleats, a head squashed into a wide pancake with bulging eyes and puffed
cheeks, a tiny strained "eeee" mouth, his hair flattened, GRAVITY reading the paper / arms folded on top like a hat. Never strobe:
two-drawing jitter on frame pairs (peakAt.buzz). The meme sits clear of the caption band (captions 0.88: his feet) and the
watermark corner (GRAVITY's top < 30 % from the frame top is fine only if x > 420 px).

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (1110), `MIX_SAMPLES` (1776000), `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`, `Look`
  ("dawn" | "eve" | "spine" | "peak" | "night" | "space" | "morning"), `Place` ("room" | "spine" | "space"), `keys`, `beat2`,
  `FLASHES`, state: `tallAt` (tall, squash, smug), `beanTopY`, `wakeAt` (sleep, wake, spring, pencil, look, deflate, xray),
  `markAt` (hi, zoom, poof, clock), `beanAt`, `cushAt` (fill, squash, wave(i), jiggle, leak, strain), `spineStack` (vy(k),
  cy(i), ch, top, bulge), `gravAt` ({p, k, sc, plop, smug}), `peakAt` (meme, buzz, squeak), `lightsAt(f)` ({dark}), `nightAt`
  (yawn, flop, inset, slurp, plump, boing, feet, stretch), `astroAt` ({p, roll, stretch, smug, k, top, climb, shrink}),
  `signAt` ({p, rot, k}), `tapeAt` ({k, cm}), `cloudAt(f)` ({k}), `capsuleAt` ({p, sway, chute, splash, hatch}), `endAt`
  (tiptoe, pencil, toast, crunch, wink, proud), `TALL_PAL`; contract points ROOM/SPINE/SPACE, ROOM_BACK, ROOM_CEIL, WIN_L/W/H,
  CHART_L/CHART_W, MARK_LO_Y/MARK_HI_Y/PEAK_TOP_Y, BED_L/BED_LEN/BED_WID/MATTRESS_Y, BEAN_BED_HEAD_L, FEET_L, FEET_POP_L,
  BED_SIT_L, BED_STAND_L, BEAN_CHART_L, XRAY_L/XRAY_D, CLOCK_L, INSET_L/INSET_W, MOON_L/MOON_D, POOL_L/POOL_D, ASTRO6_L,
  TOWER_Y0, VERT_N, CUSH_N, VERT_H, VERT_R, CUSH_R, CUSH_H_MIN/MAX, CUSH_HERO, SECT_D, SECT_L, SPACE_BACK, PORT5_L/PORT5_D,
  ASTRO_L, SIGN_L; `CAMS`, `RIDE`, `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `ROOMD`, `SPINED`, `SPACED`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS`
  (all 7), `SunKey`, `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`.
- body.ts (b): `TOWER_AT`, `cushFace(id,t,i)` (the front centre of cushion i: cast's face cards + fx's droplets start there),
  `class Body`. props.ts (b): `BED_AT`, `CHART_AT`, `CLOCK_AT`, `POOL_AT`, `class Props` (the capsule MUST sit at story
  capsuleAt.p; the morning mark at MARK_HI_Y draws on markAt.hi).
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "grav" | "astro" | "cush<i>"), `handAt(id,t,who)`,
  `BEAN_SC`, `BEAN_CHART_AT`, `XRAYPORT_AT` (== ROOM + XRAY_L exactly), `ASTRO_SC`, `CUSH_FACE_SC`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `XRAYPORT_C`, `MOONPORT_C`, `portK(id,f,face)`; fx_port.ts `drawXrayFace(g, cx, cy,
  R, {k})`, `drawMoonFace(g, cx, cy, R)` (THE shared portal pictures: fx's cards; body's hero section + sets' moon + porthole
  rim must match them); fx_vision.tsx `LightsOut({f, dark})`, `CloudWipe({f, k})`.

## Looks (looks.ts; first pass in place)
dawn (the SUNRISE bedroom: a honey low sun straight through the open back window = backlight, window-shaped pools across the
bed, floor + up the chart, long shadows toward the camera, blue shade, warm dust in the shafts) -> **eve (126-150, the
timelapse: the pools sweep across + fade, the sky in the window goes blue with a last pink band, a warm lamp: blue evening)** ->
spine (the warm amber cavern: a low warm key from screen-left-back, violet-blue shade, haze, caustic light through the jelly)
-> HARD CUT peak (pop-art) -> night (cold moon through the window, indigo shade, a warm nightlight: still RULE 3: the moon is
LOW, long barred moon shadows) -> **space (THE TURN at 651, as the portal lands: a hard white sun very low on Earth's limb =
a cold rim through the porthole, blue earthshine fill, inky shade: felt at once)** -> morning (a pink-gold dawn over the
garden + into the bedroom, mist, long shadows, blue shade). SUN GROUPS (SUN_BEARING / SUN_EL): room = dawn + eve + peak +
morning (shots 1, 3, 6: SUN_FROM 3:1, 6:1); night (4: SUN_FROM 4:1, its own bearing, toward the moon); spine (2); space (5).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/tl_<name>/videos/tall/` (already created from the base; merge
base = /home/user/lookmatch/tall_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit
story.ts / world.ts / Tall.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W /
WE / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code
against the names; the lead merges. Do NOT touch src/videos/tall (the lead's base), src/videos/blush or any other short (copy
what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | tl_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_room / sets_spine / sets_space (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | tl_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex) |
| c CAST + FX | tl_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_yawn, cast_folk, cast_kids), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox tl_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: markAt.clock (the timelapse), nightAt (the
nightlight), lightsAt (none: overlay), PORTAL_SPANS (the moon + the porthole), capsuleAt (the garden's reaction: none needed).
Technique: asleep / headrush sets_room.ts (an interior lit by a low sun through a REAL window hole: imat, setAperture, the
blinds), jerk/sets.ts (the moonlit BEDROOM: the barred moonbeam, glow stars, the moon + the night garden), blush sets_head.ts /
headrush sets_body.ts (fleshy interiors), sets_kit imat / Aperture / lset.
- **THE BEDROOM + GARDEN (sets_room.ts; ROOMD)**: the hero set (shots 1, 3, 4, 6). A cosy, lived-in, painted kid's bedroom:
  warm plaster walls (a soft stencilled pattern), honey floorboards, a rag rug, a shelf with a toy rocket + a globe + books (no
  titles), a couple of posters (a dinosaur, the planets: shapes only, no text), a toy box, the DOOR at the right with its LEFT
  CASING painted as a RULER (the HEIGHT CHART: crisp ticks, a few old pencil marks are props'), **the big open casement WINDOW
  over the bed (a real hole: casements swung out, curtains tied back, a deep sill)**; outside: the back GARDEN at 3-10 m (a
  dewy lawn, a fence, a big tree at the SIDE (never in the moon / pool lines), a washing line with socks, hedges, rooftops +
  chimneys beyond, the sky). Rigs: dawn (the low sun straight through the window: long window-shaped pools raking across the
  bed + floor + up the chart, the garden backlit, mist), eve (the timelapse end: blue evening, the sky in the window
  blue-violet with a last pink band, a warm lamp pool), peak (pop-art: the room's colours pushed hot), night (the cold MOON in
  the window (MOON_L: a painted disc that matches drawMoonFace + a halo; stars), a barred moonbeam across the bed, a warm
  nightlight, glow stars on the ceiling), morning (dawn: pink-gold, the garden misty + sparkling). Behind BEAN at the chart:
  the casing + wall SHARP, nothing busy right behind his head (no clock, no poster corner growing out of it).
- **THE SPINE CAVERN (sets_spine.ts; SPINED)**: a warm, painted, fleshy cavern round the tower: soft pink-amber walls with a
  faint muscle-fibre pattern, back-muscle "curtains" hanging in folds, rib ARCHES overhead (ivory, like a cathedral), the
  pelvis as a broad bony floor/plinth, glowing haze + a few floating motes; the low warm key from screen-left-back, violet-blue
  shade; behind the tower in C2tower / C2top: SHARP and calm (not busy behind the cushion faces).
- **THE SPACE STATION (sets_space.ts; SPACED)**: a GENERIC cartoon module: off-white quilted padded panels, chunky yellow
  handrails, velcro patches, cable bundles, a laptop on an arm, stowage bags, a sleeping bag on the wall, little lights; NO
  logos, flags, patches or text; **the round PORTHOLE (a thick padded rim + bolts, the glass clear) with EARTH outside: a
  huge blue sphere with clouds + a thin bright atmosphere line, its limb across the porthole's lower third, the low HARD white
  sun just above it (a star burst is lightfx), stars**. Rig: space (cold rim + blue earthshine).
- **LOOKS (looks.ts)**: tune all 7 per RULE 3 (first pass in the file). The timelapse ramp dawn -> eve (126-150) must sweep,
  not just dim. THE TURN (space) must read as a different world the instant the portal lands (646-652).
- **LIGHTFX (lightfx.ts + lightfx_place.ts RoomFx / SpineFx / SpaceFx, all NOINK, transparent, depthWrite false)**: see the
  lightfx.ts header: the sunrise shafts + dust through the window, the timelapse SWEEP of the window pools (markAt.clock: one
  smooth sweep across the floor + up the walls), the evening lamp pool, the peak pop-art glow behind BEAN, the moonbeam + moon
  halo + nightlight, the cavern's warm glow + caustics through the jelly, the station's sun glint + earthshine + cold rim. Guard
  faces (cast headAt). Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox tl_interior)
Contract: see "Contract exports". Story state: spineStack, cushAt, gravAt (the tower's shudder on the plop), markAt,
capsuleAt, PORTAL_SPANS (the hero section). Technique: body_mat (Batch, glassMat, tmat, jelly shaders: headrush body_pipes.ts
translucent vein pipes, yawn body_pipe.ts liquid fronts, blush body_cheek.ts the membrane), props_tex.
- **THE SPINE TOWER (body.ts)**: the hero of shot 2 (seen whole from ~14 m in C2tower and close from ~4 m in C2top; the portal
  pull-back starts at ~0.2 m from the hero section): 24 chunky cartoon VERTEBRAE (ivory bone, a warm porous texture, ink lines:
  a rounded drum + little side wings + a spinous fin at the back, a slight taper toward the top, seeded variation) and 23 JELLY
  CUSHIONS (glossy translucent aqua: a water-balloon / jelly-donut look, a bright rim highlight, bubbles inside, a WATER LEVEL
  you can see: it drops as cushAt.fill drains; squash flat + bulge sideways with spineStack.bulge / ch; wobble on cushAt.jiggle;
  thinner + paler when drained). Every y from spineStack. Keep each cushion's front clean round cushFace(i) (cast's face card
  sits 3 cm in front). Puddles on the vertebra ledges + at the foot as the water leaks (cushAt.leak / fill). **The hero section
  (vertebra 11 / cushion 11 / vertebra 12) crisp at ~0.2 m (>= 2048 textures or shaders) and matching drawXrayFace's colours
  (TALL_PAL).** It must READ at phone size: "squishy cushions between bones".
- **PROPS (props.ts)**: ROOM: the BED (BED_AT: a chunky painted wooden kid's bed: headboard at -x, a LOW footboard so the feet
  pop out over it, mattress (top MATTRESS_Y) + a fitted sheet; the duvet + pillow are CAST's), the chart MARKS on the casing
  (CHART_AT: a few old marks lower down, last night's at MARK_LO_Y, this morning's at MARK_HI_Y drawn in by markAt.hi as a
  pencil stroke growing across, never a pop; shot 6 the same on 1040-1050), the WALL CLOCK (CLOCK_AT: hands whizz on
  markAt.clock 126-150), a bedside table + LAMP (on in eve/night, the glow is lightfx), slippers, a toy rocket, a toy box;
  the GARDEN: the inflatable PADDLING POOL (POOL_AT, POOL_D: water that sloshes on the splash), a garden chair, a watering can;
  **THE CAPSULE (capsuleAt: a GENERIC cartoon cone capsule: a scorched heat shield, a round hatch window, NO logos / flags /
  text) under a big STRIPED PARACHUTE (orange + white gores, lines to the capsule) swaying down 878-906 into the pool (it must
  stay inside the C6window frame from ~885: start it above the frame and let it descend INTO view), the canopy collapsing over
  the lawn 906-930, the hatch popping 910-916**. SPACE: station clutter (a floating clipboard, a pen, a drink pouch, a
  toothbrush drifting slowly), GRAVITY's empty little chair drifting (728-790, behind fx's sign). No logos. Nothing in a camera
  space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox tl_cast)
Contract: see "Contract exports". All new drawings in blush/headrush style (technique: cast_bean.ts + cast_kit (faces, hands),
jerk/cast.ts + jerk/fx.ts (BEAN IN BED: drawBed), cast_folk.ts / cast_kids.ts (generic folk), fx_cards.ts, bridge/toon.ts Pen).
Expressions land 0-3 frames before their word. One feeling per line.
- **BEAN** (cast_bean.ts; striped tee, joggers, the green headset round his neck: keep him the channel's BEAN; pyjama-ish is
  fine): **HEIGHT**: standing at the chart, his HEAD TOP sits EXACTLY at beanTopY(id,t) (stretch the torso/legs, never the
  head); the marks must line up with his head top on 42 (morning), 144-152 (he sinks to last night's mark), 1040 (morning).
  Poses: asleep in bed (shot 1 0-6, a little smile, the sun on his face), the eyes-POP wake take, the SPRING out of bed (a
  leap: airborne drawing, arms up), landing flat against the chart, the pencil flat on his head (in his hand), the
  double-take at the marks, SMUG (chest out, chin up, eyebrows wiggling), the DEFLATE (a sad sag, droopy eyes), the torso kept
  still + uncovered for the X-RAY (148-182); **THE PEAK (445-479): the squashed accordion MEME** (see THE PEAK; its own card:
  pad it); shot 4: a huge yawn beside the bed, the FLOP back onto the bed (standing -> lying over >= 6 frames, a squash on
  landing), LYING in bed under the duvet (one card: pillow + duvet in it), asleep with a smile, the BOING stretch: the duvet
  pulls up as he lengthens and his FEET POP out over the footboard (FEET_POP_L), toes wiggle; shot 6: at the chart with a slice
  of TOAST (in his hand, bite marks after the crunch), tiptoe + chin up on "tall", the pencil, the proud grin, the CRUNCH, the
  wink. **The bed linen**: the duvet + pillow are always cast's: in-card while he lies in bed; a separate "linen" card (a
  rumpled duvet heap) whenever he is out of it (shot 1 after the leap: the duvet lands where the leap's throw ends, the same
  drawing, no pop; shot 4 before the flop: a made bed; shot 6: rumpled).
- **GRAVITY** (new cast_grav.ts): a grumpy cast-iron WEIGHT guy: a squat black-iron kettlebell/anvil body with a handle loop on
  top, stubby legs, little arms, heavy-lidded eyes, a scowl, a five-o'clock shadow; NO text on him. Shot 2: drops in (a falling
  drawing), PLOPS on the tower top (gravAt.plop: a squash + a "hmph"), sits, arms folded, smug (gravAt.smug); shot 3: sits on
  BEAN's squashed head, arms folded (or reading a newspaper with no text); shot 6: back from HOLIDAY (a sunhat, a tiny
  suitcase), drops onto the astronaut's head: BOOP, smug. His size per shot = gravAt.sc.
- **THE CUSHION FACES** (new cast_cush.ts): cute faces on the 23 jelly cushions (cards at cushFace(i) + 3 cm, CUSH_FACE_SC):
  big shiny eyes, a little mouth, tiny nub arms at the sides: rest = content little smiles; wave(i) = a tiny wave hello (a nub
  arm up); jiggle = wobbly happy; strain = squeezed, cheeks puffed, eyes squeezed shut, sweat; drained = tired, droopy. Seeded
  variety (freckles, a tooth gap, sleepy one). Two-drawing alternations on frame PAIRS only. Keys "cush*".
- **THE ASTRONAUT** (new cast_astro.ts): a GENERIC cartoon astronaut bean (white suit or coveralls with plain panels, a
  helmet-less round bean head, a happy face; NO flag, logo, patch, name text): floating somersault (astroAt.roll), a wave, the
  cat STRETCH (arms up, a long happy "ahh", eyes shut) and GROWING (astroAt.stretch: his torso lengthens 6 %+ visibly), smug;
  shot 6: wet, climbing out of the hatch, proud, then BOOPED (GRAVITY on his head) and squashed back (astroAt.shrink), deflated
  "aw". ASTRO_SC.
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): see the fx.ts header for the full list.
  Musts: **the XRAYPORT card** (portK "xray": blooms in on wakeAt.xray 150-160, on through the dissolve: crisp at 2048 as the
  camera reaches it: drawXrayFace = the spine section that matches body's hero section); **the MOONPORT card** (portK "moon":
  drawMoonFace, crisp at 2048); **the ZOOM BUBBLE** ("1 cm" + two huge marks + a ruler, >= 5 % frame height letters, its tail to
  the marks, off BEAN's face, in frame); the "23" counter (big, beside the tower, off the cushion faces); the DROPLETS (fat
  blue cartoon water drops arcing out of the cushions + splats: must read at phone size); **THE X-RAY INSET** (shot 4: >= 30 %
  of the frame width, the slurping straws + BOING must read); **the "OUT OF OFFICE" SIGN** (>= 5 % frame-height letters,
  tumbling slowly, in frame); **the MEASURING TAPE "+5 cm"** (big, beside the astronaut, off his face); the SPLASH (a big
  water crown in the pool); the BOOP star; the toast CRUNCH crumbs; the wink sparkle. **fx_vision.tsx** (Tall.tsx draws it):
  `LightsOut` (the meme's clean exit: dark by 478, fully dark 478-481, the moonlight lifts 481-492) and `CloudWipe` (painted
  pink-gold dawn clouds rushing UP, covered 872-880, clearing 880-892: rich, layered, crisp at 1440x2560). Two-drawing
  alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal
  push / hard cut / wipe (except the portal faces).

**cam (lead, second wave, not a build agent):** story.ts CAMS / RIDE / PORTALS + Tall.tsx CAP_Y, after the merge (the leap
glide, the zoom framing, the x-ray push, the tower reveal + the top glide + the sink drift, the meme framing, the bed framing
with room for the inset + the moon, the porthole pull-back, the float + tape framing, the window -> chart glide).

## AUDIO (sound agent; audio = /home/user/tall-short/audio/mix.wav, muxed by out/runtall.sh with -shortest)
Copy the synth pipeline from **/home/user/blush-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis
only, no samples, no downloads, no voice cloning) into /home/user/tall-short/audio/, retarget build.py (FPS 30, **TOTAL 1110,
DUR 37.0 s, N = 1776000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (48 kHz mono), words
../voice/words.json), and write **mix.wav: exactly 1776000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems:
stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave
(frames == 1776000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a
key word (wake, up, taller, bed, centimetre, tonight, gone, spine, twenty-three, squishy, cushions, gravity, squeezes, water,
leaks, out, literally, shrink, night, flat, slurp, back up, boing, now, weird, space, gravity, squash, grow, five, centimetres,
taller, home, shrink, back, tall, measure, breakfast).
Sound world: the dawn bedroom = birdsong outside, a soft room tone, a distant milk-float hum; the spine = a warm, wet, cavernous
interior (soft heartbeat-ish thump far away, gentle drips, jelly squelches); the night = crickets, a soft breeze in the curtains,
a far owl; space = a low station hum, fans, beeps, soft relay ticks; the dawn garden = birds, a sprinkler-ish hiss, a dog far
away.
**The PEAK sting must be LOUD and COMEDIC**: at the hard cut 445 everything else cuts dead and a huge cartoon sting hits: a
pop-art brass "BWAAMP!" + an orchestra hit + a cymbal crash, with an ACCORDION SQUISH (a wheezy squeezebox chord bending DOWN
like bellows collapsing) and a squeaky-toy "EEEK" on "shrink" (445-460), a low tuba "bwomp" as GRAVITY settles (452); keep it
the loudest moment of the mix (the hit stem near the limiter; the voice stays intelligible: the sting sits ~-6 dB under "shrink"
while it is spoken and blooms right after it, 460-474); then **the LIGHT SWITCH "CLICK" at 474** + the hum of the room dying,
near-silence 478-481, the night ambience fading up with the moon (481-492).
Music map: A HOOK (0-176) a bright, bouncy morning tune (pizzicato + glockenspiel + a whistled melody, a light brushed groove):
it leaps up with BEAN, a "ta-da" sting on the high mark, a smug little trombone "wah-WAH" up on "taller"; the TIMELAPSE
(126-150) a fast-forward tape-whizz of the tune + a clock tick-rattle, landing on a sad sagging slide-whistle DOWN on "gone";
the x-ray "vwooom" into portal 1; B SPINE (176-445) a squishy, playful tuba + marimba bounce, the cushions' "hello" as a rising
xylophone run (222-252, 23 notes, bottom-to-top), a jelly "boing-oing" on "squishy"; GRAVITY's entrance = a falling whistle +
a huge cartoon THUD (317) + a grumpy tuba motif; the squeeze = creaking + groaning jelly; the leak = a run of drippy "plip-plop"
notes + squirts; the sinking = a descending trombone glissando into the cut; C PEAK (445-479) the sting above; D NIGHT
(479-646) a soft lullaby (celesta + muted strings) over the crickets; the flop = a cosy "flump"; the slurp = three comic straw
SLURPS (558-580) + gulps; the plump = rising bubbly bloops; **"BOING" (617) = a big spring BOING + a toe-wiggle pluck**; the
moon push = a shimmering rising swell; E THE TURN (646-878) a sudden cold, floaty, wondrous theme (soft synth pads, a music-box
celesta, a slow pulse: weightless) the instant the portal lands, the somersault = a slow "whoosh-loop", the OUT OF OFFICE sign
= a gentle wooden "tonk" as it tumbles + a cheeky two-note doorbell, the stretch = a long rising "ahh" swell + a creaky
"stretch" squeak, the tape = a ratcheting "zzzip" climbing to a bright "DING" on "+5 cm"; the cloud wipe = a big rising airy
whoosh + a soft re-entry rumble; F HOME + BUTTON (878-1110) the morning tune returns warmer, the parachute = a canvas flutter,
the SPLASH (906) = a big cartoon splash + the pool sloshing, the hatch "clunk-pop", the BOOP (940) = a falling whistle + a
rubbery "boop" + a deflating squeak (938-956), the glide = a soft whoosh, "tall?" = a hopeful rising pluck, the pencil
scribble (1040-1050), a "ta-da" sting, the toast CRUNCH (1062), a wink "ting" (1090), a last warm chord, out by 1110 (no tail
past 37.0 s).

| frame | cue |
|---|---|
| 0-182 | dawn bedroom: birdsong outside, a soft room tone, a warm sunrise pad |
| **5-9** | the eyes POP: a comic "boing-ping" |
| **12-30** | the SPRING out of bed: a springy "BOIOING" + a duvet whoosh, the landing thump against the casing (30) |
| 34-58 | the pencil scribble on the casing (40-48) + a "ta-da" pluck (48) |
| **72-122** | the ZOOM bubble: a magnifier "zoom-in" swish (72), a tiny "ding" on "1 cm" (80); smug trombone "wah-WAH" up (90) |
| **126-150** | the TIMELAPSE: a fast-forward whizz of the music + clock ticks rattling, birdsong -> evening crickets, a lamp click (148) |
| **138-152** | the DEFLATE: a sad slide-whistle DOWN + a deflating balloon "pfffff" (on "gone" 144), a tiny "poof" (142) |
| **150-188** | PORTAL 1: an x-ray "vwooom" hum (150-160), a warm whoosh INTO the disc, a jelly "bloop" at the dissolve (182) |
| 182-445 | the SPINE cavern: a warm wet room tone, a far heartbeat thump, soft drips |
| **222-262** | the cushions wave: a 23-note rising xylophone run bottom-to-top; on "squishy" (240) a jelly "boing-oing" wobble |
| 268-290 | the glide up: a soft rising whoosh |
| **304-322** | GRAVITY: a falling whistle (304-317), a huge cartoon THUD + tower creak (317), a grumpy "hmph" |
| **328-352** | the SQUEEZE: creaking + groaning jelly, squeaky strain |
| **378-420** | the LEAK: squirts + a run of drippy "plip-plop" notes, little splats |
| **400-444** | the SINK: a descending trombone glissando, the tower creaking down |
| **445** | THE HARD CUT: everything cuts dead -> |
| **445-474** | THE PEAK: a huge "BWAAMP!" + orchestra hit + cymbal crash (445), an ACCORDION SQUISH bending down + a squeaky-toy "EEEK" (445-460), a low tuba "bwomp" as GRAVITY settles (452), a wheezy bellows breath (462-472) |
| **474-492** | the LIGHTS-OUT: a light switch CLICK (474), the room hum dies, near-silence 478-481, crickets + a soft breeze fade up (481-492) |
| 481-646 | the NIGHT: crickets, a breeze in the curtains, a far owl; a soft lullaby (celesta + muted strings) |
| 488-504 | the yawn: a big sleepy yawn (formant synth, cartoony) |
| **506-516** | the FLOP: a cosy "flump" + a bedspring creak (513) |
| 534-542 | the x-ray inset pops up: a soft "blip" |
| **558-580** | the SLURP: three comic straw slurps + gulps |
| **580-600** | the PLUMP: rising bubbly bloops |
| **617-625** | "BOING": a big spring BOING + bedsprings + a toe-wiggle pluck (620) |
| **626-652** | PORTAL 2: a shimmering rising swell into the moon, a soft "whum" at the dissolve (646) |
| **646-878** | SPACE: the music cuts to a cold, floaty, wondrous theme the instant the portal lands; a low station hum, fans, soft beeps |
| 696-730 | the somersault: a slow looping whoosh |
| **728-790** | the OUT OF OFFICE sign: a gentle wooden "tonk" tumble + a cheeky two-note doorbell (740) |
| 772-792 | the glide: a soft whoosh |
| **800-822** | the STRETCH: a long happy "ahh" swell + a creaky stretch squeak + a little spine "boing" (807) |
| **816-850** | the TAPE: a ratcheting "zzzip" climbing, a bright "DING" on "five" (823) / "+5 cm" (840) |
| **862-892** | the CLOUD WIPE: a big rising airy whoosh + a soft re-entry rumble, a breath of silence at the cut (878) |
| 880-1110 | the dawn garden: birds, a far dog, the morning tune warmer |
| **878-906** | the parachute: canvas flutter + creaking lines, a descending "wheee" whistle |
| **906-930** | the SPLASH: a big cartoon splash (906) + the pool sloshing, the canopy flopping onto the lawn |
| 910-934 | the hatch "clunk-pop" (912), squelchy wet footsteps on the lawn |
| **936-956** | the BOOP: a falling whistle, a rubbery "BOOP" (940), a deflating squeak (944-956) |
| 962-986 | the glide: a soft whoosh |
| 994-1014 | "tall?": a hopeful rising pluck, a tiptoe creak |
| **1034-1052** | the pencil scribble (1040-1050) + a "ta-da" sting (1050) |
| **1062-1068** | the toast CRUNCH |
| 1086-1096 | the wink: a "ting" |
| 1080-1110 | the last warm chord, out by 1110 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the bubble, the counter, the inset, the sign, the
  tape, the burst cards; colours blend, never switch). Steps only at the hard cut 445, under the black at 479 and under the
  clouds at 878.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal pushes are
  the lead's exceptions). The portal-2 push flies through the window opening: nothing there (curtains tied back, casements
  swung out of the line).
- **Props, cords, effects sane**: nothing crosses a face; held props are drawn IN the hand; no limb cut by a canvas edge (pad
  every card that bends, stretches, squashes or flops); no prop reads as something rude; no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words**: BEAN's whole face on wake / up; BEAN + both marks on bed / centimetre / gone;
  the tower (and its cushions) on spine / twenty-three / cushions; GRAVITY + the top cushions on gravity / squeezes; the
  droplets on leaks; the meme + GRAVITY on shrink; BEAN + the bed on flat; the inset on slurp / boing + his feet on boing; the
  porthole on now; the astronaut on space / grow / five (+ the tape); the sign on gravity2 / squash; the capsule + the pool on
  home; the astronaut + GRAVITY on shrink2; BEAN + the high mark on tall / measure / breakfast.
- **No sun-shadow seams on faces** (world.ts: no character card receives sun shadows); no hard lightfx glow edge across a face;
  no window-mullion or casement shadow across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the chart marks sit >= 3 mm proud of the casing); side-by-side cards >= 3 cm apart in z.
  Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (vertebrae, cushions, books, stars, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/tl_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/tl_<name>/index.tsx COMP=TallShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/tall/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 4, 8, 16, 24, 32, 44, 60, 80, 100, 120, 134, 144, 152, 160, 172 | spine 186, 200, 212, 230, 246, 260, 280,
  300, 312, 320, 336, 350, 384, 396, 410, 430, 444 | peak 445, 452, 462, 472, 476 | night 480, 486, 496, 512, 520, 540, 560, 575,
  590, 610, 618, 624, 632, 640 | space 648, 656, 670, 690, 710, 730, 745, 760, 780, 800, 812, 826, 840, 852, 866, 874 | home
  880, 890, 900, 906, 912, 924, 940, 950, 962, 974, 986, 1000, 1010, 1032, 1046, 1064, 1090, 1109.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
