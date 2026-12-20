# "Tripback" (THE TRIP HOME IS SHORTER: the return trip effect. Same road, same distance, same speed, but the trip home just flies by. THE TWIST: on the way there your brain GUESSED it would be quick and it wasn't, so on the way back it BRACES for a long drive, and you're home before you know it. Your clock never changed; your GUESS did. Ends with a question: "Have you noticed this? Tell me below." (van de Ven, van Rijswijk & Roy 2011, "The return trip effect: Why the return trip often seems to take less time", Psychonomic Bulletin & Review)): build brief (shared by all agents)

Comp **TripbackShort** (src/videos/tripback, Tripback.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 739
frames = 24.633 s**, mix **exactly 1182400 samples @ 48 kHz**. Voice /home/user/tripback-short/voice/{voice.wav, words.json} (23.60 s, mono;
the 0.8 s pause is already in it: "by." ends 192, "Now" 235; **ignore every *_raw file**). Output /home/user/tripback-short/trip_home_2k.mp4
via **out/runtripback.sh** (chunks out/chunks_tripback, seams on the cuts 0 / 63 / 155 / 284 / 615 / 739).

**THE FORMAT (after "Eyetwitch", "Lemon", "Step" and "Tongue"; it must NOT look like the cafe, the market, the stairway or the bookshop):** a
NEW place (a WINDING COUNTRY ROAD through rolling LAVENDER + SUNFLOWER hills at golden hour; BEAN drives a TINY ROUND open-top car, PAL rides
along; a round farmhouse HOME with a round driveway + a round MAILBOX; round trees, round hay bales, a windmill with round-tipped sails, THE
LOW SUN DISC in the west), motion from frame 0 (the car WHOOSHES past the low roadside camera ON 7), NO FOLLOW SIGN, the COMMENT-BUBBLE
ending ("NOTICED / THIS?" + a drawn round car icon, "TELL ME" + a bouncing round chevron).

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec).
Mirrors "Step" (STEP_BRIEF.md + **STEP_QA.md**), "Lemon" (**LEMON_QA.md**), "Eyetwitch" (**EYETWITCH_QA.md**).
**Never touch src/videos/{tongue,step,lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,
upside,babymem,stomach} (or any other short) or any other sandbox, and never pkill chrome.** "Tongue" (tg_*) is in QA / render right now:
keep memory use low.

**PREFIX NOTE:** this short uses **tsconfig.tb.json** and sandboxes **src/sandboxes/tb_{sets,interior,cast}**. Module prefixes inside
src/videos/tripback: `tb` (cast_tb_bean, sets_road, car.ts).

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Tripback.tsx): "THE TRIP HOME / IS SHORTER"** ("SHORTER" yellow), fully visible ON FRAME 0, SHORTER
   punches ON "shorter" 36 (HOOK_PULSE, pulseBounce), gone by **HOOK_OUT 75**. Every face, the car + THE SUN DISC below HOOK_CLEAR_Y .33 in
   C1hook. Captions off 0-60 (CAP_OFF).
2. **LENGTH 24.6 s**, 5 shots, 4 HARD cuts: 63 "Same" (THE SAME BEND), 155 "But" (IT FLIES BY + THE CLOUD), 284 "On" (THE PEAK: THE
   GUESS-O-METER), 615 "Have" (THE QUESTION). The pause 192-235 (it flies by) is the only long pause; "did." -> "Have" 611-630 is the cut gap.
3. **Frame 0 = THE SCROLL-STOPPER:** the low roadside camera, the little round yellow car already coming at speed down the golden winding road,
   WHOOSHING past the lens ON 7 (BEAN beaming into the wind, hair blowing, a round dust trail, a whoosh-by arc), THE SUN DISC low over the
   western hills.

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists, no raised lone mitten.**
  The bump-free four-lobe mitten only (mittShape / drawMitt). Every arm transition through the shortest-path blend (mixArm).
- **BEAN DRIVES with ONE smooth fist ON TOP of the fat round steering wheel's rim + his OTHER arm resting bent along his DOOR top. NEVER two
  fists side by side at chest height** (STEP_QA A1). PAL: his round snack in ONE fist at his SHOULDER side + his other arm along HIS door.
  Arms SHORT, BENT, SLEEVED; never across a face.
- **No hands at the belly / hips / crotch** (anyone): the car's DOOR hides everything below the chest (no legs drawn). **Nothing stick- or
  tube-shaped at hip height** (no gear stick, no steering column showing, no antenna, no exhaust, no poles, no thin mailbox post: the mailbox
  sits on a FAT round barrel base; THE GUESS-O-METER's needle is a fat rounded wedge; PAL's snack is a round disc).
- **NO TONGUE. NO open mouth** (grins are closed curves). No brands / logos / text in the world (the car, the house, the mailbox, the rock:
  the painted ARROW on the rock is a shape, not a word).
- **NO bar / line speed ticks** (STEP_QA A4): speed = ROUND dust puffs behind the wheels + soft round ARCS only.
- **Faces fully in frame** (whole head; through glides too). Labels never over a face; tag + sticker <= 0.86 of the frame width; >= 6 % cap;
  SETTLED on their key word; exits swell + fade (exitK / ovOp), overshoots 4 % inside the edges.
