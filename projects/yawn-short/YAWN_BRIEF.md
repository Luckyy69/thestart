# "Catch This Yawn" (why yawns are contagious): build brief (shared by all agents)

Bean Stories short #25. Vertical cartoon science short, 36.0 s (TOTAL **1080 frames @ 30 fps** = `YAWN_FRAMES`; voice
34.8 s, last word "yet?" 1030-1038 + a ~1.4 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely
good AND FUNNY. This skeleton is a copy of "The Room Keeps Spinning" (src/videos/dizzy, brief
/home/user/lookmatch/DIZZY_BRIEF.md, QA /home/user/lookmatch/DIZZY_QA_A.md + DIZZY_QA_B.md: READ THE QA, every finding
there is a mistake you must not repeat): same post chain, look/light system, captions, watermark, portal, RIDEs, BEAN
(cast_bean.ts), the LIVING ROOM (sets_room.ts, its dusk rig), BRAIN HQ (sets_hq.ts, dizzy's finished switchboard room,
imports re-pointed), the operator (cast_body.ts drawOp), the kits (sets_kit / sets_tex / sets_btex / sets_hqtex / sets_trig /
sets_dzkit / sets_dztex / lightfx_kit / cast_kit / cast_bean / cast_body / fx_draw / fx_pop / fx_cards / body_kit / body_mat /
body_tex / props_tex / props_tv). Copy in from src/videos/dizzy + src/videos/headrush (READ-ONLY) whatever else fits
(headrush body_pipes.ts = glass pipes, body_pool.ts = glossy liquid, lightfx_body.ts; dizzy lightfx_place.ts EarFx/StageFx,
props_hq.ts desk/screens/dials; goose/sets.ts = a BUS STOP street). House style: flat bean-head characters (Canvas2D cards,
ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines. Family-friendly; every character
GENERIC (no real-person likeness, no real logos, brands, bus companies, route liveries of real cities, newspaper mastheads,
dog breeds named, courier companies). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark +
captions on (common/Watermark.tsx, common/Captions.tsx, wired in Yawn.tsx; captions take a per-frame `y`, Yawn.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Warning: this video will make you yawn. Seriously."). It climbs to ONE twist:
   DOGS catch yawns too, from their humans, and MORE from their OWNER than a stranger. Button: "So... did you yawn yet?"
   BEAN leans into the lens, smug ... and loses: a huge yawn; his dog yawns too.
2. CAMERA: few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides + 2 RIDEs along the
   blood pipes + 1 PORTAL + ONE HARD CUT (528, out of BRAIN HQ into the bus: the peak) + ONE EYELID BLINK WIPE (800: the turn).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden BUS (low sun raking through the left windows, window-frame
   shadows across the aisle) -> inside the head "hot" (overheated HQ: orange-red key, amber heat haze) -> "cool" (480-512, the
   fresh blood floods in: crisp aqua-ice) -> HARD CUT pop-art MEME light (peak) -> golden bus -> **THE TURN "Now the weird
   part" (800): the LIVING ROOM at BLUE HOUR: a deep periwinkle window, a warm floor-lamp pool + the TV glow: a different,
   cosier world at once** (revealed as the eyelids open).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the giant, satisfying, brain-cooling "Ahhh..." yawn
   (HARD CUT 528, meme fully on 529, "Ahhh..." 530-546)**. It must be HILARIOUS and ENORMOUS and must READ in one glance.

## Read first
- Script/facts: /home/user/yawn-short/SCRIPT.md; words: /home/user/yawn-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = word ends (s), WF = start frames; repeats get suffixes: yawn..yawn3, yawns..yawns3, one..one3,
  a..a3, your..your3, you..you3, and..and4, from..from4, the/the2, brain/brain2, catch/catch2, their/their2;
  "Warning:" -> warning, "Ahhh..." -> ahhh).
- Timeline + contracts: **src/videos/yawn/story.ts** (header = every place's layout; SHOTS with every beat in the comments;
  BEAT = named frames; LOOK_RAMPS; SUN_FROM; **YAWNS + yawnAt (EVERY yawn in the film, one table: cast draws them, fx adds the
  lines, audio cues them)**; state functions hookAt, chainAt, busAt, coolAt, peakAt, socialAt, dogAt, endAt, blinkAt,
  chillAt; contract points (below); CAMS / RIDE / PORTAL1). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Yawn.tsx (captions + watermark + the meme flash at 529 +
  fx_vision.tsx's `ChillOverlay` (story chillAt) and `BlinkWipe` (story blinkAt) over the 3D layers, under the captions).
  Card near-cull: cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined
  faces the camera.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there** (signs, words, bursts,
  tags: dizzy QA A #3, B #15). Captions centred per Yawn.tsx CAP_Y (first pass 0.82-0.86 of the height; 0.2 in the mouth
  garage; the cam pass re-checks; every CAP_Y switch sits in a gap between words, never inside a word: dizzy QA A #6).
  Keep faces, the yawning mouths, the "YAWN" headline, the CATCH-O-METER, the tags, the AHHH burst and the BRAIN TEMP gauge
  OUT of the caption band. **Every fx card / bubble / sign must sit fully INSIDE the frame at every frame it is on** (dizzy
  QA B #9-#12, #16: clipped words read as glitches).
- Technique (READ-ONLY): **dizzy/*** (the template), headrush/* (body_pipes, body_pool, props_jet screens, lightfx_body),
  goose/sets.ts (the snowy BUS STOP street: shelter, pole sign, kerb), asleep/* (the room's origin). Quality bar:
  /home/user/dizzy-short/the_room_spins_2k.mp4 and /home/user/headrush-short/blood_falls_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 60 (the bus hook: BEAN + Mom placeholders on the placeholder
  bus), 420 (the mouth garage: the jaw open wide, the outside plane), 535 (THE PEAK: BEAN's meme face, AHHH burst, the chill
  overlay). Placeholders everywhere (grey boxes + labelled blobs) EXCEPT the living room, BRAIN HQ's shell, the TV, BEAN and
  the operator.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| ROOM | (0,0,0) | the asleep/dizzy LIVING ROOM at BLUE HOUR (shot 4 only: look "dusk"; sets_room's dusk rig). BEAN on the sofa: seat BEAN_SOFA_L (0.42,0.42,-1.42), head 0.83 above. The DOG on its round bed on the rug: DOG_L (-0.2,0,-0.5), bed radius DOGBED_R 0.38 (props). The STRANGER (the parcel courier) OUTSIDE the window: soles STRANGER_WIN_L (-0.6,0,-2.45), face ~1.45 m up behind the glass of WINDOWS[0] (centre (-0.55,1.35,-2.0), 1.4 x 1.2). TV TV_L (0.6,0.62,-0.32). Cameras z -0.2..2.4 looking -z. |
| BUS | (2000,0,0) | a CITY BUS interior at golden hour (shots 1 + 3; looks "bus", "peak"). Floor y 0, inner walls x +-1.25, ceiling 2.3, rear wall z -9.2, front (driver cab + door, behind the cameras) to z 2.9 (sets_layout BUSD). Forward-facing seat pairs: passengers FACE +z = THE CAMERA; seat points `busSeat(col,row)`: col -2 left window x -0.9, -1 left aisle x -0.5, +1 right aisle x 0.5, +2 right window x 0.9; row 0 at z 0, rows every ROW_DZ 0.95 toward the rear; seat top SEAT_Y 0.46. BEAN = busSeat(2,0) (row 0 RIGHT WINDOW), head HEAD_L (0.9,1.29,0.02), the forehead X-RAY XRAY_L (0.9,1.42,0.06) d XRAY_D 0.2 (portal 1 out face). MOM MOM_SEAT_L (0.5,0.46,0.03) beside him; the FRIEND busSeat(-1,0); commuters COMM_L: B busSeat(-2,2) (yawns first), A busSeat(1,2) (SEES B across the aisle), C busSeat(-2,1) (in front of B: HEARS him), D busSeat(-1,3) (READS the word); EXTRAS_L (busSeat(1,4), busSeat(-2,5), busSeat(2,6), the rear bench (0,0.58,-8.2)). Window strip both sides y 0.92..1.86, pillars every 0.95 m z -8.7..1.0 (BUSD.win). The bus DRIVES (outside scrolls by busAt.drive, 6 m/s) and, in shot 3, brakes 640-700 into a BUS STOP outside the RIGHT windows: pavement PAVE_Y -0.28, the stop's pole STOP_POLE_L (2.0,-0.28,0.9), the STRANGER standing at STRANGER_STOP_L (2.15,-0.28,-0.25) facing BEAN's window; every stop object rides `+ [0,0,busAt.out]` (out -> 0 at 700). Cameras INSIDE in the aisle (|x| < 0.3), z 2.6 .. -0.6. |
| HEAD | (4000,0,0) | INSIDE BEAN'S HEAD, one place (shot 2; looks "hot" -> "cool"; cameras OUTSIDE the open dollhouse front z +0.4..+7 looking -z; RIDEs along the blood pipes). **y 0..4.6 the MOUTH GARAGE** (MOUTHD x -3.2..3.2, far wall = THE TEETH at z -4.2, palate ceiling PALATE_Y 4.35 (+0.25), open front z +0.4 = the throat side): seen FROM INSIDE looking OUT through the teeth: the JAW garage doors at JAW_L (0,2.6,-4.2) w JAW_W 4.0: the upper teeth = a roll-up door lifting JAW_LIFT 1.3 m, the lower jaw = a drawbridge (+ the TONGUE TONGUE_L (0,1.05,-2.2) riding on it) tilting down JAW_DROP 0.42 rad about the x-axis through JAWHINGE_L (0,1.0,-0.4); beyond the teeth: the OUTSIDE (the bus, golden) seen through BEAN's open mouth; the PALATE RADIATOR under the ceiling; the uvula punching bag near the front; the JAW CREW worker at the winch CREW_L (-2.25,1.0,-2.9). **y 4.6..7.6 the SKULL BAND** (the rides pass it: dress it). **y 7.6 BRAIN HQ** (HQD x -2.4..2.4, back wall HQ_BACK -2.1, ceiling 10.6; dizzy's room): the OPERATOR OPERATOR_L (0,7.6,-1.55) behind the DESK DESK_L (0,7.6,-1.05) top +0.8; the big red YAWN LEVER LEVER_L (0.62,8.4,-0.98) + the desk FAN FAN_L (-0.62,8.4,-1.02) on the desk; back wall: the EYES screen EYES_L (-0.35,9.5,-2.08) 1.5 x 0.84, the round BRAIN TEMP gauge THERMO_L (1.3,9.55,-2.06) d THERMO_D 0.62 (**portal 1 OUT face**), the HQ RADIATOR RAD_L (1.72,8.55,-2.02) 1.0 x 0.95, the TEMP chart CHART_L (-1.75,9.35,-2.07) 0.62 x 0.44, the pneumatic MEMO tube mouth MEMO_L (-1.45,8.9,-1.6). The BLOOD PIPES: from the palate radiator to x PIPE_X 2.6, up the riser at z PIPE_Z -1.6 from PIPE_Y0 4.35 to PIPE_Y1 8.4, through HQ's right-wall hole (dizzy's nerve hole) along the back wall into the HQ radiator (body.ts pipeAt). |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK + CONTAGION | 0-312 (portal dissolve 306-318) | BUS | bus | the golden bus driving, low sun through the left windows. BEAN in his window seat, Mom beside him (reading), the friend across the aisle (handheld game), sleepy commuters behind. **"Warning:" (0)**: BEAN whips up a yellow hazard sign "WARNING: YAWN ZONE" (hookAt.warn; a tiny orange beacon spins on top), a camera nudge; "this video will make you yawn." (36-80): he points straight at the viewer (hookAt.point 56-92); **"Seriously." (99-120)**: push in close: he leans to the lens, narrowed eyes, deadpan (hookAt.lean); "Yawns are contagious." (126-164): he demonstrates: a big (normal, NOT meme) yawn 140-172. Travel down the aisle (172-186) and LAND on rows 1-2: **"Seeing one," (187-207)**: B yawns (184-206); A, across the aisle, WATCHES (a dotted eye-line, chainAt.see) and catches it (199-221); **"hearing one..." (209-232)**: C, sitting in FRONT of B with his back to him, hears the "HAAWWN" (sound arcs into his ear, ears perk, chainAt.hear) -> yawns (220-242); glide to D: **"even reading the word" (244-271)**: D reads a newspaper with a giant headline "YAWN" (chainAt.read) -> yawns on "word" (262-284); pull back to the whole-bus wide: **"can set yours off." (273-301)**: EVERY passenger (A-D, extras, Mom, the friend) turns to the camera and yawns AT US (279-303, chainAt.turn) and BEAN too; the round X-RAY circle opens on BEAN's FOREHEAD (286-296: inside, BRAIN HQ's BRAIN TEMP gauge in the RED "HOT!"); PORTAL 1: push INTO it (296-328) |
| 2 THE BRAIN COOLER | 312-528 (dissolve 306-318) | HEAD | hot -> cool (480-512) | portal 1 comes out of the BRAIN TEMP gauge (318), pull back (328-344) to OVERHEATED BRAIN HQ: **"Scientists think a yawn is a brain cooler." (318-380)**: heat shimmer, the gauge needle jittering in the red, the TEMP chart climbing, the operator sweating buckets, fanning herself with a clipboard, the desk fan wheezing; a "SCIENTISTS SAY: TRY A YAWN" memo pops out of the pneumatic tube (coolAt.memo 322-366), she reads it, and on **"cooler" (366)** SLAMS the big red YAWN lever (368-376, CLUNK, camera kick). RIDE DOWN the blood pipes (376-398) to the MOUTH GARAGE: **"Your jaw stretches wide," (390-430)**: gears turn, the JAW CREW worker cranks the winch, the upper teeth door rolls UP and the lower jaw drops: WIDE on **"wide" (417)** (CLANG, overshoot, kick), golden outside light pours in; **"cool air rushes in," (436-472)**: an ICY BLAST through the teeth toward the camera: wind streaks, snowflakes, the uvula flapping like a flag, the tongue rippling, the crew's hard hat blown off, the palate radiator FROSTS over and the blood in it turns bright fresh red (coolAt.air / frost; chill overlay); RIDE UP (476-500) chasing the bright FRESH-BLOOD front up the glass pipes into HQ: **"and fresh blood floods your head." (475-523)**: the radiator floods bright red from the right (coolAt.flood 498-512), the gauge needle swings to COOL, frost on the gauges, the chart plunges, the fan whirs happily, the sweat evaporates, the light turns cool; **the operator melts into BLISS (513-528)**: eyes closed, a contented "ahh...", hearts |
| 3 **PEAK** + SOCIAL | 528-800 (**HARD CUT in**) | BUS | peak -> bus (552-574) | **THE PEAK (529-556): BEAN mid-ENORMOUS yawn, the MEME face fully on 529 (one cool-white flash + a camera kick): his jaw drops down to his belly (the card stretches: his mouth bigger than his head), eyes squeezed into happy crescents with tears, arms stretched up, STEAM jets out of both ears (the brain venting heat: peakAt.steam), icy suction streaks pour INTO his mouth (the chill overlay), Mom's hair + the friend's cap + a newspaper sucked toward him (peakAt.suck); "AHHH..." burst ABOVE his head; snaps shut 548-554 into a blissful "ahh" smile (peakAt.ahh)** -> "And catching one?" (557-584): refreshed, he notices Mom; "Your brain copies faces it cares about." (594-652): the FACE COPIER thought-cloud over BEAN (600-660: a tiny operator photocopying Mom's face, copies flying out; hearts on "cares" 633); **"You catch yawns most from family," (662-714)**: Mom yawns (686-710) -> BEAN catches it BIG (700-724), the CATCH-O-METER "FAMILY 100%"; **"then friends," (715-737)**: the friend yawns (712-734) -> BEAN a medium one (729-745), "FRIENDS 60%"; the bus brakes into the stop (640-700, a lurch); **"and least from strangers." (742-781)**: the STRANGER (the parcel courier) at the stop outside BEAN's window yawns hugely at him (748-772) -> BEAN: a pathetic mini-yawn "...hm." (772-784), "STRANGERS 10%", the courier shrugs; BEAN's eyes droop -> **the EYELID BLINK (788-800 closes)** |
| 4 THE TURN + BUTTON | 800-1080 (the cut hides under the closed lids) | ROOM | dusk | the lids open (802-814) on **THE TURN: "Now the weird part." (800-826)**: the living room at blue hour, the lamp on; BEAN on the sofa; his DOG asleep on its bed ("zzz"), wakes, head up (dogAt.awake 806-818); **"Dogs catch yawns too..." (832-872)**: BEAN yawns at the dog (834-854) -> the dog yawns BACK (853-879): a huge floppy squeaky yawn, tongue curl; "from their humans." (880-908): BEAN taps his chest, proud; a "HUMAN" tag (888-914); **"And more from their owner (937) than a stranger (953)." (915-968)**: "OWNER" tag over BEAN (918-945), he yawns (918-938) -> the dog yawns at once (936-958): a big TICK; then the COURIER (same stranger as the bus stop: the callback) at the window, face to the glass, yawns at the dog (946-970) -> the dog: DEADPAN, one ear up, nothing (dogAt.stare 960-986): a CROSS, a cricket chirp; **"So... did you yawn yet?" (987-1038)**: BEAN turns to us (987-999), the camera pushes in, he leans into the lens (996-1014), smug eyebrow (1012-1044); the yawn fights its way out (1034-1046: cheeks puff, lips pressed) ... and WINS: a huge yawn (1042-1076); the dog yawns too (1050-1076); hold to 1080 |

Transitions: 1->2 PORTAL 1: push into the round forehead X-RAY circle (showing the gauge), 12-frame dissolve, out of the
round BRAIN TEMP gauge (round into round, same picture: the needle in the red) | 2 is ONE continuous place: glides + 2
RIDEs along the blood pipes (no dissolves) | 2->3 THE ONE HARD CUT (HQ bliss -> BEAN's meme yawn on the bus) | 3->4 the
EYELID BLINK (fx_vision BlinkWipe: the lids droop 788-796, shut 800-801 (fully covered: the hard cut happens there), open
802-814 on the dusk room).

## Beat list (frame per key word; story.ts W / WF / BEAT)
warning 0 (sign up) | you 62 (point), yawn 67 | seriously 99 (lean-in close) | yawns 126, contagious 142 (BEAN's demo yawn
140-172) | travel 172-186 | seeing 187 (B 184-206, A sees 190-212, A yawns 199-221), one 198 | hearing 209 (C 220-242), one2
221 | even 244, reading 253, word 265 (D 262-284) | can 273, set 278, **yours 283** (the whole bus yawns at us 279-303), off
290 | x-ray 286-296 | portal 1 296-328 | **scientists 318**, think 333, yawn2 342, brain 357, **cooler 366** (lever 368-376) |
ride 376-398 | your 390, **jaw 396**, stretches 404, **wide 417** (CLANG) | **cool 436**, air 445, rushes 452, in 463 | and 475,
fresh 481, **blood 491** (ride 476-500) | **floods 500** (flood 498-512, LOOK hot -> cool 480-512), your2 508, head 513 (bliss
510-528) | **cut 528 (HARD CUT)** | **ahhh 530 (PEAK, face on 529; snaps shut 548-554)** | and2 557, catching 563, one3 575 |
your3 594, brain2 600, **copies 608** (copier 600-660), faces 620, it 630, **cares 633** (hearts), about 641 | you2 662, catch
668, yawns2 676, most 687, from 693, **family 699** (Mom 686-710 -> BEAN 700-724) | then 715, **friends 722** (friend 712-734
-> BEAN 729-745) | bus stops 640-700 | and3 742, least 748, from2 755, **strangers 761** (courier 748-772 -> BEAN mini 772-784)
| blink 788-814 | **now 800 (THE TURN)**, the2 806, weird 809, part 816 | **dogs 832** (BEAN 834-854 -> dog 853-879), catch2
843, yawns3 851, too 860 | from3 880, their 886, **humans 892** | and4 915, more 922, from4 927, their2 932, **owner 937**
(BEAN 918-938 -> dog 936-958, tick 944-962) | than 946, a3 950, **stranger 953** (courier 946-970 -> dog deadpan 960-986, cross
966-988) | **so 987** (turn to us 987-999, push in), did 1014, you3 1019, yawn3 1023, **yet 1030** (smug) | **fail 1042**
(BEAN's yawn 1042-1076, the dog 1050-1076) | TOTAL 1080.

## THE PEAK: frame 529
The hard cut is at **528** (BEAT.cut: the operator's bliss after "head." ends 523) and the MEME face is FULLY on by **529**
(BEAT.peakFace, one cool-white flash + a camera kick), one frame before "Ahhh..." (530). Why here: (1) it is the payoff of the
build "overheated brain -> lever -> jaw opens -> icy air -> fresh blood floods -> ahh": the viewer has felt exactly this
yawn; (2) the jump from the tiny cutaway inside his head to his huge face on the golden bus is the biggest scale + light +
point-of-view jump of the film; (3) it sits at 49 %, right before the social section builds to the turn; (4) it reads in one
glance: a mouth bigger than his head, tears of joy, steam out of the ears, the bus being sucked in, "AHHH...".
**Make it hilarious and ENORMOUS**: the cast drawing breaks the bean silhouette (the jaw stretches down past his chest,
a visible uvula + tonsils, a tongue curl), the card may need a bigger canvas just for these frames; Mom's reaction (hair
blown forward, eyes wide) and the friend's cap flying off sell the suction. Never strobe: two-drawing jitter on frame pairs.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `YAWNS`, `yawnAt(who,f)` ({open, u, n, amp}; who: "bean" | "mom" | "friend" | "commA".."commD" |
  "extras" | "stranger" | "dog"), `hookAt` (warn, point, lean, xray, heat), `chainAt` (see, hear, read, turn), `busAt`
  (drive, out, speed, brake, bob), `coolAt` (heat, temp, sweat, lever, fan, jaw, air, frost, blood, flood, bliss, memo),
  `peakAt` (meme, open, suck, steam, buzz, ahh), `socialAt` (copy, cares, meter, v, k, look), `dogAt` (awake, look, stare,
  wag, tag, mark), `endAt` (turn, lean, smug, fight), `blinkAt(f)` ({lids}), `chillAt(f)` ({chill, ang}), `beat2`,
  `busSeat(col,row)`, `SEAT_Y`, `ROW_DZ`, `MIX_SAMPLES` (1728000); contract points BEAN_SEAT_L, HEAD_L, XRAY_L/XRAY_D,
  MOM_SEAT_L, FRIEND_SEAT_L, COMM_L, EXTRAS_L, PAVE_Y, STRANGER_STOP_L, STOP_POLE_L, JAW_L, JAW_W, JAWHINGE_L, JAW_DROP,
  JAW_LIFT, TONGUE_L, PALATE_Y, CREW_L, PIPE_X/PIPE_Z/PIPE_Y0/PIPE_Y1, HQ_FLOOR/HQ_BACK, OPERATOR_L, DESK_L/DESK_TOP, LEVER_L,
  FAN_L, EYES_L/EYES_W/EYES_H, THERMO_L/THERMO_D, RAD_L/RAD_W/RAD_H, CHART_L/CHART_W/CHART_H, MEMO_L, BEAN_SOFA_L, DOG_L,
  DOGBED_R, STRANGER_WIN_L, TV_L/TV_N/TV_R; CAMS / RIDE / PORTAL1.
- sets.ts / sets_layout.ts (a): `ROOMD`, `SOFA`, `RUG`, `type Win`, `WINDOWS`, `BLINDS`, `LAMP_AT`, `TV_STAND_AT`, `BUSD`
  (+ `BUSD.win`), `MOUTHD`, `HQD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 6), `SUN_BEARING`,
  `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `class LightFx`.
- body.ts (b): `JAW_AT`, `jawGap(id,t)` ({open, top, bot, z}: MUST match the drawn teeth), `TONGUE_AT`, `pipeAt(s)` (MUST
  match the drawn pipe; pipeAt(1) == the HQ radiator inlet), `PIPE_LEN`, `PIPE_R`, `class Body`.
- props.ts (b): `TV_AT`, `TV_YAW`, `TV_SIZE`, `type TvMode`, `tvMode(id,t)` (sets_room reads it), `CONSOLE_AT`, `DOGBED_AT`,
  `DESK_AT`, `LEVER_AT`, `leverAng(id,t)`, `FAN_AT`, `fanAng(id,t)`, `EYES_AT`, `EYES_SIZE`, `type EyesMode`, `eyesMode(id,t)`,
  `THERMO_AT` (== HEAD + THERMO_L exactly), `THERMO_SIZE`, `thermoAng(id,t)`, `RAD_AT`, `RAD_SIZE`, `CHART_AT`, `CHART_SIZE`,
  `MEMO_AT`, `STRAP_X`, `strapSwing(id,t)`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "mom" | "friend" | "commA".."commD" | "stranger"
  | "op" | "crew" | "dog"), `handAt(id,t,who)` ("bean" | "mom" | "stranger" (the parcel) | "op"), `BEAN_SC`, `BEAN_BUS`,
  `BEAN_SOFA`, `beanAt(id,t)`, `MOM_SC/FRIEND_SC/COMM_SC/STRANGER_SC/OP_SC/CREW_SC/DOG_SC`, `MOM_AT`, `FRIEND_AT`, `COMM_AT`,
  `EXTRAS_AT`, `strangerAt(id,t)`, `OP_AT`, `CREW_AT`, `DOG_AT`; fx.ts `XRAY_AT` (== BUS + XRAY_L exactly), `bubbleAt(head,
  side)`, `fxAt(id,t,cam): FxPlace[]`; fx_vision.tsx `ChillOverlay({f, chill, ang})`, `BlinkWipe({f, lids})`.

## Looks (looks.ts; first pass in place)
bus (the golden bus: a honey low sun from the bus's left, long window-frame shadows across the aisle and up the right
seats, blue interior shade, warm dust motes) -> hot (inside the head: an orange-red key, amber heat haze, warm plum shade,
faces readable) -> cool (480-512: a crisp aqua-ice key, clear blue shade) -> HARD CUT peak (pop-art MEME light in the bus) ->
bus (eases back 552-574) -> **dusk (THE TURN at 800: the living room at blue hour: a deep periwinkle window + the warm floor
lamp + the TV glow: the change must be felt the moment the lids open)**. SUN GROUPS (SUN_BEARING / SUN_EL by place): bus =
peak (SUN_FROM 3:1); head = hot = cool; room = dusk. sets_trig TRIGS hot / cool (HQ + mouth rig) are a first pass.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/yw_<name>/videos/yawn/` (already created from the base;
merge base = /home/user/lookmatch/yawn_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT
edit story.ts / world.ts / Yawn.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally
from W / WE / BEAT / YAWNS and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and
types: code against the names; the lead merges. Do NOT touch src/videos/yawn (the lead's base), src/videos/dizzy,
src/videos/headrush or any other short (copy what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | yw_sets | `sets.ts`, `sets_*.ts` (sets_room, sets_layout, sets_kit, sets_tex, sets_btex, sets_hqtex, sets_hq, sets_trig, sets_dzkit, sets_dztex, sets_ph; placeholders sets_bus.ts, sets_mouth.ts), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, placeholder lightfx_place.ts) |
| b INTERIOR / PROPS | yw_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tv, props_tex) |
| c CAST + FX | yw_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_body), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox yw_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: busAt (drive: the street scroll; out: the bus
stop; brake), coolAt (heat / frost / jaw / air: HQ + mouth dressing swaps + light), dogAt (none), YAWNS (none). Technique:
dizzy sets_room / sets_hq / sets_kit / sets_tex / sets_trig / sets_ear.ts (an organic cavern shell: bumpGrid, taperTube),
goose/sets.ts (a bus-stop street), dizzy lightfx_place.ts (EarFx/StageFx), headrush lightfx_body.ts.
- **THE CITY BUS (shots 1, 3; BUSD; new sets_bus.ts)**: the hero set: a cosy, characterful cartoon city bus interior at golden
  hour. Chunky moquette seats (a cheerful generic pattern) in forward-facing pairs at EVERY busSeat (cols -2/-1/+1/+2, rows 0..8)
  + the rear bench; seat backs low enough that each sitter's head + shoulders clear the seat in front; yellow grab poles
  (floor to ceiling at every other row on the aisle side) + ceiling rails (props hangs the straps at STRAP_X), a red bell
  cord, "STOP" request buttons, an overhead advert strip (generic, funny: "NAPS: NOW IN 3 SIZES", "PILLOW WORLD", "COFFEE?",
  no real brands), a route display "42 SLEEPY HOLLOW" (generic), window rubber seals + rounded window corners, a ribbed floor
  with a yellow edge strip, the wheel-arch humps, the rear window. The front (driver cab, ticket machine, the front door)
  sits BEHIND the cameras but must be dressed (no void on a swing). **Outside both window strips: a SHARP painted golden
  street** (row houses, shopfronts with generic signs, trees, lamp posts, a long low sun in the left windows) that SCROLLS
  with busAt.drive (seamless tiles, no pop at the wrap; parallax: near poles/trees faster than the far houses), and the
  **BUS STOP** on the right (pole + sign "BUS STOP", a little shelter with a bench + timetable, a kerb) riding busAt.out and
  landing exactly outside BEAN's window at 700. Glass: none (or a faint reflection only on far panes: never in front of a
  face). Keep the aisle |x| < 0.3 clear from z 2.6 to the rear (camera travel), and the camera corridor z 0.4..2.6 empty.
  The bus must read from the hook (looking -z down the aisle, wide), the aisle travel to row 1-3 (camera at z -0.35..-0.6),
  and the stop shot (looking +x across BEAN out of his window).
- **THE MOUTH GARAGE (shot 2; MOUTHD; new sets_mouth.ts)**: the inside of BEAN's mouth as a cartoon GARAGE/hangar: glossy pink
  cheek walls with a soft sheen + painted ink contours, molars along the floor edges as chunky white "kerbs", the palate
  ceiling ribbed (body hangs the radiator under it), the teeth wall frame round the jaw doors (gums), a sign "MOUTH GARAGE -
  NO PARKING (EVER)", a "JAW CREW ONLY" stencil, a wall-mounted winch housing for the crew (CREW_L), and beyond the teeth
  **the OUTSIDE seen through BEAN's open mouth: a bright, SHARP painted view of the bus interior (Mom's face looking in,
  golden light)** that floods the garage when the jaw opens (the low sun of RULE 3 comes through the mouth). The front is
  OPEN (the throat side): a dark throat drop at the front-bottom with a sign "TO LUNGS v". THE SKULL BAND (y 4.6..7.6): bone
  layers, sinus caves, a lift-shaft style floor indicator "BRAIN HQ ^ / MOUTH v": the RIDEs pass it, so it must be
  dressed and bright (dizzy QA A #9: never a murky slab). Keep clear: body's jaw/tongue/radiator/uvula/pipes volumes, the
  pipe riser (PIPE_X +-0.3, PIPE_Z +-0.3) and the RIDE corridor (x 1.2..2.4, z 3.6..4.4).
- **BRAIN HQ (shot 2; sets_hq.ts, dizzy's room, imports already re-pointed, jack panel + ballet redress removed)**: re-dress
  for the heatwave: heat-warped posters, a melting wall clock, a "BRAIN COOLING DEPT." sign, a sweaty steamed window, a
  "THINK COOL THOUGHTS" poster; after the flood (coolAt.frost / heat): frost on the window, icicles on the ceiling pipes. The
  pneumatic MEMO tube (MEMO_L) on the left wall. Keep CLEAR for interior: the desk, lever, fan, EYES screen, gauge, radiator
  (the old jack-panel wall), chart. Keep the "BRAIN HQ" sign OUT of the watermark corner in C2hq / C2rad (dizzy QA A #3).
- **THE LIVING ROOM (shot 4; sets_room.ts at DUSK)**: replace dizzy's dressing (spiral-eye fish, SPIN sticky, spiral cushion)
  with yawn dressing: a "NAP ZONE" pillow, a dog bowl + a chew toy near the dog bed, a framed photo of BEAN + the dog, a
  sleepy goldfish. **Raise the blinds** so the STRANGER's face reads through the glass (WINDOWS[0]); build the porch/garden
  strip outside (ground y 0 from z -2.14 back to the view plane) so the courier stands ON something, with a warm porch light
  on his face. Rig "dusk" = blue hour + the lamp; it must read in C4wide / C4dog / C4win / C4lean / C4end.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). Check the ramps (480-512 hot -> cool, 552-574
  peak -> bus) and THE TURN (800-814: the lids open straight into the blue-hour room: a different world at once). "hot" warm
  but faces readable; "cool" crisp; "dusk" keeps BEAN + the dog readable.
- **LIGHTFX (lightfx.ts + lightfx_place.ts BusFx / HeadFx, all NOINK, transparent, depthWrite false)**: ROOM in place (add a
  warm porch glow on the stranger). BUS: the low-sun SHAFTS through the left window panes (one per pane, raking across the
  aisle onto the right seats and faces: guard the faces + the "YAWN" headline), warm motes, slow passing tree/pole shadow
  bands while driving (>= 0.6 s per band, NEVER a flicker; none once stopped), the PEAK pop-art rim behind BEAN (peak).
  HEAD: HQ heat shimmer + the radiator's hot amber glow, the EYES screen + gauge glows; the MOUTH: a broad warm shaft pouring in
  through the open jaw (strength = coolAt.jaw), ICY AIR STREAKS + snow motes rushing toward the camera (coolAt.air), frost
  glints on the palate (coolAt.frost); the fresh-blood glow riding body.ts pipeAt(coolAt.blood); "cool": an aqua glow off the
  flooded radiator + a cool mist. Backgrounds SHARP.

### b. INTERIOR / PROPS (the head's anatomy, HQ + bus + room props): `body*.ts`, `props*.ts` (sandbox yw_interior)
Contract: see "Contract exports". Story state: coolAt (jaw, air, frost, blood, flood, heat, temp, lever, fan), busAt (bob,
speed, brake), dogAt (none). Technique: dizzy body_* + props_hq.ts (desk, phones, screens, dials: copy in under your
prefix), headrush body_pipes.ts (glass tube + capsule), body_pool.ts (glossy liquid), props_jet.ts / props_tex.ts (screens
that redraw on change).
- **THE JAW GARAGE DOORS (body.ts; JAW_L, JAW_W, JAWHINGE_L, JAW_DROP, JAW_LIFT, jawGap)**: the hero action of the brain-cooler
  beat: it must READ in one glance (dizzy QA A #2: the key action was off frame). The UPPER TEETH: a chunky roll-up garage
  door (ribbed gum-pink slats rolling up into a drum under the palate) with six huge glossy cartoon incisors along its bottom
  edge; the LOWER JAW: a heavy drawbridge (gums + six lower teeth on its far edge, chunky hinge knuckles + two hydraulic
  pistons + gear wheels at JAWHINGE_L) carrying the TONGUE (a big glossy pink waterbed/runway with a centre groove and
  runway lights). coolAt.jaw drives both (the 1.06 overshoot = a bounce, a clang). The opening must be framed by C2jaw
  (camera (0,2.75,3.4) looking at (0,2.45,-4.2), fov 50): at jaw 1 the gap spans ~1.2..3.9 m and the outside view fills it.
  No geometry may cross the camera or the RIDE corridor.
- **THE PALATE RADIATOR + UVULA**: chunky red blood coils + fins under the palate (dull hot maroon -> bright fresh red as the
  frost spreads with coolAt.frost: crystals, white rims, little icicles), the UVULA as a red punching bag on a chain near the
  front top (it flaps in coolAt.air; never in front of the teeth opening in C2jaw).
- **THE BLOOD PIPES (pipeAt, PIPE_R)**: thick glass pipes with brass collars every ~0.8 m, from the radiator to the right
  cheek, up the riser through the skull band, through HQ's right-wall hole, along the back wall into the HQ RADIATOR inlet.
  The FRESH-BLOOD FRONT (coolAt.blood) races along it: behind the front the liquid is bright red with bubbles + a glow (lightfx
  adds the bloom), ahead it is dull and slow. pipeAt MUST match the drawn pipe (lightfx + the RIDE2b camera follow it).
- **BRAIN HQ props (props.ts)**: the DESK (dizzy's console reworked: toggle switches, a "COOLING" lamp bank that turns from red
  to blue), the big red YAWN LEVER (LEVER_AT, leverAng: a long chrome lever with a red ball, a hazard-striped base plate
  "EMERGENCY YAWN"; pulled toward the camera on 368-376), the little desk FAN (wheezing + a limp ribbon while hot, a happy
  whirr + streaming ribbon once cool; fanAng), the BRAIN TEMP GAUGE (THERMO_AT, thermoAng: a big round brass dial "COOL | OK |
  HOT", a needle jittering in the red; **portal 1 OUT face: it must be crisp from ~0.2 m at fov 50 and look exactly like fx's
  forehead x-ray picture at 296-318**), the EYES screen (eyesMode: BEAN's view of the bus from his seat, golden; "squint" while
  the jaw is open: lashes + a watery blur), the HQ RADIATOR (RAD_AT: chunky coils fed by the pipe; floods bright red from the
  inlet side on coolAt.flood, then frosts), the TEMP CHART monitor (a line graph climbing into a red zone, plunging on the
  flood; redraw on change only), the pneumatic MEMO tube end (MEMO_AT: brass, a little door that pops on coolAt.memo).
- **THE BUS props**: the GRAB STRAPS hanging from the ceiling rails at STRAP_X (sway gently with the drive, swing forward on
  the brake lurch: strapSwing; never a strap across a face in the hook / chain / stop framings), the stop-request lamps.
- **THE ROOM props**: the TV (in place, "YAWN CHALLENGE" pause screen; dim at dusk), the DOG BED (DOGBED_AT, DOGBED_R: a round
  plush bed, bone-print cushion; the dog card lies in it: keep its rim low (<= 0.14 m) at the front so the dog's chin reads).

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox yw_cast)
Contract: see "Contract exports". All new drawings in dizzy/headrush style (technique: dizzy cast_bean.ts + cast_kit (faces:
"yawn", "meme", "sleep", "bliss", "sly", ...), cast_body.ts (the operator: drawOp; the heart WORKER: drawWorker = the jaw
crew), headrush cast_pilot.ts (a second bean), fx_cards.ts, bridge/toon.ts Pen). Expressions land 0-3 frames before their
word. One feeling per line. **Every yawn comes from story YAWNS / yawnAt** (open 0..1: an inhale ramp, a held WIDE yawn, a
close): a good cartoon yawn = eyes squeezed shut, brows up, head tipped back, the mouth a tall oval with a tongue + uvula,
arms stretching, a little tear; the medium / mini yawns scale it down (amp).
- **BEAN** (cast_bean.ts; striped tee, joggers, the green headset round his neck): SEATED in the bus (BEAN_BUS) and on the
  sofa (BEAN_SOFA; leaning toward the lens on endAt.lean: his cards ride +z). Poses: "warn" holding up the yellow hazard
  sign "WARNING: YAWN ZONE" (drawn in his hands, 0-96; it must not cover his face), "point" at the viewer (56-92), "lean"
  deadpan squint (99), the demo yawn (140-172), the chorus yawn (281-303: his head centre stays EXACTLY on HEAD_L so the
  forehead x-ray stays on his forehead), **THE PEAK "meme" (529-548)**: the ENORMOUS yawn (see THE PEAK), the "ahh" smile,
  curious at Mom, mirroring her face for "copies faces", the catches (big 700-724, medium 729-745, pathetic mini 772-784),
  drowsy eyes 784-800; the room: relaxed on the sofa, yawning at the dog, proud "HUMAN" chest-tap, "OWNER" yawn, smug
  lean-in, the fight (cheeks puffed), the final huge yawn.
- **MOM** (a generic bean mum: curly bun, round glasses, a mustard cardigan, a tote bag; reading a paperback): calm, notices
  BEAN's peak (hair sucked forward, eyes wide), smiles at him (594-661), YAWNS (686-710) -> pleased.
- **THE FRIEND** (a generic kid bean: a backwards cap, freckles, a handheld game): the chorus yawn, the cap sucked off at the
  peak, yawns (712-734).
- **COMMUTERS A-D + EXTRAS** (generic adult beans: B a sleepy office worker with a tie, A a student with headphones round her
  neck, C a big guy in a hi-vis vest (his ear perks at the sound), D an old gentleman with a newspaper whose giant headline
  reads "YAWN" (+ a smaller "SCIENTISTS BAFFLED"); extras: a granny asleep on the rear bench with knitting, a businessbean, a
  kid with a toy dinosaur, a lady with a potted plant): each yawns per YAWNS; for "yours" (276-303) EVERYONE turns to the
  camera and yawns at us (chainAt.turn).
- **THE STRANGER** (one generic PARCEL COURIER, the running gag: a brown cap, a plain brown uniform with no logo, a plain
  brown parcel with "THIS WAY UP" arrows): standing at the bus stop outside BEAN's window (strangerAt, riding busAt.out; he
  arrives with the stop: never pop him in), yawns a huge yawn at BEAN (748-772), shrugs; in the room he is at the window
  (face to the glass, parcel under his arm), yawns at the dog (946-970), then stares back at the deadpan dog.
- **THE OPERATOR** (cast_body drawOp: beehive, cat-eye glasses on a chain, cardigan, headset): new poses: "hot" (sweating
  buckets, fanning herself with a clipboard, glasses fogged, 318-366), "read" (the memo, 330-366), "yank" (the lever, 368-376),
  "wait" (the ride), "relief" (498-510), **"bliss"** (510-528: eyes closed, a melted smile, hair swaying in the cool, hearts).
- **THE JAW CREW** (cast_body drawWorker: the burly heart worker in a yellow hard hat + "JAW CREW" overalls): cranks the
  winch (398-417, "crank"/"turbo"), holds on in the blast, hard hat blown off (440).
- **THE DOG** (new cast_dog.ts: a GENERIC floppy-eared mutt, tan with a white muzzle and a white chest blaze, a red collar
  with a bone tag; DOG_SC; lying on the bed facing the camera): asleep ("zzz") -> awake head up (dogAt.awake) -> looks at
  BEAN / at the window (dogAt.look) -> YAWNS (YAWNS.dog: a huge cartoon dog yawn: the jaw drops, the tongue curls up, ears
  flop back, eyes squeezed; a squeaky "yip" at the end) -> DEADPAN at the stranger (dogAt.stare: one ear up, half-lidded,
  unimpressed) -> tail wag (dogAt.wag). Must read at phone size in C4dog / C4win / C4end.
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): see the fx.ts header for the full list.
  Musts: the forehead X-RAY circle (XRAY_AT, XRAY_D: portal 1 out face, crisp at 2048 as the camera pushes to ~0.1 m: the
  BRAIN TEMP gauge picture with the needle in the red (match props' gauge), opening as a round IRIS (dizzy QA A #19: no hard
  wedge)); the "HAAWWN" yawn lines (soft, wavy, pastel, beside each yawning mouth: never on a face); the dotted eye-line
  (see) + sound arcs (hear) + the headline glow (read); the memo; CLUNK / CLANG / BRRR / WHOOSH; snowflakes; "AHHH..." above
  BEAN's head at the peak (never on the face, clear of the caption band, the chill overlay must not run over it: dizzy QA B
  #18); steam jets from his ears; the FACE COPIER thought-cloud (a tiny HQ operator at a copier "FACE COPIER", Mom's face
  goes in, yawn copies come out, hearts on "cares"); the CATCH-O-METER (a chunky gauge card with FAMILY / FRIENDS / STRANGERS
  rows filling 100 / 60 / 10 %: socialAt.meter / v / k; inside the frame beside BEAN, never over Mom's face); the tags
  "HUMAN" / "OWNER" / "STRANGER" with arrows (dogAt.tag), the big tick / cross (dogAt.mark), a cricket + a tumbleweed (968-986);
  "zzz" off the sleeping dog. **fx_vision.tsx** (Yawn.tsx draws them): `ChillOverlay` (frosty wind streaks + frost vignette at
  the frame EDGES: the icy blast 432-478, the peak 528-556; the face zone clear), `BlinkWipe` (two big cartoon EYELIDS with
  chunky lashes closing over the frame 788-801 with a sleepy droop, FULLY covering it at 800-801, opening 802-814; skin tone
  = BEAN's). Two-drawing alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone
  before its shot's portal push / hard cut / blink (except the portal face + the overlays themselves).

**cam (lead, second wave, not a build agent):** story.ts CAMS / RIDE / PORTAL1 + Yawn.tsx CAP_Y, after the merge (the aisle
travel past Mom + the friend, the hook -> portal swing (C1wide -> C1push in 8 frames is a first pass), the RIDE framings
through the skull band, the stop shot looking out of BEAN's window, the room framings with the stranger at the window).

## AUDIO (sound agent; audio = /home/user/yawn-short/audio/mix.wav, muxed by out/runyawn.sh with -shortest)
Copy the synth pipeline from **/home/user/dizzy-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis
only, no samples, no downloads) into /home/user/yawn-short/audio/, retarget build.py (FPS 30, TOTAL 1080, DUR 36.0 s, **N =
1728000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav, words ../voice/words.json), and write **mix.wav:
exactly 1728000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice, stem_music, stem_sfx, stem_amb,
stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile (frames == 1728000). The voice sits on top: duck
music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (warning, seriously, contagious,
seeing, hearing, word, yours, cooler, jaw, wide, cool, blood, floods, AHHH, copies, family, friends, strangers, now, dogs,
owner, stranger, yet). The YAWN SOUNDS are the comedy: synthesise a family of cartoon yawn voices (a formant-swept "haaaww-
mm": a breathy noise source through a rising-then-falling vowel filter /a/->/o/->/m/, pitch glide down at the end) with a
different size/pitch per character (BEAN mid, Mom warm, the friend high, the commuters varied, the courier low, the DOG a
squeaky whine-yawn ending in a "yip"); time each from story YAWNS (f0 = inhale start, the "HAAA" peak at ~0.4 of the span,
the close at f1) and keep them UNDER the voice (they may only bloom in the gaps).
Music map: A HOOK (0-186) a sleepy, cheeky lullaby-swing on muted trumpet + celesta + brushed snare, a "warning" klaxon
honk on 0 (tiny, comic) | B CONTAGION (186-312) the same tune with a yawning trombone glide on each catch, the bus rumble
underneath, building as the yawns pile up | C HOT HQ (318-398) a sweaty, sluggish version (detuned, slow, a wobbly synth
lead, a ticking-clock pulse) | D JAW + BLAST (398-476) gears + a big brass swell on "wide", then a crystalline icy pad +
sleigh-bell shimmer for the air | E FLOOD (476-528) a rising harp + strings gush, resolving into a warm major chord on the
bliss | HARD CUT: silence-then-the AHHH | F SOCIAL (557-800) a light pizzicato bounce, a heartwarming little motif on
"family", smaller on "friends", a deflated tuba "bwomp" on "strangers", a slowing music-box as BEAN gets sleepy into the
blink | G TURN (800-1080) the evening room: a soft lo-fi lullaby (Rhodes + vinyl crackle + a gentle shaker), cosy and cool;
a cricket on the dog's deadpan; the button: a little "sneaky" plucked figure under "did you yawn yet?" broken by the final
yawn, a last soft chord, out by 1080 (no tail past 36.0 s).

| frame | cue |
|---|---|
| 0 | "Warning:": a small comic klaxon "AWOO-ga" (two notes) + a beacon whirr loop under the sign (0-96), the bus engine rumble + road hum bed (0-312, 528-700; idles 700-800) |
| 6 | the sign snaps up: a cardboard "fwap" |
| 62 | the point: a tiny "ding" |
| 99 | "Seriously.": a dramatic zoom "whoomp" + a held low string note, music ducks out (99-122) |
| **140-172** | BEAN's demo yawn (a full cartoon yawn voice) |
| 172-186 | the travel down the aisle: a soft whoosh, a passing seat-rattle |
| **184-206 / 199-221** | B's yawn, then A's (a "spotted it" glint "ting" at 190 on the eye-line) |
| **212-242** | the sound arcs: a little echoey "haawn" bouncing into C's ear (212), his ear perk "boing" (214), C's yawn (220-242) |
| 244-270 | a newspaper rustle (244), a "da-da-DAAA" headline sting on "word" (265), D's yawn (262-284) |
| **279-303** | "yours": the WHOLE BUS yawns at us: a stacked chorus of 8+ yawn voices (staggered by 1-3 frames, panned across the stereo field) |
| 286-296 | the forehead x-ray opens: an electric "bzzt-hum", a hot sizzle inside |
| 296-328 | a whoosh INTO the x-ray, the bus fades, an overheated HQ ambience rises (a laboring AC unit, ticking metal, a wheezing fan) |
| 322-340 | the memo: a pneumatic tube "THWOOMP-pop" + paper flutter |
| 330-366 | the operator: sweaty pants / a fanning flap loop (soft) |
| **368-376** | the YAWN lever: a heavy "CLUNK" + an alarm-ish "YAWN INITIATED" two-tone chime |
| 376-398 | the ride down: a falling whoosh + pipe gurgles |
| **398-417** | the jaw: big gears grinding, hydraulic pistons hissing, a winch ratchet (the crew cranking), the upper door rolling up (rattle) |
| **417** | "wide": a huge metallic garage-door "CLANG" + a bounce (camera kick) |
| **436-474** | "cool air rushes in": a roaring icy wind (filtered noise, rising), frost crackles, a flag-flap for the uvula, a hard-hat "bonk" + tumble (440), "BRRR" |
| 444-474 | the radiator frosting: glassy crinkle-ticks |
| **476-500** | the ride up chasing the blood: a gushing liquid whoosh + bubbles, a rising harp gliss |
| **498-512** | "floods": a rich gurgling flood into the radiator, the gauge needle swinging (ratchet "zip"), a frost "shing", the fan whirring up happily |
| 510-528 | the operator's bliss: a soft contented "ahhh" (synth vocal pad), a warm chord, a few "plink" hearts |
| **528** | THE HARD CUT: everything cuts dead -> |
| **529-548** | THE PEAK: BEAN's ENORMOUS, satisfying yawn (the biggest yawn voice: deep, long, wobbly, with a squeaky crack at the top, a jaw "creak"), an icy suction vacuum whoosh pulling INTO his mouth, two kettle-whistle steam jets from his ears, a cap "fwip" + newspaper flutter flying past; a single bright cymbal swell |
| 548-556 | the jaw snaps shut: a comic "chomp" + a satisfied "mm!" |
| 557-600 | the bus resumes, light pizzicato |
| **600-660** | the face copier: a little photocopier whirr + "ka-chunk" per copy, a tiny "aww" chime + heart "plinks" on "cares" (633) |
| 640-700 | the bus brakes into the stop: air-brake hiss "PSSHH" (692-700), the door "ding-dong" (704) |
| **686-724** | Mom's yawn (warm) -> BEAN's big catch (full); the CATCH-O-METER fills: a rising "bloop" to a happy "ding" (100%) |
| **712-745** | the friend's yawn (high) -> BEAN's medium catch; the meter: a shorter "bloop" (60%) |
| **748-784** | the courier's huge yawn (low, outside: muffled through the glass) -> BEAN's pathetic mini-yawn ("...hm."); the meter: a sad "bwomp" (10%), a shrug "shff" |
| 784-800 | a slowing music box, a heavy sleepy sigh |
| **788-801** | the EYELID BLINK: a soft cartoon "blink" whoosh closing, a muffled thump at 800 (the cut hides here) |
| **800-814** | THE TURN: the lids open on the evening room: the lo-fi lullaby in, a ticking clock, crickets faint outside, the lamp's warm hum |
| 800-818 | the dog snoring softly ("zzz") then a little snort as it wakes (812) |
| **834-879** | BEAN's yawn -> the DOG's yawn BACK: a squeaky whine-yawn ending in a "yip" + a tail thump-thump |
| 888-914 | "humans": a proud little brass "ta-da" (small) |
| **918-962** | "owner": BEAN's yawn -> the dog's instant yawn; a big satisfying tick "DING!" (944) |
| **946-988** | "stranger": the courier's yawn (muffled through the glass) ... nothing: total silence for a beat, one cricket chirp (968), a tumbleweed rustle (972-986), a cross "bzzt" (966) |
| 987-1014 | "So...": a sneaky plucked figure, the camera push "whoomp" (soft) |
| 1014-1038 | "did you yawn yet?": a smug little sting on "yet" |
| 1034-1046 | the fight: a muffled "mmmph" (cheeks puffed) |
| **1042-1076** | he FAILS: BEAN's final huge yawn, the dog's squeaky yawn joining (1050), a deflating trombone glide; the lullaby resolves on a soft last chord, out by 1080 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the stranger arrives WITH the bus stop; the tags +
  meter scale in; the radiator colour blends, never switches).
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal push
  are the lead's exceptions). The bus aisle travel passes Mom + the friend at z 0: their cards must be OUT of frame whenever
  they are inside 0.6 m (or the cam pass re-routes). The head cameras pass the open front (z > +0.4) and RIDE up/down at
  x ~1.6, z ~4.0: keep that corridor clear.
- **Props + cords sane** (dizzy QA A #1, B #3): nothing crosses a face (straps, poles, the sign, the newspaper, steam,
  snowflakes, dust motes within 0.4 m of the lens); held props are drawn IN the hand that holds them; no limb cut by a
  canvas edge (pad every card that bends or stretches: dizzy QA A #4, B #13); no prop reads as something rude.
- No z-fighting: no coplanar surfaces; side-by-side cards >= 3 cm apart in z. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (seats, straps, teeth, coils, snowflakes, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/yw_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/yw_<name>/index.tsx COMP=YawnShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/yawn/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 4, 40, 70, 104, 150, 180 | chain 190, 205, 225, 240, 258, 270 | yours 285, 294, 305 | portal 312, 322 |
  HQ 335, 360, 372 | ride 386 | mouth 400, 417, 430, 445, 465 | ride 488 | HQ 500, 506, 515, 525 | peak 529, 532, 540, 550 | social
  565, 610, 640, 680, 705, 720, 735, 752, 765, 778 | blink 792, 800, 806 | room 812, 830, 845, 865, 895, 925, 945, 958, 975 |
  button 995, 1010, 1030, 1044, 1060, 1079.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
