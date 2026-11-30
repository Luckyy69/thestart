# "Blood Falls Down" (why you see stars when you stand up too fast): build brief (shared by all agents)

Bean Stories short #23. Vertical cartoon science short, 38.5 s (TOTAL **1155 frames @ 30 fps** = `HEADRUSH_FRAMES`; voice
37.1 s, last word "toilet." ends 1112 + a ~1.4 s button), final render 2K (1440x2560). SAVING MODE: this skeleton is a
copy of "The Door Did It" (src/videos/door, brief /home/user/lookmatch/DOOR_BRIEF.md): same post chain, look/light
system, captions, watermark, portals, BEAN (cast_bean.ts) and the finished golden-hour/dusk LIVING ROOM (sets_room.ts,
now with asleep's "room" + "peak" rigs back in). REUSE the kits (sets_kit / sets_tex / lightfx_kit / cast_kit / fx_draw /
fx_pop (= door fx_door) / body_kit (= door edit_kit = asleep line_kit) / props_tex / props_tv), and asleep's BRAIN HQ
switchboard room (asleep/brain.ts + line_tex.ts), cable look (line_cable.ts) and IT room (sets_it.ts) wherever they fit;
change only what the story needs. Make it insanely good AND FUNNY. House style: flat bean-head characters (Canvas2D
cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines. Family-friendly;
every character GENERIC (no real-person likeness). **Pilots + jets: generic cartoon only: NO real insignia, roundels,
flags, squadron marks, tail codes, logos or recognisable real aircraft types.** The toilet gag stays TASTEFUL (a strain
face + a little toilet icon; no bodily anything). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.**
Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Headrush.tsx; captions take a per-frame
`y`, Headrush.tsx CAP_Y). Keep captions clear of faces.

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Stand up too fast, and your blood falls down. Seriously."). It climbs to ONE
   twist: fighter pilots get it so badly they BLACK OUT, so they train to squeeze their whole body "like they're stuck
   on the toilet". Button: BEAN, at dusk on his couch, tries the pilot squeeze, stands up slowly: no stars. Thumbs-up.
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides + RIDEs +
   portal transitions. Exactly ONE hard cut (480, back into the living room; the peak "Whoa... head rush!" follows on
   the still camera).
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns: golden room -> the warm rosy
   body city -> it drains dim + grey on "grey and sparkly" -> HARD CUT golden room -> pop-art MEME light -> golden ->
   body city -> hot red ALARM on "SQUEEZE!" -> warm again on "few seconds" -> THE TURN "Now the weird part" (883): the
   cool high-altitude SKY BLUE over a cloud sea, a low sun -> the evening-blue room at dusk.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak ("Whoa... head rush!", fully on 488).

## Read first
- Script/facts: /home/user/headrush-short/SCRIPT.md; words: /home/user/headrush-short/voice/words.json (-> words.ts,
  generated: W = word starts (s), WF = word frames; repeats get suffixes: up..up4, your..your8, and..and5, the..the5,
  so..so3, they..they3, but2, it2, in2, a2, to2, heart2, blood2, back2, squeeze2; "they're" -> theyre).
- Timeline + contracts: **src/videos/headrush/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, bodyAt, peakAt, neckAt, turnAt, endAt,
  visionAt; contract points BEAN_SOFA_L, BEAN_UP_L, XRAY_L/XRAY_D, XRAY2_L/XRAY2_D, FACE6_L/FACE_D, TV_L/TV_N/TV_R, POOL,
  RING_L/RING_D, VEIN_X/VEIN_Z/VEIN_Y0/VEIN_Y1/VEIN_R, HEART_DECK, HEART_L/HEART_W, CRANK_L, WORKER_L, INLET_L, NECK_DECK,
  GATE_L, BOUNCER_L, GAUGE_L/GAUGE_D, TUBE_X/TUBE_Z/TUBE_Y0/TUBE_Y1/TUBE_R, HQ_FLOOR/HQ_BACK, OPERATOR_L, PLUG_L, BATT_L,
  EYES_L/EYES_W/EYES_H, JET, PILOT_L, PILOT_FACE_L, HUD_L/HUD_W; CAMS / PORTALS). Key everything off these. NEVER
  hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then
  draws `castAt()` character cards + `fxAt()` effect cards. Composition = Headrush.tsx (captions + watermark + the meme
  flash at 488 + the VISION effect: story `visionAt(f)` -> a CSS grayscale filter on the 3D layers + fx_vision.tsx's
  `VisionOverlay` (sparkly stars + the black tunnel) under the captions). Card near-cull: cards closer than 0.6 m to the
  camera are dropped EXCEPT keys starting "bean" (so the PILOT's keys start "beanpilot": portal 3 dives into his face).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred per Headrush.tsx CAP_Y (first pass
  ~0.8 of the height everywhere, 0.2 during the portal 0 push; the cam pass re-checks). Keep faces, the "SNACK TIME!"
  bubble, the EYES screen, the gauge, the HUD and the meme burst out of the caption band.
