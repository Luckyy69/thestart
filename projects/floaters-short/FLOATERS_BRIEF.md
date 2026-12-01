# "Jelly Ghosts" (eye floaters + the blue-sky sparkles): build brief (shared by all agents)

Bean Stories short #26. Vertical cartoon science short, 35.5 s (TOTAL **1065 frames @ 30 fps** = `FLOATERS_FRAMES`; voice
34.46 s, last words "Hi, blood." 1010-1030 + a ~1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE:
insanely good AND FUNNY. This skeleton is a copy of "Catch This Yawn" (src/videos/yawn, brief
/home/user/lookmatch/YAWN_BRIEF.md, QA /home/user/lookmatch/YAWN_QA_A.md + YAWN_QA_B.md: **READ THE QA: every finding there is
a mistake you must not repeat**): same post chain, look/light system, captions, watermark, portals, RIDEs, BEAN (cast_bean.ts),
the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / lightfx_kit / cast_kit / cast_bean / cast_yawn / cast_folk /
fx_draw / fx_pop / fx_cards / body_kit / body_mat / body_tex / props_tex), headrush's red-cell guys (cast_cells.ts). Copy in
from src/videos/yawn, dizzy, headrush, onion, freeze (READ-ONLY) whatever else fits (yawn sets_room/sets_bus = how a set
lights itself; **freeze/sets.ts = a golden summer PARK with an analytic canopy shadow test + warm haze: the closest thing to
our hillside**; headrush/sets_sky.ts = painted clouds; onion/eyeroom.ts = a cartoon eye interior (cornea window); headrush
body_pool.ts = glossy liquid, lightfx_body.ts; headrush cast_cells.ts = the red-cell guys). House style: flat bean-head
characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines.
Family-friendly; every character GENERIC (no real-person likeness, no real logos, brands, eye-drop or optician brands, no
named products). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on
(common/Watermark.tsx, common/Captions.tsx, wired in Floaters.tsx; captions take a per-frame `y`, Floaters.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Those little squiggles floating in your vision? They're not on your eye. They're
   inside it."). It climbs to ONE twist: **the tiny sparkles you see zipping round a bright blue sky are your own WHITE BLOOD
   CELLS**. Button: "You're watching your own blood... from the inside. Hi, blood." BEAN waves at the sky; a tiny white-cell
   buddy swoops down and waves back.
2. CAMERA: few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides (**every glide >= 20
   frames, eased: NO whips**: yawn QA B #5) + 3 PORTALS through BEAN's eye (1 in 114-160, 2 out 374-404, 3 in 764-800) + ONE
   IRIS WIPE (the turn, 657) + ONE HARD CUT (838: the peak).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden-hour HILLSIDE (+ amber light pouring in through the pupil inside
   the eye) -> **THE TURN "Now the weird part" (659): the SAME hillside at clear BLUE NOON: a crisp high white sun, a deep
   saturated blue sky, short sharp shadows, cool clean shade: a different world at once** (revealed as the iris re-opens) ->
   inside the eye again: cool blue light -> the pop-art MEME light -> noon.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 838 to his SHOCKED meme face (fully on
   839) on "your WHITE BLOOD CELLS." (840-871)**. It must be HILARIOUS and must READ in one glance.

## Read first
- Script/facts: /home/user/floaters-short/SCRIPT.md; words: /home/user/floaters-short/voice/words.json (-> words.ts,
  generated: W = word starts (s), WE = ends, WF = start frames; repeats get suffixes: your..your7, those..those3,
  theyre/theyre2, eye..eye3, it..it3, of..of3, the..the5, and..and3, jelly/jelly2, tiny/tiny2, around/around2, youre/youre2,
  blood..blood3, inside/inside2, moves/moves2, you..you3, at/at2, in/in2, on/on2, when/when2).
- Timeline + contracts: **src/videos/floaters/story.ts** (header = both places' layout; SHOTS with every beat; BEAT = named
  frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, squigAt, gazeAt, partyAt, turnAt, sparkAt, eyeAt, GHOSTS/ghostAt,
  capAt/capPoint, irisAt, peakAt, endAt, buddyAt; contract points (below); CAMS / RIDE / PORTALS / PORTAL_SPANS). Key
  everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Floaters.tsx (captions + watermark + the meme flash at 839
  + fx_vision.tsx's `IrisWipe` (story irisAt) over the 3D layers, under the captions). Card near-cull: cards closer than 0.6 m
  (x their scale) to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera.
  **Card shadow rules (world.ts, yawn QA B #1/#18): "bean*" + "gpa*" cards never RECEIVE sun shadows (no seams on faces);
  "gh*" / "cell*" / "buddy*" cards never CAST them** (the ghosts' shadows on the retina are drawn by sets, projected from the
  pupil). Name your keys accordingly.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there** (yawn QA A #25). Captions
  centred per Floaters.tsx CAP_Y (first pass 0.78-0.88; the cam pass re-checks; every switch on a word gap). Keep faces, the
  squiggle, the party, the ghosts' shadow puppets, the capillary cells and the buddy OUT of the caption band. **Every fx card,
  bubble, burst and label sits fully INSIDE the frame at every frame it is on** (yawn QA A #7/#24, B #12: clipped or
  half-hidden words read as glitches: screen-facing words go depthTest off / high renderOrder). **Small labels: >= 5 % of
  the frame height or leave them out** (yawn QA B #13/#14). **No prop, steam, confetti or sparkle crosses a face** (yawn QA
  A #2/#10, B #22).
- Technique (READ-ONLY): yawn/* (the template), freeze/sets.ts (the park), headrush/* (sky, pool, cells), onion/eyeroom.ts.
  Quality bar: /home/user/yawn-short/catch_this_yawn_2k.mp4, /home/user/dizzy-short/the_room_spins_2k.mp4,
  /home/user/headrush-short/blood_falls_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 40 (the hook: BEAN + the squiggle on the placeholder hill),
  250 (inside the eye: the dome + ghosts), 840 (THE PEAK: BEAN's meme head on the noon hill). Placeholders everywhere (grey
  boxes, labelled blobs, plain squiggles) EXCEPT BEAN (yawn's seated drawing, faces per beat).

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| HILL | (0,0,0) | a grassy HILLSIDE CREST (shots 1, 3 golden hour; 4, 6 blue noon). BEAN sits on a picnic blanket: seat BEAN_L (0,0.03,0), head HEAD_L (0,0.86,0.02), facing +z; **his SCREEN-RIGHT eye EYEP_L (0.085,0.88,0.06), iris EYEP_D 0.1 = THE PORTAL FACE of all 3 portals**. GRANDPA in a striped deck chair GPA_L (0.95,0.32,-0.3) (screen-right, a little back). BLANKET_L (0.1,0,0.15) 1.7 x 1.4, BASKET_L (-0.62,0.03,0.25), BUDDY_L (0.12,1.42,0.1) (the buddy's landing point above his head). Ground = sets_layout `hillY(x,z)` (~0 on the crest z > -1.4; behind BEAN it rolls over and falls to the VALLEY floor y -38 by z ~ -150). HILLD: camera space z +0.3..+3.2, abs(x) < 1.6, y 0.2..1.6 EMPTY; the shade tree well off left (treeAt (-3.6,0,-1.8)). Cameras z 0.8..2.4 looking -z (the valley is every face's background) + low cameras looking UP over BEAN at the sky (C4sky, C6sky). |
| EYE | (2000,0,0) | INSIDE BEAN'S EYEBALL (shots 2 jelly, 5 eyenoon). Local origin = the PUPIL centre PUPIL_L (0,0,0): a round hole PUPIL_D 1.8 in the IRIS wall at z 0 (outside = +z; the iris front ring IRIS_D 4.6 = portals 1 + 3 IN face, painted with fx_eye `drawIrisFace`: it must match BEAN's eye card at the dissolve). The dome = the inner sphere EYE_C (0,0,-6.6), EYE_R 7.0, full of clear glowing gel. The RETINA = its back: a warm pink-orange "cinema screen": RETINA_L (0,0,-13.6) on the optical axis, the round projected PICTURE of the outside IMG_D 6.0 centred there (shot 2: the golden hill/sky; shot 5: the blue noon sky), the FOVEA bullseye FOVEA_D 0.9 at its centre (**portal 2 OUT face**), the optic disc OPTIC_L, vessels branching from it. The JELLY GHOSTS (GHOSTS: 5 kinds, homes z -6.4..-8.9, ghostAt) drift in the light beam; their SHADOWS fall on the picture. The CAPILLARY CAP_L (0,0.9,-13.24) along CAP_DIR +x, CAP_R 0.13, CAP_LEN 3.2 (`capPoint(s)`), 0.3 m in front of the retina just above the fovea. Camera corridor: the optical axis abs(xy) < 1.2 from z +4 to the retina (the portal dives) CLEAR. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-146 (portal 1 dissolve 140-152) | HILL | golden | BEAN sits on the picnic blanket on the golden hillside, a sandwich in hand, the valley glowing behind him. **"Those little squiggles (16) floating in your vision? (49)" (0-62)**: a translucent SQUIGGLE (squigAt: the hero ghost "squig", no face yet) drifts in and bobs in front of his face; he SWATS (30-40): it dodges UP; swats again (50-60): it ducks, he misses and BOPS HIS OWN FOREHEAD (bonk 58-70: stars, a camera nudge); the camera glides in (80-100) to his eye close-up: **"They're not on your eye." (81-112)**: he pulls his lower eyelid down with one finger and peers at it cross-eyed (hookAt.peer); the squiggle hovers, then slips aside (112) and fades; **"They're inside it." (121-147)**: PORTAL 1: eyes wide, still (hookAt.wide), the camera pushes INTO his screen-right eye (114-160; the crisp EYEPORT card on it) |
| 2 INSIDE | 146-388 (dissolve 140-152; portal 2 dissolve 382-394) | EYE | jelly | out of the dark pupil into the light: the camera flies on THROUGH the pupil hole (RIDE 160-192) into **THE JELLY CATHEDRAL: "Your eyeball is full of clear jelly." (166-220)**: a huge glowing dome of clear gel, the amber light beam from the pupil, the far retina screen glowing with the golden picture; **"jelly" (207): the whole dome JIGGLES** (eyeAt.wobble: shell, vessels, caustics, ghosts all wobble; camera kick); glide (222-246) to the JELLY GHOSTS: **"Tiny clumps of fibers (251) drift around in there..." (228-294)**: five cute squiggly fibre-clump characters (squig, knot, chain, wisp, loop) drifting lazily in the gel; on "there" (284) they notice us and wave; glide (296-320) behind them toward the retina: **"...and you're seeing their shadows on the back of your eye." (313-380)**: they hang in the beam like a cinema audience, their SHADOWS on the golden picture; on "shadows" (339) they discover them and strike SHADOW-PUPPET poses (a bunny, a heart, a monster, a bird, a star: eyeAt.puppet 340-372; the shadows must read as those shapes); **"eye" (370) still**; PORTAL 2 (bounce): push into the FOVEA bullseye (374-388) |
| 3 THE CHASE + OLDER | 388-657 (dissolve 382-394; IRIS wipe 642-674) | HILL | golden | the camera pulls back out of BEAN's eye (388-404) to his face close-up (C3face: his screen-right eye at frame centre, the squiggle to its right): **"Try to look at one, (396-423)"**: his eyes swing to the squiggle (gazeAt 400-410) and it SLIDES AWAY (squigAt: it rides his gaze through a damped spring: lag + overshoot, the gel sloshing like tea in a turned cup), he swings back the other way: it slides the other way; **"and it slides away." (432-465)**: the sneaky trick: he looks away whistling (436-450), DARTS back (452): it slides away again; he scowls (456-478); **"It moves when your eye moves." (481-523)**: his eyes roll round 1.5 times (486-522), the squiggle orbits after them, lagging; he ends cross-eyed + DIZZY (522-540: spiral eyes, stars). Glide (540-566) to the 2-shot with GRANDPA: **"And the older you get, (542-575)"**: grandpa squints at a SWARM of tiny squiggles round his face (partyAt.swarm), a lazy swat (552-570); **"the more jelly ghosts (583-612)"**: the swarm turns into a PARTY (party hats, a conga line round his head, a party horn, streamers, a disco twinkle); **"you collect." (613-633)**: they line up round him like a FAMILY PHOTO (photo 615-650), grandpa beams + tips his hat (flash "pop"), BEAN gapes; THE IRIS WIPE closes (642-656) |
| 4 THE TURN | 657-790 (the cut hides under the shut iris; portal 3 dissolve 784-796) | HILL | noon | the iris opens (659-674) on **THE TURN: "Now the weird part." (659-688)**: the same hillside at CLEAR BLUE NOON (crisp, bright, a different world): grandpa asleep in his chair under his hat ("zzz"); BEAN to camera, one intrigued raised brow (turnAt.brow); glide (690-714) low, looking UP past BEAN's up-turned face into the plain blue sky: **"Those tiny sparkles (722) zipping around (737)" (704-754)**: bright SPARKLES zip on squiggly paths (sparkAt); glide (736-758) to his up-turned face from above: **"when you stare (763) at a blue sky? (781)" (755-795)**: BEAN stares up, eyes wide (turnAt.wide); PORTAL 3 pushes into his eye (764-800) |
| 5 THE CAPILLARY | 790-838 (dissolve 784-796) | EYE | eyenoon | out of the pupil into the eye, now lit COOL BLUE; the camera dives straight down the optical axis (RIDE 800-820) to the retina and LANDS at THE CAPILLARY: **"Those are your... (817-838)"**: a glassy capillary on the retina, a traffic jam of red cells (headrush's red-cell guys, grumpy, single file), a fluffy WHITE CELL (bigger, white, a goofy determined grin) SQUEEZING through (capAt.white, squeeze), behind it a bright GAP where the blue light shines straight through onto the retina = A SPARKLE (it blooms) |
| 6 **PEAK** + BUTTON | 838-1065 (**HARD CUT in**) | HILL | peak -> noon (872-896) | **THE PEAK (839-871): BEAN's MEME face fully on 839 (one warm-white flash + a camera kick): "your WHITE (840) BLOOD (848) CELLS (856)": eyes BULGING enormous with tiny sparkles zipping INSIDE them (peakAt.shine), jaw dropped to his chest, hair standing straight up, the sandwich falling out of his hand (peakAt.drop)**; meme off 868-876 to a stunned stare; glide (876-900) low, looking up past him into the sky: **"You're watching your own blood... (891-933)"**: BEAN in AWE, the sparkles zipping (now we know what they are), he traces one with his finger (endAt.trace 906-940); glide (940-962) to the end framing: **"from the inside." (960-988)**: he taps beside his eye, then points up (endAt.point); **"Hi, blood." (1010-1030)**: BEAN waves shyly at the sky (endAt.wave 1006-1044); one sparkle SWOOPS down (buddyAt 1012-1026) to just above his head (BUDDY_L): the BUDDY, a tiny glowing white cell, WAVES BACK (1026-1050), a tiny heart, zips back up (1050-1060) leaving a sparkle trail; BEAN grins (1040-1065); grandpa snores on; hold to 1065 |

Transitions: 1->2 PORTAL 1 (push): the camera pushes INTO BEAN's screen-right eye (a crisp EYEPORT card over his drawn eye,
iris + pupil + catch-light); 12-frame dissolve at the same screen size into the EYE place's giant IRIS ring round the pupil
hole (the same drawing: fx_eye drawIrisFace), the push continues straight THROUGH the hole into the gel | 2->3 PORTAL 2
(bounce): push into the FOVEA bullseye on the retina (the centre of BEAN's view) -> dissolve -> pull BACK out of BEAN's eye on
the hill to his face | 3->4 THE IRIS WIPE (fx_vision IrisWipe: BEAN's own hazel iris closes over the frame like a pupil
constricting 642-656, shut 656-658: the hard cut happens there, opens 659-674 on the noon) | 4->5 PORTAL 3 (push, as 1) |
5->6 THE ONE HARD CUT (the capillary -> BEAN's meme face).

## Beat list (frame per key word; story.ts W / WF / BEAT)
those 0 | squiggles 16, floating 31 (swat 1: 30-40), vision 49 (swat 2: 50-60, bonk 58-70) | theyre 81, **not 89**, eye 103
(glide in 80-100, peer 84-112) | theyre2 121, **inside 129**, it 141 (portal 1 114-160, dissolve 140-152) | your3 166,
**eyeball 173** (ride through the pupil 160-192), full 188, clear 197, **jelly 207** (the JIGGLE) | tiny 228, clumps 238,
**fibers 251** (glide 222-246), drift 264, around 272, there 284 (wave) | and 313, youre 318, seeing 324 (glide 296-320),
**shadows 339** (puppets 340-372), back 356, **eye2 370** | portal 2 374-404 (dissolve 382-394) | try 396, **look 406**, one 415
(the first slide 408-424) | and2 432, it2 437, **slides 441**, away 452 (sneak 436-450, dart 452, scowl 456-478) | it3 481,
**moves 487**, eye3 505, **moves2 510** (the eye-roll 486-522; dizzy 522-540) | and3 542, **older 552** (glide 540-566,
swarm 544-566) | the3 583, more 588, jelly2 595, **ghosts 604** (party 583-) | you2 613, **collect 617** (photo 615-650) | iris
642-674 | **now 659 (THE TURN)**, weird 669, part 676 | those2 704, tiny2 713, **sparkles 722** (glide 690-714), zipping 737
| when2 755, **stare 763** (glide 736-758), blue 775, sky 781 | portal 3 764-800 (dissolve 784-796) | dive 800-820 | **those3
817**, are 829, your6 834 | **cut 838 (HARD CUT)** | **white 840, blood 848, cells 856 (PEAK: face on 839; off 868-876)** |
youre2 891, **watching 898** (glide 876-900), own 914, blood2 921 | **from 960**, the5 966, **inside2 970** (glide 940-962) |
**hi 1010**, **blood3 1017** (wave 1006-1044, the buddy 1012-1060) | TOTAL 1065.

## THE PEAK: frame 839
The hard cut is at **838** (BEAT.cut: two frames before "white" 840; "your" 834-838 ends on the capillary) and the MEME face is
FULLY on by **839** (BEAT.peakFace, one warm-white flash + a camera kick). Why here (and not the suggested 838-866 window's end):
(1) "white blood cells" IS the twist: the face lands on its first syllable and holds through "cells." (871), so the viewer
hears the reveal ON the face; (2) the capillary shot just before primes it: we have SEEN the white cell squeezing through the
red-cell jam and the sparkle it leaves, so the cut to BEAN's face is the "wait... WHAT?" moment the viewer is having too;
(3) it is the biggest jump of the film: the tiny, cool-blue, close-up world inside the eye -> his huge face in hot pop-art
light; (4) it sits at 79 %, leaving ~6 s for the warm button. Make it hilarious: eyes bulging (the card may need a bigger
canvas), tiny sparkles zipping round INSIDE his eyeballs, the jaw down to his chest, hair straight up, the sandwich
dropping. Never strobe: two-drawing jitter on frame pairs. The meme head sits clear of the caption band (captions 0.88 on
the blanket) and the watermark corner.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL`, `MIX_SAMPLES` (1704000), `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`, `Look`
  ("golden" | "jelly" | "noon" | "eyenoon" | "peak"), `Place` ("hill" | "eye"), `hookAt` (swat, swatN, bonk, peer, wide),
  `squigAt` (x, y, k, face, spin), `gazeAt` (gx, gy, dizzy, sneak, scowl), `partyAt` (swarm, swat, party, photo, gape),
  `PARTY_N`, `turnAt` (brow, up, wide, snooze), `sparkAt` (k, zip), `eyeAt` (wobble, puppet), `GhostKind`, `GHOSTS`,
  `ghostAt(id,t,i)` ({p, sc, wave, puppet, look}), `capAt` (flow, white, squeeze, gap), `capPoint(s)`, `irisAt(f)` ({shut}),
  `peakAt` (meme, buzz, drop, shine), `endAt` (up, trace, point, wave, grin), `buddyAt` (k, swoop, wave, off), `beat2`,
  `IRIS_PAL`; contract points HILL/EYE, BEAN_L, HEAD_L, EYEP_L/EYEP_D, GPA_L, BLANKET_L/BLANKET_W/BLANKET_D, BASKET_L, BUDDY_L,
  PUPIL_L/PUPIL_D/IRIS_D/PUPIL_K, EYE_C/EYE_R, RETINA_L, FOVEA_D, IMG_D, OPTIC_L, CAP_L/CAP_DIR/CAP_R/CAP_LEN; `CAMS`, `RIDE`,
  `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `HILLD`, `hillY(x,z)` (the ground: props + cast stand on it: build the ground to match it
  exactly), `EYED`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 5), `SunKey`, `SUN_BEARING`, `SUN_EL`,
  `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`.
- body.ts (b): `CAP_AT` (== capPoint(0)), `OPTIC_AT`, `class Body` (the drawn capillary centreline MUST be story capPoint).
- props.ts (b): `BLANKET_AT`, `BASKET_AT`, `CHAIR_AT`, `CHAIR_SEAT_Y`, `GPA_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "gpa"), `handAt`, `BEAN_SC`, `BEAN_AT`,
  `EYEPORT_AT` (== HILL + EYEP_L exactly), `beanAt`, `GPA_SC/GHOST_SC/SQUIG_SC/PARTY_SC/RBC_SC/WBC_SC/BUDDY_SC`, `GPA_AT`,
  `squigW(id,t)` (the squiggle's world centre), `partyPts(id,t)` (the party ghosts' world centres); cast_ghost.ts `GhostPose`,
  `GhostS`, `GHOST_C`, `drawGhost`, `drawGhostSil(g, kind, pose, size)` (sets builds the retina shadow atlas from it).
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `EYEPORT_C`, `eyeportK(id,f)`; fx_eye.ts `drawIrisFace(g, cx, cy, R, {hole, shine})`
  (THE shared eye picture: fx's EYEPORT card, cast's eye, sets' iris wall, the IrisWipe); fx_vision.tsx `IrisWipe({f, shut})`.

## Looks (looks.ts; first pass in place)
golden (the golden hillside: a honey low sun from the front-left, long shadows raking back-right toward the valley, a clear
blue shade, warm haze over the valley, the sun disc) -> jelly (inside the eye: amber light through the pupil, a warm glowing
gel, plum-blue shade) -> golden -> **noon (THE TURN, 657: clear blue noon, a crisp high white sun, deep saturated blue sky,
short sharp shadows, cool clean shade: the change must be felt the instant the iris opens)** -> eyenoon (inside, cool blue)
-> HARD CUT peak (pop-art MEME light) -> noon (872-896). SUN GROUPS (SUN_BEARING / SUN_EL): gold = golden (shots 1, 3; SUN_FROM
3:1); noon = noon = peak (4, 6; SUN_FROM 6:4); eye = jelly = eyenoon (2, 5; SUN_FROM 5:2; the light travels -z in through the
pupil). In the eye `actorShadow` is false (the ghost shadows are sets' projection).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/fl_<name>/videos/floaters/` (already created from the base;
merge base = /home/user/lookmatch/floaters_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT
edit story.ts / world.ts / Floaters.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally
from W / WE / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types:
code against the names; the lead merges. Do NOT touch src/videos/floaters (the lead's base), src/videos/yawn or any other
short (copy what you reuse INTO your sandbox under your own prefix), or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | fl_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_hill (placeholder), sets_eye (placeholder), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | fl_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex) |
| c CAST + FX | fl_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_yawn, cast_folk, cast_cells, cast_ghost (placeholder)), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_eye, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox fl_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: eyeAt (wobble, puppet), ghostAt / GHOSTS (the
shadows), capAt (the gap glow), sparkAt (the sky stays plain where they fly), turnAt (none). Technique: freeze/sets.ts (park
+ canopy shadows + haze), headrush sets_sky.ts (clouds), yawn sets_room / sets_bus (a set that lights itself, sets_kit
imat), dizzy sets_ear.ts (an organic cavern shell: bumpGrid), onion/eyeroom.ts.
- **THE HILLSIDE (sets_hill.ts; HILLD, hillY)**: the hero set: a lush, painted, storybook hillside crest at golden hour: thick
  grass with tufts + clover + wildflowers (daisies, buttercups) that catch the low sun and throw LONG shadows, a few
  dandelion clocks, a big round shade TREE off to the left (frames the wides; its shadow never lands on a face), a winding
  footpath, a stone wall or fence line running down the slope. **Behind BEAN the VALLEY** (every face shot's background:
  SHARP, painted, readable): patchwork fields, a river catching the sun, a tiny village (a church-like spire with NO real
  landmark, red roofs), rolling hills fading into blue far mountains, a few warm low clouds, the low sun near the horizon
  (left). The **noon version** of the same set (rig per look: SHORT shadows straight down-ish, crisp white light, the sky deep
  blue, the valley clear and bright) must read as a different world at a glance. The noon SKY shots (C4sky, C6sky: a low camera
  looking UP past BEAN toward -z) need a PLAIN bright blue sky in the upper 2/3 of the frame (clouds only low), so the sparkles
  read. Keep HILLD's camera space EMPTY (yawn QA B #6: nothing looms in the lens), the ground exactly hillY (props + cast stand
  on it), no tree or rock between a camera and a face. Grass near the blanket must not poke through the blanket / cards
  (<= 6 cm high within 1.2 m of BEAN + grandpa).
- **INSIDE THE EYE (sets_eye.ts; EYED)**: THE JELLY CATHEDRAL: the inside of a huge glossy sphere filled with clear gel: wet
  pink-white walls toward the front with soft gel strata (wavy translucent layers), a forest of faint fibre strands near the
  walls (they are what floaters are made of: keep them off the camera corridor), the IRIS wall at the front (inside: dark
  pigment with a glowing glassy LENS rim round the pupil hole: no lens geometry IN the hole), and the RETINA at the back: a
  curved CINEMA SCREEN (warm orange-pink with a fine cell texture, branching vessels painted + body's raised hero vessels,
  the optic disc), the round PICTURE of the outside projected on it (shot 2: the golden hill + sky as BEAN sees it, upright;
  shot 5: the blue noon sky, with a few sparkles), the FOVEA bullseye at its centre (portal 2 OUT face: crisp from 1.5 m at
  fov 52, a round golden glow + a ring: "the spot you look with", NO text), and **THE GHOSTS' SHADOWS on the picture**: the
  retina shader projects each ghost from the pupil (EYE + PUPIL_L) through ghostAt(id,t,i).p onto the screen, sampling a
  silhouette atlas built from cast_ghost `drawGhostSil(g, kind, pose, size)` (re-draw on pose change: "puppet" during
  eyeAt.puppet), soft-edged, dark plum (not black), magnified as real projection does. The whole dome jiggles with
  eyeAt.wobble (scale 1 + 0.03 * wobble about EYE_C). The FRONT (outside, z > 0): the iris ring face painted with fx_eye
  `drawIrisFace(g, cx, cy, R, { hole: true })` (THE same drawing as fx's EYEPORT card: portals 1 + 3 dissolve between them),
  the white sclera round it out to EYED.sclR, a glassy cornea glint; it must be crisp from 3.6 m at fov 44 (portal end
  framing). Nothing in the eye casts a sun shadow onto the interior (the world sun travels -z through the pupil).
- **LOOKS (looks.ts)**: tune all 5 per RULE 3 (first pass in the file). THE TURN (657-674: the iris opens straight into
  noon: a different world at once); "jelly" warm but faces readable; "eyenoon" cool; "peak" pop-art; the ramp 872-896.
- **LIGHTFX (lightfx.ts + lightfx_place.ts HillFx / EyeFx, all NOINK, transparent, depthWrite false)**: HILL golden: a warm
  low-sun haze glowing over the valley toward the sun, drifting pollen / dandelion-fluff motes in the light, grass-tip glints,
  a soft warm rim glow BEHIND BEAN's + grandpa's heads (never over a face); noon: crisp, minimal haze, a bright sky glow; the
  PEAK pop-art rim behind BEAN. EYE: the BEAM (a big soft cone from the pupil through the gel to the picture: amber in 2,
  cool blue in 5), gel CAUSTICS rippling on the walls (they jiggle on "jelly"), suspended motes + slow bubbles, the glow of the
  picture + fovea, a soft glow round each ghost, a gentle "projector shimmer" during the puppets (>= 4 frames per change, NEVER
  a strobe); shot 5: the white cell's bright GAP blooming like a star (capPoint(capAt.white - 0.16 - capAt.gap / 2)). Guard
  faces + ghost faces (cast headAt / ghostAt). Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox fl_interior)
Contract: see "Contract exports". Story state: capAt (none: the cells are cast), eyeAt (wobble). Technique: yawn body_pipe.ts
(glass tubes, Batch, glassMat), headrush body_pool.ts (glossy liquid), body_pipes.ts, yawn props_* (Batch, tmat).
- **THE CAPILLARY (body.ts; CAP_L, CAP_DIR, CAP_R, CAP_LEN, capPoint)**: the hero of shot 5 (C5cap: camera 0.75 m away, fov
  44): a glassy pink-red tube on the capPoint line, inner radius CAP_R, wall ~2 cm, wet highlights + ink contour lines on its
  silhouette, a faint warm inner glow; it joins bigger vessels (branch stubs) at both ends, which run off behind the picture's
  rim. The cells (cast) ride INSIDE it: the near wall must be clear-glossy (a light sheen, never a milky veil over a cell's
  face; no z-fighting with the cell cards: cards sit on the axis, the tube wall is >= CAP_R away). It must READ in one glance.
- **THE RETINA VESSELS + OPTIC DISC (body.ts)**: raised red arteries + darker veins branching from the OPTIC disc (story
  OPTIC_L: a pale glowing round plug) across the screen, thinning toward the centre, NEVER across the fovea bullseye or the
  middle of the projected picture (abs(xy) < 2.2 round RETINA_L stays clear: the shadow puppets play there); they wobble with
  eyeAt.wobble (as the shell). Instanced / merged; ink contours via the world ink pass.
- **THE PICNIC (props.ts)**: a chunky red-and-white checked BLANKET (BLANKET_AT, BLANKET_W x BLANKET_D: soft folds, a flipped
  corner; top ~0.03 so BEAN's seat line sits on it), a wicker BASKET with the lid open (a baguette, apples, a lemonade bottle
  with NO label text), a tartan thermos + two tin cups, GRANDPA's striped DECK CHAIR (CHAIR_AT, sling seat at CHAIR_SEAT_Y 0.32,
  wooden frame, the front bar LOW so his belly + legs read; keep its back below his head), a little transistor radio. Generic,
  no logos. Nothing in the camera space (HILLD) or between a camera and a face; everything stands on hillY.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox fl_cast)
Contract: see "Contract exports". All new drawings in yawn/dizzy/headrush style (technique: yawn cast_bean.ts + cast_kit
(faces), cast_folk.ts (a generic folk figure: GRANDPA), headrush cast_cells.ts (the red cells), fx_cards.ts, bridge/toon.ts
Pen). Expressions land 0-3 frames before their word. One feeling per line.
- **BEAN** (cast_bean.ts; striped tee, joggers, the green headset round his neck): **SITTING ON THE GROUND** on the blanket
  (seat line == BEAN_AT, legs stretched out toward the camera, knees a little up, sneakers toward us: a new "ground" pose:
  never legs through the ground or the blanket: yawn QA A #25), a sandwich in one hand (shots 1, 3, 6 until it drops at the
  peak). **His screen-right eye: iris centre EXACTLY at EYEPORT_AT (story EYEP_L), EYEP_D across, drawn with fx_eye
  drawIrisFace colours, whenever a portal is near (PORTAL_SPANS: 100-160, 382-410, 756-800): no head tilt or shift moves it
  there** (the stare-up head tilt in shot 4 is drawn so that eye stays put). Poses: shot 1 curious at the squiggle, the two
  SWATS (a big arm sweep across in front of his face: never covering his eyes at the bonk), the BONK (palm on forehead, a
  wince, little stars), the PEER (a finger pulls the lower eyelid down, cross-eyed), eyes wide + still for the push; shot 3
  the CHASE: his pupils follow story gazeAt exactly (gx, gy: big readable eye moves), the sneaky whistle look-away, the dart,
  the scowl, the eye-roll, DIZZY (spiral eyes) 522-540, then gaping at grandpa's party; shot 4 the intrigued brow at camera,
  head tilted back staring up, eyes wide; **THE PEAK (839-871): the MEME** (see THE PEAK); shot 6: stunned -> AWE (looking up,
  mouth a small "o"), tracing a sparkle with a finger, tapping beside his eye + pointing up, the shy WAVE (his window-side arm,
  never over his face), the big GRIN.
- **GRANDPA BEAN** (cast_folk.ts kit or a new cast_gpa.ts; a generic old bean: round glasses, a white walrus moustache, a
  straw sun hat, a cardigan over a short-sleeve shirt, shorts, socks + sandals; in his deck chair (GPA_AT), turned a little
  toward BEAN): shot 3: squinting at the swarm, a lazy swat, then delighted by the party, beaming for the "family photo" +
  tipping his hat on "collect"; shots 4 + 6: ASLEEP under his hat tipped over his face ("zzz", a gentle snore bob). Warm, funny,
  never mocked.
- **THE JELLY GHOSTS** (cast_ghost.ts: drawGhost + drawGhostSil; see its header): five cute squiggly fibre-clump characters,
  pale glassy blue-white with a soft inner glow + ink outlines + big shiny eyes; ~0.9 m in the eye (ghostAt, GHOST_SC). Poses:
  drift, wave (284), "watch" (318-: turned toward the screen, a 3/4 back view so the cinema-audience gag reads), PUPPET (340-372:
  each makes its shadow puppet: squig a bunny, knot a heart, chain a monster, wisp a bird, loop a star; the SILHOUETTE
  (drawGhostSil) must read as that shape on the retina). The hook/chase SQUIG (squigW, SQUIG_SC, squigAt.k fade): in the hook a
  plain translucent squiggle (face 0: no face yet, it reads as a real floater); in the chase its cheeky face (it smirks as it
  slides, waggles at the sneak, dances the orbit). The PARTY round grandpa (partyPts, PARTY_SC, PARTY_N 7): party hats, a conga
  line, a horn, one with a disco sparkle; the family-photo line-up on "collect". At phone size each must read (>= 7 % of the
  frame width in C3face / C3gpa).
- **THE CELLS** (cast_cells.ts from headrush + new): the RED CELLS in the capillary (RBC_SC): a single-file traffic jam, grumpy
  commuters (arms folded, one honking an imaginary horn, one tapping a watch: no real watch brand), squished against each
  other; the WHITE CELL (WBC_SC): a fluffy, lumpy white blob, bigger, a determined goofy grin, SQUEEZING through (capAt.squeeze:
  squash + stretch), the red cells grumbling as it passes; behind it the bright GAP (keep that stretch of the tube EMPTY: capAt.gap).
  All INSIDE the tube (cards on the capPoint axis, centred: never poking through the tube wall). THE BUDDY (BUDDY_SC): the same
  white cell, tiny + glowing, swooping down from the sky to BUDDY_L above BEAN's head, waving back (buddyAt), a tiny heart.
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): see the fx.ts header for the full list.
  Musts: **the EYEPORT card** (eyeportK: on 8 frames before each push, crisp at 2048 as the camera reaches ~0.08 m: the SAME
  picture as sets' iris wall (fx_eye drawIrisFace)); the SPARKLES (sparkAt: must READ at phone size: bright white-blue dots
  >= 1.2 % of the frame width with short comet tails on squiggly paths, ~0.5-1 s lives, fade in/out; NEVER on a face; in the
  noon sky shots C4sky / C6sky / C6end); swat whooshes, bonk stars, slide speed lines, dizzy stars, party confetti (never on a
  face), the photo flash pop on "collect", "zzz" off grandpa, the meme's pop-art ring BEHIND BEAN's head, the sandwich's motion
  lines, the finger-trace + buddy sparkle trails, the buddy's heart. **fx_vision.tsx** (Floaters.tsx draws it): `IrisWipe`
  (BEAN's hazel iris closing over the frame like a pupil constricting, 642-656, fully shut 656-658, opening 659-674 on the
  noon; the same fibres as drawIrisFace; it must read as an EYE closing + opening). Two-drawing alternations on frame pairs,
  never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal push / iris / hard cut
  (except the EYEPORT face + the iris itself).

**cam (lead, second wave, not a build agent):** story.ts CAMS / RIDE / PORTALS + Floaters.tsx CAP_Y, after the merge (the
portal framings + fovs, the dives through the pupil, the sky shots' angle for the sparkles, the grandpa 2-shot, the chase
framing (the squiggle's travel stays in frame), the meme framing).

## AUDIO (sound agent; audio = /home/user/floaters-short/audio/mix.wav, muxed by out/runfloaters.sh with -shortest)
Copy the synth pipeline from **/home/user/yawn-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis
only, no samples, no downloads, no voice cloning) into /home/user/floaters-short/audio/, retarget build.py (FPS 30, **TOTAL
1065, DUR 35.5 s, N = 1704000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav, words ../voice/words.json), and
write **mix.wav: exactly 1704000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice, stem_music,
stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave (frames == 1704000).
The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word
(squiggles, not, inside, eyeball, jelly, fibers, shadows, eye, look, slides, moves, older, ghosts, collect, now, sparkles,
stare, white, blood, cells, watching, inside, hi, blood). Sound world: the GHOSTS are soft, squishy, gloopy (wet "blorp"s,
rubber-band "boing"s, little giggly squeaks); the eye interior is a big soft cathedral of gel (a warm, wet, reverberant
hum, slow bubble "gloops"); sparkles are tiny crystalline "tink"s with a fast pitch-swoop.
Music map: A HOOK (0-146) a lazy, cheeky summer-afternoon tune (ukulele-ish plucks + celesta + soft brushed snare, birdsong
bed), comic stings on the swats | B INSIDE (146-388) the tune goes underwater-wobbly: a glassy pad, a slow wobbling bass,
celesta + vibes, a soft choir "aah" swell on the reveal; jelly "boings" | C CHASE (388-540) a sneaky pizzicato chase
figure that keeps getting yanked away (a slide-whistle on every slide), a woozy wobble on the eye-roll | D OLDER (540-657) a
warm, jolly old-timey party (a little oom-pah tuba + party horns + a kazoo-ish lead), a camera "click-pop" on "collect" | E
TURN (657-790) the iris "shff-click" closes on silence, opens on a bright, crisp, airy noon: a shimmering synth arp + high
bells, a curious "hmm?" motif under "Now the weird part", glittering for the sparkles | F CAPILLARY (790-838) a dive
whoosh, then a busy little traffic-jam figure (honky, grumpy low brass + a squeezing "eeeerk") | HARD CUT 838: everything
cuts dead -> the PEAK sting | G BUTTON (872-1065) a gentle, wondrous lullaby-ish theme (celesta + soft strings + the sparkle
tinks woven in), a sweet "aww" chord on "Hi, blood.", the buddy's tiny squeaky "hi!" + a heart "plink"; a last soft chord,
out by 1065 (no tail past 35.5 s).

| frame | cue |
|---|---|
| 0-146 | birdsong + a soft summer breeze in the grass bed (also 388-657; a brighter noon version 657-790, 838-1065: crickets/cicadas, a skylark) |
| 0-30 | the squiggle drifting in: a tiny wobbly "wooo" (a soft sine with vibrato, very quiet) |
| 30-40 / 50-60 | the SWATS: two quick air whooshes, a rubbery "boing" dodge (36) + a "bloop" duck (56) |
| 58-70 | the BONK: a hollow comic "bonk" + a little two-note "tweet-tweet" stars loop (soft) |
| 80-100 | the glide in: a soft whoosh |
| 84-112 | the PEER: a tiny rubbery eyelid "squeak" |
| **114-160** | PORTAL 1: a deep rising whoosh INTO the eye, then a wet, muffled "plunge" (152) as we pass through the pupil; the outdoor bed filters away, the gel ambience rises |
| 146-388 | the EYE ambience: a big soft reverberant gel hum, slow wet bubble "gloops", a faint heartbeat-like pulse |
| 160-192 | the fly-through: a smooth airy whoosh with a choir "aah" swell landing on the reveal (192) |
| **207** | "jelly": the whole dome JIGGLES: a big rubbery "BOING-oing-oing" wobble (decaying, 3 Hz), cutlery-free |
| 228-294 | the ghosts drifting: soft squishy "blorp"s per ghost (panned to their screen x), a giggle on the wave (284) |
| 296-320 | the glide behind them: a soft whoosh, a cinema "projector whirr" fades in under the screen |
| **339-372** | "shadows": the puppets: five little comic "pop"s (one per puppet), a tiny "rawr" for the monster, a bird "tweet", a heart "plink" |
| **374-404** | PORTAL 2: a whoosh in, a soft "pop" out (388), the outdoor bed returns |
| **406-424** | "look": a slide-whistle UP as the squiggle slides away; back the other way: a slide-whistle DOWN (424-432) |
| 436-450 | the sneak: BEAN's innocent two-note whistle |
| **452-465** | the dart: a quick "zip!" + the squiggle's slide-whistle away + a smug little squeak |
| 456-478 | the scowl: a low "hmph" tuba note |
| **486-522** | "moves": the eye-roll: a circling woozy synth wobble + a sloshy liquid swirl (tea in a cup) |
| 522-540 | dizzy: a cuckoo-clock-ish "cuckoo" twinkle, tiny bird tweets |
| 540-566 | the glide to grandpa: a soft whoosh |
| 544-575 | "older": a buzzing swarm of tiny squeaks, grandpa's lazy swat "fwip" (556), an old-man "hmm-hm" chuckle |
| **583-633** | the PARTY: party horns (two "pfweee"s), a little conga beat, tiny cheering squeaks; **617 "collect": a camera "click-POP" flash + an "aww" chord** |
| **642-674** | the IRIS WIPE: a mechanical-organic "shff-shff-CLICK" closing (642-656), one beat of near silence (656-658), a bright "shing" opening (659) on the noon |
| 659-690 | "Now the weird part": a curious plucked "hmm?" motif (a raised-eyebrow two-note) |
| 690-714 | the glide up to the sky: an airy rising shimmer |
| **704-760** | the SPARKLES: tiny crystalline "tink"s with fast pitch-swoops, panned with the sparkles on screen (never under a key word at full level) |
| 736-758 | the glide to his face: a soft whoosh |
| **764-800** | PORTAL 3: the whoosh INTO the eye, a wet plunge (790) |
| 800-820 | the DIVE: a fast descending whoosh (a doppler swoop), landing with a soft "thup" (820) |
| **817-838** | the CAPILLARY: a busy, wet, rhythmic pulse (a heartbeat-ish "lub" under it), grumpy red-cell mutters + a tiny honk, the white cell's squeezing rubbery "eeeerk-pop" (the gap), a bright sparkle "tink" when the gap passes the light |
| **838** | THE HARD CUT: everything cuts dead -> |
| **839-871** | THE PEAK: a huge comic sting (a pop-art brass "BWAAAM!" + an orchestra hit + a cymbal swell, then a cartoon "eyes-bulging" boing-stretch), the sandwich falling (a slide-whistle down + a soft "flump" ~858); keep "white blood cells" fully clear: the sting sits UNDER the words (-9 dB under the voice) and blooms in the gaps |
| 872-900 | the stunned settle: a gentle descending harp gliss into the button theme |
| 900-960 | the awe: the button theme (celesta + soft strings), sparkle tinks woven in; the finger trace (906-940): a little rising "twinkle" |
| 962-990 | "from the inside": a soft "tap-tap" (beside his eye), a tiny upward "bloop" as he points |
| **1006-1060** | "Hi, blood.": BEAN's wave (a soft "fwip-fwip"), the BUDDY swoops down (1012-1026: a descending sparkle glissando), waves back with a tiny squeaky "hi!" (~1032, AFTER "blood." ends 1030) + a heart "plink" (1040), zips away (1050-1060: a rising sparkle zip) |
| 1040-1065 | the grin: the last warm chord + grandpa's soft snore, out by 1065 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the squiggle fades in/out with squigAt.k; the party
  ghosts scale in with partyAt.swarm; the buddy scales in; colours blend, never switch).
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the EYEPORT pushes are
  the lead's exceptions). The portal dives pass along the optical axis through the pupil hole (abs(xy) < 1.2): nothing there. In
  the eye, ghosts stay >= 2.1 m off the axis in shot 5.
- **Props, cords, effects sane** (yawn QA A #1/#10, B #8/#9): nothing crosses a face (the swatting arm passes BELOW his eyes,
  the wave uses the window-side arm, confetti + sparkles + puppet glows avoid faces); held props are drawn IN the hand (the
  sandwich); no limb cut by a canvas edge (pad every card that bends, stretches or swats: yawn QA A #6, B #2); no prop reads
  as something rude; no floating detached parts (yawn QA B #11).
- **The key action must READ at phone size** (yawn QA A #3/#12/#15): the squiggle's slide, grandpa's party, the shadow
  puppets, the white cell squeezing through, the sparkles, the meme, the buddy's wave.
- **Characters fully in frame on the key words** (yawn QA B #7): BEAN's whole face on look / slides / moves; grandpa's face +
  the party on ghosts / collect; the meme head on white / blood / cells; BEAN + the buddy on "Hi, blood."
- **No sun-shadow seams on faces** (yawn QA B #1/#18): handled in world.ts for "bean*" / "gpa*" keys; sets: no shadow-casting
  geometry near the faces anyway (the tree is far left).
- **Poses ease** (yawn QA A #25, B #16): no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces; side-by-side cards >= 3 cm apart in z. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (grass, flowers, vessels, bubbles, motes, sparkles), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/fl_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/fl_<name>/index.tsx COMP=FloatersShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/floaters/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 4, 20, 36, 56, 64, 90, 104, 120, 136, 144 | inside 150, 166, 180, 196, 210, 216, 240, 260, 286, 310, 330,
  345, 360, 372, 380, 386 | chase 392, 404, 412, 424, 440, 452, 466, 490, 505, 520, 530 | older 545, 560, 575, 595, 610, 620, 640,
  650 | iris 654, 657, 662, 672 | turn 680, 700, 716, 730, 748, 760, 770, 785 | capillary 792, 800, 810, 818, 828, 836 | peak
  839, 842, 850, 862, 872, 880 | button 900, 920, 945, 965, 980, 1000, 1012, 1020, 1032, 1046, 1056, 1064.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
