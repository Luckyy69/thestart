# "The Room Keeps Spinning" (why you get dizzy after spinning): build brief (shared by all agents)

Bean Stories short #24. Vertical cartoon science short, 38.5 s (TOTAL **1155 frames @ 30 fps** = `DIZZY_FRAMES`; voice
37.7 s, last word "ears." 1113-1127 + a ~0.9 s button), final render 2K (1440x2560). SPARE MODE: this skeleton is a copy
of "Blood Falls Down" (src/videos/headrush, brief /home/user/lookmatch/HEADRUSH_BRIEF.md): same post chain, look/light
system, captions, watermark, portals, RIDEs, BEAN (cast_bean.ts) and the finished LIVING ROOM (sets_room.ts with its room /
peak / dusk rigs). REUSE the kits already copied in (sets_kit / sets_tex / sets_btex / sets_hqtex / sets_trig /
lightfx_kit / cast_kit / cast_bean / cast_body (the HQ OPERATOR drawing) / fx_draw / fx_pop / fx_cards (meme, orbit, ...) /
body_kit / body_mat / body_tex / props_tex / props_tv), and copy in from src/videos/headrush (READ-ONLY) whatever else fits
(sets_hq.ts = BRAIN HQ, lightfx_body.ts, body_pipes.ts glass tubes, ...). Change only what the story needs. Make it
insanely good AND FUNNY. House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty,
painted three.js 3D world with black ink lines. Family-friendly; every character GENERIC (no real-person likeness, no real
logos, brands, theatre / ballet-company names, hospital or scanner brands). ZERO glitches (renders unattended).
**Backgrounds SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in
Dizzy.tsx; captions take a per-frame `y`, Dizzy.tsx CAP_Y). Keep captions clear of faces.

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Spin around ten times and stop. You stopped... your ears didn't."). It climbs to
   ONE twist: BALLET DANCERS spin all day and barely get dizzy: years of spinning SHRANK the part of their brain that feels
   it; "It just stopped listening to their ears." Button: BEAN, earmuffs on (copying the dancer's operator), spins again,
   stops, smug ... and topples off his chair.
2. CAMERA: few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides + 3 RIDEs along
   the nerve cable + 2 portals + 2 SPIN WIPES (a full camera roll matched across a dissolve). Exactly ONE hard cut (741,
   out of the panicking BRAIN HQ into the living room: the peak).
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES at the turn: golden room -> the ear (warm low peach key
   raking in from the left, lilac-blue shade, pink-aqua haze) -> "panic" magenta-red alarm on "who do I believe?!" -> HARD
   CUT pop-art MEME light -> golden -> **THE TURN "Now the weird part" (817): the BALLET STAGE: a warm low amber key from
   upstage-left + a DEEP COOL BLUE wash + theatre haze** -> "calm" (the dancer's HQ: soft lavender + a warm tea lamp) ->
   the room at dusk.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak ("Whoa... the room is spinning!", fully on 742, HARD CUT in).

## Read first
- Script/facts: /home/user/dizzy-short/SCRIPT.md; words: /home/user/dizzy-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = word ends (s), WF = start frames; repeats get suffixes: spin..spin3, spinning..spinning3, the..the6,
  and..and4, fluid..fluid3, ears..ears3, brain..brain3, stop2, stopped2, you2, hairs2, of2..of3, part2, their2, it2, were2;
  "we're" -> were, "didn't" -> didnt).
- Timeline + contracts: **src/videos/dizzy/story.ts** (header = every place's layout; SHOTS with every beat in the comments;
  BEAT = named frames; LOOK_RAMPS; SUN_FROM; WIPES; state functions hookAt, earAt, hqAt, peakAt, stageAt, endAt, chairYaw,
  swirlAt, wipeAt; contract points CHAIR_L/CHAIR_SEAT, BEAN_SEAT_L, HEAD_L, XRAY_L/XRAY_D, FALL_L, TV_L/TV_N/TV_R, LOOPS
  (+ type Loop), CANAL_R, AMP_L/AMP_R, AMPWIN_L/AMPWIN_D, CRISTA_Y, CUPULA_L/CUPULA_H/CUPULA_W, HAIRS_L, EARPHONE_L,
  NERVE_X/NERVE_Z/NERVE_Y0/NERVE_Y1, HQ_FLOOR/HQ_BACK, OPERATOR_L, DESK_L/DESK_TOP, PHONE_EAR_L/PHONE_EYE_L, EYEGUY_L,
  EYES_L/EYES_W/EYES_H, SPINO_L/SPINO_D, EARCAM_L/EARCAM_W/EARCAM_H, PLUG_EAR_L/PLUG_EYE_L, OPCHAIR_L, DANCER_L,
  SCAN_L/SCAN_W/SCAN_H/SCAN_FROM_Y, SUNTRACK; CAMS / RIDE / PORTALS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Dizzy.tsx (captions + watermark + the meme flash at 742 +
  fx_vision.tsx's `SwirlOverlay` (story swirlAt) and `SpinWipe` (story wipeAt) over the 3D layers, under the captions). Card
  near-cull: cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces
  the camera (BEAN in shot 3: the camera ORBITS him).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred per Dizzy.tsx CAP_Y (first pass
  ~0.8-0.86 of the height, 0.2 during the portal 0 push; the cam pass re-checks). Keep faces, the speech words ("STILL
  SPINNING!", "NO WE'RE NOT!"), the EYES screen, the SPIN-O-METER, the scan and the meme burst out of the caption band.
- Technique (READ-ONLY): **headrush/*** (the template: sets_hq.ts = BRAIN HQ switchboard room, sets_body.ts mkPal /
  flatHoles, lightfx_body.ts, body_pipes.ts (glass tube), body_pool.ts (glossy liquid + sweep), props_jet.ts (screens that
  redraw on change), cast_cells.ts / cast_pilot.ts (small cast + a second bean)), asleep/* (line_cable.ts = a long cable path),
  door/*, onion/*, ear/* (the "Secret Tunnel" ear-pop short: an inner-ear set!). Quality bar:
  /home/user/headrush-short/blood_falls_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 50 (the room: BEAN seated in the chair placeholder, the real
  room + TV), 230 (the ear placeholder: torus loops, bulb, box cupula, 5 labelled hair blobs, fluid beads), 760 (THE PEAK:
  the orbit + roll working, BEAN's headrush meme face, WHOA burst + orbit stars, the swirl overlay). Placeholders everywhere
  (grey boxes + labelled blobs) EXCEPT the living room, the TV and BEAN.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| ROOM | (0,0,0) | asleep/door/headrush's LIVING ROOM (sets_room.ts) at GOLDEN HOUR (shot 1), THE PEAK (shot 3, look peak -> room) and DUSK (shot 6). NEW: a swivel OFFICE CHAIR on the rug, floor centre CHAIR_L (-0.12,0,-0.62), seat top CHAIR_SEAT 0.5 (props). BEAN sits in it: seat BEAN_SEAT_L (-0.12,0.5,-0.6), head centre HEAD_L (-0.12,1.33,-0.58). The ear X-RAY circle XRAY_L (0.11,1.31,-0.53) d 0.22 over his SCREEN-RIGHT ear (portal 0 out face). Shot 6 he topples onto the rug at FALL_L (-0.78,0,-0.42). TV TV_L (0.6,0.62,-0.32). Cameras z 0.3..2.4 looking -z; the peak ORBITS +-45 deg round the chair; the spin wipes ROLL the camera a full turn. |
| EAR | (2000,0,0) | INSIDE BEAN'S EAR + BRAIN HQ above it (ONE place: cameras RIDE up/down the nerve cable between the floors; open dollhouse front, cameras z +0.3..+6.5 looking -z). **y 0..6.6 the INNER-EAR CAVERN** (EARD x -4..4, back wall z -4.2): three canals LOOPS (A: centre (0,2.75,-2.4) r 1.6 facing +z = the hero loop-the-loop; B: (-1.35,4.55,-3.05) r 1.3 normal x; C: (1.1,5.15,-2.9) r 1.2 lying flat), tube radius CANAL_R 0.28; the AMPULLA bulb AMP_L (0,1.15,-2.4) r 1.1 at the bottom of loop A, its round front window AMPWIN_L (0,1.15,-1.3) d 1.9 (portal 0 in face); the crista ridge top y 0.42; the CUPULA jelly CUPULA_L (0,0.42,-2.4) h 1.55 w 1.2; five HAIR-TUFT guys HAIRS_L (x -0.64..0.64 step 0.32, y 0.42, z -1.85; [2] = the EAR GUY); his red phone EARPHONE_L (0.17,0.6,-1.72); the NERVE cable riser x 2.9, z -1.6, y 0.25..8.4. **y 7.6 BRAIN HQ** (HQD x -2.4..2.4, back wall z -2.1, ceiling 10.6): OPERATOR_L (0,7.6,-1.55) behind the DESK (DESK_L (0,7.6,-1.05), top +0.8) with the red "EARS" phone PHONE_EAR_L (-0.55,8.42,-1.12) + the blue "EYES" phone PHONE_EYE_L (0.55,8.42,-1.12); the EYE GUY EYEGUY_L (1.3,7.6,-1.15); back wall: the EYES screen EYES_L (-0.35,9.5,-2.08) 1.5 x 0.84 (portal 2 out face), the SPIN-O-METER SPINO_L (1.3,9.55,-2.06) d 0.62, the EAR CAM monitor EARCAM_L (-1.75,9.35,-2.07) 0.62 x 0.44, the jack plugs PLUG_EAR_L (1.6,8.75,-2.05) / PLUG_EYE_L (1.88,8.75,-2.05); shot 5 the dancer-operator's swivel chair OPCHAIR_L (0,7.6,-1.5). |
| STAGE | (4000,0,0) | THE TURN (shot 4): a ballet STAGE (STAGED: deck y 0, x -4.5..4.5, cyclorama z -5.2, apron edge z +1.4, proscenium z 1.0 (inner width 7.2, height 6.6), fly height 9.5). The DANCER DANCER_L (0,0,-1.2) in the spot; the flown SUN -> MOON on wires along SUNTRACK (y 4.7, z -4.7, x -3.2..3.2); the BRAIN SCAN lightbox flies in from y 9.0 to SCAN_L (0,3.35,-2.0), 1.6 x 0.896 (portal 2 in face). Cameras in the house, z +1..+6, looking -z. |

## Shot table
| shot | frames | place (offset) | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-140 (out to 146) | ROOM (0,0,0) | room | golden living room, blinds stripes. BEAN already SPINNING in the office chair (hookAt.turns, 2.1 turns/s; view drawings front / 3/4 / side / back by chairYaw, smear lines, hair + headset cable streaming): "Spin around ten times" (0-31): a tally counter flips "...8, 9, 10!" (16-36); "and stop." (36): DEAD STOP facing us (brakes 30-36; jolt: the chair rocks, cheeks wobble, a "SCREECH", camera kick); "You stopped..." (64-86): smug, arms up, "ta-da" (hookAt.smug); "your ears didn't." (104-127): the round ear X-RAY circle opens over his ear (100-110): inside, a cartoon x-ray of the THREE LOOPS with the fluid STILL SWIRLING (hookAt.swirl) while BEAN sits perfectly still and smug; PORTAL 0: push INTO the circle (118-150) |
| 2 THE EAR + BRAIN HQ | 140-741 (dissolve 134-146) | EAR (2000,0,0) | ear -> panic (664-680) | portal 0 lands on the AMPULLA window (150); pull back (150-164) to the wide cavern: "Each ear has three" (145-171): "1 2 3" tags pop on the loops (164); "tiny loops" (172-187): a "REAL SIZE: 6 mm" tag + a grain of rice for scale (gag: the loops are a water park); "of fluid" (191): the fluid gleams, lazy idle drift; push in (196-212) to the ampulla: "lined with hairs" (210-236): the five hair-tuft guys under the jelly CUPULA WAVE hi (223); "Spin," (254): the HEAD turns: the cavern LURCHES (camera kick), a big turning arrow "SPIN!", a rumble (earAt.spin); "and the fluid sloshes" (278-308): the fluid LAGS: streaks + bubbles rush the wrong way round loop A, slosh waves (earAt.flow -1); "and bends the hairs" (310-339): the cupula LEANS (-x), the hair-tufts bend + hold on, hair streaming, "wheee" (earAt.bend); RIDE up the nerve (334-356, a glowing signal pulse races up the cable) to BRAIN HQ: "Brain:" (357) "we're turning!" (380-400): the operator on the PA mic, the SPIN-O-METER swings to "TURNING", the EYES screen shows BEAN's view WHIRLING (hqAt.pa / whirl / ear); "Then you stop." (421-446): the EYES screen's room HALTS with a screech (433), the operator: "phew" (hqAt.phew); RIDE down (450-476) to the ampulla: "But the fluid keeps swirling." (471-512): the fluid still rushing, now the OTHER way (flow +1), the cupula leans the OTHER way (+x), the hair-tufts bent over, dizzy faces (earAt.dizzy); push to the EAR GUY (516-528): he grabs the red phone (520-528): "Ears: still spinning!" (530-580): yells into it ("STILL SPINNING!", earAt.yell); RIDE up (584-616; "Eyes:" 598 over the ride, a signal pulse) to HQ: "no we're not!" (629-649): the EYE GUY (an eyeball-headed bean) yells into the blue phone, pointing at the STILL EYES screen; the red EARS phone keeps squawking "STILL SPINNING!" (hqAt.squawk); "Brain: who do I believe?!" (668-724): push in (668-700) on the operator, a receiver at EACH ear, eyes darting, sweating, "?!", panel lamps flashing, the SPIN-O-METER needle flickering (hqAt.panic, LOOK ear -> panic); hold to 741 |
| 3 **PEAK** | 741-817 (**HARD CUT in**) | ROOM (0,0,0) | peak -> room (790-810) | BEAN in the chair (stopped), **"Whoa..." (743-757) "the room is spinning!" (771-798): THE MEME (fully on 742, a flash + a camera kick)**: eyes huge + mismatched (one a spiral), pupils DRIFT + SNAP back (nystagmus, peakAt.nyst), mouth a wobbly "O", gripping the armrests, orbiting stars + birdies, "WHOA..." burst ABOVE his head; THE ROOM SWINGS ROUND HIM: the camera ORBITS him up to ~+-40 deg (peakAt.orbit, applied in camAt) + rolls (peakAt.wobble) while his card keeps facing the camera; the swirl overlay round the frame edges (swirlAt); SPIN WIPE 1 (800-834): spiral in on his face, the camera rolls a full turn, dissolve 811-823 into the stage |
| 4 THE TURN | 817-1060 (spin-wipe dissolve 811-823) | STAGE (4000,0,0) | stage | the wipe lands (834) on the stage wide: "Now the weird part." (817-845): an empty-ish stage, the warm spot, cool blue wash, haze; the DANCER poised in the spot; "Ballet dancers" (853-876): she rises en pointe (stageAt.rise); "spin all day..." (879-909): 4 pirouettes (stageAt.twirl 876-918), SPOTTING: her head stays facing us and WHIPS round last each turn (the gag: cast draws it); the flown SUN crosses the cyc on its wire, then the MOON ("all day", stageAt.day 880-916); "and barely get dizzy." (919-954): a perfect finish pose, deadpan; ONE lonely birdie flutters by her head (928-958) and she flicks it away (callback to the meme birdies); glide (960-985) up to the scan: "Years of spinning" (973-996): a calendar's pages flutter off (fx), the BRAIN SCAN lightbox flies in on its wires above her (975-995, a little bounce): a cartoon brain scan, a glowing blob labelled "SPIN FEELING"; "shrank" (998): the blob SHRINKS ("pfff", stageAt.shrink 998-1012); "the part of their brain that feels it." (1008-1056): a "THIS BIT" arrow (1011-1050); PORTAL 2: push INTO the scan (1036-1072) |
| 5 THE DANCER'S HQ | 1060-1128 (dissolve 1054-1066) | EAR (2000,0,0) HQ | calm | portal 2 comes out of the HQ EYES screen (which shows the SAME scan picture until 1084, then the dancer's view of the stage); pull back (1072-1084): the DANCER's BRAIN HQ, the same room redressed: her operator (a ballet bun, a cosy cardigan, EARMUFFS) in a swivel chair, feet up on the desk, sipping TEA; the EAR plug pulled out and dangling, the red EARS phone off the hook, a tiny muffled "spinning..." ignored; the SPIN-O-METER at "MEH"; the EAR CAM "MUTED": "It just stopped listening" (1073-1102) (hqAt.sip 1076-1092); "to their ears." (1103-1127): she taps an earmuff, smug (hqAt.tap 1113); SPIN WIPE 2 (1112-1144): she spins happily in her swivel chair (hqAt.chair), the camera rolls a full turn, dissolve 1122-1134 |
| 6 BUTTON | 1128-1155 (spin-wipe dissolve 1122-1134) | ROOM (0,0,0) | dusk | the wipe lands on BEAN at dusk, EARMUFFS ON (copying), spinning in his chair (endAt.turns), dead stop facing us (1138), smug "nailed it" (1138-1143, arms folded) ... then he topples over sideways off the chair onto the rug (1143-1151, endAt.topple: the card rolls + falls to FALL_L, his eyes spirals), THUD + dust (1151), the empty chair rolls away + keeps turning slowly (endAt.slide); hold to 1155 |

Transitions: 1->2 PORTAL 0: push into the round ear X-RAY circle, 12-frame dissolve, out of the round AMPULLA window (round
into round) | 2 is ONE continuous place: glides + 3 RIDEs along the nerve cable (no dissolves) | 2->3 THE ONE HARD CUT
(HQ panic -> the room, BEAN's meme) | 3->4 SPIN WIPE 1: both cameras roll by the SAME angle (story wipeAt / WIPES: out 0 ->
2 pi, in -2 pi -> 0) across a 12-frame dissolve + fx_vision SpinWipe speed lines | 4->5 PORTAL 2: push into the brain
scan, 12-frame dissolve, out of the HQ EYES screen (screen into screen, same picture) | 5->6 SPIN WIPE 2 (her chair spin ->
his chair spin).

## Beat list (frame per key word; story.ts W / WF / BEAT)
spin 0, around 8, ten 16 (counter), times 22, stop 36 (DEAD STOP) | you 64, stopped 70 (smug) | your 104, ears 109, didnt
116 (x-ray 100-110) | portal 0 118-150 | each 145, ear 152, has 158, three 164 (tags), tiny 172, loops 181, fluid 191 | lined
210, hairs 223 (wave) | spin2 254 (LURCH), sloshes 295, bends 315, hairs2 326 | ride 334-356 | brain 357, were 380,
turning 386 (PA) | then 421, stop2 433 (screen halts) | ride 450-476 | but 471, fluid3 479, keeps 489, swirling 497 | phone
520 | ears2 530, still 557, spinning 566 | ride 584-616, eyes 598 | no 629, were2 635, not 640 | brain2 668 (PANIC), who
696, believe 708 | **cut 741 (HARD CUT)** | **whoa 743, room 775, spinning2 784 (PEAK, face on 742)** | wipe 1 800-834 |
**now 817 (THE TURN)**, weird 826, part 834 | ballet 853, dancers 864 | spin3 879 (twirl 876-918), all 890, day 898 | and4
919, barely 925, dizzy 940 (birdie 928-958) | years 973, spinning3 986 (scan flies in 975-995) | shrank 998 | part2 1011,
brain3 1026, feels 1040, it 1050 | portal 2 1036-1072 | it2 1073, stopped2 1083, listening 1092 | to 1103, ears3 1113 (tap)
| wipe 2 1112-1144 | stop3 1138, topple 1143, thud 1151 | TOTAL 1155.

## THE PEAK: frame 742
The hard cut is at **741** (BEAT.cut: right after "believe?!" ends 724 + a beat of HQ chaos) and the MEME face is FULLY on
by **742** (BEAT.peakFace, one warm-white flash + a camera kick), one frame before "Whoa..." (743). Why here: (1) it is the
payoff of the build "spin -> fluid lags -> you stop -> fluid keeps swirling -> ears vs eyes -> the brain can't decide": the
viewer has felt exactly this; (2) the jump from the tiny, frantic, magenta-lit switchboard inside his head to the big golden
room swinging round him is the biggest scale + light + point-of-view jump in the film; (3) it sits at 64 %, right before
the turn (ballet); (4) it reads in one glance: spiral eyes, the swinging room, orbiting birdies, "WHOA...".

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `hookAt`, `earAt` (spin, flow, phase, bend, idle, tags, wave, signal, dizzy, phone, yell),
  `hqAt` (whirl, ear, eye, pa, phew, squawk, eyeYell, panic | calm, unplugged, sip, tap, chair), `peakAt` (meme, orbit,
  wobble, nyst, buzz, birds), `stageAt` (rise, twirl, day, finish, birdie, years, drop, shrink, point), `endAt` (turns,
  smug, topple, slide), `chairYaw(id,t)`, `swirlAt(f)`, `wipeAt(f)`, `WIPES`, `beat2`.
- sets.ts / sets_layout.ts (a): `ROOMD`, `SOFA`, `RUG`, `type Win`, `WINDOWS`, `BLINDS`, `LAMP_AT`, `TV_STAND_AT`, `EARD`,
  `HQD`, `STAGED`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 7), `SUN_BEARING`, `SUN_EL`,
  `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `class LightFx`.
- body.ts (b): `loopAt(i,s)` (MUST match the drawn canals; s 0 = the loop's lowest point; the fluid at phase p rides
  loopAt(i, s + p)), `CANAL_RADIUS`, `AMP_AT`, `AMPWIN_AT` (== EAR + AMPWIN_L exactly), `CUPULA_AT`, `cupulaTip(id,t)`,
  `hairBend(id,t)`, `nerveAt(s)` (MUST match the drawn cable), `EARPHONE_AT`, `class Body`.
- props.ts (b): `TV_AT`, `TV_YAW`, `TV_SIZE`, `type TvMode`, `tvMode(id,t)` (sets_room reads it), `CONSOLE_AT`, `CHAIR_AT`,
  `chairPose(id,t)` ({yaw, dx, dz, seat}: cast seats BEAN on `.seat`), `DESK_AT`, `PHONE_EAR_AT`, `PHONE_EYE_AT`, `EYES_AT`
  (== EAR + EYES_L exactly), `EYES_SIZE`, `type EyesMode`, `eyesMode(id,t)`, `SPINO_AT`, `SPINO_SIZE`, `spinoAng(id,t)`,
  `EARCAM_AT`, `EARCAM_SIZE`, `PLUG_EAR_AT`, `PLUG_EYE_AT`, `plugOut(id,t)`, `OPCHAIR_AT`, `opChairYaw(id,t)`, `SCAN_AT`
  (== STAGE + SCAN_L exactly, landed), `SCAN_SIZE`, `scanAt(id,t)` (its centre now), `sunPropAt(id,t)`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "earguy" | "hair0".."hair4" | "op" | "eyeguy"
  | "dop" | "dancer"), `handAt(id,t,who)` ("bean" | "earguy" (his receiver) | "op" | "eyeguy" | "dop" (the teacup)),
  `BEAN_SC`, `BEAN_SEAT`, `BEAN_FALL`, `BEAN_YAW(id)`, `beanAt(id,t)`, `beanSits(id,t)`, `HAIR_SC`, `HAIRS_AT`, `EARGUY`,
  `OP_SC/EYEGUY_SC/DOP_SC`, `OP_AT`, `EYEGUY_AT`, `DOP_SEAT`, `DANCER_SC`, `DANCER_AT`; fx.ts `XRAY_AT` (== ROOM + XRAY_L
  exactly), `bubbleAt(head, side)`, `fxAt(id,t,cam): FxPlace[]`; fx_vision.tsx `SwirlOverlay({f, swirl, ang})`,
  `SpinWipe({f, k, ang})`.

## Audio cue frames (sound agent; audio = /home/user/dizzy-short/audio/mix.wav, muxed by out/rundizzy.sh with -shortest)
Copy the synth pipeline from /home/user/headrush-short/audio (build.py, dsp.py, instruments.py, sfx_gen.py: own
synthesis only, no samples, no downloads) into /home/user/dizzy-short/audio/, retarget build.py (FPS 30, TOTAL 1155, DUR
38.5 s, **N = 1848000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav, words ../voice/words.json), and
write **mix.wav: exactly 1848000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems). The voice sits on top:
duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word. Music map: A SPIN (0-36)
playful fast circus/carousel waltz on calliope + glock, a slide-whistle spin, dead stop on 36 | the hook tail (36-140)
pizzicato tiptoe, a "ta-da" (70), an x-ray hum (100-140) | B EAR (140-421) watery "water park" vibes/marimba groove, D major,
loop-de-loop harp glisses | C MISMATCH (421-741) the groove goes lopsided: two keys argue (ears in E-flat vs eyes in D),
tempo wobble, building to the panic | HARD CUT silence-then-sting | D TURN (817-1060) a music-box BALLET waltz (celesta +
pad + soft strings), dreamy, cool | E CALM HQ (1060-1128) the same waltz, muffled (as if through earmuffs), a lazy lounge |
button: the carousel waltz once more, broken off by the THUD.

| frame | cue |
|---|---|
| 0-36 | already spinning: a carousel/calliope waltz, a looping office-chair squeak per turn (~every 14 frames), whoosh-by per turn (doppler), BEAN's "wheee" (synth vocal-ish kazoo) |
| 16-36 | the tally counter: little "tik" per number, "10!" bell on 36 |
| **36** | DEAD STOP: a tyre-screech "SKRRT" + a chair creak + music stops dead |
| 40-64 | silence + one creak as the chair rocks; room tone (clock tick) |
| 70 | "ta-da": a two-note kazoo/brass fanfare (small) |
| **100-112** | the x-ray opens: a "bzzzt-hum" (cool electric); a sloshing underwater swirl loop inside it (keeps going: the fluid didn't stop) |
| 118-152 | a whoosh INTO the circle, the slosh grows into a big watery ambience (cave drips, glossy tube ringing) |
| 164-172 | "1 2 3" tags: three ascending marimba plinks; 172 a tiny "tink" for the scale tag |
| 191-236 | the lazy fluid: soft bubbling; 223 the hair-tufts' tiny chorus "hiii!" (pitched-up blips) |
| **254** | "Spin,": a big rumbling LURCH (low boom + creak of the whole cavern) |
| **270-339** | the slosh: a wave rushing the wrong way round the loop (filtered noise swoosh panning L->R), splashy sloshes; 315-339 rubbery "boing" bends + tiny "wheee"s |
| 334-356 | a rising zap/whoosh up the nerve (a signal "pew" riser) |
| 356-400 | HQ room tone (switchboard hum, relays clicking); 380-400 a PA "ding-dong" + a megaphone-filtered fanfare sting ("WE'RE TURNING!"), the spin-o-meter needle swing (ratchet) |
| **433** | "stop": the EYES screen halts: a record-stop / brake screech; 440 the operator's relieved "phew" (a soft descending whistle) |
| 450-476 | a falling whoosh down the nerve, back into the wet ambience |
| **479-512** | the fluid STILL swirling: the swirl loop returns, now panning R->L (the other way), slightly seasick pitch wobble |
| 520-528 | the EAR GUY grabs the phone: a receiver "clack" |
| **557-592** | "STILL SPINNING!": a tiny frantic phone squawk (band-passed), + a spinning ratchet |
| 584-616 | a rising zap up the nerve |
| **629-662** | "NO WE'RE NOT!": a second squawk, lower + stubborn (different timbre); the two squawks overlap and argue |
| **668-741** | "who do I believe?!": everything speeds up: alarm buzzers, panel lamp blips, both phones ringing, a rising tension riser to 740, the needle rattling |
| **741** | THE HARD CUT: everything cuts dead -> into a woozy, wobbly "WHOA" brass sting (742), a warbling detuned carousel, cartoon birdies tweeting, a slow swirling whoosh orbiting L<->R (the room spinning) |
| 790-834 | SPIN WIPE 1: a big rising spinning whoosh (a vortex), resolving into a single soft celesta chord |
| **817** | THE TURN: the music drops to the music-box ballet waltz (celesta, soft pad, a little hall reverb), a theatre hush + a faint haze-machine hiss |
| 853-876 | a gentle harp gliss as she rises en pointe |
| **876-918** | the pirouettes: 4 soft whoosh-turns (one per turn), a tiny "whip" tick on each head spot; 880-916 the flown sun (a warm bell) -> the moon (a cool bell) on a creaky pulley |
| 918 | her perfect finish: a soft cymbal swell + a tiny "ta-da" (graceful) |
| 928-958 | the lonely birdie: two tweets, a "flick" + a tiny "pew" as it's swatted |
| 970-996 | calendar pages flutter (paper riffle); 975-995 the scan lightbox descends on its wires (pulley creak + a "clunk" on landing, fluorescent flicker-hum) |
| **998-1012** | "shrank": a deflating balloon "pfffff" + a descending slide whistle |
| 1011-1050 | the "THIS BIT" arrow: a soft "boop" |
| 1036-1072 | a whoosh into the scan; the waltz muffles as if heard through earmuffs |
| 1072-1112 | the calm HQ: a cosy lounge (the muffled waltz), a teacup clink + a sip (1076-1092), the off-hook phone's tiny muffled squawk (ignored) |
| 1113 | the earmuff tap: a soft "thup-thup" |
| 1112-1144 | SPIN WIPE 2: a chair squeak spinning up into the vortex whoosh |
| 1128-1138 | the carousel waltz once more + the chair squeak per turn |
| **1138** | dead stop: screech + a smug "ding" |
| **1143-1151** | the topple: a slow creaky "whooo" falling tone ... **1151 THUD** (a soft body-on-rug thump + a dust puff), a chair caster rolling away; out by 1155 (no tail past 38.5 s) |

## Looks (looks.ts; first pass in place)
room (golden living room: honey backlight through the blinds, long striped shadows toward us, blue room shade) -> ear
(inner-ear cavern + HQ: a warm low peach key raking in from the left (down the "ear canal"), pearly lilac-blue shade, a
pink-aqua haze; the glossy canals catch the key) -> panic ("who do I believe?!": hot magenta-red key, deep violet shade,
flashing panel lamps; faces readable) -> HARD CUT peak (pop-art MEME light) -> room (eases back 790-810) -> **stage** (THE
TURN: a warm low amber key from upstage-left, long shadows toward the house, a DEEP COOL BLUE wash + cyc, theatre haze in
the beams: a different, theatrical world at once) -> calm (the dancer's HQ: soft lavender evening, a warm tea lamp) -> dusk
(the evening-blue room, lamp low, TV glow). SUN GROUPS (looks.ts SUN_BEARING / SUN_EL): room = peak = dusk (SUN_FROM 3:1,
6:1); ear = panic = calm (SUN_FROM 5:2); stage.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/dz_<name>/videos/dizzy/` (already created from the base;
merge base = /home/user/lookmatch/dizzy_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT
edit story.ts / world.ts / Dizzy.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally
from W / WE / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and
types: code against the names; the lead merges. Do NOT touch src/videos/dizzy (the lead's base), src/videos/headrush or
any other short (copy what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | dz_sets | `sets.ts`, `sets_*.ts` (sets_room, sets_layout, sets_kit, sets_tex, sets_btex, sets_hqtex, sets_trig, sets_ph; placeholders sets_ear.ts, sets_hq.ts, sets_stage.ts), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, placeholder lightfx_place.ts) |
| b INTERIOR | dz_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tv, props_tex) |
| c CAST + FX | dz_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_body), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox dz_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: earAt (spin: the cavern lurch / rumble dust;
flow: caustic speed), hqAt (panic: flashing lamps; calm), peakAt (nothing to move: the CAMERA orbits), stageAt (day: the
cyc's sky colour can warm -> cool with the sun -> moon; drop), endAt. Technique: headrush sets_room / sets_kit / sets_tex,
**headrush sets_hq.ts (+ sets_hqtex, sets_trig, mkPal/flatHoles from sets_body.ts): copy in as sets_hq.ts and adapt**,
headrush lightfx_body.ts, ear/* (the ear-pop short's inner-ear set).
- THE LIVING ROOM (shots 1, 3, 6): headrush's set as is (rigs room / peak / dusk). Dress for the story: the sofa is now
  BEHIND the chair (keep its seat clear of the chair back), a "SPIN CHALLENGE" sticky note on the TV, a dizzy goldfish in
  the bowl (spiral eyes: a free gag in the peak), a fallen cushion. Keep the rug clear round the chair (r 0.6) and to its
  left (FALL_L). **It must read from the peak ORBIT (up to ~+-40 deg round the chair: side walls dressed, no open front edge in
  frame) and through the two full camera ROLLS (ceiling + floor + side walls dressed: no void, no seams).**
- THE INNER-EAR CAVERN (shot 2; EARD): the bony labyrinth as a cosy-weird pearly cave: smooth cream-and-blush bone walls
  with a soft pearl sheen + painted ink contours, membrane veils, glistening drips, a far round "ear canal" opening at
  the left where the warm key comes in (the "low sun"), the snail-shell COCHLEA in the background right as a big spiral
  landmark (a sign "COCHLEA: HEARING DEPT. NOT OUR PROBLEM"), park signs ("BALANCE DEPT.", "LOOP A / B / C", "NO RUNNING
  (EVER)"), lifeguard-stand gag optional. Keep clear for interior's canals + ampulla + nerve (sets_layout EARD note). On
  earAt.spin the cavern LURCHES: dust/drips shake loose (lightfx) — never move geometry that the canals touch.
- BRAIN HQ (EAR, y 7.6; shots 2 + 5): headrush's switchboard room minus the tube hole: walls, floor, ceiling, the jack-panel
  wall dressing round the plugs (interior's plugs at PLUG_EAR_L / PLUG_EYE_L), department signs ("EARS" (red) left, "EYES"
  (blue) right), a "WHO DO I BELIEVE?" poster-free wall (keep the EYES screen + SPIN-O-METER + EAR CAM areas clear for
  interior), a hole in the right wall where the nerve cable enters (x 2.4, y 8.4). Shot 5 redress (same geometry, swap
  dressing by id): a "DO NOT DISTURB" sign on the EAR jack, a ballet poster (generic, no company), a tea tray, fairy lights.
- THE BALLET STAGE (shot 4; STAGED): a gorgeous small theatre: a sprung wooden deck with a grey dance floor + tape marks,
  a cool-blue CYCLORAMA (soft gradient, a painted moonlit skyline at the base), black legs + borders in the wings, the
  red-velvet proscenium + swagged main curtain with gold fringe, footlights along the apron, the pit rail + the first rows
  of red seats in the foreground (out of focus is NOT allowed: keep them crisp, just dark), fly battens with ropes. Must read
  from the house wides (z 3-5) and the scan push (looking -z at y ~3.4), and through the SPIN WIPE 1 roll (811-834).
- LOOKS (looks.ts): tune all 7 per RULE 3 (first pass in the file). Check every ramp (664-680 panic, 790-810 peak -> room)
  and the two spin wipes + THE TURN (811-834: the golden room -> the cool blue stage must feel like a different world at
  once). "panic" red but faces readable; "calm" soft but crisp; "dusk" keeps BEAN readable.
- LIGHTFX (lightfx.ts + lightfx_place.ts EarFx / StageFx, all NOINK, transparent, depthWrite false): ROOM in place. EAR: a
  warm hazy KEY shaft raking in from the ear-canal opening (+ motes), aqua-pink MIST, CAUSTICS from the canals on the walls
  (speed with |earAt.flow|), a glow inside the ampulla on the cupula, the nerve's signal glow (earAt.signal, rides
  body.ts nerveAt); HQ: the EYES screen's glow on the operator, desk-lamp pools, the phones' ring lamps (red pulse on
  hqAt.squawk, blue on eyeYell), "panic": flashing red/magenta panel lamps + one sweeping beacon (>= 4 frames per colour,
  never a strobe); "calm": a warm tea-lamp pool + a lavender haze. STAGE: the warm follow-SPOT cone on the dancer + its
  floor pool (stays centred on DANCER_AT), haze in every beam, side-light "shin buster" glows from the wings, the cool cyc
  wash, footlight glows, the flown sun's warm glow -> the moon's cool glow (sunPropAt), the scan lightbox's cold glow.
  Backgrounds SHARP.

### b. INTERIOR (the ear world, the HQ + stage props, the room chair): `body*.ts`, `props*.ts` (sandbox dz_interior)
Contract: see "Contract exports". Story state: earAt (flow, phase, bend, idle, spin, signal, phone), hqAt (whirl, ear,
squawk, eyeYell, panic, unplugged, chair), stageAt (drop, shrink, day, point), chairYaw / endAt (slide), eyesMode.
Technique: headrush body_pipes.ts (glass tube + capsule), body_pool.ts (glossy liquid), body_kit / body_mat / body_tex,
props_jet.ts + props_tex.ts (screens that redraw on change), asleep line_cable.ts.
- THE THREE CANALS (LOOPS, loopAt, CANAL_RADIUS): glossy, translucent aqua-tinted water-slide tubes (a cartoon water park:
  rim highlights, ink contours, chunky collar rings every ~0.8 m, a little "LOOP A/B/C" plate on each), the FLUID inside
  visible as streaks, bubbles + floaty specks that ride loopAt(i, s + earAt.phase) (all three loops; loop A is the hero):
  at rest a lazy shimmer (earAt.idle), during "sloshes" a rush with a sloshing surface wave, after the stop the rush the
  OTHER way. Loops B + C join A at a vestibule sac behind the ampulla (z < -2.9). The front of loop A must stay readable
  from C2wide (z 6.3) and C2amp (z 3.0).
- THE AMPULLA (AMP_AT, AMPWIN_AT): a fat glass bulb at the bottom of loop A with a round cut-away FRONT WINDOW (a chunky
  ring rim, the portal 0 landing: the camera arrives ~2.2 m in front at fov 50, centred EXACTLY on AMPWIN_AT, d 1.9; NO glass pane in front
  of the cast: a rim only or a cut-away), inside: the CRISTA (a pink fleshy ridge, y 0.42) and the CUPULA: a big wobbly,
  translucent strawberry-jelly sail/gumdrop that LEANS with earAt.bend (cupulaTip: deform the geometry, a soft overshoot
  wobble, no popping); the hair-tufts (cast) stand in a row in front of it with their tufts reaching into the jelly.
- THE NERVE CABLE (nerveAt): a fat braided, slightly glowing yellow "phone line" with bundle clips, from under the crista
  out the bulb's back-right, along the floor to the riser (x 2.9, z -1.6), straight up to HQ and into its right wall, to
  the EAR jack. The signal pulse (earAt.signal) = an emissive bead racing up it (lightfx adds the glow).
- THE EAR GUY's PHONE (EARPHONE_AT): a little red rotary desk phone on a tiny stool, the curly cord to the receiver (cast
  holds the receiver from earAt.phone; hide yours then: the cord runs to cast's handAt(id,t,"earguy")).
- THE OFFICE CHAIR (CHAIR_AT, chairPose): a chunky cartoon swivel chair (5-star base with casters, gas lift, a red seat +
  back, armrests, maybe a cup holder): yaw = chairYaw (it SPINS in shots 1 + 6: the casters blur, a squeak line), shot 6
  after the topple it rolls away + slowly turns (chairPose dx / dz). BEAN's seat line = chairPose.seat.
- THE ROOM TV (in place): a paused game with a "SPIN CHALLENGE" banner (props_tex drawPause re-labelled), redraw on change.
- BRAIN HQ props: the operator's DESK (DESK_AT; a chunky switchboard console with toggle switches + lamps that flash in the
  panic), the two PHONES (PHONE_EAR_AT red "EARS" / PHONE_EYE_AT blue "EYES": receivers HOP + ring lamps on hqAt.squawk /
  eyeYell; in shot 2 from 668 the operator holds both receivers: hide them in their cradles then, cast draws them; the cords
  to handAt), the EYES SCREEN (EYES_AT, EYES_SIZE: eyesMode: "whirl" = the living room seen from the chair, SMEARED
  sideways (a few drawings cycled every 2 frames, no strobe), "still" = the calm room + a "LIVE" badge, "scan" = EXACTLY the
  stage scan's picture (portal 2 out face: crisp from ~0.85 m at fov 50), "stage" = the dancer's view of the theatre; redraw
  on change), the SPIN-O-METER (SPINO_AT: a big brass dial "<- TURNING | STILL | TURNING ->", needle = spinoAng; shot 5 a
  sticker "MEH" over it), the EAR CAM (EARCAM_AT: a little monitor showing the swirling loop live; shot 5 "MUTED"), the
  jack plugs (PLUG_EAR_AT / PLUG_EYE_AT: shot 5 the EAR plug pulled out, dangling on its cable), the dancer-operator's
  SWIVEL CHAIR (OPCHAIR_AT; shot 5 only; spins on opChairYaw), a teapot on the desk in shot 5.
- THE STAGE props: the BRAIN SCAN LIGHTBOX (scanAt / SCAN_SIZE: an x-ray-viewer box with a cold-white glow, hung on two
  wires from a batten; the picture: a cartoon side-view brain scan in cyan + a glowing magenta blob labelled "SPIN
  FEELING" that SHRINKS on stageAt.shrink with a little deflate wobble; "THIS BIT" arrow is fx; the portal 2 in face: crisp
  from ~0.9 m, centred EXACTLY), the flown SUN + MOON (sunPropAt: two big painted plywood cut-outs on wires + a pulley,
  scale in/out on the wings, never pop), a glowing floor spot-mark under the dancer (optional; lightfx owns the light).

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox dz_cast)
Contract: see "Contract exports". All new drawings in headrush/asleep style (technique: headrush cast_bean.ts + cast_body.ts
(the operator) + cast_pilot.ts (a second bean) + cast_cells.ts (small cast), fx_cards.ts, bridge/toon.ts Pen). Expressions
land 0-3 frames before their word. One feeling per line.
- BEAN (cast_bean.ts; striped tee, joggers, the green headset round his neck): SEATED in the office chair at
  chairPose(id,t).seat (the seat line; his head centre lands EXACTLY on HEAD_L when facing front: the ear X-RAY XRAY_L must
  sit over his SCREEN-RIGHT ear). New: **"spin"** views (front, 3/4 R, side R, back, side L, 3/4 L: chosen by chairYaw;
  arms up "wheee", hair + headset cable streaming, a smear) for shots 1 + 6; "stopped" (36: jolt, cheeks wobbling) ->
  "smug" (arms up "ta-da", 70) -> calm, oblivious through "your ears didn't" | THE PEAK **"meme"** (seated, gripping the
  armrests, eyes HUGE + mismatched (one a spiral), pupils drifting + SNAPPING back on peakAt.nyst, mouth a wobbly "O",
  2 drawings jitter on peakAt.buzz; camera-facing card: BEAN_YAW(3) undefined) | shot 6 the same spin views WITH big fluffy
  EARMUFFS, "smug" (arms folded, 1138), "topple" (1143-1151: tips over sideways, the card rolls; lands lying on the rug
  at FALL_L with spiral eyes; a drawing for the fallen pose).
- THE HAIR-TUFT GUYS (HAIRS_AT, HAIR_SC; new cast_ear.ts): five cute little hair-cell characters (~0.38 m: a soft pastel
  bean body rooted on the crista, big eyes, a tall TUFT of hair-bundle hairs (a staircase of 5-7 bristles, the tallest one
  a "kinocilium" with a little knob) reaching up into the jelly), seeded variety; poses: idle sway, "hi" wave (223),
  "bend" (hairs + bodies lean with hairBend, holding on, "wheee"), "dizzy" (476+: spiral eyes, bent over). The EAR GUY
  (index 2, a tiny headset / a "EAR" badge): grabs the receiver (520-528), YELLS (557-592), keeps yelling.
- THE OPERATOR (OP_AT; shot 2): headrush's switchboard operator (cast_body drawOp: headset, cardigan, glasses on a chain),
  standing behind the desk: "PA" (holding a desk mic, proud, 380-418: "WE'RE TURNING!"), "phew" (433-450), listening,
  then "panic" (668-741: a receiver at EACH ear, eyes darting between the EARS + EYES phones, sweat, hair frazzled).
- THE EYE GUY (EYEGUY_AT; new): an eyeball-headed bean in a "EYES DEPT." polo: calm + smug, then (629-662) yelling into the
  blue receiver, pointing at the still EYES screen.
- THE DANCER (DANCER_AT, DANCER_SC; new cast_stage.ts): a GENERIC ballerina bean (pastel tutu, a bun, pointe shoes; no
  famous dancer): poised -> en pointe (stageAt.rise) -> 4 pirouettes with SPOTTING (stageAt.twirl: body views cycle
  continuously, the HEAD holds facing us then WHIPS round: keep >= 2 frames per drawing, a twirl smear) -> a perfect finish
  pose (918) -> deadpan, flicks the lonely birdie away (~948) -> glances up at the scan, a little proud shrug on "shrank".
- THE DANCER'S OPERATOR (DOP_SEAT; shot 5): a calm, cool operator with a ballet bun, a cosy cardigan, big fluffy EARMUFFS,
  seated in the swivel chair, feet up on the desk, a TEACUP (hqAt.sip), taps an earmuff (hqAt.tap), then spins in her chair
  (hqAt.chair: view drawings), blissful.
- FX (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): shot 1: spin smear arcs round BEAN, the
  tally counter "...8, 9, 10!" (16-36), "SCREECH!" + rock lines on the stop (36), a "ta-da" sparkle (70), the round ear
  X-RAY circle (XRAY_AT, XRAY_D: the portal 0 out face: crisp at 2048 as the camera pushes to ~0.25 m: a cyan cartoon x-ray
  of the three loops + the ampulla with the fluid STILL swirling on hookAt.swirl, a tiny "still going!" label); shot 2:
  "1 2 3" tags on the loops (164), the "REAL SIZE: 6 mm" tag + a rice grain (172-190), "hi!" (223), "SPIN!" + a big curved
  turning arrow (254), slosh splashes + "wheee" (295-339), "WE'RE TURNING!" from the PA (386), "phew" (440), "STILL
  SPINNING!" from the EAR GUY (557) + a small squawky "spinning!!" from the HQ EARS phone (616-741), "NO WE'RE NOT!" (640),
  the operator's "?!" + sweat drops (668-741); shot 3: "WHOA..." burst ABOVE his head (never on the face, clear of the
  caption band), orbiting stars + birdies (fx_cards fxOrbit), wobble lines; shot 4: the twirl smear + a "whip" tick at each
  head spot (876-918), the ONE lonely birdie (928-958), the calendar pages fluttering off (970-996), "pfff" + shrink lines on
  the scan (998-1012), the "THIS BIT" arrow (1011-1050); shot 5: a steam curl off the tea, a tiny muffled "spinning..." from
  the off-hook phone; shot 6: spin smear, a "nailed it" sparkle (1138), a topple whoosh, "THUD" + a dust ring (1151).
  **fx_vision.tsx** (Dizzy.tsx draws them): `SwirlOverlay` (story swirlAt: curly spiral motion lines + soft swooshes
  circling the frame EDGES, the face zone clear, a faint lavender vignette at the peak; a lighter version over the opening
  spin 0-36), `SpinWipe` (story wipeAt: a radial ring of speed lines + a soft swirl ring at the edges rotating with the
  camera roll, peaking mid-dissolve so the place change reads as ONE big spin). Two-drawing alternations on frame pairs,
  never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal push / spin wipe (except
  the portal faces + the wipe overlay itself).

**cam (lead, second wave, not a build agent):** story.ts CAMS / RIDE / PORTALS / peak orbit / WIPES + Dizzy.tsx CAP_Y, after
the merge (the nerve RIDEs, the portal framings, the orbit amplitude, the roll direction = the chair's spin direction).

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives + BEAN's cards
  are the lead's exceptions). The ear cameras pass the open front (z > +0.4) and RIDE up the nerve at x ~1.7, z ~4.2: keep
  that corridor clear. The rolls (811-834, 1122-1144) see the whole frame rotated: no unfinished edges anywhere in a 1.5x
  wider circle round the frame.
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (fluid specks, bubbles, collars, seats, rivets), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/dz_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/dz_<name>/index.tsx COMP=DizzyShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/dizzy/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 10, 36, 75, 105, 125 | ear 160, 180, 225, 260, 300, 330 | HQ 365, 400, 440 | ear 480, 510, 540, 570
  | HQ 620, 645, 690, 735 | peak 745, 775, 795, 805, 815 | stage 825, 840, 860, 890, 910, 940, 980, 1000, 1030, 1055 | calm
  HQ 1075, 1090, 1110, 1125 | button 1132, 1140, 1147, 1154.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