- **The watermark corner (top-left) stays clear on every frame.** No FOLLOW sign. **No signs on poles.** No hard light shafts. **THE SUN DISC
  is visible** (0-236 + 510-739; THE CLOUD covers it 236-510 as the visible cause). **No black frames** (the cloud shade is a bright
  blue-violet, never dark).
- **THE LOOP is seamless (739 -> 0).** LOOP_N 25 cycles of CYC_P 29.56 frames (BEAT_P 14.78 = 121.79 BPM, 50 beats x 23648 samples). Periodic
  motion uses `cyc(f)` / `cycSin(f)` (+ `wrapF` for the loop run-up). Never `f % CYC_P`. 739 is prime: only 1/5 and 1/25 loop fractions are
  safe. At 739 == frame 0: camera C1hook, look "golden", headlights off, mailbox flag down, carAt(739) == carAt(0) (the pull-out 700-739).

## THE FACT (everyone must understand it)
- People judge a return trip of the same length as SHORTER than the outward trip. It is about EXPECTATIONS: the outward trip felt longer than
  expected, so on the way back the brain expects a long trip and it feels short (van de Ven et al. 2011; Ozawa et al. 2015 found it on video
  trips too; it appears even on a different return route of equal length).
- On screen: "The trip home always feels shorter" = the whoosh-by + the hook; "Same road. Same distance. Same speed." = THE SAME BEND out,
  round THE ARROW ROCK, back, + "SAME ROAD" / "SAME SPEED" (the same speedometer needle); "But it just flies by" = IT FLIES BY + "WHOOSH!";
  "Now the weird part" = THE CLOUD covers the sun + THE HEADLIGHTS click on; "your brain guessed it would be quick" = THE THOUGHT BUBBLE, THE
  BRAIN in a driving cap with THE GUESS-O-METER on "QUICK?" over a huge trip map; "and it wasn't" = the needle DROOPS + "NOPE"; "it braces
  for a long drive" = the U-turn, the brain CRANKS the needle to "LONG DRIVE" (ratchets) + BRACES; "you're home before you know it" = THE ZIP
  round one bend + the driveway swing + the MAILBOX boing + "HOME!" + the brain's one-eye peek; "Your clock never changed" = THE CLOCK icon
  ticking the same, a "no change" shake; "Your guess did" = THE BRAIN SHRUGS + "YOUR GUESS"; "Have you noticed this? Tell me below." = THE
  BUBBLE + THE CHEVRON.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/tripback/genwords.py). W / WF (start s / frames), WE / WEF (ends);
  repeats get a number (same2, same3, the2..the4, it2..it5, on2, way2, and2, home2, your2, your3, you2).
  - Starts: The 0, trip 5, home 13, always 20, feels 28, shorter 36, Same 63, road 71, Same 91, distance 99, Same 122, speed 130, But 155,
    it 160, just 163, flies 169, by 179, Now 235, the 241, weird 245, part 254, On 284, the 289, way 293, there 299, your 310, brain 315,
    guessed 323, it 331, would 334, be 338, quick 341, and 358, it 364, wasnt 367, So 399, on 405, the 408, way 411, back 416, it 433,
    braces 437, for 449, a 453, long 456, drive 463, and 498, youre 503, home 508, before 513, you 521, know 525, it 531, Your 546, clock
    552, never 559, changed 566, Your 588, guess 593, did 601, Have 630, you 636, noticed 640, this 649, Tell 680, me 687, below 690 (ends 704).
  - Pauses: shorter->Same 51-63, road->Same 85-91, distance->Same 116-122, speed->But 143-155, by->Now 192-235 (THE PAUSE), part->On
    265-284, quick->and 353-358, wasnt->So 380-399, back->it 427-433, drive->and 479-498, it->Your 537-546, changed->Your 581-588,
    did->Have 611-630, this->Tell 661-680, below 704-739 (THE LOOP).
- **Timeline + contracts: src/videos/tripback/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Tripback.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers screen fx, labels,
  thought bubble, comment bubble); the `dbg` camera (sets.ts; 8th value = roll). world.ts runs Sets, Props, LightFx and **Car** (car.ts)
  modules (root + update(id, t, f, cam)) and then the cast + fx cards.
- **THE CAR's route (story carAt(t) {p, yaw, s, dir, v, parked, bounce, lean, wheel}; carW(t, local) = car-local -> world; x = the driver's
  RIGHT, y up, z forward):** pull-out from PARK onto the road 700-739 (= frame 0's run-up) -> OUT along the road 0-98 (through THE BEND, cut
  at 63 skips ahead) -> the round U-turn round THE ARROW ROCK 98-112 -> BACK 112-155 -> BACK (from S3) 155-284 -> OUT (from S4) 284-399 ->
  the U-turn at the lay-by 399-423 -> BACK 423-480 -> THE ZIP round one bend 480-498 (fast) -> the driveway swing 498-516 (W1 -> W2 -> PARK)
  -> parked 516-700. Riding cameras (CK rp / rl) hold the car still in frame; the C4 camera glides 470-500 to the world-fixed C4home so it
  never whips round with the swing.
