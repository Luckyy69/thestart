# "Red Alert" (why we blush): build brief (shared by all agents)

Bean Stories short #27. Vertical cartoon science short, 33.8 s (TOTAL **1015 frames @ 30 fps** = `BLUSH_FRAMES`; voice
32.83 s, last words "Turn red." 961-980 + a ~1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE:
insanely good AND FUNNY. This skeleton is a copy of "Jelly Ghosts" (src/videos/floaters, brief
/home/user/lookmatch/FLOATERS_BRIEF.md) and "Catch This Yawn" (src/videos/yawn, YAWN_BRIEF.md). **READ THE QA:
/home/user/lookmatch/FLOATERS_QA_A.md, FLOATERS_QA_B.md, YAWN_QA_A.md, YAWN_QA_B.md: every finding there is a mistake you
must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark,
portals, RIDEs, BEAN (cast_bean.ts), the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / lightfx_kit /
cast_kit / cast_bean / cast_yawn / cast_folk / cast_dog / cast_body / fx_draw / fx_pop / fx_cards / body_kit / body_mat /
body_tex / props_tex). Copy in from src/videos/floaters, yawn, dizzy, headrush (READ-ONLY) whatever else fits:
**dizzy/sets_stage.ts + props_stage.ts = a small gorgeous THEATRE (proscenium, velvet, footlights, cyc): start the school-hall
stage from it**; dizzy/yawn/headrush sets_hq.ts + sets_hqtex.ts + props_hq.ts = BRAIN HQ (the switchboard room, yawn's big
lever on a hazard plate); headrush body_pipes.ts (valve flaps, translucent vein pipes, clamp rings, the glass TUBE
ELEVATOR with brass collars) + yawn body_pipe.ts (glass pipe + a blood front) = the cheek-room plumbing; yawn sets_room.ts /
headrush sets_room.ts = how an interior lights itself (window holes, blinds, golden rigs); yawn cast_dog.ts = THE DOG;
yawn/headrush cast_body.ts = the OPERATOR (beehive, cat-eye glasses, headset: has a "panic" pose) + the WORKER (red overalls);
floaters cast_folk.ts / cast_gpa.ts = generic folk (the naturalist, the kids). House style: flat bean-head characters
(Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines. Family-friendly;
every character GENERIC. **Real people only as generic cartoons: the naturalist ("Darwin" in the voice) is a generic cartoon
old bearded Victorian naturalist bean: NO portrait likeness (no bald dome + long white beard + heavy brow combination: give
him a pith helmet or a tweed cap, round spectacles, a bushy brown-grey beard, a waistcoat + cravat), NO name anywhere on
screen. No real logos, brands, school names, instruments' makers.** ZERO glitches (renders unattended). **Backgrounds SHARP,
not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Blush.tsx; captions take a
per-frame `y`, Blush.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("You're the only animal on Earth that blushes."). It climbs to ONE twist: **people
   TRUST you more when you blush: it works like an apology you can't fake**. Button: "So go ahead. Turn red." BEAN flushes
   ON PURPOSE, proud as a lamp; PIP slides on her sunglasses.
2. CAMERA: few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides (**every glide >= 20
   frames, eased, and the subject stays in frame on EVERY frame of it: NO whips**) + 3 PORTALS (1 BEAN's red cheek -> the
   sketch's cheek in the naturalist's notebook, bounce 150-200 | 2 the MAGNIFYING LENS -> Brain HQ's PORTHOLE, push 288-322 |
   3 the CHEEK WINDOW -> BEAN's red cheek on the stage, bounce 612-648) + ONE HARD CUT (691: the peak) + ONE CURTAIN WIPE
   (the turn: the stage curtains close 716-729, the cut to the corridor at 731 hides under them, they open 732-750).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden-hour SCHOOL HALL (low sun through tall windows, long window
   pools) -> the naturalist's golden study -> warm Brain HQ that goes **RED ALERT** on "Embarrassment" (335-345) -> the golden
   hall -> pop-art MEME -> **THE TURN "Now the weird part" (733): a cool BLUE after-school CORRIDOR at dusk, one long low warm
   sun streak down the floor, shadows toward the camera: a different world the instant the curtains part** -> it glows warm
   red-gold on "Turn red." (958-974).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 691 to full TOMATO-RED BEAN, steam
   whistling from both ears, ears blazing like brake lights, fully on 691 (the FIRST frame of shot 5) on "blush HARDER."
   (693-714)**. It must be HILARIOUS and READ in one glance.

## Lessons from the floaters + yawn QA (binding)
- **No 1-frame shape snaps**: every pose / shape / drawing change morphs or cross-fades over >= 4-6 frames (floaters A #1:
  ghosts snapped blob->bunny; B #11 meme pop-off). Steps are allowed ONLY at the hard cut 691 and the curtain cut 731.
- **The meme comes on in ONE clean hard cut**: frame 691 is already the full meme head (floaters B #1: a half-meme in-between
  frame at the cut read as a stutter). `peakAt.meme` is a STEP at 691; fade it OFF (714-722) with alpha, never a switch.
- **Captions off faces; the watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays clear** of anything readable,
  stars, steam, hair spikes, rays (floaters A #4, #20, B #6, #15, #21; yawn A #25).
- **Every bubble, burst, label, meter and steam jet sits fully INSIDE the frame on every frame it is on** (yawn A #7/#24, B #12;
  floaters A #6, B #4): screen-facing words depthTest off / high renderOrder.
- **The key action must READ at phone size** (floaters A #5, #14, #15, B #12; yawn A #3, B #14): the squeak, the flush, the
  dog's scratch, the chimp's shrug, "MOST HUMAN!", the magnified eye, JOLT + the capsule, the valves opening, the window
  flooding red, the ear lamps, the lever SNAP, the teaser's point + bubble, the meme, the volcano, the meter, the faker.
- **No camera whips**: glides >= 20 frames that keep the subject in frame on every frame (floaters B #3: the look point swung
  through empty sky; yawn B #5, #6). A glide between two subjects passes through framings that hold one of them.
- **No face shadow seams** (yawn B #1, #18; floaters B #13): world.ts now gives NO character card received sun shadows; sets +
  lightfx: no hard glow / rim edge across a face, no mullion shadow, no gap between head + hair cards.
- **Small labels >= 5 % of the frame height, or leave them out** (yawn B #13, #14).
- **Characters fully in frame on the key words** (yawn B #7; floaters B #4, #5): see the shot table.
- **Props held in hands, not floating** (floaters B #4 floating hat; yawn B #8 floating console): the recorder, the notebook,
  the magnifier, the broken lever handle, the volcano, the marker, the sunglasses are drawn BY CAST IN THE HAND; hand-offs
  (the lever handle, the falling volcano) share one contract position on the switch frame.
- Plus: no fx over faces (yawn A #2, #10; floaters A #10); key words on a still camera (floaters A #19, B #16); no limb cut by
  a canvas edge (pad cards: yawn A #6); no near-lens fly-bys (yawn A #1, #4, B #6); the portal faces use ONE shared drawing
  (fx_port.ts) and match at the dissolve (yawn B #23; floaters A #7, B #14).

## Read first
- Script/facts: /home/user/blush-short/SCRIPT.md; words: /home/user/blush-short/voice/words.json (-> words.ts, generated:
  W = word starts (s), WE = ends, WF = start frames; repeats get suffixes: not/not2, the..the3, it..it4, your..your3, and/and2,
  you..you4, cant/cant2, works/works2, blush/blush2, go/go2, red/red2).
- Timeline + contracts: **src/videos/blush/story.ts** (header = the four places' layout; SHOTS; BEAT = named frames;
  LOOK_RAMPS; SUN_FROM; the state functions (below); contract points; CAMS / RIDE / PORTALS / PORTAL_SPANS). Key everything off
  these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Blush.tsx (captions + watermark + the meme flash at 691 +
  fx_vision.tsx's `CurtainWipe` (story curtainAt) over the 3D layers, under the captions). Card near-cull: cards closer than
  0.6 m (x their scale) to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera.
  **Card shadow rules: NO character card receives sun shadows; "jolt*" cards cast none.** Name your keys accordingly.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions centred per
  Blush.tsx CAP_Y (first pass 0.84-0.9; the cam pass re-checks; every switch on a word gap). Keep faces, the notebook label,
  the valves, the speech bubble and the meter OUT of the caption band.
- Quality bar: /home/user/floaters-short/jelly_ghosts_2k.mp4, /home/user/yawn-short/catch_this_yawn_2k.mp4,
  /home/user/dizzy-short/the_room_spins_2k.mp4, /home/user/headrush-short/blood_falls_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 30 (the hall: BEAN on the placeholder stage), 450 (the cheek
  room), 700 (THE PEAK). Placeholders everywhere (grey boxes, labelled blobs) EXCEPT BEAN (the standing drawing, a red glow on
  the flush), yawn's dog, the operator + the worker.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| HALL | (0,0,0) | a SCHOOL HALL at golden hour (shots 1, 4, 5). The STAGE: deck top STAGE_Y 0.8, apron edge z STAGE_Z 0.45, backdrop z -3.6; red velvet proscenium + tied-back curtains; footlights. BEAN centre stage: soles BEAN_L (0,0.8,-0.6), head HEAD_L (0,2.1,-0.58), facing +z; **his SCREEN-RIGHT CHEEK CHEEKP_L (0.1,2.02,-0.55), CHEEKP_D 0.11 = the portal face of portals 1 (out) + 3 (inn)**. The acts' BENCH at stage-left BENCH_L (-1.95,0.8,-1.2), BENCH_W 1.9, seat 0.42: the DOG DOG_L (-1.5,1.22,-1.15) + the CHIMP CHIMP_L (-2.4,1.22,-1.15) sit on it. The hall floor y 0: the front row at FRONTROW_Z 1.75 (aisle in the middle), the TEASER stands at TEASER_L (0.85,0,1.3) (shot 4). TALL WINDOWS down the right wall (+x): the sun from screen-right-front. HALLD camera space z 0.5..4.2, abs(x) < 3.4, y 1.15..2.9 EMPTY (the teaser card is the one exception). |
| STUDY | (1000,0,0) | the naturalist's study (shot 2). DESK_L (0,0,0) top 0.78; the NATURALIST stands behind it NAT_L (0,0,-0.6), facing +z, holding his NOTEBOOK up to us: page centre NOTE_L (0.02,1.22,-0.3), NOTE_W 0.42 x NOTE_H 0.3, facing +z; **the sketch's red cheek SKETCH_L (0.1,1.27,-0.29), SKETCH_D 0.04 = portal 1 inn face**; "MOST HUMAN!" written at LABEL_L (0.02,1.13,-0.29); **the MAGNIFIER's lens LENS_L (0.09,1.6,-0.32), LENS_D 0.15 = portal 2 out face** (from 280). Window behind-left. STUDYD camera space z 0.3..1.8 abs(x) < 0.9 EMPTY. |
| HEAD | (2000,0,0) | INSIDE BEAN'S HEAD (shot 3). BRAIN HQ: floor HQ_FLOOR 6.0, back wall HQ_BACK -3, front panel at z 2.4 with **the PORTHOLE PORT_L (0,7.45,2.4), PORT_D 1.3 (portal 2 inn face: a clean round HOLE in a brass rim; the camera flies through it)**; the operator's desk OPDESK_L, the operator OP_L (-0.6,6,-1.6), the big red FIRE button FIRE_L, the ALARM beacon ALARM_L, the EYES screen EYES_L (EYES_W x EYES_H); the glass PNEUMATIC TUBE (x TUBE_X 1.35, z TUBE_Z -1.45, r TUBE_R 0.24) from TUBE_Y1 7.0 down through the SHAFT (SHAFT_L, 1.7 x 2.0 hole in the HQ floor + the skull band: the camera rides down it) to TUBE_Y0 1.0. THE CHEEK ROOM (floor 0, ceiling CHEEK_CEIL 4.6): **the CHEEK WINDOW CHEEKWIN_L (0,2.5,-2.9), CHEEKWIN_D 3.0, facing +z (portal 3 out face)**, the vein MANIFOLD MANIFOLD_L (0,0.7,-2.35) with VALVE_N 7 valves at valvePoint(i), the EAR LAMPS EARL_L (-3.5,2.6,-1.3) / EARR_L (3.5,2.6,-1.3), EAR_H 1.7, the STOP LEVER LEVER_L (1.25,0,-0.75) (pivot y 0.45, length 1.05), the WORKER WORKER_L (1.75,0,-0.6). HEADD: the porthole axis, the shaft, and the cheek room's z +0.5..+3 abs(x) < 1.6 stay EMPTY. |
| CORR | (3000,0,0) | the school CORRIDOR at blue dusk (shot 6), along -z, walls x +-2.2 (lockers), ceiling 3.2, the far window at z -22 (the low sun straight down it). BEAN's mark BEAN6_L (0.35,0,-1.4) (he walks in from z -7: turnAt.beanZ), PIP_L (-0.5,0,-1.6) (out of the LEFT classroom door: turnAt.pipX), TEASER6_L (1.3,0,-1.2) (slides in from the right: fakeIn), the volcano lands at VOLC_L (-0.1,0,-0.95). CORRD camera space z +0.6..+3.8 abs(x) < 1.2 y 1.0..2.0 EMPTY. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-176 (portal 1 dissolve 170-182) | HALL | hall | THE TALENT SHOW. BEAN centre stage, spotlit, recorder up: **"You're the only animal on Earth (0-39)"**: a big nervous breath (hookAt.breath 0-14), he starts to play (play 14-60) ... the recorder lets out a horrible **SQUEAK (36-52: hookAt.squeak; a big jagged "SQUEAK!" burst beside his head, his eyes pop, a camera nudge)**; **"that BLUSHES." (40-65)**: his face fills RED from the chin up like a thermometer (blushAt.flush 44-62, the ears follow), mortified (cringe from 56); glide (56-78) to the acts' bench: **"Not DOGS." (75-98)**: the DOG (a scruffy talent-show mutt with a little sparkly collar + a hoop beside him) utterly unbothered: scratches his ear with a hind leg (actsAt.dogScratch 76-104), a huge bored yawn (92-104); glide (88-108) along the bench: **"Not CHIMPS." (105-127)**: the CHIMP (tiny bow tie, cymbals in his lap) deadpan, peeling a banana (chimpPeel 100-120), one slow shrug (109-130); glide (116-138) back to BEAN close: **"Just US." (139-160)**: beet red, a tiny sheepish wave (his screen-LEFT hand, 141-164); PORTAL 1 (bounce): the camera pushes into his glowing red CHEEK (150-176) |
| 2 THE NATURALIST | 176-310 (dissolve 170-182; portal 2 dissolve 304-316) | STUDY | study | out of the cheek of a pencil SKETCH of a blushing bean face (the same red disc) in the naturalist's NOTEBOOK, the camera pulls back (176-200) to reveal **"DARWIN (182) called it"**: a generic old bearded Victorian naturalist bean holding his notebook up to us in his golden study; **"the most HUMAN expression (210-242)"**: he scribbles **"MOST HUMAN!"** under the sketch with a pencil (natAt.write 208-228: the words appear stroke by stroke, BIG: >= 5 % of the frame height), underlines it twice (230-238); **"there is." (244-262)**: he taps it, beaming, proud; glide (262-282) to the lens framing: he tucks the notebook under his arm (book 262-274) and raises his MAGNIFYING GLASS to his eye (lift 262-280); **"Here's how it works." (281-311)**: his HUGE magnified eye fills the lens (peer 280-), one slow blink (284-292: funny); PORTAL 2 (push) into the lens (288-322) |
| 3 INSIDE | 310-628 (dissolve 304-316; portal 3 dissolve 622-634) | HEAD | head -> **alarm (335-345)** | through the brass PORTHOLE (the same round rim as the lens) into BRAIN HQ (ride 322-336): the EMBARRASSMENT DEPT. (a cosy control room); **"EMBARRASSMENT (337-358)"**: **RED ALERT**: the alarm beacon spins, red beams sweep, the EYES screen shows the hall audience staring at us, klaxon rings; the operator PANICS (hqAt.panic 337-372: arms up, headset askew); JOLT, a buzzing little lightning-bolt courier, hops into the capsule at the tube's intake (load 345-366); **"FIRES (360) a JOLT (375) of adrenaline (386)"**: she SLAMS the big red FIRE button (press 366-376: a "POW") and the capsule shoots down the glass tube (capsuleAt 372-412); the camera RIDES down after it through the shaft (388-416) into THE CHEEK ROOM: the huge round CHEEK WINDOW (pale peach), the row of little valves under it, the vein pipes fanning up across it; JOLT pops out of the capsule (412-418) and zips to the manifold (418-446); **"Tiny VEINS in your CHEEKS (417-452)"**: the valves, shut, tiny; **"OPEN WIDE (454-475)"**: JOLT ZAPS the manifold (joltAt.zap 448-466) and the valves swing open one by one, left to right (veinAt.open 452-474: wheels spin, gates lift: smooth); **"and warm BLOOD FLOODS your FACE (479-529)"**: red blood surges up the vein pipes (flood 485-515) and the CHEEK WINDOW floods from peach to glowing red from the bottom up (flush 490-528), a warm throb, JOLT bounces happily; glide (529-549) to the right EAR LAMP: **"Your ears go RED too. (538-573)"**: the ear-shaped brake light CLUNKS on red (veinAt.ears 552-556) (the left one too, in the glide); glide (573-593) to the STOP lever framing (looking at the window over the worker's shoulder): **"And you can't STOP it. (587-620)"**: the WORKER grabs the big STOP lever (reach 586-594), YANKS (pull 596-606) ... it SNAPS off in his hands (606: "SNAP!", a spring pings), he staggers back holding the handle (606-614), stares at it, shrugs (614-628); the flood keeps glowing; PORTAL 3 (bounce): push into the red CHEEK WINDOW (612-628) |
| 4 THE TEASE | 628-691 (dissolve 622-634) | HALL | hall | out of BEAN's red cheek the camera pulls back (628-648) over the TEASER's shoulder in the front row: **"Telling someone (629-648) they're BLUSHING... (649-673)"**: the teaser (a cheeky generic kid bean) hops up (teaseAt.stand 632-640), points up at BEAN (646-): **"YOU'RE BLUSHING!" speech bubble (649-676)**; BEAN cringes behind his recorder (656-), redder (blushAt 655-665), ears blazing; **"makes them (681-692)"**: the teaser cackles (676-), a first wisp of steam from BEAN's ears (681-); the dog dozes, the chimp munches (unbothered) |
| 5 **PEAK** | 691-731 (**HARD CUT in**; curtain 716-732) | HALL | peak | **THE PEAK (691): BEAN's MEME face fully on 691 (one warm-white flash + a camera kick): "BLUSH (693) HARDER (701)." -> 714: full TOMATO-RED (a glossy tomato-red face with a shine highlight, eyes squeezed into mortified slits or bulging, a wobbly zigzag mouth), STEAM JETS whistling from both ears like a kettle, the ears glowing like brake lights; on "harder" (701-707) it deepens + the steam doubles + a second kick**; meme off 714-722 to a stunned red face; the stage CURTAINS swoosh shut over him (716-729) |
| 6 THE TURN + BUTTON | 731-1015 (the cut hides under the shut curtains) | CORR | dusk -> **glow (958-974)** | the curtains part (732-750) on **THE TURN: "Now the weird part." (733-762)**: the BLUE after-school corridor at dusk (cool, quiet, one long warm sun streak down the floor): BEAN walks toward us (beanZ 731-764) looking back over his shoulder, still a little pink; PIP (a bright classmate with braids + glasses) steps out of the left classroom carrying her science-fair VOLCANO in both hands (pipX 745-766); **THE BUMP (766)**: the volcano tips out of her hands, lands, and ERUPTS pink foam on the floor (topple 766-778, foam 776-800: in the gap before "Studies"); glide (776-800) to the 2-shot: **"Studies show people TRUST you more (779-830)"**: PIP glares, arms folded, foot tapping (glare 780-840); her TRUST-O-METER pops up over her head (meterAt.k 786-798) and reads LOW; **"when you BLUSH. (831-853)"**: BEAN goes bright red (blushAt 836-842): PIP's frown MELTS ("aww", melt 840-852), the needle swings to MAX with a ding (839-850); **"It works like an APOLOGY (861-891)"**: she smiles and pats his shoulder (forgive 866-); the TEASER slides in from the right (fakeIn 878-892); **"you can't FAKE. (892-916)"**: he has scribbled red MARKER circles on his cheeks and bats his lashes at PIP (fake 890-918): the needle DROPS to zero with a buzz + a big "FAKE!" stamp (902-918); PIP deadpan; BEAN snickers (906-930); glide (918-940) to BEAN medium-close: **"So go AHEAD. (932-956)"**: a little shrug (938-956); **"TURN RED. (961-980)"**: he puffs out his chest and flushes ON PURPOSE (proud 958-, blushAt.glow): he GLOWS like a lamp, the corridor warms red-gold (the look ramp), PIP (at the left edge) slides on her sunglasses (970-976); a wink to camera (990-1002); hold to 1015 |

Transitions: 1->2 PORTAL 1 (bounce): push into BEAN's red cheek (the crisp CHEEKPORT card: fx_port drawCheekFace) -> 12-frame
dissolve at the same screen size into the pencil sketch's red cheek in the notebook (the SAME disc, with light pencil hatching)
-> pull back to the naturalist | 2->3 PORTAL 2 (push): push into the magnifier lens (LENSPORT card: drawLensFace, the magnified
eye) -> dissolve into Brain HQ's PORTHOLE (a brass rim the same size + colour as the lens rim, HQ seen through it) -> on through
the hole into HQ (RIDE) | 3->4 PORTAL 3 (bounce): push into the glowing CHEEK WINDOW's centre (body paints it with drawCheekFace's
colours) -> dissolve -> pull back out of BEAN's red cheek on the stage over the teaser's shoulder | 4->5 THE ONE HARD CUT (the
tease 2-shot -> the meme close-up) | 5->6 THE CURTAIN WIPE (fx_vision CurtainWipe: the stage curtains close 716-729, shut
729-732: the hard cut happens there, they open 732-750 on the corridor).

## Beat list (frame per key word; story.ts W / WF / BEAT)
youre 0 | squeak 36-52 | **blushes 46** (flush 44-62) | glide 56-78 | not 75, **dogs 82** (scratch 76-104, yawn 92-104) | glide
88-108 | not2 105, **chimps 111** (peel 100-120, shrug 109-130) | glide 116-138 | just 139, **us 148** (wave 141-164) | portal 1
150-200 (dissolve 170-182) | **darwin 182**, called 194 | most 210, **human 218** (write 208-228), expression 228 | there 244
(tap 244-262) | glide 262-282 (lift 262-280) | **heres 281**, how 290, works 297 (blink 284-292) | portal 2 288-322 (dissolve
304-316), ride 322-336 | **embarrassment 337** (RED ALERT 335-345, panic 337-372) | **fires 360** (press 366-376) | **jolt 375**
(capsule 372-412) | adrenaline 386 | ride 388-416 | tiny 417, **veins 427**, **cheeks 444** | **open 454**, wide 462 (zap
448-466, valves 452-474) | warm 485, **blood 493** (flood 485-515), **floods 503**, **face 517** (flush 490-528) | glide 529-549 |
**ears 544**, **red 555** (ear lamps 552-556) | glide 573-593 | **stop 604** (yank 596-606), **SNAP 606**, it3 613 | portal 3
612-648 (dissolve 622-634) | telling 629, someone 639, theyre 649, **blushing 655** (bubble 649-676) | makes 681, them 688 |
**cut 691 (HARD CUT)** | **blush 693, harder 701 (PEAK: face on 691; off 714-722)** | curtain 716-732 | **now 733 (THE TURN)**,
weird 743, part 751 | **bump 766**, foam 776-800 | glide 776-800 | studies 779, show 790, people 799, **trust 808** | **blush2
839** (melt 840-852, needle MAX 839-850) | works2 865, **apology 878** (forgive 866-) | fakeIn 878-892 | cant2 896, **fake 904**
(FAKE! 902-918) | glide 918-940 | so 932, go2 938, **ahead 943** (shrug 938-956) | **turn 961, red2 970** (glow 958-974,
shades 970-976) | wink 990-1002 | TOTAL 1015.

## THE PEAK: frame 691
The hard cut is at **691** (BEAT.cut, the first frame of shot 5) and the MEME face is FULLY on at **691** (BEAT.peakFace, one
warm-white flash + a camera kick; "blush" starts 693). Why here: (1) the line is built as a wind-up and a punch: "Telling
someone they're blushing..." (the pause 673-681 is the held breath) "makes them BLUSH HARDER." The punch words are "blush
harder", so the face lands 2 frames before "blush" and holds through "harder." (714): the viewer hears the payoff ON the face;
(2) it pays off everything the film just showed: we have SEEN the mechanism (the alarm, the jolt, the valves, the flood, the
ear lamps, the STOP lever snapping), and the teaser's "YOU'RE BLUSHING!" pushes it past the limit: the machine goes to 11;
(3) it is the biggest jump in the film: a medium over-the-shoulder 2-shot in warm golden light -> his huge tomato face in hot
pop-art light, steam screaming; (4) it sits at 68 % and is the last beat before THE TURN, so the curtains close on it like
the end of an act and open on the twist. Make it hilarious: tomato-red with a glossy shine, the ears like brake lights, two
kettle steam jets, the recorder clutched to his chest. Never strobe: two-drawing jitter on frame pairs (peakAt.buzz). The meme
head sits clear of the caption band (captions 0.88 on his chest) and the watermark corner; the steam jets aim up-and-out and
stop short of the frame edges and the watermark.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL`, `MIX_SAMPLES` (1624000), `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`, `Look`
  ("hall" | "study" | "head" | "alarm" | "peak" | "dusk" | "glow"), `Place` ("hall" | "study" | "head" | "corr"), `keys`,
  `beat2`, state: `blushAt` (flush, ears, steam, glow), `hookAt` (breath, play, squeak, cringe, wave, still), `actsAt`
  (dogScratch, dogYawn, chimpPeel, chimpShrug, doze), `natAt` (book, write, underline, tap, lift, peer, blink), `hqAt` (alarm,
  panic, press, load), `capsuleAt` (s, p, open), `joltAt` (p, k, zap, cheer), `veinAt` (open(i), flood, flush, ears, throb),
  `leverAt` (reach, pull, snap, stumble, stare), `leverHandleAt` ({p, ang}), `teaseAt` (stand, point, bubble, laugh, cringe),
  `peakAt` (meme, buzz, harder, steam), `curtainAt(f)` ({shut}), `turnAt` (beanZ, walk, pipX, bump, topple, foam, glare, melt,
  forgive, fakeIn, fake, deadpan, snicker), `meterAt` (k, v, fake), `endAt` (shrug, proud, shades, wink), `BLUSH_PAL`;
  contract points HALL/STUDY/HEAD/CORR, STAGE_Y/STAGE_Z, BEAN_L, HEAD_L, CHEEKP_L/CHEEKP_D, BENCH_L/BENCH_W/BENCH_SEAT_Y, DOG_L,
  CHIMP_L, TEASER_L, FRONTROW_Z, DESK_L/DESK_TOP, NAT_L, NOTE_L/NOTE_W/NOTE_H, SKETCH_L/SKETCH_D, LABEL_L, LENS_L/LENS_D,
  HQ_FLOOR/HQ_BACK/CHEEK_CEIL, PORT_L/PORT_D, OPDESK_L, OP_L, FIRE_L, ALARM_L, EYES_L/EYES_W/EYES_H, TUBE_X/TUBE_Z/TUBE_R/
  TUBE_Y1/TUBE_Y0, SHAFT_L/SHAFT_W/SHAFT_D, CHEEKWIN_L/CHEEKWIN_D, MANIFOLD_L, VALVE_N, valvePoint(i), EARL_L/EARR_L/EAR_H,
  LEVER_L/LEVER_PIVOT_Y/LEVER_LEN, WORKER_L, CORR_HW/CORR_H/CORR_END, BEAN6_L, PIP_L, TEASER6_L, VOLC_L; `CAMS`, `RIDE`,
  `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `HALLD`, `STUDYD`, `HEADD`, `CORRD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`,
  `LOOKS` (all 7), `SunKey`, `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`.
- body.ts (b): `TUBE_AT(y)`, `CHEEKWIN_AT`, `class Body` (the drawn capsule MUST sit at story capsuleAt.p; the lever handle at
  leverHandleAt while snap = 0).
- props.ts (b): `BENCH_AT`, `DESK_AT`, `OPDESK_AT`, `FIRE_AT`, `ALARM_AT`, `EYES_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "dog" | "chimp" | "nat" | "op" | "worker" | "jolt"
  | "teaser" | "pip"), `handAt(id,t,who)`, `BEAN_SC`, `BEAN_AT`, `CHEEKPORT_AT` (== HALL + CHEEKP_L exactly), `beanAt`,
  `DOG_SC/CHIMP_SC/NAT_SC/OP_SC/WORKER_SC/JOLT_SC/TEASER_SC/PIP_SC`, `DOG_AT/CHIMP_AT/NAT_AT/OP_AT/WORKER_AT/TEASER_AT`,
  `teaserAt`, `pipAt`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `CHEEKPORT_C`, `LENSPORT_C`, `portK(id,f,face)`; fx_port.ts `drawCheekFace(g, cx, cy,
  R, {k, hatch})`, `drawLensFace(g, cx, cy, R, {eye, blink})` (THE shared portal pictures: fx's cards, cast's cheek + sketch,
  body's window centre, sets' porthole rim colours); fx_vision.tsx `CurtainWipe({f, shut})`.

## Looks (looks.ts; first pass in place)
hall (the golden school hall: a honey low sun from screen-right-front through the tall windows, long window-shaped pools across
the stage + floor, blue shade, warm dust in the shafts) -> study (deeper amber from the window behind-left, warm lamplight,
plum-brown shade) -> head (warm Brain HQ) -> **alarm (335-345: RED ALERT: a red wash, deep plum shade, faces readable; the
cheek room stays in it and the window adds its own red glow)** -> hall -> HARD CUT peak (pop-art) -> **dusk (THE TURN, under
the curtains at 731: the blue corridor, one warm streak, shadows toward the camera: felt the instant the curtains part)** ->
glow (958-974: warm red-gold). SUN GROUPS (SUN_BEARING / SUN_EL): hall = hall + peak (shots 1, 4, 5; SUN_FROM 4:1, 5:1); study
(2); head = head + alarm (3); corr = dusk + glow (6).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/bl_<name>/videos/blush/` (already created from the base; merge
base = /home/user/lookmatch/blush_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit
story.ts / world.ts / Blush.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W /
WE / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code
against the names; the lead merges. Do NOT touch src/videos/blush (the lead's base), src/videos/floaters, yawn or any other
short (copy what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bl_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_hall / sets_study / sets_head / sets_corr (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | bl_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex) |
| c CAST + FX | bl_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_yawn, cast_folk, cast_dog, cast_body), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox bl_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: hqAt (alarm), veinAt (flush, ears: the room's red
spill), blushAt (glow), curtainAt (none: overlay), PORTAL_SPANS (the porthole). Technique: dizzy sets_stage.ts (the theatre),
yawn/headrush sets_room.ts (an interior lit by a low sun through real window holes), dizzy/yawn sets_hq.ts + sets_hqtex.ts
(Brain HQ), headrush sets_body.ts (fleshy section-cut walls, municipal signs), sets_kit imat / Aperture / lset.
- **THE SCHOOL HALL (sets_hall.ts; HALLD)**: the hero set (shots 1, 4, 5). A warm, painted, storybook school hall at golden
  hour: a raised wooden STAGE with a red-velvet proscenium + gold-fringed valance + curtains tied back with gold rope (the
  CurtainWipe's velvet must match their colour), a hand-painted BACKDROP (a cheerful sky + hills scene), footlights along the
  apron, bunting, a big "TALENT SHOW" banner (big letters, high + centred: never near the top-left watermark), parquet floor,
  rows of plastic school chairs (backs below HALLD.camY0), wall bars / a climbing frame on the left wall, a clock, **TALL
  WINDOWS down the RIGHT wall (real holes) with the low sun pouring in: long window-shaped light pools raking across the floor
  and up the stage, dust**. The acts' area at stage-left must read as "waiting their turn" (a little "NEXT" easel without text
  is fine). Behind BEAN in C1stage / C1us / C4tease / C5peak: the backdrop, SHARP + readable, never a busy pattern right behind
  his cheek. Rigs: hall, peak (pop-art: the hall's colours pushed hot pink-orange, magenta shade).
- **THE STUDY (sets_study.ts; STUDYD)**: a cosy cluttered Victorian naturalist's study: dark wood shelves of books (no titles),
  specimen jars, a globe, a butterfly case, a fern in a brass pot, a finch in a brass cage, a patterned rug, an oil lamp, maps
  pinned up (no real place names), the big window behind-left with the low amber sun: long shafts. Behind the naturalist in
  C2book / C2lens: shelves + window glow, SHARP.
- **INSIDE THE HEAD (sets_head.ts; HEADD)**: BRAIN HQ = the switchboard room from yawn/dizzy re-dressed as the EMBARRASSMENT
  DEPT.: a pink brain-fold ceiling, panels, a "CALM" / "RED ALERT" status board (big lettering, or none), cosy clutter; the
  FRONT PANEL with the brass PORTHOLE rim round PORT_L (inner radius PORT_D/2, the rim matching drawLensFace's brass; the hole
  OPEN). The SKULL BAND (bone layers, a cross-section cake slice) with the SHAFT hole (brass-lined: the tube + the ride pass
  down it). THE CHEEK ROOM: warm fleshy pink walls with a subtle capillary-wallpaper pattern, a rim/frame recess in the back
  wall for interior's CHEEK WINDOW, recesses in the side walls for the EAR LAMPS, a tiled floor, pipes along the ceiling. Rigs:
  head (warm), alarm (RED ALERT: red wash; the beacon beams are lightfx).
- **THE CORRIDOR (sets_corr.ts; CORRD)**: after-school blue dusk: rows of colourful lockers (blue / orange / yellow, vents,
  stickers as shapes), classroom doors with little windows (PIP's at x -2.2, z ~-2.2), notice boards (big simple shapes, no
  small text), a trophy case, a water fountain, polished floor with long reflections, ceiling lights OFF (or a couple dim), the
  FAR WINDOW at the end with the low setting sun: ONE long warm streak down the floor, blue shade everywhere else (rig dusk);
  glow: warm red-gold.
- **LOOKS (looks.ts)**: tune all 7 per RULE 3 (first pass in the file). THE TURN (731-750: the curtains open straight onto
  blue dusk: a different world at once); "alarm" red but faces readable; "peak" pop-art; "glow" warm red.
- **LIGHTFX (lightfx.ts + lightfx_place.ts HallFx / StudyFx / HeadFx / CorrFx, all NOINK, transparent, depthWrite false)**: see
  the lightfx.ts header: window shafts + dust, the stage spotlight cone on BEAN, BEAN's red halo behind his head on
  blushAt.flush (shot 4 stronger), the peak pop-art rim; the study shafts + lamp pool; HQ lamp pools -> RED ALERT beacon sweeps
  (>= 6 frames per sweep), the capsule's light trail, the CHEEK WINDOW's red bloom + floor pool (veinAt.flush), the EAR LAMP
  glow cones (veinAt.ears), JOLT's crackle light (joltAt.zap); the corridor streak + blue haze + BEAN's glow pool (blushAt.glow).
  Guard faces (cast headAt). Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox bl_interior)
Contract: see "Contract exports". Story state: capsuleAt, veinAt, leverAt / leverHandleAt, hqAt, PORTAL_SPANS (the window
centre at portal 3). Technique: headrush body_pipes.ts (valve flaps, vein pipes, the glass TUBE ELEVATOR + brass collars),
yawn body_pipe.ts (a glass pipe with a liquid front), yawn props_hq.ts (the big lever on a hazard plate, the desk, the gauge),
dizzy props_hq.ts (desk, screens), body_mat Batch / glassMat / tmat.
- **THE CHEEK WINDOW (body.ts)**: the hero of the cheek room (C3valves from 5.5 m at fov 54; C3lever + the portal 3 push to
  ~0.4 m): a huge round translucent skin membrane in a fleshy rolled rim, softly lit from behind, pale peach with faint pores /
  fine capillary threads; floods red FROM THE BOTTOM UP as the blood arrives (veinAt.flush; a soft moving front, never a
  switch), a warm throb (veinAt.throb); its centre at full flush = drawCheekFace's colours (the portal 3 match); crisp at 0.4 m
  (a 2048 texture or a shader).
- **THE VALVES + VEIN PIPES**: a chunky brass-and-red manifold along the window's foot; VALVE_N cute gate valves at
  valvePoint(i) (big round red handwheels + a visible flap gate), opening one by one on veinAt.open(i) (the wheel spins, the gate
  lifts: smooth); from each a glassy little VEIN pipe fanning up across the window's face: the blood front climbs them on
  veinAt.flood (bright red, bubbles). It must READ at phone size from C3valves: "tiny valves open, blood rushes up".
- **THE PNEUMATIC TUBE + CAPSULE**: a clear glass tube with brass collars from a brass intake hopper beside the operator's desk
  (TUBE_Y1) down the shaft to a brass outlet in the cheek room (TUBE_Y0): the CAPSULE (brass + glass, a little window: JOLT is
  visible inside it: cast draws him at capsuleAt.p; keep the capsule glass clear-glossy) at capsuleAt.p, its hatch pops open
  at the bottom (capsuleAt.open). No milky veil over JOLT.
- **THE EAR LAMPS**: two big ear-SHAPED brake-light housings set into the side walls (EARL_L / EARR_L, EAR_H tall, facing into
  the room): chrome rim, ribbed red lens, dark -> blazing red on veinAt.ears (552-556) with an emissive punch (bloom).
- **THE STOP LEVER**: a big floor lever on a hazard-striped base with a big red octagon "STOP" plate (letters >= 5 % of the frame
  height in C3lever, else just the octagon); the arm swings with leverHandleAt.ang; the HANDLE (a red ball grip) drawn by you
  at leverHandleAt.p while leverAt.snap = 0; from the snap the arm ends in a jagged broken stump + a sprung coil (cast draws the
  handle in the worker's hands at the SAME place on 606).
- **PROPS (props.ts)**: HALL: the acts' BENCH (BENCH_AT, BENCH_W, seat 0.42: chunky painted wood), the dog's hoop leaning on it,
  a cymbal case, a music stand by BEAN (top below his chest, off his screen-right side so the cheek stays clear), a judges'
  table at the side with a bell; STUDY: the DESK (inkwell + quill, a brass microscope, an oil lamp, field notebooks, a beetle
  tray, a fossil), his chair; HQ: the operator's DESK (OPDESK_AT) with the big red FIRE button under a flip-up cover (FIRE_AT;
  it squashes on hqAt.press), the ALARM beacon (ALARM_AT: spins + glows on hqAt.alarm), the EYES screen (EYES_AT: the hall
  audience staring = what BEAN sees; redraws on change), a mug, a clipboard; CORR: a bench, a bin, backpacks, a WET FLOOR cone
  (pictogram only), a water fountain, a science-fair table (generic projects). No logos. Nothing in a camera space or between
  a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox bl_cast)
Contract: see "Contract exports". All new drawings in floaters/yawn/headrush style (technique: cast_bean.ts + cast_kit (faces,
hands, `strainFlush` = a red flush clip), cast_dog.ts, cast_body.ts (operator, worker), cast_folk.ts, fx_cards.ts, bridge/toon.ts
Pen). Expressions land 0-3 frames before their word. One feeling per line.
- **BEAN** (cast_bean.ts; striped tee, joggers, the green headset round his neck): STANDING. A RECORDER held in both hands
  (drawn in his hands: never floating). **THE FLUSH (blushAt)**: his face fills red from the chin up (a soft fill line rising
  with flush, never a flat tint), ears red with blushAt.ears; at 0.75 a proper beet-red blush, at 1 (peak only) full tomato.
  **His screen-right cheek: the blush disc centre EXACTLY at CHEEKPORT_AT (story CHEEKP_L), CHEEKP_D across, drawn with
  fx_port drawCheekFace colours, whenever a portal is near (PORTAL_SPANS: 142-200, 616-654): no head tilt or hand moves it,
  nothing covers it** (the wave + the cringe use the screen-LEFT side). Poses: the nervous breath, playing (cheeks puffed), the
  SQUEAK take (eyes pop), mortified cringe, the sheepish wave; shot 4: cringing behind the recorder, redder; **THE PEAK
  (691-722): the MEME** (see THE PEAK; a bigger meme head card); shot 6: walking (a 2-drawing walk on frame pairs, glancing
  back), the bump (startle), embarrassed pink, the big honest BLUSH on "blush" (839), snickering at the faker, the shrug, the
  PROUD flush (chest out, fists on hips, glowing), the wink.
- **THE DOG** (cast_dog.ts, re-dressed: a scruffy talent-show mutt, a little sparkly collar): sitting on the bench, utterly
  unbothered: the hind-leg ear SCRATCH (76-104, must read: the leg + a dust puff), a huge bored yawn (92-104); shots 4-5: dozing.
- **THE CHIMP** (new cast_chimp.ts): a generic cartoon chimp (no real-animal-star likeness), a tiny bow tie, cymbals in his lap:
  deadpan; PEELS a banana (held in his hands, 100-120), one slow SHRUG (109-130); shots 4-5: munching, unbothered.
- **THE NATURALIST** (new cast_nat.ts): the generic old bearded Victorian naturalist bean (see the top: NO likeness, NO name):
  holds his open NOTEBOOK up to us in one hand (the page faces +z: the SKETCH of a blushing bean face with its red cheek
  EXACTLY at SKETCH_L, SKETCH_D across (drawCheekFace with hatch), 142-205), writes "MOST HUMAN!" with a pencil in the other
  (natAt.write: the letters appear stroke by stroke, >= 5 % of the frame height in C2book), underlines, taps it, beams; tucks
  the notebook under his arm and raises the MAGNIFYING GLASS (natAt.lift: its lens centre EXACTLY at LENS_L from 280, drawn
  with drawLensFace's rim); his magnified eye is fx's LENSPORT card.
- **THE OPERATOR** (cast_body.ts drawOp, re-dressed for the EMBARRASSMENT DEPT.): calm -> PANIC on "Embarrassment" (arms up,
  headset askew, sweat drops) -> SLAMS the FIRE button (her fist on FIRE_AT at hqAt.press: a full-arm slam) -> a relieved puff.
  Pad her card (the arm-up poses must never touch a canvas edge).
- **JOLT** (new cast_jolt.ts): the adrenaline courier: a tiny buzzing yellow lightning-bolt-shaped guy (zig-zag body, a
  messenger cap, sneakers, a jittery 2-drawing buzz on frame pairs), ~0.6 m tall (JOLT_SC); hops into the capsule (hqAt.load),
  rides it down (drawn INSIDE the capsule at capsuleAt.p: centred, never poking through the glass), pops out (412-418), zips to
  the manifold (joltAt.p), ZAPS it with both hands (joltAt.zap: lightning is fx), then bounces happily (cheer).
- **THE WORKER** (cast_body.ts drawWorker: red overalls, a sweatband): by the STOP lever: grabs it (leverAt.reach: hands ON
  leverHandleAt.p), YANKS (pull: leaning back, straining), the SNAP (606): staggers back holding the broken handle (drawn in his
  hands from the snap at leverHandleAt.p: the same place props drew it), stares at it ("?"), a sheepish shrug.
- **THE TEASER** (cast_folk.ts kit or a new cast_kids.ts: a cheeky generic kid bean, freckles, a cap on backwards, a hoodie):
  shot 4: hops up in the front row (seen 3/4 from behind/side: the camera is over his shoulder), points up at BEAN, cackles;
  shot 6: slides in, scribbles red MARKER circles on his own cheeks (the marker in his hand), bats his lashes at PIP, then
  sulks when the meter buzzes.
- **PIP** (new, cast_kids.ts: a bright, confident classmate, braids, round glasses, a lab-coat-ish smock over a jumper): carries
  her science-fair VOLCANO (a papier-mache cone on a board, drawn IN her hands); the bump: it tips out of her hands and lands
  on the floor at VOLC_L (one continuous object: cast draws it falling + landed; foam is fx); GLARE (arms folded, foot tap) ->
  MELT ("aww", hands clasped, heart eyes ok) -> a warm smile + a pat on BEAN's shoulder -> DEADPAN at the faker -> slides on her
  SUNGLASSES (in her hand, then on her face) on "Turn red." Shot 6 faces must stay fully in frame in C6duo + C6end.
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): see the fx.ts header for the full list.
  Musts: **the CHEEKPORT card** (portK "cheek": on 8 frames before portal 1's push, through the portal 3 dissolve to f1 + 6:
  crisp at 2048 as the camera reaches ~0.08 m: drawCheekFace); **the LENSPORT card** (portK "lens": drawLensFace with the
  magnified eye + blink, crisp at 2048); the "SQUEAK!" burst (big, beside his head, never on it, in frame); the "YOU'RE
  BLUSHING!" bubble (>= 5 % of the frame height, in frame, its tail to the teaser's mouth, off BEAN's face); THE MEME's steam
  jets (kettle-white, aimed up-and-out, never over a face or the watermark, in frame) + the pop-art ring BEHIND his head; the
  "SNAP!" burst; JOLT's zap lightning; the volcano FOAM (on the floor, never on a face); **THE TRUST-O-METER** (meterAt: a big
  round gauge in a thought bubble over PIP's head, >= 35 % of the frame width, "TRUST" >= 5 % of the frame height, a red needle,
  LOW / MAX zones as colour bands, a "ding" sparkle on MAX, a big red "FAKE!" stamp on the faker: all fully in frame, off
  faces, off the watermark); BEAN's glow rays BEHIND him on "Turn red."; a wink sparkle. **fx_vision.tsx** (Blush.tsx draws it):
  `CurtainWipe` (the hall's red velvet stage curtains: see its header; it must read as THE CURTAINS closing + opening and look
  rich at 1440x2560). Two-drawing alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect
  gone before its shot's portal push / hard cut / curtain (except the portal faces).

**cam (lead, second wave, not a build agent):** story.ts CAMS / RIDE / PORTALS + Blush.tsx CAP_Y, after the merge (the portal
framings + fovs, the porthole ride, the shaft ride, the dog/chimp glides, the tease over-the-shoulder, the meme framing, the
corridor 2-shot with room for the meter + the faker).

## AUDIO (sound agent; audio = /home/user/blush-short/audio/mix.wav, muxed by out/runblush.sh with -shortest)
Copy the synth pipeline from **/home/user/floaters-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis
only, no samples, no downloads, no voice cloning) into /home/user/blush-short/audio/, retarget build.py (FPS 30, **TOTAL 1015,
DUR 33.8333 s, N = 1624000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (48 kHz mono), words
../voice/words.json), and write **mix.wav: exactly 1624000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems:
stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave
(frames == 1624000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a
key word (blushes, dogs, chimps, us, darwin, human, works, embarrassment, fires, jolt, adrenaline, veins, cheeks, open, wide,
blood, floods, face, ears, red, stop, blushing, blush, harder, now, weird, trust, blush, apology, fake, ahead, turn, red).
Sound world: the hall = a warm, slightly echoey school hall (a faint room tone, a cough, a chair creak); the recorder = a
breathy, wobbly pipe; Brain HQ = a cosy control room (relay clicks, a kettle-ish hum) that goes RED ALERT (a comic klaxon
"awooga" + a beeping alarm, never shrill); JOLT = an electric buzzing bee (a jittery sawtooth buzz + crackles); the cheek room =
warm, wet plumbing (gurgles, a heartbeat-ish throb, valve squeaks); the corridor = a hushed after-school echo (a distant
janitor's mop bucket, a buzzing light, far kids).
**The PEAK sting must be LOUD and COMEDIC**: at the hard cut 691 everything else cuts dead and a huge cartoon sting hits: a
pop-art brass "BWAAAM!" + an orchestra hit + a cymbal crash, then a rising KETTLE WHISTLE from both ears (a sine whistle sliding
up ~1.2 -> 2.4 kHz with a steam hiss) that SCREAMS on "harder" (701) with a second, bigger hit + a cartoon "boing-stretch",
then a steam-valve "PSSSHHT" release as the meme fades (714-722). Make it the loudest moment of the mix (the hit stem near the
limiter; the voice stays intelligible: the sting sits ~-6 dB under the voice WHILE a word is spoken and blooms in the gaps:
691-693 before "blush", the 714-733 gap), then the CURTAIN swish.
Music map: A HOOK (0-176) a jaunty, slightly nervous school-concert tune (a bouncy upright piano + pizzicato + a glockenspiel,
brushed snare): it stops dead for the squeak, then limps on in a "wah-wah" sad-trombone colour on "blushes"; a nature-doc
"wildlife documentary" pastiche for the dog + chimp (soft strings + a lazy bassoon, deadpan); B NATURALIST (176-310) a gentle
Victorian music-box / harpsichord waltz, a pencil-scratch rhythm, a "ta-da" pluck on "most human", a magnifier "zoom" swell
into the portal; C HEAD (310-628) a busy little control-room groove (a ticking hi-hat, a bass ostinato, mallets) -> RED ALERT on
"Embarrassment" (337): the klaxon + a tense staccato string figure in a minor key; a pneumatic "FWOOMP" + a fast doppler
whoosh for the capsule drop (372-412); a squeaky-valve "eek-eek-eek" run as the valves open (452-474, rising pitch, one per
valve); a warm swelling "glug" + rising strings as the blood floods (485-528); two brake-light "CLUNK"s (ear lamps, ~552); the
lever: a strain grunt, a metallic "SPROING-SNAP!" (606) + a tiny sad "wah" from the worker; D TEASE (628-691) a playground
"nyah-nyah" taunt motif (kazoo + xylophone) under "you're blushing", tension rising (a snare roll + a rising slide whistle)
into the cut; HARD CUT 691: everything cuts dead -> THE PEAK sting (above); E TURN (731-930) the curtain "SHHHWOOP" closing
(716-729), one beat of near silence, a soft curtain swish opening (732-750) on a cool, gentle after-school theme (a mellow
electric piano + soft vibes + a walking bass, blue + curious); the bump: a "bonk" + a papier-mache "thud" + a fizzy foamy
"FSSHHHH" eruption (766-800); PIP's foot-tap (wood block); the meter: a mechanical "tick-tick" low, a bright "DING!" + a rising
harp gliss on "blush" (839-850), an "aww" choir chord; the faker: a smarmy squeaky marker "squeak-squeak" (890-900), a game-show
"BZZZT" wrong buzzer + a stamp "THUNK" on "fake" (902-918); F BUTTON (930-1015) the theme warms (a little horn + strings), a
"lamp switching on" warm "vwoom" + a sparkle on "Turn red." (961-972), a sunglasses "click" (972), a wink "ting" (994), a last
warm chord, out by 1015 (no tail past 33.83 s).

| frame | cue |
|---|---|
| 0-176 | the HALL room tone (a faint echo, a cough, a chair creak); a soft spotlight hum on stage |
| 0-14 | BEAN's big nervous inhale (a breathy whoosh) |
| 14-36 | the recorder: a few wobbly, hopeful notes |
| **36-52** | THE SQUEAK: a horrible piercing recorder squeal (bent up, cracked; comedic, not ear-splitting: <= -6 dBFS), the music stops dead |
| **44-66** | "blushes": a rising "fwoooomp" warm swell as the red fills his face + a sad trombone "wah-wah" |
| 56-78 / 88-108 / 116-138 | the glides: soft whooshes |
| **76-104** | the DOG: a scritch-scritch-scritch ear scratch (thumping hind leg), a big lazy dog yawn (92-104) |
| **100-130** | the CHIMP: a banana peel "fwip-fwip" (100-120), a tiny cymbal "tsh" as he shrugs (~115) |
| 141-164 | "Just us.": a tiny embarrassed "eep" + a ukulele pluck on the wave |
| **150-200** | PORTAL 1: a warm whoosh INTO the cheek, a soft "bloop" at the dissolve (176), a pencil-scratch texture as we pull back |
| 176-310 | the STUDY: a ticking clock, a finch chirp, the fire crackle; the music-box waltz |
| 208-238 | "MOST HUMAN!": brisk pencil scribbles + two underline "swish-swish" |
| 244-262 | the proud tap: two wood "tok-tok"s + a "ta-da" pluck |
| 262-282 | the magnifier rising: a brass "shing" |
| 284-292 | the magnified blink: a comic wet "blink" (a soft squelch-click) |
| **288-336** | PORTAL 2: a rising "zoom" swell into the lens, a brassy "doonk" passing the porthole (~322), into the HQ ambience |
| **335-372** | RED ALERT: a comic klaxon "AWOOGA-AWOOGA" + a beeping alarm, relay clicks, the operator's panicked "eep!" |
| 345-366 | JOLT: an electric buzzing bee (jittery), a little "boing" as he hops into the capsule |
| **366-376** | "fires": the big FIRE button "BONK-CLACK" + a pneumatic "FWOOMP" |
| **372-416** | the capsule drop: a fast descending doppler whoosh down the tube (glassy rattle), landing with a "thunk-pop" (412) |
| 416-454 | the CHEEK ROOM: warm wet plumbing, a slow heartbeat-ish throb |
| **448-474** | the ZAP (crackle + a fizzy electric "BZZT") + the valves: a run of 7 squeaky "eek"s rising in pitch (452-474) |
| **485-528** | the FLOOD: a warm rushing "GLUG-glug-glug" surge + rising strings, a warm "hummm" as the window glows |
| 529-549 | the glide: a soft whoosh |
| **552-556** | the EAR LAMPS: two chunky brake-light "CLUNK"s + an electric hum |
| 573-593 | the glide: a soft whoosh |
| **586-628** | the lever: a strain grunt (596-606), a metallic "SPROING-SNAP!" (606), a little spring "boing", the worker's tiny sad "wah" (616) |
| **612-648** | PORTAL 3: a whoosh into the glowing window, a warm "bloop" at the dissolve (628), out into the hall room tone |
| **646-676** | the teaser: a playground "ooOOOOH!" (kid-like, synthesized formant) under the bubble + a "nyah-nyah" kazoo motif |
| 676-691 | the cackle + a snare roll + a rising slide whistle (the tension) |
| **691** | THE HARD CUT: everything cuts dead -> |
| **691-722** | THE PEAK: a huge "BWAAAM!" + orchestra hit + cymbal crash (691), the KETTLE WHISTLE rising from both ears (695-714), a second bigger hit + a "boing-stretch" on "harder" (701), a "PSSSHHT" steam release as the meme fades (714-722) |
| **716-732** | the CURTAIN: a heavy velvet "SHHHWOOP" closing + a soft thump as they meet (729); near-silence 729-732 |
| 732-750 | the curtains opening: a soft swish, the corridor's hushed echo + a buzzing light, the blue theme starts |
| 731-764 | BEAN's footsteps (sneakers on a polished floor), PIP's door creak (745) |
| **764-800** | THE BUMP: a "bonk" (766), a papier-mache "thud" (776), a fizzy foamy "FSSHHHH" eruption (776-800) |
| 780-840 | PIP's foot-tap (wood block, slow), a grumpy "hmph" |
| 786-798 | the meter pops up: a springy "boing" + a low mechanical tick |
| **836-852** | "blush": BEAN's flush "fwoomp", a bright "DING!" + a harp gliss as the needle swings to MAX, an "aww" choir chord (842) |
| 866-892 | the pat: two soft "pat-pat"s; the teaser slides in (a sneaky sneaker squeak, 878-892) |
| **890-918** | the faker: marker "squeak-squeak" (890-900), eyelash "flutter" twinkles, a game-show "BZZZT" + a stamp "THUNK" (902-906) |
| 906-930 | BEAN's snicker (a little "pfft") |
| 918-940 | the glide: a soft whoosh |
| 938-956 | the shrug: a two-note "hm-hm" pluck |
| **958-976** | "Turn red.": a warm "VWOOOM" like a lamp switching on + a rising sparkle (961-972), the sunglasses "click" (972) |
| 990-1002 | the wink: a "ting" |
| 980-1015 | the last warm chord, out by 1015 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the bubble, the meter, the burst cards, the steam;
  colours blend, never switch). Steps only at the hard cut 691 and the curtain cut 731.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal pushes are
  the lead's exceptions). The porthole ride (portal 2) passes through PORT_L's hole and the shaft ride passes down SHAFT_L:
  nothing there. The portal 3 push toward the CHEEK WINDOW passes the worker: keep him >= 0.8 m off the push line.
- **Props, cords, effects sane**: nothing crosses a face; held props are drawn IN the hand; no limb cut by a canvas edge (pad
  every card that bends, stretches, points or slams); no prop reads as something rude; no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words**: BEAN's whole face on blushes / us; the dog on dogs; the chimp on chimps; the
  naturalist's face + the notebook label on human; his eye in the lens on heres; the operator + the button on fires; JOLT +
  the capsule on jolt; the valves + the window on open / floods / face; the ear lamp on red; the worker + the lever on stop;
  the teaser's point + BEAN on blushing; the meme head + both ears + steam on blush / harder; BEAN + PIP + the meter on trust
  / blush2; the faker + PIP on fake; BEAN (+ PIP's sunglasses) on turn red.
- **No sun-shadow seams on faces** (world.ts: no character card receives sun shadows); no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces; side-by-side cards >= 3 cm apart in z. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (chairs, lockers, books, jars, vein pipes, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/bl_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bl_<name>/index.tsx COMP=BlushShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/blush/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 4, 20, 40, 48, 60, 70, 84, 96, 112, 124, 140, 150, 160, 170 | naturalist 180, 192, 204, 216, 226, 240, 252,
  270, 284, 290, 300, 308 | head 318, 330, 340, 356, 370, 380, 396, 408, 420, 440, 456, 466, 480, 500, 520, 540, 556, 570, 590,
  600, 606, 612, 620, 626 | tease 632, 640, 650, 660, 674, 686, 690 | peak 691, 694, 702, 712, 718, 724, 730 | turn 734, 744,
  756, 766, 772, 784, 800, 812, 838, 846, 860, 880, 896, 906, 916, 930, 944, 962, 972, 990, 1000, 1014.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