- Technique (READ-ONLY): **door/*** (the template), **asleep/*** (brain.ts = BRAIN HQ switchboard; line.ts / line_cable.ts
  = a long prop path + tube/cable modelling; sets_it.ts = a themed room with screens; props.ts / props_tex.ts = screens
  that redraw only on change; fx.ts x-ray circles = portal faces), onion/*, ear/*. Quality bar:
  /home/user/door-short/door_did_it_2k.mp4 and /home/user/asleep-short/off_and_on_2k.mp4 (if rendered).
- Smoke stills of this skeleton: /home/user/remotion-demo/out/headrush/sk_60.jpg (the hook: the real room, a blob BEAN
  standing + the placeholder x-ray disc "WHEEE"), sk_300.jpg (BRAIN HQ placeholder: EYES screen, jack panel, the operator
  blob), sk_500.jpg (THE PEAK: the meme blob, "WHOA..." burst, the grey filter + sparkle overlay working). Placeholders
  everywhere (grey boxes + labelled blobs) EXCEPT the living room (asleep's finished set), the TV and the seated BEAN.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| ROOM | (0,0,0) | asleep/door's LIVING ROOM (sets_room.ts) at GOLDEN HOUR (shots 1, 3) and DUSK (shot 6). SOFA x -1..1, z -1.95..-1.15, seat 0.42; window + blinds behind-left (WINDOWS[0]); the TV front-right (TV_L (0.6,0.62,-0.32), normal TV_N). BEAN sits on the sofa at BEAN_SOFA_L (-0.2,0.42,-1.1) (seat line; head ~0.82 above it), springs up to BEAN_UP_L (-0.12,0,-0.62) on the rug (head ~1.30). X-RAY circle over his belly + thighs XRAY_L (-0.12,0.55,-0.56) d 0.42 (portal 0 out face); neck X-RAY XRAY2_L (-0.12,1.02,-0.56) d 0.2 (portal 1 out face); his face on the sofa in shot 6 FACE6_L (-0.2,1.25,-1.08) d 0.3 (portal 3 in face). Cameras z 0.4..2.4 looking -z. |
| BODY | (2000,0,0) | INSIDE BEAN: the BODY CITY, one tall dollhouse-cutaway PLUMBING TOWER (shots 2 + 4), open front (cameras z +1..+3.2 looking -z), back wall z -2.4, x -2.8..2.8. Bottom -> top: **y 0 the LEG POOL** (a water park "LEGS": basin x -1.7..1.7, z -2.1..-0.5, water y -0.12; the round life-ring sign "LEGS" RING_L (0,1.75,-2.35) d 0.5 = portal 0 in face; the WATER SLIDE from the heart deck on the left; a "1 LITER" gauge) / **the VEIN PIPES** x 1.65 + 2.1, z -1.8, y 0..5.4 / **y 4.8 the HEART PUMP-HOUSE** (pump HEART_L (0,6.1,-1.6) w 1.5, crank hub CRANK_L (-1.05,5.75,-1.2), the worker WORKER_L (-1.45,4.8,-0.95), RETURNS inlet INLET_L (1.25,5.6,-1.6)) / **y 9.0 the NECK** (narrow, x -1.6..1.6, back wall z -1.95: a nightclub entrance; velvet-rope GATE_L (0,9,-0.85); bouncers BOUNCER_L (+-0.75,9,-1.0); the round PRESSURE GAUGE GAUGE_L (0,10.4,-1.85) d 0.44 = portal 1 in face) / **the TUBE ELEVATOR** x -2.05, z -1.25, y 0.2..13.2, r 0.32 / **y 13.0 BRAIN HQ** (asleep's switchboard room, x -2.4..2.4, back wall z -2.1, ceiling 16.0: OPERATOR_L (-0.55,13,-1.55), the EYES plug PLUG_L (-0.9,14.2,-2.05), BATTERY BATT_L (1.75,14.9,-2.06), the EYES screen EYES_L (0.4,15.0,-2.08) 1.5 x 0.84 = portal 2 out face). |
| SKY | (4000,0,0) | THE TURN (shot 5): high above a golden-blue CLOUD SEA (top y -24, streaming +z at 60 m/s), a low sun ahead-left. The generic JET fixed at the origin flying -z (nose z -6.5, tail z +5, span 9). The PILOT sits at PILOT_L (0,0,0.05) facing -z, face PILOT_FACE_L (0,0.86,0.06) (portal 3 out face, d 0.3); the HUD glass HUD_L (0,0.98,-0.62) 0.26 wide, facing +z toward him (portal 2 in face). Cameras: his POV through the HUD; a wide off the left wing; in FRONT of the cockpit looking back (+z) at his face. |

## Shot table
| shot | frames | place (offset) | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-118 (out to 124) | ROOM (0,0,0) | room | golden living room, blinds stripes. BEAN on the sofa gaming (tongue out); "Stand up too fast" (0-27): he SPRINGS up (3-13, airborne, lands standing 14, a kick), the "SNACK TIME!" bubble (5-42, a sandwich drawing); push to him standing (22-36, LANDS 36); "and your blood falls down" (28-75): the round X-RAY circle opens over his belly + thighs (31-40): inside, the little red-cell guys go WHEEE down a playground slide from his chest into his legs (37-70, hookAt.slide); "Seriously." (82): BEAN still grinning, oblivious; a single tiny star twinkles by his head (foreshadow); PORTAL 0: push INTO the x-ray circle (96-130) |
| 2 BODY CITY | 118-480 (dissolve 112-124) | BODY (2000,0,0) | body -> dim (428-466) | portal 0 lands on the "LEGS" life ring (130); pull back (130-141): the LEG POOL water park: "Up to a liter" (121-147): the red-cell guys whoosh off the slide one after another, the "1 LITER" gauge rises (bodyAt.pool) ("liter" 135); "drops into your legs" (149-185): a CANNONBALL splash (169), they float in rubber rings, sunglasses; RISE up the tower (182-198) to the HEART pump-house: "Your heart keeps pumping..." (192-235): the heart worker cranks the giant crank, the heart pump squishes in rhythm; glide (236-246) to the RETURNS inlet: "but less comes back" (240-275): the RETURNS chute dribbles 2 lonely cells, an empty conveyor, the worker peers in, a tumbleweed-sized clot of nothing; RISE past the neck (the bouncers idle, reading a newspaper: a free gag) to BRAIN HQ (276-289): "So your brain runs low" (279-320): the battery gauge drains to a blinking red LOW (bodyAt.batt); glide (334-347) to the jack panel: "And the first thing it cuts?" (338-375): the operator's finger hovers over the plugs ("TASTE", "SMELL", "FUN FACTS", "EYES") eeny-meeny, picks EYES; "Your vision." (383-410): YANK (389), spark; glide (406-420) to the EYES screen (showing what BEAN sees: the living room + the snack): "Everything goes grey and sparkly" (419-470): it fades GREY and fills with sparkles (bodyAt.grey), the light drains (ramp); hold to 480 |
| 3 **PEAK** | 480-556 (**HARD CUT in**) | ROOM (0,0,0) | room -> peak (484-489) -> room (536-548) | BEAN standing on the rug (BEAN_UP_L), WOBBLING (peakAt.sway); the whole frame greyed + sparkly (visionAt: grey 0.45-0.7, stars, a soft dark ring); **"Whoa... head rush!" (489-535): THE MEME (fully on 488, a flash + a camera kick)**: eyes huge + mismatched (one spiral), mouth a wobbly "O", hands out for balance, cartoon stars + birdies orbiting, "WHOA..." then "HEAD RUSH!" burst ABOVE his head; the grey + sparkles clear (535-548); the neck X-RAY circle opens (540-548: inside, the two tiny bouncers peeking out); PORTAL 1: push INTO it (538-572) |
| 4 BOUNCERS | 556-880 (dissolve 549-563) | BODY (2000,0,0) | body -> turbo (672-680) -> body (836-852) | portal 1 lands on the PRESSURE GAUGE (572); pull back (572-586): the NECK club entrance: "But you have bouncers in your neck." (554-598) two bouncers at the velvet rope (sunglasses, earpieces, arms folded) ("bouncers" 567, "neck" 586); "Pressure sensors." (601-630): they flip their badges "PRESSURE SENSOR" in sync, glint; "They feel the drop" (635-660): the gauge needle DROPS (652), both heads snap to it, "!!"; "and yell: SQUEEZE!" (660-700): one grabs a megaphone and yells down the shaft (676): giant shaky "SQUEEZE!", rings, red alarm beacons spin (ramp body -> turbo); FALL down the tower (682-709) to the heart: "Your heart speeds up" (703-735): TURBO: the worker cranks like mad (a blur), the pump pounds, steam, the BPM dial 70 -> 140, "BA-DUM BA-DUM"; drop (738-745) to the vein pipes: "your veins tighten" (739-768): the pipes squeeze like toothpaste tubes (rings clamp, neckAt.veins); "and the blood shoots back up" (771-828): the TUBE ELEVATOR fires: the red-cell guys rocket up the tube ("WHOOSH", 781), the camera RIDES up alongside them to BRAIN HQ (781-832); "All in a few seconds." (829-870): they tumble out cheering, the operator plugs EYES back in (838), the screen + lights snap back on, battery full, a stopwatch "3 SEC" (841) (ramp turbo -> body); PORTAL 2: push INTO the EYES screen (866-900) |
| 5 THE TURN | 880-1118 (dissolve 873-887) | SKY (4000,0,0) | sky | portal 2 lands on the jet's HUD (900) (the pilot's POV through the HUD: horizon, "1.0 G"); "Now the weird part." (883-905); pull back + out of the canopy (905-927) to the wide off the left wing: the generic jet over the golden-blue cloud sea, the low sun: "Fighter pilots" (927-945); "get this so badly" (947-975): the jet pulls a HARD turn (camera roll -0.3, the horizon tilts), the HUD G meter 1 -> 9 G (turnAt.g), push to the cockpit (945-962): the pilot's cheeks sag, face drooping (turnAt.sag); "they black out" (975-1000): the frame greys + closes to BLACK (visionAt 979-998), reopens 998-1010; "So they train to squeeze their whole body..." (1007-1070): from the front, the pilot TENSES, red-faced, fists clenched, cheeks puffed (turnAt.squeeze); pull back (1036-1048) to his whole body: squeeze lines on legs, belly, arms ("whole body" 1042); push in (1070-1082): "like they're stuck on the toilet" (1076-1112): hold close: the classic strain face (eyes squeezed shut, a vein on the temple, lips pressed), a little thought bubble with a cartoon toilet (lid up, a roll of paper), and a toilet-paper roll dangling from the canopy rail like a car air-freshener (props gag) ("toilet" 1100); PORTAL 3: push INTO his straining face (1104-1132) |
| 6 BUTTON | 1118-1155 (dissolve 1111-1125) | ROOM (0,0,0) | dusk | portal 3 lands on BEAN's face: the SAME strain face, at dusk on his couch (the controller in his lap, a half-eaten sandwich): he's trying the pilot squeeze; he slowly, carefully STANDS UP (1130-1142): no stars, nothing; a tiny proud grin + thumbs-up (1142, a little "ding" + ✓); hold to 1155 |

Transitions: 1->2 PORTAL 0: push into the round X-RAY circle over BEAN's belly, 12-frame dissolve, out of the round
"LEGS" life ring (round into round) | 2 is ONE continuous place: glides + RIDEs up the tower (no dissolves) | 2->3 THE
ONE HARD CUT (the grey EYES screen -> the room, BEAN wobbling, his vision grey) | 3->4 PORTAL 1: push into the round neck
X-RAY circle, 14-frame dissolve, out of the round PRESSURE GAUGE | 4->5 PORTAL 2: push into the EYES screen (what BEAN
sees), 14-frame dissolve, out of the jet's HUD glass (screen into screen: the light turns sky-blue) | 5->6 PORTAL 3: push
into the pilot's straining face, 14-frame dissolve, out of BEAN's straining face (face into face: same expression).

## Beat list (frame per key word; story.ts W / WF / BEAT)
stand 0, up 10 (JUMP 3-13, land 14), fast 19 | your 31, blood 37, falls 45, down 53 (x-ray 31-40, slide 37-70) |
seriously 82 (twinkle) | up2 121, liter 135, drops 149, legs 169 (SPLASH) | your3 192, heart 198, keeps 205, pumping
213 | but 240, less 247, comes 255, back 263 | so 279, brain 289, runs 299, low 308 | and2 338, first 347, thing 354,
cuts 362 | your5 383, vision 389 (YANK) | everything 419, goes 431, grey 438, sparkly 450 | **cut 480 (HARD CUT)** |
**whoa 489, head 512, rush 519 (PEAK, face on 488)** | clear 535 | but2 554, have 562, bouncers 567, neck 586 | pressure
601, sensors 613 | they 635, feel 642, drop 652 | yell 663, SQUEEZE 676 | heart2 709, speeds 716, up3 728 | veins 745,
tighten 754 | blood2 781, shoots 790, back2 800, up4 808 | all 829, few 841, seconds 847 | **now 883 (THE TURN)**, weird
892, part 900 | fighter 927, pilots 937 | get 947, so2 958, badly 965 | they2 975, black 979, out 989 | so3 1007,
train 1016, squeeze2 1026 | whole 1042, body 1048 | like 1076, stuck 1086, toilet 1100 (voice ends 1112) | rise 1130,
ok 1142 | TOTAL 1155.

## THE PEAK: frame 488
The hard cut is at **480** (BEAT.cut: right after "sparkly") and the MEME face is FULLY on by **488** (BEAT.peakFace,
one warm-white flash + a camera kick), one frame before "Whoa..." (489); "head rush!" 512-531. Why here: (1) it is the
payoff of the whole build "blood falls -> less comes back -> brain runs low -> it cuts your vision": the viewer has felt
exactly this; (2) the jump from the dim grey EYES screen inside the brain to the golden room, with the WHOLE FRAME now
grey + sparkly (we see what BEAN sees), is the biggest scale + light + point-of-view jump in the film; (3) it sits at
42 %, right before the fix (the bouncers) and the twist (pilots); (4) it reads in one glance: wobbling BEAN, huge
mismatched eyes, orbiting stars, the burst above his head.

## Audio cue frames (sound designer; audio = /home/user/headrush-short/audio/mix.wav, muxed by out/runheadrush.sh with -shortest: make mix.wav >= 38.5 s)
| frame | cue |
|---|---|
| 0-3 | game blips from the TV (chiptune), controller clacks |
| **3-14** | a springy "BOING" jump + a whoosh; 14 a sofa-cushion "fwump" + a landing thud |
| 5-40 | a happy "snack time" ukulele/whistle sting |
| **31-40** | an x-ray "bzzzt-hum" as the circle opens (cool electric hum while it holds) |
| **37-70** | a tiny chorus of red-cell guys "wheeeee!" + a slide-whistle DOWN (37-60) |
| 82 | a single tiny "ting" (the twinkle), a beat of silence for "Seriously." |
| 96-130 | a whoosh INTO the circle; water-park ambience fades up (splashes, a distant lifeguard whistle) |
| 121-165 | slide "zwoop"s, one per cell (staggered); a bubbly level-rise gurgle |
| **169** | a big CANNONBALL SPLASH + a tiny crowd "yaaay" |
| 182-198 | a rising elevator whoosh (up the tower) |
| 192-235 | the heart pump: a steady "ka-THUMP ... ka-THUMP" + crank squeaks |
| 240-275 | the RETURNS chute: a pathetic "plip ... plop", a sad trombone note |
| 276-289 | rising whoosh to HQ |
| 289-320 | a battery-low "boop-boop-boop" warning beeps, the switchboard hum winding down |
| 338-375 | a thinking "hmm" (eeny-meeny music-box plinks over the plugs) |
| **389** | YANK: a big cable "THWOK" + a spark crackle |
| 419-470 | the screen's colour drains (a descending synth "wahhh") + sparkly glitter shimmer; the music thins |
| **480** | THE HARD CUT: a sharp record-scratch into a woozy, wobbly ringing ("eeeee") |
| **488-535** | THE PEAK: a dizzy "WHOA" sting (wobbly brass), cartoon birdies tweeting, glitter twinkles; the ringing fades 535-548 |
| 538-572 | a whoosh into the neck; club ambience: a muffled bass thump behind a door |
| 601-613 | two badge flips "fwip-fwip" + a glint "ting" |
| **652** | the gauge needle drop: a falling "dwoooop" + a dramatic "dun!" |
| **676** | "SQUEEZE!": a megaphone squawk + an alarm siren kicks in (red beacons), the music jumps to a frantic tempo |
| 682-709 | a falling whoosh down the tower |
| **709-735** | TURBO heart: fast "BA-DUM BA-DUM", a revving engine, crank rattling, steam hiss |
| **745-768** | rubbery squeeze "skrrrnch" (toothpaste tubes) x3 |
| **781-830** | the tube elevator: a pneumatic "FWOOOMP" launch + a rising whoosh + tiny "wheee"s |
| 830-841 | the cells tumble out "pop-pop-pop" + a mini crowd cheer; 838 the plug back in "CLICK" + a power-up "vwoom" (lights on) |
| **841-870** | a stopwatch "tick-tick-DING" ("3 SEC"); the siren stops |
| 866-900 | a whoosh into the screen; jet-engine roar fades in |
| **883** | THE TURN: the music drops to a big, cool, airy synth pad over a distant jet rumble, wind |
| 927-945 | a jet flyby whoosh (doppler), a heroic little brass sting |
| **947-975** | the hard turn: engine strain, a rising G "wub-wub" + creaking; the HUD beeps faster |
| **979-1000** | BLACK OUT: everything muffles to a low heartbeat + silence (979-998), then the sound pops back (998) |
| 1016-1070 | a long comic strain "nnnnnngh" (muffled through the mask), creaky leather, a rising kettle-whistle tension |
| **1076-1112** | "stuck on the toilet": the strain peaks, a tiny bathroom-echo reverb + a single cartoon "plink" when the toilet bubble pops in (1082) (tasteful: no rude noises) |
| 1104-1132 | a whoosh; the evening room tone (the TV's quiet game loop) |
| 1118-1130 | BEAN's tiny matching "nnngh" |
| **1130-1142** | a careful slow rise: a soft creak of the sofa + held breath |
| **1142** | a proud little "ding!" + a one-note button sting; out by 1155 |

## Looks (looks.ts; first pass in place)
room (the golden living room: honey backlight through the blinds, long striped shadows toward us, blue room shade) ->
body (inside BEAN: a warm rosy-amber key from high front-left, plum-navy shade, pink haze) -> dim ("grey and sparkly":
cool, dim, grey low-battery blue; must still READ) -> HARD CUT room -> peak (pop-art MEME light) -> room -> body (the neck)
-> turbo ("SQUEEZE!": hot red-orange alarm key, crimson shade, spinning beacons) -> body ("few seconds") -> **sky** (THE
TURN: high altitude, the low warm sun ahead-left, COOL sky-blue shade, cloud-sea haze, the sun disc) -> dusk (the button:
the evening-blue room, lamp low, TV glow). SUN GROUPS (pinned in looks.ts SUN_BEARING / SUN_EL): room = peak = dusk
(SUN_FROM 3:1, 6:1); body = dim = turbo (SUN_FROM 4:2); sky.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/hr_<name>/videos/headrush/` (already created from the base;
merge base = /home/user/lookmatch/headrush_base). Edit ONLY your owned files; you may ADD files with your own prefixes.
Do NOT edit story.ts / world.ts / Headrush.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive
it locally from W / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names
and types: code against the names; the lead merges. Do NOT touch src/videos/headrush (the lead's base), src/videos/door,
src/videos/asleep or any other short (copy what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | hr_sets | `sets.ts`, `sets_*.ts` (incl. sets_room.ts, sets_layout.ts, sets_kit.ts, sets_tex.ts; new sets_body.ts, sets_hq*.ts, sets_sky.ts), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |
| b INTERIOR | hr_interior | `body.ts`, `body_*.ts` (incl. body_kit.ts), `props.ts`, `props_*.ts` (incl. props_tv.ts, props_tex.ts; new props_jet.ts ...) |
| c CAST + FX | hr_cast | `cast.ts`, `cast_*.ts` (incl. cast_bean.ts, cast_kit.ts), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (incl. fx_draw.ts, fx_pop.ts, fx_vision.tsx) |

### a. SETS + LOOKS: `sets.ts`, `sets_*.ts`, `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox hr_sets)
Contract (keep names/types; sets_layout.ts, re-exported by sets.ts): `ROOMD`, `SOFA`, `RUG`, `type Win`, `WINDOWS` ([0]
the living-room blinds window), `BLINDS`, `LAMP_AT`, `TV_STAND_AT`, `BODYD {x0,x1,backZ,top,pool,heart,neck,hq}`, `NECKD
{x0,x1,backZ,ceilY}`, `HQD {x0,x1,backZ,floor,ceilY}`, `SKYD {cloudY,reach,stream}`, `worldSun`, `rigAt`; sets.ts `EYES_AT`
(== BODY + story EYES_L, exactly), `EYES_SIZE`, `PLUG_AT` (== BODY + PLUG_L), `BATT_AT` (== BODY + BATT_L), `class Sets {
root; update(id,t,f,cam) }` (hide each place by SHOTS place; keep the `dbg` debug-camera input prop); looks.ts `LookDef`,
`LOOKS: Record<Look, LookDef>` (all 7), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; `class LightFx { root;
update(id,t,f,cam,sunDir,look) }`. Story state you read: bodyAt (batt, reach, plug, grey), neckAt (relit, turbo), peakAt,
endAt. Technique: door/asleep sets_room + sets_kit (imat rig) + sets_tex, **asleep/brain.ts + line_tex.ts (BRAIN HQ:
copy it in as sets_hq.ts / sets_hqtex.ts and adapt)**, asleep/sets_it.ts, asleep/lightfx.ts + lightfx_kit.ts.
- THE LIVING ROOM (shots 1, 3, 6): asleep's set as is (rigs room / peak / dusk already in sets_room.ts). Dress for the
  story: a SNACK plan gag: an empty plate with crumbs on the side table, a "BRB SNACK" sticky note on the TV, the
  controller's cable stretched taut from the console to the sofa (he jumped with it?), a half-eaten sandwich on the sofa
  arm in shot 6, a dented cushion where he sat. Keep the sofa seat + the rug in front clear for BEAN (BEAN_SOFA_L,
  BEAN_UP_L) and the x-ray circles in front of him.
- THE BODY CITY TOWER SHELL (shots 2 + 4; one tall dollhouse cutaway, cameras glide/RIDE UP and DOWN it, z +1..+3.2):
  soft pink-flesh walls with painted capillary "wallpaper" and riveted brass plumbing trims, one LEVEL per organ with a
  painted municipal sign each ("LEG POOL · OPEN 24/7", "HEART PUMP-HOUSE · KEEP PUMPING", "NECK · VIP ENTRANCE", "BRAIN
  HQ · STAFF ONLY"), grated catwalk decks with railings + ladders between the levels (but the front stays OPEN), pipes
  everywhere (small, background; the big vein pipes are interior's), little glowing porthole lamps, a floor-number
  elevator dial by the tube on each level ("LEGS", "HEART", "NECK", "BRAIN"). The pool level: tiles, a lifeguard chair,
  a "NO RUNNING (YOU ARE LITERALLY BLOOD)" sign, a towel rack, beach umbrellas. The heart level: a cosy boiler room
  (pressure dials, a clocking-in machine, a "DAYS WITHOUT A SKIPPED BEAT: 3,284" board). The NECK: a nightclub entrance
  (dark velvet walls, a neon "THE NECK" sign, a red carpet, a door "BRAIN — MEMBERS ONLY", a guest list on a lectern).
  Keep clear for interior's props (sets_layout BODYD note).
- BRAIN HQ (top floor; reuse asleep/brain.ts's switchboard room without the dome): the operators' console, the JACK PANEL
  on the back wall with labelled plugs ("TASTE", "SMELL", "BALANCE", "FUN FACTS", "SONG STUCK IN HEAD", "EYES": the EYES
  plug at PLUG_AT: animate it YANKED out on bodyAt.plug (389) and back in on neckAt.relit (838), its cable whipping), the
  BATTERY gauge (BATT_AT: segments draining to a blinking red LOW on bodyAt.batt, full again on relit), the big EYES SCREEN
  (EYES_AT, EYES_SIZE: the portal 2 out face: crisp from ~0.45 m at fov 50: it shows "what BEAN sees": the golden living
  room from his eyes, the TV, his sandwich, a little "LIVE" badge; on bodyAt.grey it desaturates + fills with sparkles,
  "NO SIGNAL"-ish snow at full grey; on neckAt.relit it snaps back on; at portal 2 it shows the SKY with a jet's HUD frame
  so the dissolve into the HUD matches). Redraw the screen only on content change (quantize grey/sparkle to ~10 states).
- THE SKY (shot 5): a gorgeous golden-blue CLOUD SEA far below (SKYD.cloudY: big painted cumulus tops with ink rims,
  instanced, streaming +z at SKYD.stream so the jet clearly flies), a few towering cumulus on the horizon, thin high
  cirrus, the low sun ahead-left (sun disc on), a faint curve-of-the-Earth horizon haze. Must read from the POV (looking
  -z), the wide off the left wing, and the front cameras looking back (+z, sky + clouds behind the pilot). The horizon
  must tilt believably under the camera roll (bank 947+). SHARP: no fog smear on the cloud tops near the jet.
- LOOKS (looks.ts): tune all 7 per RULE 3 (first pass in the file). Check every look incl. the ramps (430, 466, 486, 540,
  676, 690, 845) and THE TURN (873-905: the body city's warm pink -> the cool, huge, bright sky must feel like a
  different world at once). "dim" must be dim but READ; "turbo" red but faces readable; "dusk" keeps BEAN readable.
- LIGHTFX (lightfx.ts, all NOINK, transparent, depthWrite false): the room's blinds blades + motes (in place), the TV +
  lamp glows (in place), a warm-white rim behind BEAN at the peak (in place, tune); the body city: a warm hazy key from
  high front-left, rosy haze per level, red caustics on the pool walls, the heart's glow pulsing with neckAt.bpm, the
  EYES screen's glow on the operator (dims with grey), a glow streak up the tube on neckAt.shoot, red ALARM beacons
  (one per level, sweeping cones) in "turbo"; the sky: god-rays from the low sun over the cloud sea, a soft sun bloom,
  the HUD's green glow on the pilot's face. Colour holds >= 4 frames, never a strobe. Backgrounds SHARP.

### b. INTERIOR (the body-world big props + the cockpit + jet): `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (sandbox hr_interior)
Contract: body.ts `POOL_AT`, `poolLevel(id,t)`, `RING_AT` (== BODY + story RING_L, exactly), `slideAt(s)` (the slide
centreline: MUST match what you draw; cast rides it), `veinAt(i,s)`, `VEIN_RADIUS`, `squeezeAt(id,t,s)`, `HEART_AT`,
`HEART_SIZE`, `CRANK_AT`, `CRANK_R`, `crankAng(id,t)`, `crankHand(id,t)` (the worker's hands), `INLET_AT`, `GATE_AT`,
`GAUGE_AT` (== BODY + GAUGE_L, exactly), `needleAng(id,t)`, `tubeAt(s)` (MUST match), `TUBE_RADIUS`, `class Body { root;
update(id,t,f,cam) }`; props.ts `TV_AT`, `TV_YAW`, `TV_SIZE`, `type TvMode`, `tvMode(id,t)` (sets_room reads it),
`CONSOLE_AT`, `JET_AT`, `SEAT_AT`, `HUD_AT` (== SKY + HUD_L, exactly), `HUD_SIZE`, `jetRoll(id,t)`, `class Props { root;
update(id,t,f,cam) }`. Story state: bodyAt (pool, splash, crank, ret), neckAt (gauge, alarm, turbo, crank, bpm, veins,
shoot), turnAt (g, bank, toilet). Technique: asleep/line.ts + line_cable.ts (tubes, rings, deformable pipes), asleep/
brain.ts (rich prop modelling), body_kit.ts (lmat, rbox, rodGeo, merge, spr/wig springs), door/edit.ts (big gag props),
asleep/props.ts + props_tex.ts (screens that redraw on change).
- THE LEG POOL (shot 2 + glimpses in 4): a municipal water-park basin cut into the deck (tiled rim with lane-rope floats,
  a chrome ladder, "DEEP END: ANKLES" painted on the rim), the "water" is BLOOD-RED but friendly (a glossy cherry red with
  painted ripples + specular, rises with poolLevel; a splash crown on bodyAt.splash, 169), the round "LEGS" LIFE-RING
  sign on the back wall (RING_AT, RING_D: red/white life buoy with "LEGS" lettering on the ring: the portal 0 landing,
  crisp from ~0.15 m at fov 50, centred EXACTLY), the "1 LITER" level gauge (a giant measuring-jug scale on the pool
  wall, the line rising on bodyAt.pool), inflatable rings + a rubber duck (a red blood-cell-shaped duck, gag).
- THE WATER SLIDE (slideAt): a big twisty yellow tube slide from the heart deck down into the pool, a "WHEEE" sign at the
  top, splash-out at the bottom. Cells ride ON it (cast cards): leave the top of the chute open/visible.
- THE VEIN PIPES (veinAt, squeezeAt): two fat translucent blue-purple pipes from the pool's right end up to the heart's
  RETURNS inlet, with brass rings + one-way VALVE flaps (little doors that flip; a real vein fact!) and a few cells
  inside; on neckAt.veins they SQUEEZE like toothpaste tubes (radius waves running UP, rings clamp tight), relax on
  "few seconds". Deform the geometry, no popping.
- THE HEART PUMP (HEART_AT, HEART_SIZE): a big heart-shaped pump tank (red enamel, rivets, two valve wheels, pressure
  dials, a "BPM" meter needle (neckAt.bpm 70 -> 140) and a stencilled "PROPERTY OF BEAN"), its CRANK (CRANK_AT, CRANK_R,
  crankAng: a big flywheel + handle the worker turns; crankHand = the handle point), the pump squishes in rhythm
  (ka-THUMP), in TURBO: shakes, steam jets from the valves, the flywheel blurs (speed lines), a little "TURBO" lever
  thrown. The RETURNS inlet (INLET_AT): a chute + a conveyor from the vein pipes: busy normally, then "less comes back"
  (bodyAt.ret): 2 lonely cells on an empty belt (cast places them on your belt: export `beltAt(s)` if you add a belt).
- THE NECK GATE + GAUGE (GATE_AT, GAUGE_AT): brass stanchions + a red velvet rope; the round PRESSURE GAUGE (a big brass
  steam gauge with a green "OK" arc + a red "LOW" arc, the needle = needleAng: drops on 652, swings back up 790-841; the
  portal 1 landing: crisp from ~0.13 m, centred EXACTLY), a little brass plate "BARORECEPTOR".
- THE TUBE ELEVATOR (tubeAt, TUBE_RADIUS): a clear glass pneumatic tube with brass collars up the left side from the
  pool to BRAIN HQ (a floor sign at each level), a mail-tube style CAPSULE / puck that launches on neckAt.shoot (781,
  squash on launch, an exhaust puff), stopping with a "ding" at the top (830); the cells ride in/above it (cast).
- THE ROOM TV (props.ts; in place): the game until he jumps up, then a paused "BRB: SNACK" screen (tvMode "pause"); dusk:
  the pause screen dim. Make "pause" a real drawing (props_tex.ts), redraw only on change.
- THE JET + COCKPIT (props.ts + new props_jet.ts; shot 5): a GENERIC chunky cartoon fighter jet (rounded toy-like
  fuselage, swept wings, twin tails or one, a bubble CANOPY with an ink-lined frame, our own paint: pale blue-grey with a
  BEAN-orange stripe and a cartoon bean doodle on the nose: NO insignia, roundels, flags, numbers, real types or
  logos), engine glow + heat shimmer at the tail, wingtip vapour trails on the hard turn (bank 947+). The COCKPIT: the
  ejection seat (SEAT_AT), a side stick + throttle, a dashboard of chunky dials, the HUD glass (HUD_AT, HUD_SIZE: a
  green-glowing combiner with a horizon line, a pitch ladder, the G METER "x.x G" from turnAt.g, a "G!" warning blink at
  >= 7: the portal 2 landing from the POV, crisp from ~0.08 m; redraw on change only). The jet rolls a little
  (jetRoll); the cameras do the big roll. THE TOILET GAG PROPS (tasteful): a toilet-paper roll dangling from the canopy
  rail on a string like a car air-freshener (swings with the G), and the pilot's seat cushion is a fluffy pastel
  "toilet-seat cover" style cushion (visible in the whole-body shot 1042). Keep the canopy glass from hiding the
  pilot's face from the front cameras (thin, mostly transparent, no z-fight with the HUD).

### c. CAST + FX: `cast.ts`, `cast_*.ts`, `fx.ts`, `fx_*.ts(x)` (sandbox hr_cast)
Contract: cast.ts `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "worker" | "op" | "b0" | "b1" |
"pilot"), `handAt(id,t,who)`, `BEAN_SC`, `BEAN_SOFA`, `BEAN_UP`, `BEAN_YAW(id)`, `beanAt(id,t)`, `beanSits(id,t)`,
`WORKER_SC/OP_SC/BOUNCER_SC`, `WORKER_AT`, `OP_AT`, `BOUNCER_AT`, `CELL_SC`, `type CellS`, `cellsAt(id,t)`, `PILOT_SC`,
`PILOT_AT`; fx.ts `XRAY_AT` (== ROOM + XRAY_L, exactly), `XRAY2_AT` (== ROOM + XRAY2_L), `bubbleAt(head)`, `fxAt(id,t,cam):
FxPlace[]`; fx_vision.tsx `VisionOverlay({f, stars, black})`. Card keys: BEAN's AND the pilot's start "bean" (world.ts
near-cull exemption). All new drawings in asleep's style (technique: asleep/cast_bean.ts + cast_folk.ts + cast_kit.ts,
door/cast_editor.ts + cast_sci.ts, fx_draw.ts + fx_pop.ts, bridge/toon.ts Pen). Expressions land 0-3 frames before their
word. One feeling per line. Portal faces: BEAN's head must land EXACTLY on FACE6_L in shot 6 (head centre), the pilot's
on PILOT_FACE_L.
- BEAN (cast_bean.ts, extend asleep's drawing: striped tee, joggers, green headset round his neck). New poses: "couch"
  (SITTING on the sofa, legs dangling in front of the seat, controller, gaming tongue-out: 2 mash drawings) -> "spring"
  (airborne, arms up, controller flying, beaming: "SNACK!") -> "up" (standing, a happy hungry grin, rubbing his tummy;
  one feeling: snack joy; still grinning on "Seriously", eyes slide to camera) -> THE PEAK **"meme"** (standing, wobbling
  with peakAt.sway (lean the card/drawing, never yaw), eyes HUGE + mismatched (one a spiral), mouth a wobbly "O", arms
  out for balance, knees knocking; 2 drawings jitter on peakAt.buzz, no strobe; fully on 488) -> "steady" (535-556:
  blinking, recovered, a sheepish smile) | shot 6: "strain" on the couch (EXACTLY the pilot's strain face: eyes squeezed,
  cheeks puffed, red-faced, fists on knees; FACE6_L) -> "rise" (slowly standing up, arms out, cautious, 1130-1142) ->
  "thumbs" (standing, a tiny proud grin, thumbs-up; 1142).
- THE RED-CELL GUYS (cellsAt, CELL_SC; new cast_cells.ts): round red biconcave-disc blood cells with a dimpled middle,
  big eyes, stubby limbs, ~0.3 m; 3-4 drawings (slide: arms up "wheee", float: in a rubber ring with sunglasses, ride:
  squished in the tube, cheer: arms up), seeded variety (a cap, a snorkel, one tiny one), never all in sync. Ride
  body.ts slideAt (121-175), float in the pool at poolLevel, 2 lonely ones on the RETURNS belt ("less comes back"), rocket
  up tubeAt (781-830), tumble out cheering in BRAIN HQ (830-860). Budget: <= 16 cards at once; share canvases by key.
- THE HEART WORKER (WORKER_AT; new cast_body.ts): a burly little cardiac-muscle guy (red overalls, a sweatband, a heart
  tattoo), hands on crankHand: steady cranking (2-4 drawings by crankAng), "huh?" peering into the RETURNS chute (247-
  275), TURBO: cranking like mad, a blur of arms, sweat flying (709-735), a thumbs-up at the end.
- THE OPERATOR (OP_AT; BRAIN HQ): asleep's switchboard operator style (headset, cardigan, glasses on a chain): sleepy on
  "runs low" (yawn), eeny-meeny over the plugs (347-375), YANKS the EYES plug (389), gasps at the grey screen, plugs it
  back in proudly (838), checks a stopwatch "3 SEC" (841).
- THE BOUNCERS (BOUNCER_AT; shot 4, glimpsed idle in shot 2 reading one newspaper together): two big generic club
  bouncers (black tees "SECURITY", earpieces, sunglasses, arms folded, one tall + one short and wide), badges "PRESSURE
  SENSOR" flipped out on neckAt.badge (601), heads snap to the gauge on neckAt.alarm (652), the short one YELLS into a
  megaphone (handAt "b1") on neckAt.yell (676), then both point down the shaft.
- THE PILOT (PILOT_AT, PILOT_SC; keys "beanpilot..."): a GENERIC BEAN-style pilot in a plain olive flight suit with NO
  patches, a white helmet (visor up), an oxygen mask hanging loose so the face reads; poses: "cool" (POV / wide: a
  confident grin, a little salute), "g" (turnAt.sag: cheeks + eyelids sagging DOWN under 9 G, mouth stretched, hands
  gripping the stick), "out" (blacked out: eyes X'd / spiral, head lolling, 979-1000, a few frames only; then snapping
  back awake), "strain" (turnAt.squeeze: red-faced, eyes squeezed, cheeks puffed, every muscle tensed, fists clenched,
  a temple vein), "toilet" (turnAt.toilet: the classic strain at max: eyebrows knotted, lips pressed, a single sweat drop,
  knees together: funny, NOT gross).
- FX (fx.ts; drawings in fx_draw.ts / fx_pop.ts + new fx_*.ts): shot 1 the "SNACK TIME!" bubble (a sandwich drawing),
  jump lines + a whoosh on the spring, the round X-RAY circle (XRAY_AT, XRAY_D: the portal 0 out face: crisp at 2048 as
  the camera pushes to ~0.13 m: a cyan x-ray of his tummy + legs with a playground slide inside, the red-cell guys
  sliding down on hookAt.slide, "wheee!" ), the tiny twinkle on "Seriously"; shot 2 "SPLASH!" (169), a "1 L" tag, the
  battery "LOW" blink, the plug's YANK spark (389), the operator's "?"; shot 3 the meme: "WHOA..." then "HEAD RUSH!"
  burst ABOVE his head (never on the face, clear of the caption band), orbiting cartoon stars + 2 birdies, wobble
  lines, the neck X-RAY circle (XRAY2_AT, XRAY2_D: portal 1 out face: inside, the neck's two tiny bouncers peeking);
  shot 4 badge glints, "!!" (652), "SQUEEZE!" from the megaphone (676: a huge shaky word + sound rings down the shaft),
  "BA-DUM BA-DUM" + steam (709), squeeze lines on the veins (745), "WHOOSH" up the tube (781), the "3 SEC" STOPWATCH
  (841); shot 5 G-force lines on the pilot (947+), "9 G!" near the HUD, the squeeze lines on legs / belly / arms
  (1042), sweat drops, the TOILET thought bubble (a cute cartoon toilet with the lid up + a little roll, 1080-1104,
  gone before the portal push); shot 6 BEAN's "nnngh" strain lines, a single tiny sparkle that fizzles out as he stands
  (no stars!), a "✓" + "ding". **fx_vision.tsx** (Headrush.tsx draws it from story visionAt): the sparkly "seeing stars"
  field (4-point twinkles + soft floaters, denser at the edges, the face zone clear, each sparkle >= 4 frames) + the
  black-out TUNNEL (a soft-edged black vignette closing to full black at visionAt.black 1, 990-996). Two-drawing
  alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's
  portal push (except the portal faces).

**cam (lead, second wave, not a build agent):** story.ts CAMS / PORTALS / RIDE + Headrush.tsx CAP_Y, after the merge (the tower RIDEs in
shots 2 + 4, the POV -> out of the canopy -> wide flight in shot 5, the bank roll).

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives + BEAN's +
  the pilot's cards are the lead's exceptions). The tower cameras pass levels: keep the open front clear (z > +0.6).
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (tiles, rivets, cloud tops, cells), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/hr_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/hr_<name>/index.tsx COMP=HeadrushShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/headrush/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module, but turn it OFF before reporting. Delete
  scratch stills you no longer need.
- Check frames: hook 8, 30, 50, 82, 110 | body 135, 170, 210, 260, 300, 360, 392, 450, 475 | peak 482, 495, 520, 545 |
  bouncers 575, 610, 655, 680, 720, 755, 800, 830, 850, 870 | turn 895, 930, 965, 985, 1020, 1050, 1095 | button 1125,
  1136, 1150.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