- **Placeholders (all compile; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_road = THE COUNTRY ROAD blockout (one height grid vertex-coloured lavender / sunflower / grass, the road ribbon + verges, the gravel
    turnarounds + driveway, the round farmhouse, the windmill + turning sails, far hill blobs, THE SUN DISC + THE CLOUD as camera-facing
    painted cards on sunDiscPt() / cloudPt(t), the fields tinted by dusk(t)). lightfx_place = RoadFx (sun core / halo glows dimmed by the
    cloud, two headlight glows + road pools, a horizon haze band, motes riding with the car).
  - props = round trees + hay bales scattered off the road, THE ARROW ROCK (a plain boulder), THE MAILBOX (drum box on a fat base, boing +
    flag).
  - car.ts = the round tub car (rim, bonnet + tail bumps, mudguards, red seats, dash + the fat steering wheel, 4 turning wheels, 2 headlights
    lit by headlightsAt).
  - BEAN + PAL = the seated card kit (cast_tb_bean, from step's seated kit): a camera-facing card standing in the car at each seat (seatK
    rides carW + the bounce), BODY + HANDS layers (no legs), BEAN's right fist on the wheel top + left arm on the door, PAL's snack fist +
    door arm; moods per line. fx = wheel dust puffs, the whoosh arc, speed arcs, U-turn + zip puffs, the boing ring, snack crumbs. ov_* =
    rough working overlays (all six labels, the dial bubble + clock, the comment bubble + chevron, the zip glow + cloud hush).
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/step (the seated kit, mittens, overlays), src/videos/tongue (the newest overlay kit). Copy what you
  reuse INTO your sandbox.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| FARM | (0,0,0) | 1-5 | THE COUNTRY ROAD: centre line ROAD_CP (Catmull-Rom; s = arc length, s 0 beside HOME at z ~0, the road runs north toward -z in S-bends to s ~394), ROAD_W 3.6, the car keeps LANE 0.9 right of centre; THE BEND at BEND_S 116, THE ARROW ROCK at ROCK_S (rockPt(), ROCK_R 0.85) on a round gravel turnaround (TURN_R 4.2); the lay-by U-turn at UTURN_S (~75); **HOME** HOME_C [-12.5,0,0.5] (HOME_R 3.4) west of the road, its round driveway DRIVE_C [-5.6,0,0.6] (DRIVE_R 3.4), THE MAILBOX MAILBOX_P [-2.3,1.0,5.2], the parked car PARK_P [-5.3,0,-2.0] yaw PARK_YAW 2.02; THE WINDMILL WINDMILL_C [-34,6,-70] (sails WINDMILL_SAIL 4.2, windmillAt); THE SUN bearing 172 (west) / el 7.5, SUN_DIST 650, SUN_R_DEG 2.2 (sunDiscPt()); THE CLOUD cloudPt(t) (drifts over the disc 236-252, off 492-510); cloud key 150 / 48. **THE CAR** CAR_L 2.3, CAR_W 1.5, DOOR_Y 0.8, WHEEL_R 0.3 (+-WHEEL_X 0.62, +-WHEEL_Z 0.78), SEAT_BEAN [-0.33,0.4,-0.12] (driver, LEFT), SEAT_PAL [0.33,0.4,-0.12], STEER_C [-0.33,0.9,0.34] (STEER_R 0.17, STEER_TILT 0.5), HEADLIGHTS [+-0.46,0.55,1.08]; cruise CAR_V 9 m/s; SIT_HEAD_DY 0.85; SNACK_R 0.065. |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-63 | golden | C1hook (low roadside, look rides the car) 0-24 -> glide 24-46 -> C1ride (riding alongside, PAL's side) 46-63 | frame 0: the car coming fast, **WHOOSH past the lens ON 7** (kick), BEAN beaming, round dust trail; hook 0-75 (SHORTER punch 36); the glide onto the riding camera; HARD CUT 63 |
| 2 | 63-155 | golden | C2bend STILL (high wide over THE BEND + THE ARROW ROCK) | **THE SAME BEND:** the car OUT through the bend + **"SAME ROAD" ON 71**; loops round THE ARROW ROCK 98-112 (round dust puffs) ON "distance" 99; BACK through the same bend 112-155 + **"SAME SPEED" + speedometer icon ON 130** (the SAME needle angle) |
| 3 | 155-284 | golden -> cloud 238-258 | C3ride (riding SIDE-ON, east of the car, looking west: the car + both + THE SUN DISC) | **IT FLIES BY** 155-204 (dust puffs, soft arcs, the fields smear, hair streaming) + **"WHOOSH!" ON "flies" 169**; THE PAUSE; **"Now" 235: THE CLOUD drifts over THE SUN 236-252, HEADLIGHTS click ON 241, fields go blue-violet 238-258**, both look up 239-264 |
| 4 | 284-615 | cloud -> golden 496-518 | C4meme (riding front 3/4, PAL's side) 284-470 -> glide 470-500 -> C4home STILL (world, parked frame) 500-615 | **THE GUESS-O-METER:** bubble 288-610, brain 292-300, trip map 299-384, needle on **"QUICK?" 316-372** (smug), droop + puff + **"NOPE" ON 364**; THE U-TURN 399-423; crank 437-463 (RATCHETS 440/445/450/455/460) + **"LONG DRIVE" tag 455-537**; BRACE 447-531 (BEAN squints + grips); the cloud drifts off 492-510, gold 496-518; **THE ZIP 480-498 + the driveway swing 498-516, MAILBOX BOING + flag up ON 508, "HOME!" ON 508**, brain peek 507-536, BEAN surprised 505-532, headlights off 516; PAL unwrapping (UNWRAPS 312/352/392/432/472/520), **one BITE 534**, chewing; **THE CLOCK 546-610 (SETTLED ON "clock" 552, shake ON "changed" 566)**; **SHRUG 588-608 + "YOUR GUESS" ON 593** |
| 5 | 615-739 | golden | C5ask STILL 615-700 -> THE LOOP glide 700-739 -> C1hook | parked at HOME: BEAN turns to the lens 615-624, sheepish grin; **"NOTICED / THIS?" + car icon ON "noticed" 640** (pop 622-639); **"TELL ME" + chevron ON "Tell" 680** (from 674, bob from 682); out 705-710; mailbox flag folds 700-712; THE LOOP: the car pulls out 700-739 onto the road, the camera swings back to the roadside = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
whoosh 7, shorter 36 (HOOK_PULSE), Same 63 (cut), road 71, Same 91, distance 99, Same 122, speed 130, But 155 (cut), flies 169, Now 235,
cloud covers 236-252, headlights 241, On 284 (cut), guessed 323, quick 341, it 364 ("it wasn't"), So 399 (U-turn), braces 437, ratchets
440-460, long 456, drive 463, home 508, clock 552, changed 566, guess 593, Have 615/630 (cut 615), noticed 640, Tell 680, below 690.
Camera kicks 7 / 516.

## Key reads (at phone size)
- C1hook: the car + BEAN's beaming face + THE SUN DISC below the hook band; nothing in the watermark corner.
- C2bend: the whole S-bend + THE ARROW ROCK + the car readable both ways (labels top); the bend must read as the SAME road out and back.
- C3ride: the car side-on + both faces + THE SUN DISC (and THE CLOUD drifting over it at 236-252) in ONE frame: the cause in frame.
- C4meme: both faces from the chest up, THE THOUGHT BUBBLE above BEAN with room for THE CLOCK beside it (CLOCK_SCR), labels at .82.
- C4home: the same framing at HOME after the swing (mailbox in frame for the boing ON 508).
- C5ask: BEAN looking into the lens; "NOTICED THIS?" top (BUBBLE_SCR .21), "TELL ME" + chevron (TELL_SCR .8) clear of his face.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `carAt` {p, yaw, s, dir, v, parked, bounce, lean, wheel}, `carW(t, L)`, `driveSpeed` {v, k, zip},
  `whooshAt` {k, hair}, `sameAt` {pass, turn, beat, meter}, `fliesAt` {k, puffs, arcs, blur}, `cloudAt` {k, x}, `cloudPt(t)`,
  `headlightsAt(t)`, `dusk(t)`, `windmillAt(t)`, `thoughtAt` {k, brain, map, out, back}, `meterAt` {k, ang, quick, long, droop, ratchet},
  `RATCHETS`, `braceAt` {k, shake, crank}, `brainAt` {k, smug, puff, crank, brace, peek, shrug}, `homeAt` {k, boing, settle}, `mailboxAt`
  {boing, flag}, `clockAt` {k, tick, shake}, `shrugAt` {k}, `palSnackAt` {k, unwrap, bite, crinkle}, `UNWRAPS`, `lookCamAt`, `bubbleAt`,
  `arrowAt` {k, bob}, `beanMoodAt` {beam, happy, zip, lookUp, curious, bored, brace, surprised, think, lookCam, sheepish}, `palMoodAt` {calm,
  lookUp, deadpan, amused, chew}, `labelsAt` {sameRoad, sameSpeed, whoosh, nope, home, guess}, `windAt`, `blinkAt`, `palBlinkAt`; helpers
  `cyc`, `cycSin`, `wrapF`, `loopF`, `boing`, `spring`, `slamIn`, `labelAt`, `labelFrom`, `popScale`, `wob`, `k1`, `exitK`, `ovOp`.
- **story.ts anchors (world):** `roadPt(s)`, `roadYaw(s)`, `fwdOf`, `rightOf`, `roadSamples(step)`, `roadDist(x, z)`, `rockPt()`,
  `parkW(L)`, `seatLocal(who)`, `seatAt(who, t)`, `headRestPt(who, t)`, `steerPt(t)`, `headlightPt(t, i)`, `sunDiscPt()`, `inShot(id)`;
  constants ROAD_*, LANE, TURN_R, HOME_*, DRIVE_*, MAILBOX_P, PARK_P, PARK_YAW, BEND_S, ROCK_S, ROCK_R, UTURN_S, WINDMILL_*, TB_SUN_*,
  TB_CLOUD_*, SUN_DIST, SUN_R_DEG, CAR_*, DOOR_Y, WHEEL_*, SEAT_BEAN, SEAT_PAL, STEER_*, HEADLIGHTS, CAR_V, SIT_HEAD_DY, SNACK_R; the overlay
  spots SAMEROAD_SCR, SAMESPEED_SCR, WHOOSH_SCR, NOPE_SCR, HOME_SCR, GUESS_SCR, THOUGHT_SCR, CLOCK_SCR, BUBBLE_SCR, TELL_SCR; palette TB_PAL.
- **sets (a):** `ROADD`, `worldSun`, `rigAt`, `duskRigAt`, `inWatermark`, `inWatermarkOf`; sets_road `RoadShell`, `hillH`; lightfx_place
  `loopT`, `hookW`, `cornerK`, `MoteField`, `RoadFx`; lightfx `fkAt`, FK {haze, halo, motes, sun, pools, lamps}.
- **props / overlays (b):** `Props`; ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `faceOf`, `MIN_CAP`; ov_fx `ScreenFx`;
  ov_labels `Labels`; ov_thought `Thought`, `thoughtLay`, `thoughtRects`; ov_bubble `Bubble`.
- **cast (c):** `Car` (car.ts); `headAt(id, t, who)`, `nosePt`, `mouthPt`, `handAt(id, t, side, who)`, `headScr(id, t, who)` ([x, y, r] in
  1440 x 2560 px), `beanAt(t, who)`, `castAt`; cast_tb_bean `seatK(who, id, t)`, `SITTERS`, `sitAt`, `sitState`, `drawMitt`, `mittShape`,
  `wideEye`, `sweatDrops`, `Snack`, `HAND_DZ`; fx `fxAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"THE TRIP HOME / IS SHORTER" (hook), "SAME ROAD", "SAME SPEED", "WHOOSH!", "QUICK?" + "LONG DRIVE" (THE GUESS-O-METER's own tags), "NOPE",
"HOME!", "YOUR GUESS", "NOTICED / THIS?" (+ a DRAWN round car icon, never an emoji font), "TELL ME" (+ a drawn round chevron), the captions,
the watermark. No other text in the bubble, none in the world.

## Looks (looks.ts; first pass in place)
- **golden** (0-238, and back from 496-518 through the question + THE LOOP): the low warm sun in the west (172 / 7.5), THE SUN DISC over the
  far hills, long warm shadows across the road, lavender rows + sunflowers glowing, cool blue shade, warm haze, motes.
- **cloud** (258-496): THE CLOUD over the sun (the visible cause), soft shadows, the fields + hills a cool BRIGHT BLUE-VIOLET, THE HEADLIGHTS'
  warm glows + pools, the house windows warm; key 150 / 48; faces BRIGHT, never murky.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/tb_<name>/videos/tripback/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/tb_<name>/index.tsx`). Sandboxes: **tb_sets, tb_interior, tb_cast.** The merge base is
**/home/user/lookmatch/tripback_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_tb*` / `lightfx_tb*`; b `props_tb*` / `ov_*`; c `cast_tb*` /
  `car_*` / `fx_tb*`.
- Do NOT edit story.ts, world.ts, Tripback.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/tripback (the lead's), any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT (Tongue is rendering): stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp; check `df -h /`
  first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR
  sandbox path `sandboxes/tb_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your stills.
  Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/tripback/<name>/).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | tb_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_road** (placeholder), sets_kit, sets_mat + new sets_tb*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_tb*) |
| b INTERIOR / PROPS + overlays | tb_interior | `props.ts`, `props_*.ts` (props_kit + new props_tb*), `ov_*.tsx` (**ov_fx**, **ov_labels**, **ov_thought**, **ov_bubble**), ov_kit.ts |
| c CAST + FX (incl. THE CAR) | tb_cast | **`car.ts`** (+ new car_*), `cast.ts`, `cast_*.ts` (**cast_tb_bean** + the kit files cast_rl_* / cast_tn_* / cast_dm_eye / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_tb*) |
| lead | (src/videos/tripback) | `story.ts`, `world.ts`, `Tripback.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, label, bubble and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE COUNTRY ROAD shell: the winding road + verges, the two gravel turnarounds, the ground + rolling hills, LAVENDER ROWS, SUNFLOWER FIELDS (round heads facing the sun), grass, the far hills | a | sets_road |
| HOME: the round farmhouse (round walls, dome roof, round windows glowing under the cloud, round door, round chimney pot) + its round gravel driveway | a | sets_road |
| THE WINDMILL (round tower + 4 round-tipped sails turning windmillAt) | a | sets_road |
| THE SUN DISC (sunDiscPt(): visible 0-236, 510-739) + THE CLOUD (cloudPt / cloudAt: covers the disc 236-252, off 492-510); the sky (both looks) | a | sets_road (+ looks sky) |
| all light: sun glows + halo, horizon haze, motes, THE HEADLIGHTS' glows + road pools (headlightsAt), the cloud shade ramp 238-258 + back 496-518; both looks | a | lightfx / lightfx_place / looks |
| round trees, round hay bales, bushes + flower clumps along the verges | b | props |
| THE ARROW ROCK (round boulder + a painted curved arrow shape, no words) | b | props |
| THE MAILBOX (round drum box on a fat barrel base, NO post / stick, no letters; boing + round red flag: mailboxAt) | b | props |
| "SAME ROAD", "SAME SPEED" (+ the drawn speedometer sticker), "WHOOSH!", "NOPE", "HOME!", "YOUR GUESS" (labelsAt, drawn icon stickers) | b | ov_labels.tsx |
| THE ZIP GLOW (driveSpeed.zip edge vignette), THE CLOUD-OVER HUSH (soft lilac edge vignette 236-270) | b | ov_fx.tsx |
| THE THOUGHT BUBBLE (round lobes + tail dots), THE BRAIN (round pink, a tiny round DRIVING CAP, short round arms, open four-lobe palms in the shrug; smug / puff / crank / brace / peek / shrug), THE GUESS-O-METER dial (round face, green QUICK? end, red LONG DRIVE end, fat rounded needle, the "QUICK?" + "LONG DRIVE" tags), THE TRIP MAP, THE CLOCK icon (outside the bubble, CLOCK_SCR) | b | ov_thought.tsx |
| THE COMMENT BUBBLE "NOTICED / THIS?" + the drawn round car icon (bubbleAt) + "TELL ME" + the round chevron disc (arrowAt) | b | ov_bubble.tsx |
| THE CAR (3D: round yellow tub body, rim, bonnet + tail, mudguards, 4 round wheels turning, 2 round headlights lit by headlightsAt, the fat round steering wheel on the dash (no column), red round seats; squash on the boings, lean in the turns; NO exhaust, aerial, gear stick, mirrors on stalks, plates, logos) | c | car.ts |
| BEAN (teal knit, cream cuffs, messy brown hair, red nose, dot eyes; driving: ONE fist on the wheel top + the other arm on the door; beam, happy, zip, look-up, curious, bored, brace squint, surprised, think, look-cam, sheepish; hair in the wind) | c | cast_tb_bean |
| PAL (coral shirt, curly black hair; the passenger seat; calm, look-up, DEADPAN through the meme, amused; chewing) + his ROUND wrapped SNACK in ONE fist at his shoulder side (palSnackAt: unwrap steps, one bite ON 534) | c | cast_tb_bean |
| round wheel dust puffs, the whoosh-by arc, soft speed arcs, the U-turn + zip dust swirls, the boing ring under the car (508 / 516), snack crumbs, sweat drops | c | fx (sweat in cast_tb_bean) |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox tb_sets)
Build THE COUNTRY ROAD (sets_road: a believable winding road through lush lavender rows + sunflower fields + rolling hills, HOME + its
driveway, the windmill, far hills in layers toward the west, THE SUN DISC big + soft and THE CLOUD readably drifting OVER it 236-252 (its
edge lit gold, then the disc hidden) and OFF 492-510) and the light (golden -> bright blue-violet cloud shade -> golden). Faces bright in both;
the watermark corner plain sky / soft hills. The car rides on y = 0: keep the road flat (and the driveway). Riding cameras show the world
flowing past: no seams, no grid edges, no pop-in. Check 0, 7, 40, 63, 99, 130, 160, 200, 236, 244, 252, 270, 330, 420, 480, 498, 508, 516,
560, 640, 700, 720, 738.

### b. INTERIOR / PROPS + overlays (sandbox tb_interior)
Build props.ts (round trees + bales, THE ARROW ROCK with its painted arrow, THE MAILBOX boing + flag; nothing on poles, nothing on the road)
and the overlays (six labels with drawn icons, the zip glow + cloud hush, THE THOUGHT BUBBLE + THE BRAIN + THE GUESS-O-METER + map + THE
CLOCK, THE BUBBLE + CHEVRON). Every overlay >= 6 % and SETTLED on its key word (the dial tags too); never over a face; the brain never wears
glasses, no scroll. Check 71, 99, 130, 169, 300, 323, 341, 364, 380, 440, 460, 480, 508, 520, 552, 566, 593, 640, 680, 690, 708.

### c. CAST + FX (sandbox tb_cast)
Build THE CAR (car.ts: tiny, round, bubbly, readable from front 3/4 + side + the high wide; squash ON 508 / 516; lean in the U-turns + the
zip) and BEAN + PAL (frame 0's beam + hair streaming; IT FLIES BY thrilled; both look up at the cloud; the meme faces: curious -> BORED ->
BRACE squint + grip -> SURPRISED pop at home -> thinking; PAL's deadpan unwrapping + the one bite + chewing; the sheepish grin into the lens)
and fx per fx.ts. Safety first: every hand pose + in-between at 0.4 (BEAN never two fists side by side; PAL's snack in ONE fist). Check 0, 7,
30, 50, 70, 105, 130, 169, 200, 244, 300, 350, 380, 410, 450, 485, 500, 508, 516, 534, 560, 600, 630, 690, 720, 738.

### Cam pass (lead, second wave)
Every key word on a still camera (riding = still), framed against the merged sets + car + cast. Known weak points: C1hook (the whoosh-by:
the car + face + sun below the hook band, no clipping through the camera), C2bend (both passes + the rock U-turn readable; the U-turn radius
is tight: LANE 0.9), C3ride (sun + cloud + both faces in ONE frame), C4meme (bubble + clock room above BEAN; the home visible far behind on
the outward leg), the C4 glide 470-500 over THE ZIP (the car peaks ~110 m/s in the zip: a cartoon blur, must still read), C4home (mailbox
in frame ON 508), C5ask (the house behind, not a wall of roof), the loop glide 700-739, CAP_Y. The steering wheel must never cover BEAN's
mouth / chin (STEER_C was lowered to y 0.9).

## AUDIO (sound agent; audio = /home/user/tripback-short/audio/mix.wav, muxed by out/runtripback.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/tongue-short/audio** (the .py files ONLY; NOT its wavs, mix.wav, stems, logs or __pycache__)
  into **/home/user/tripback-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)**, nothing
  voice-like. Birds = synthesized chirps only. No recognisable melody of any real song, jingle, film / TV / game cue (no famous road-trip
  song). **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 739, DUR 24.6333 s, N = 1182400 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1182400`
  and `abs(DUR - 739/30) < 1e-6`. **CUTS = [0, 63, 155, 284, 615, 739]** (all hard). Key cues off this brief, the beat grid and story.ts
  (BEAT, BLINKS, carAt, driveSpeed, whooshAt, sameAt, fliesAt, cloudAt, headlightsAt, dusk, thoughtAt, meterAt / RATCHETS, braceAt, brainAt,
  homeAt, mailboxAt, clockAt, shrugAt, palSnackAt / UNWRAPS, lookCamAt, bubbleAt, arrowAt, labelsAt). Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (23.60 s, mono, centred). **NOT any *_raw file.** The pause is in it ("by." ends 192, "Now" 235).

**Output and checks:**
- **mix.wav: exactly 1182400 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1182400), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a aac
  -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP; delete test.m4a after).

**THE SCORE (a FRESH sound: NOT Tongue's celesta, NOT Step's pizzicato tiptoe, NOT Lemon's bossa, NOT Eyetwitch's lo-fi Rhodes):**
- **Beat grid 121.79 BPM** (BEAT_P 14.78 frames, a light 2/4 two-step: 25 bars of 2). **Exactly 50 beats per loop: beat b at b x 23648
  samples** (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid.
- **An ORIGINAL sunny ROAD-TRIP groove:** a bright STRUMMED-GUITAR-like synth (plucked-string Karplus-style chords, a bouncy down-up strum on
  the off-beats), a BOUNCY round BASS (root-fifth two-step), soft HAND CLAPS on 2, a light shaker, and a lead line on a WHISTLE-like sine synth
  (or a HARMONICA-like reed synth: a buzzy pulse with a breathy filter; never voice-like). Major, open, carefree, never loud.
- **THE SIGNATURE "ARE WE THERE YET" MOTIF:** a LONG CLIMBING phrase that keeps rising and never resolves (whistle lead, stepwise up through
  the scale, ending on the 2nd or the 7th: unresolved) = THE WAY THERE; and its SHORT version that RESOLVES INSTANTLY to the tonic = THE WAY
  BACK. Long version: under "On the way there... guessed it would be quick" 284-358 (it climbs, then sags flat on "and it wasn't" 364);
  hinted (2 bars, unresolved) in the hook 0-63. Short version: lands ON "home" 508 (three quick notes up -> the tonic, with the mailbox boing),
  and a tiny resolved tag into THE LOOP.
- **0-155 GOLDEN** (the full groove; shot 2 = the same 2-bar phrase played twice for "same road / same speed": same notes, same tempo). **155-
  235 IT FLIES BY:** the groove brightens (an extra strum layer, the lead skipping) then thins for THE PAUSE 192-235. **235 "Now": THE TURN**
  (the cloud): the groove drops to bass + soft clapless strums under a cool pad (a gentle low-passed version) through 496.
- **284-399 THE WAY THERE:** the LONG unresolved motif over a plodding version (the strum slows to half-time feel, a sleepy bass). **399-498
  THE WAY BACK:** after the U-turn the groove picks up, the crank 437-463 = five ratchet clicks ON the RATCHETS frames climbing in pitch,
  THE BRACE 447-506 = a held tense string-pad swell + a muted strum ostinato (bracing for a long drive). **THE ZIP 480-508:** a fast rising
  zip (filter sweep + a strum glissando) that lands ON 508 = the SHORT resolved motif + the full golden groove back (the gold floods back
  496-518). **546-610:** clock ticks join the groove (exactly on the beat grid, the same pace before + after), THE SHRUG 588-608 = a sheepish
  two-note "dunno" lead.
- **615-700 the question groove** (golden, relaxed), **700-739 THE LOOP:** the engine revs as the car pulls out, building into frame 0's
  downbeat + whoosh.

**THE FRAME-0 HIT (channel standard):** a bright strum + whistle downbeat chord + a soft low thump + a fast stereo WHOOSH-BY of the car (a
doppler-swept filtered noise + engine purr passing left -> right, its peak ON 7), on stem_hit, the downbeat peaking in the first 40 ms. It is
ALSO the loop landing: 715-738 (the pull-out rev) builds into it.

**THE AMBIENCE (stem_amb):** a soft synthesized countryside: a light breeze through the fields (filtered noise, slow swells), sparse
SYNTHESIZED BIRD CHIRPS (short FM / sine chirps, panned, never voice-like), faint crickets after "Now" 235 under the cloud (very soft,
loop-safe), the windmill's soft creak (rare, low). Under every riding shot a quiet TYRE HUM + ENGINE PURR bed following driveSpeed (purr
pitch up with speed; idle purr when parked 516-700). Loop-safe at 0 / 739.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
the trip home always feels shorter, same road, same distance, same speed, it just flies by, now the weird part, your brain guessed it would
be quick, and it wasn't, it braces for a long drive, you're home before you know it, your clock never changed, your guess did, have you
noticed this, tell me below.

**Cuts and the loop:** gate at the hard cuts 63 / 155 / 284 / 615 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's
hit. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-63** | **THE FRAME-0 HIT** + the car's WHOOSH-BY (peak ON 7: engine purr + tyre hum doppler + a soft camera-kick whump); round dust patter; SHORTER punch on "shorter" 36 (a whistle sting + a clap); the glide 24-46 (a soft swell); engine purr + tyre hum bed riding; birds + breeze; HARD CUT 63 (gate) |
| **63-155** | THE SAME BEND (the high wide: the engine smaller, panned with the car): "SAME ROAD" pop 71 (a bright round "pop" + a strum chop); the rock U-turn 98-112 (tyres on gravel: a soft crunchy swish + a little skid squeak, round dust puffs); "SAME SPEED" pop 130 (pop + a speedometer "tick-tick" with the SAME pitch twice); HARD CUT 155 (gate) |
| **155-235** | IT FLIES BY: the engine purr up, tyre hum brighter, **whoosh-bys of passing trees** (short filtered-noise swishes, panned, on the beat); **"WHOOSH!" pop 169** (a big airy whoosh + pop); the pause 192-235 (the groove thins: just purr, breeze, birds) |
| **235-284** | **"Now" 235: THE CLOUD-OVER "FWOOP"** (a soft descending filter-swept glide 236-252 as the light cools) **+ THE HEADLIGHT CLICKS ON 241** (two quick round "click-clunk"s + a soft lamp hum); the birds thin out, faint crickets in; both look up (a questioning two-note whistle); HARD CUT 284 (gate) |
| **284-399** | **THE THOUGHT BUBBLE pops 288-296** (a round "bloop") + THE BRAIN pops 292-300 (a bouncy "boing"); the trip map unrolls 299-330 (a papery whirr); the needle swings to QUICK? 300-318 (a bright springy "twang") + the "QUICK?" tag pop 316; THE LONG MOTIF climbing 284-358; **"NOPE" pop 364** (a deflating "pfff" + the needle droop = a sagging slide-down "bwoww", the brain's cheek puff = a soft round "pomf"); PAL's **snack crinkles** ON each UNWRAPS frame (312, 352, 392: soft crinkly foil-paper noise bursts, small) |
| **399-480** | **THE U-TURN 399-423** (a swooping tyre swish + gravel crunch, the riding camera swinging round: a wide stereo pan); RETURN: the groove picks up; **THE CRANK 437-463: five METER RATCHET CLICKS ON 440 / 445 / 450 / 455 / 460** (crisp wooden-ratchet clicks rising in pitch) + "LONG DRIVE" tag pop 455-462; **THE BRACE 447-506: a tense BRACE SQUEEZE** (a tight rubbery squeak + a held string-pad swell, BEAN's grip creak on the wheel); snack crinkles 432, 472 |
| **480-531** | **THE ZIP 480-498: a fast ZIP AROUND THE BEND** (a rising whoosh + tyre squeal-ish swish, round dust); the driveway swing 498-516 (gravel spray: a bright crunchy scatter, panned round); the cloud drifts off 492-510 (an upward airy "fwip", the birds back); **ON "home" 508: THE MAILBOX BOING** (a springy metallic-ish "boinggg" with a damped wobble) + the flag "flip" + **"HOME!" pop 508** + the SHORT resolved motif; the brain's one-eye peek 507 (a tiny "blink" pip); the car settles 516 (a soft round squash "thunk") + headlights off (one "click"); PAL's snack crinkle 520 |
| **531-615** | **PAL's DEADPAN BITE ON 534** (one crisp soft bun-crunch, then a beat of stillness) + quiet chewing (tiny, sparse, loop-safe); **THE CLOCK pops 546-552** (a round pop) + **CLOCK TICKS** (soft wooden ticks every 8 frames on clockAt.tick, the SAME pace throughout) + the "no change" shake ON 566 (a tiny wobble rattle); THE SHRUG 588-608 (a sheepish two-note whistle) + **"YOUR GUESS" pop 593**; the bubble + clock out 604-610 (two soft reverse bloops); HARD CUT 615 (gate) |
| **615-700** | parked: idle purr + breeze + birds; BEAN turns to the lens 615-624 (a warm strum chord); **THE COMMENT BUBBLE POP 622-639** (a round "pop" + a tiny chime ON "noticed" 640); **"TELL ME" + the chevron ON 680** (a pop) + **the CHEVRON BLIPS from 682** (soft rising-falling blips on each hop, light); bubble + chevron out 705-710 (two soft reverse pops) |
| **700-739** | THE LOOP: the mailbox flag folds 700-712 (a soft "flip"); the engine REVS as the car pulls out of the driveway 700-739 (purr rising, gravel crunch to tarmac hum), the resolved motif tag, building straight into frame 0's hit + whoosh |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.tb.json | grep -v TS6133 | grep -E 'videos/tripback|tb_'
```

It must print nothing. tsconfig.tb.json includes src/videos/tripback and src/sandboxes/tb_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/tb_<name>/index.tsx COMP=TripbackShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/tripback/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook + the whoosh | 0 / 4 / 7 / 12 / 24 / 36 / 46 / 60 |
| THE SAME BEND | 64 / 71 / 90 / 99 / 105 / 112 / 130 / 150 |
| IT FLIES BY + THE CLOUD | 160 / 169 / 186 / 210 / 236 / 241 / 252 / 270 |
| THE GUESS-O-METER (out) | 290 / 300 / 323 / 341 / 364 / 380 / 399 / 410 |
| THE GUESS-O-METER (back + home) | 437 / 450 / 463 / 485 / 498 / 508 / 516 / 534 |
| the clock + the shrug | 552 / 566 / 593 / 605 |
| the ask | 624 / 640 / 680 / 690 / 708 |
| the loop | 715 / 725 / 735 / 738 |
