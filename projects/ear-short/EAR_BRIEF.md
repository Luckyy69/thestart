# "Secret Tunnel" (why your ears pop on planes): build brief (shared by all agents)

Bean Stories short #19. Vertical cartoon science short, 36.5 s (TOTAL **1096 frames @ 30 fps** = voice 35.53 s + ~1 s
button), final render 2K (1440x2560). The bar is "Bubble Pop" (src/videos/knuckle, just finished: this skeleton copies
its architecture 1:1) and "Live Wire" (src/videos/funny). Make it insanely good AND FUNNY. House style: flat bean-head
characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines.
Family-friendly (the "pus" is a comic green splat, never gross). ZERO glitches (renders unattended). **Backgrounds
SHARP, not blurry.** Watermark + captions on (same systems as knuckle: common/Watermark.tsx, common/Captions.tsx, already
wired in Ear.tsx; captions take a per-frame `y`, Ear.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Your ears pop on planes because there's a secret tunnel inside your head.").
   It climbs to ONE twist: the pinch-your-nose-and-blow trick is named after an Italian doctor from 1704... who invented
   it to blow PUS out of people's ears. Deadpan button: "Enjoy your flight." (BEAN looks down at his green pudding.)
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous moves + portal
   transitions. Exactly ONE hard cut (the peak, shot 3, "pop.").
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns (golden cabin -> the warm ear
   room that cools on the climb, goes tense pink on the bulge, cyan on the rush -> THE TURN "Now the weird part": 1704
   Bologna at DUSK, a crimson oculus + candles -> one candle for the reveal -> the cabin at sunset).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak (shot 3, "pop.").

## Read first
- Script/facts: /home/user/ear-short/SCRIPT.md; words: /home/user/ear-short/voice/words.json (-> words.ts, generated:
  W = word starts (s), WF = word frames; repeats get suffixes: your..your8, the..the6, air/air2/air3, eardrum2, tunnel2,
  pop2, blow2, out2, ears2, its2, it2, from2, to2, of2, you2, a2; "seventeen-oh-four" -> seventeenohfour).
- Timeline + contracts: **src/videos/ear/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, earAt, airAt (AIR_N / AIR_LOW), peakAt,
  balAt, bolAt, endAt; EAR_L, XRAY_D, DRUM_L, DOOR_L, OCULUS_L, SPLAT_L, PUDDING_L; CAMS / RIDE / PORTALS). Key everything
  off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Ear, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then
  draws `castAt()` character cards + `fxAt()` effect cards. Composition = Ear.tsx (captions + watermark + peak flash).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred at y ~1345 (band ~1270-1420; the
  peak 654-680 moves them to y ~1536). Keep faces, the map / altimeter / sign / date-stone text and key gags out of both.
- Technique (READ-ONLY): **knuckle/*** (closest sibling: sets_kit.ts + sets_tex.ts = rooms with their own light rig +
  painted textures; joint.ts/joint_kit.ts/joint_spa.ts = a giant organic interior dressed as a cosy place; cast_bean.ts /
  cast_doc.ts / cast_folk.ts / cast_kit.ts = BEAN incl. the meme face, a doctor who ages, folk; fx.ts/fx_draw.ts =
  bursts, thought panel, magnifier lens; props.ts/props_tex.ts = gauge, timer dial, calendar on ONE canvas; lightfx.ts /
  lightfx_kit.ts = window shafts, blind stripes, motes, spotlight), funny/* (arm_town.ts = a little town in an organic
  interior), growl/* (belly), freeze/* (peak = hard cut to the meme face), bridge/* (library). Quality bar: knuckle
  stills in /home/user/remotion-demo/out/kn/ and funny in out/fn/.
- Smoke stills of this skeleton: /home/user/remotion-demo/out/ear/sk_60.jpg (hook push-in + the x-ray cutaway),
  sk_500.jpg (the ear diorama, drum bulged).

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| PLANE | (0,0,0) | a small airliner CABIN at GOLDEN HOUR. Floor y 0; NOSE = +z (passengers face +z; cameras look AFT, -z). 2+2 seats: centres x -1.05 / -0.55 / +0.55 / +1.05, aisle x -0.25..+0.25, wall inner faces x -/+1.5 with an OVAL WINDOW per row (centre y 1.05, z row+0.22). BEAN's row = ROW 1 (front row, z 0; cushion y 0.45, seat-back top y 1.15 at z -0.32); rows aft at z -0.85 ... -5.1. NO row in front: extra legroom z 0.4..2.3 = THE CAMERA SPACE (keep empty); bulkhead + galley curtain at z 2.4. BEAN in the LEFT WINDOW seat, soles (-1.05,0,0), card yaw FIXED 0; his LEFT ear (screen right) at EAR_L (-0.92,0.98,0.04). Low sun through the LEFT windows. Shot 6: armrest TRAY (top y 0.66 at (-1.0,_,0.42)), green PUDDING top at PUDDING_L (-1.0,0.73,0.42); the ATTENDANT at (-0.2,0,0.55), trolley behind her at (0,0,-1.1). |
| EAR | (1000,0,0) | inside BEAN's ear: a VERTICAL CUTAWAY DIORAMA, open front (cut face z +1.2). Top: the EAR CANAL ("outside", y 2.6..4.6) running up-left to the glowing outer-ear OPENING (-2.4,4.2,-0.6). Middle: the EARDRUM, a horizontal round DRUM SKIN (centre DRUM_L (0,2.6,-0.35), r 1.05) = the room's ceiling skylight; it domes UP into the canal (drumBulge, up to 0.55). Below: the MIDDLE-EAR ROOM (floor y 0, x -2..+2, back wall front face z -1.78, ceiling 2.6). Back wall: YOU ARE HERE map (-1.05,1.35), ALTIMETER (0.05,1.72), TUNNEL MOUTH DOOR_L (1.05,0.62,-1.78) r 0.45 with its porthole sign above (1.05,1.24); the GUARD at (1.72,0,-1.35). Behind the mouth the TUBE slide runs back + down (TUBE_PATH, r 0.42). Molecules: IN_BOX (room) / OUT_BOX (canal). |
| BOLOGNA | (2000,0,0) | 1704: a candle-lit baroque ANATOMY ROOM at DUSK. Stone floor y 0, x -3.2..+3.2, z -3.0..+3.4, ceiling ~4.2. Back wall front face z -2.95: the round OCULUS OCULUS_L (0,2.1,-2.95) r 0.5 full of a low crimson sun; DATE STONE "MDCCIV" above it (0,2.95). DOCTOR (powdered wig) stands at (-0.5,0,-1.3) -> steps to (-0.15,0,-1.25); PATIENT on a stool at (0.35,0,-1.1), sore ear (0.22,1.15,-1.08); open BOOK on a reading stand centre-front (top ~y 0.87, z -0.15); the SPLAT lands at SPLAT_L (0.08,0.875,-0.15). CANDLES (sets). |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-118 | PLANE | cabin | golden-hour cabin, the plane CLIMBING (window views sink, a cup slides); "Your ears pop on planes" (0-37): BEAN winces, hand clamped on his ear (wince); "because there's a secret tunnel" (39-73): on "secret" (56) his eyes slide sideways, sly; the round X-RAY CUTAWAY opens on the side of his head (58), a dotted SECRET TUNNEL lights from his ear down to his throat (66-90); "inside your head" (75-99) curious; DIVE (push 90-142) into the cutaway |
| 2 EAR | 118-654 (dissolve 111-125) | EAR | ear -> climb (268-298) -> bulge (446-480) -> rush (578-598) | portal: we end up under the glowing drum skylight, looking UP: "ear" (142); tilt down + drift to the YOU ARE HERE map: the route traces down to THROAT (151-170) "throat" (170); glide to the tunnel mouth: "Normally, it's squeezed shut" (206-252): the GUARD hugs the puckered mouth tighter on "squeezed" (228), the sign flips CLOSED on "shut" (239); glide to the ALTIMETER: "But as the plane climbs" (268-306) needle + counter spin up (to 8000 ft by 500), the room tilts a little; up to the canal: "the air outside gets thinner" (310-355) outside molecules drift off toward the opening waving "bye!", the few left shiver; down to the room: "while the air behind your eardrum stays put" (362-428) the crowd plants itself, arms crossed, protest sign on "put" (416); pull back wide: "So your eardrum bulges out like a balloon" (444-507) the drum DOMES up, molecules pressed to its underside, BOING on "balloon" (492); glide to the guard + mouth: "Then you yawn" (527) a giant YAAAWN rumbles up the tunnel, the guard catches it, yawns + stretches, lets go; "or swallow" (548) GULP: the room bounces; "the tunnel snaps open" (575-606) SNAP (584): the mouth springs into a round string-lit slide; "air rushes through..." (612-646) the crowd streams in "WHEEE", the drum relaxes; RIDE: the camera follows them in + down the slide (606-654) |
| 3 **PEAK** | 654-680 (**HARD CUT in**, flash 654) | PLANE | peak | **"pop." (658)**: BEAN's MEME face, a cork shooting out of his ear, POP! letters, pressure rings |
| 4 BALANCED | 680-720 (dissolve 676-684) | EAR | balanced | "Balanced." (686-704): the drum flat + calm, the spirit level on the hoop centres, a few molecules above + below wave at each other; PORTAL: push INTO the open tunnel mouth (698-742) |
| 5 BOLOGNA | 720-1020 (dissolve 712-728) | BOLOGNA | bologna -> reveal (946-972) | pull out of the crimson OCULUS (the light at the end of the tunnel): "Now the weird part" (727-755) = THE TURN; "That trick where you pinch your nose and blow?" (775-834): the DOCTOR turns to us (771), pinches his nose (798), BLOWS (822): cheeks balloon, face red, the powdered WIG pops up in a puff of powder; "It's named after an Italian doctor" (850-899): wig flops back on crooked (850), a proud bow (857); "from seventeen-oh-four" (900-939): the MDCCIV date stone glints + a paper note "= 1704" drops in under it (907); "He invented it..." (949-973): eureka finger, the room drops to ONE candle (reveal); "to blow pus out of people's ears" (978-1025): he pinches the PATIENT's nose (978), the patient puffs (983), a comic green blob SHOOTS out of his ear (990, SPLORT), arcs over the doctor (who ducks) and SPLATS on the open book (999); the patient: bliss; the doctor: deadpan at the page; PORTAL: push down into the splat (1002-1036) |
| 6 BUTTON | 1020-1096 (dissolve 1012-1028) | PLANE | dusk | pull up out of BEAN's green PUDDING (round green into round green); the ATTENDANT leans in, professional smile: "Enjoy your flight." (1035-1060); BEAN, deadpan, looks down at his pudding (1064), slides it away with one finger (1078); hold to 1096 |

Transitions: 1->2 PORTAL 0: push into the round x-ray cutaway on his head, 14-frame dissolve, we are UNDER the eardrum
looking up at it (the portal maps the vertical cutaway onto the horizontal drum with a face basis), then tilt down | 2->3
THE ONE HARD CUT (out of the slide ride) | 3->4 an 8-frame dissolve back into the ear | 4->5 PORTAL 1: push into the
open TUNNEL MOUTH, 16-frame dissolve to the round crimson OCULUS, pull out (round into round: the secret tunnel leads to
1704) | 5->6 PORTAL 2: push down into the round green SPLAT, 16-frame dissolve to BEAN's round green PUDDING, pull up.

## Beat list (frame per key word; story.ts W / WF / BEAT)
your 0, ears 9, pop 16, planes 28 | because 39, secret 56, tunnel 66, inside 75, head 88 | it 118, runs 123, ear 142,
back 155, throat 170 | normally 206, squeezed 228, shut 239 | but 268, plane 281, climbs 290 | air 315, outside 323,
gets 335, thinner 342 | while 362, air2 372, behind 379, eardrum 394, stays 406, put 416 | so 444, eardrum2 455,
bulges 469, out 480, balloon 492 | then 516, yawn 527, or 543, swallow 548 | tunnel2 575, snaps 584, open 594 | air3 612,
rushes 621, through 631 | **pop2 658** | balanced 686 | now 727, weird 737, part 745 | that 775, trick 783, pinch 798,
nose 812, blow 822 | its2 850, named 857, italian 875, doctor 888, from2 900, seventeenohfour 907 | he 949,
invented 954, it2 967 | to2 978, blow2 983, pus 990, out2 998, peoples 1004, ears2 1014 | enjoy 1035, your8 1045,
flight 1048 (voice ends 1060; wav ends 1066).

## THE PEAK: frame 657
Hard cut at **654** (BEAT.peak, one decaying cyan-white flash); the meme face is FULLY on by **657** (BEAT.peakFace),
one frame before "pop." (658: a one-word sentence with silence on both sides: 646-658 and 669-686); hold to 676, dissolve
out 676-684. Why here, not the pus: (1) "pop" IS the sound the whole film is about, so cut + sound + word + face land on
one beat; it pays off the hook (BEAN winced at the ear pain in line one) and the whole build (thin air, stubborn crowd,
bulging drum, yawn, snap, rush). (2) Cutting out of the dark string-lit slide ride to the bright cabin face is the
biggest light + scale jump in the film (same trick as knuckle's "Pop." and funny's "live WIRE"). (3) It sits at 60 %,
leaving the twist to the doctor: the pus belongs to 1704 (BEAN is not there), its punch is the splat + the doctor's
deadpan, and BEAN gets the deadpan button (the pudding) instead of a second big face. (4) The meme reads in one glance:
BEAN's eyes bulge huge and round, mouth a perfect "O", hair blown straight up, a CORK shooting out of his ear on a
little ring of air.

## Audio cue frames (sound designer)
| frame | cue |
|---|---|
| 0-118 | cabin ambience: engine drone rising (the climb), seat-belt chime at 4 |
| 2-30 | BEAN's wince: a muffled "eek", a little high ear-whine under it |
| 56 | eyes slide sideways (tiny "shifty" woodblock) |
| **58** | the x-ray cutaway opens (whoosh + glass ding) |
| 66-90 | the dotted tunnel traces ear -> throat (blip-blip-blip descending) |
| 90-142 | dive whoosh into the cutaway; muffled heartbeat / cosy room tone from 125 |
| 151-170 | YOU ARE HERE route traces (map blips), a "ding" on THROAT (170) |
| **228** | the tunnel mouth squeezes (rubber squeak), guard's grunt |
| 239 | the sign flips CLOSED (wooden clack) |
| **270-500** | the altimeter winds up (rising whirr + counter ticks), creaks as the room tilts (290) |
| 323-355 | outside molecules float away (little "bye!" chirps, thin wind whistle) |
| 406-416 | the crowd plants itself (thump thump), protest sign pops up (cardboard flap, 416) |
| 455-492 | the drum STRETCHES (rubber balloon creak, rising pitch) -> **BOING (492)** |
| **527** | a giant YAWN rumbling up the tunnel; the guard's yawn joins (527-545) |
| **548** | GULP (deep cartoon swallow), the room bounces |
| **584** | the tunnel mouth SNAPS open (big rubbery SNAP, then a slide-whistle up) |
| 612-654 | the air RUSHES (wind whoosh), "WHEEE!" voices, water-slide splash-whoosh on the camera ride (626-654) |
| **654** | THE PEAK: hard cut, a HUGE cartoon ear "POP!" (cork pop + bubble-wrap snap), a tiny relieved ringing (through 676) |
| 676-684 | dissolve back (soft reverse whoosh) |
| 686 | "Balanced.": a calm two-note chime, the spirit level's little "tick" (692) |
| 698-742 | portal whoosh into the tunnel; candle crackle + distant evening church bells from 720 |
| **727** | THE TURN: a low baroque sting (harpsichord + cello) on "Now the weird part" |
| 798 | nose pinch (rubber honk) |
| **822** | the BLOW: cheeks inflating (balloon squeak), the WIG pops up (pop + powder puff, 826) |
| 850 | wig flops back on (soft flump) |
| 857 | the bow (harpsichord flourish) |
| 907 | the date stone glint (ding), the paper note drops in (paper flutter) |
| 946-972 | the room drops to one candle (candles snuffed: fff fff), suspense string tremolo |
| 954 | eureka (tiny harpsichord "ding!") |
| 978-983 | the patient's nose pinched (honk), puffing up (balloon squeak) |
| **990** | the PUS: a comic wet "SPLORT!" (cartoony, not gross) + whoosh over the doctor (duck) |
| **999** | SPLAT on the book (comic splat) |
| 1002-1036 | portal whoosh down into the splat; cabin drone + soft chime from 1020 |
| 1035-1060 | the attendant's line (the voice); trolley rattle under it |
| 1064 | BEAN looks down (tiny "gulp") |
| **1078** | the pudding cup slid away (a small scrape) - button sting at 1088 |

## Looks (looks.ts; first pass in place)
cabin (warm low golden sun through the left oval windows, honey shafts across the aisle, blue cabin shade) -> ear
(cosy warm room under the glowing drum skylight; the light pours DOWN through the membrane) -> climb (the canal light
thins + cools: pale high-altitude blue) -> bulge (pressure: tense pink-magenta, the stretched drum glows hot) -> rush
(snap open: a fresh bright cyan gust) -> **peak** (the cabin under a hard pop-art cyan key, magenta-navy shade) ->
balanced (soft warm-neutral, the exhale) -> **bologna** (THE TURN: dusk, a low crimson sun through the round oculus +
candle pools, deep indigo shade, smoke haze: baroque chiaroscuro) -> reveal (one candle on the patient, the rest falls
dark) -> dusk (the cabin at sunset: deep orange-pink shafts, cool blue cabin). SUN_FROM {3:1, 4:2}: looks sharing a shot
(or a SUN_FROM pair) must keep equal sunAz/sunEl (cabin = peak; ear = climb = bulge = rush = balanced; bologna = reveal;
dusk has its own).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/ear_<name>/videos/ear/` (already created from the base;
merge base = /home/user/lookmatch/ear_base). Edit ONLY your owned files; you may ADD files with your own prefix. Do NOT
edit story.ts / world.ts / Ear.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally
from W/BEAT and tell the lead. Other modules' exports in your sandbox are PLACEHOLDERS with the final names and types:
code against the names; the lead merges.

| agent | sandbox | owned files |
|---|---|---|
| 1 SETS | ear_sets | `sets.ts`, `sets_*.ts` |
| 2 INTERIOR | ear_interior | `ear.ts`, `ear_*.ts` |
| 3 CAST | ear_cast | `cast.ts`, `cast_*.ts` |
| 4 PROPS + FX | ear_fx | `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` |
| 5 LOOKS + LIGHT | ear_looks | `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |

### 1. SETS: `sets.ts`, `sets_*.ts` (sandbox ear_sets)
Contract (keep names/types): `CABIN {wallX, aisle0, aisle1, bulkZ, rearZ, ceilY}`, `ROW_Z`, `SEAT_X`, `SEAT {cushionY,
backTopY, backDz, w}`, `type Win` (place "plane" | "bologna", optional `round`), `WINDOWS: Win[]`, `ROOM_B`, `BACK_Z`,
`OCULUS_AT` (== BOLOGNA + story OCULUS_L, exactly), `OCULUS_R`, `STOOL_AT`, `STAND_AT`, `CANDLES: V3[]`,
`class Sets { root; update(id,t,f,cam) }` (hide each place by SHOTS place). Technique: knuckle/sets_kit.ts (room with its
own light rig) + sets_tex.ts (painted textures).
- CABIN (shots 1, 3, 6): a small, friendly airliner cabin people want to be in at golden hour: curved cream sidewalls
  and ceiling with overhead bins (closed latches, one with a sticker), reading-light + call-button panels, a lit
  "FASTEN SEAT BELT" sign, blue patterned seat fabric with white headrest covers, armrests, seat-back pockets (an
  in-flight magazine "SKY HIGH"), carpet with a dotted aisle-light strip. OVAL WINDOWS in both walls (bevelled plastic
  surrounds, half-open blinds on a few) with a painted golden-hour VIEW: a low sun, a sea of clouds BELOW, a tilted
  horizon (we're climbing; in shot 1 the clouds slide down the windows with hookAt.climb). BEAN's row (front, left):
  his window seat + the empty aisle seat beside him (his backpack + a little plush on it). Rows aft with the heads of
  background passengers (cast's) peeking over. The bulkhead at z 2.4 is BEHIND the cameras (shot 6 may see a sliver of
  the galley curtain). Keep the legroom space z 0.4..2.3 EMPTY (cameras). The shot 3 camera is ~1.6 m in front of BEAN
  looking -z: the rows behind him must read crisp. Shot 6: same cabin, the sun lower (the look does that), the window
  view pinker (dusk: optional crossfade of the window texture by SHOTS id).
- BOLOGNA 1704 (shot 5): a baroque anatomy room / doctor's study at dusk, cosy-creepy-funny: warm stone + dark walnut
  panelling, a vaulted ceiling with beams, the round OCULUS at OCULUS_AT (stone surround; the glass shows a deep
  crimson-orange low sun disc + rooftops/bell towers silhouettes of a generic old Italian town: it is the portal 1
  landing, so it must read crisply at fov 50 from ~0.6 m), candle sconces + candelabras at CANDLES (wax drips, flames are
  lightfx's glows + your small emissive flame cards/meshes), shelves of jars + leather books, a wooden anatomical EAR
  MODEL (a giant ear on a stand: gag), a skeleton in the corner wearing a little powdered wig too (gag), a framed
  engraving of an ear, a quill + inkwell, the patient's three-legged STOOL at STOOL_AT, the READING STAND at STAND_AT
  (the book on it is props'), a velvet drape, a tiled floor with long shadows. Do NOT copy a real building, NO real
  portrait or name (the doctor is a generic cartoon).

### 2. INTERIOR: `ear.ts`, `ear_*.ts` (sandbox ear_interior)
Contract: `ROOM`, `CUT_Z`, `CANAL`, `OPENING_AT`, `DRUM_AT` (== EAR + story DRUM_L, exactly), `DRUM_R`, `drumBulge(id,t)`,
`drumTop(id,t)`, `DOOR_AT` (== EAR + story DOOR_L, exactly), `DOOR_R`, `doorOpen(id,t)`, `TUBE_PATH`, `TUBE_R`,
`tubeAt(u)`, `IN_BOX`, `OUT_BOX`, `GUARD_AT`, `class Ear { root; update(id,t,f,cam) }`. You may move points slightly (tell
the lead); keep the cameras' clearances (story.ts CAMS / RIDE shot 2 + 4: portal 0 ends ~1.1 m under the drum looking
up; FALL drifts to (-0.55,1.38,0.95); the cameras stand at z 0.35..5.2 in front of / inside the open front; the RUSH ride
goes through the mouth and down the tube to EAR+(1.05,-0.1,-2.6): keep the tube hollow along TUBE_PATH; portal 1 ends
~0.5 m in front of the mouth). Technique: knuckle/joint.ts + joint_kit.ts + joint_spa.ts, funny/arm_town.ts.
- It must read on a phone, in one glance, as BOTH "inside an ear" AND "a cosy little attic room". The CUT FACE (the
  diorama's front edges at z +1.2, top + sides + below the floor): a cake-slice section with soft layers (skin pink,
  cartilage cream, bone ivory with a speckle), ink-lined, so the camera always looks INTO a sliced head.
- The CANAL (top): a fleshy pink tube curving up-left to the OPENING (warm cabin light pours in; a couple of fine
  "ear hairs" like reeds, a dab of golden earwax like a honey jar on a ledge: gag). It must read as "outside".
- The EARDRUM (the star): a horizontal, pearly, translucent, TAUT drum skin in a real DRUM HOOP (brass rim, tension rods
  + lugs, a little maker's badge "EARDRUM CO."), backlit by the canal so it glows like a skylight; faint radial
  stretch lines. On drumBulge it domes UP smoothly like a balloon (the radial lines stretch, a glossy highlight grows,
  the hoop creaks: a slight hoop tilt wobble), relaxes on the rush, a small damped wobble in shot 4. The HAMMER (malleus)
  handle is glued to the drum's underside centre and rises with it; the ANVIL and the STIRRUP hang in a chain to the
  right wall's tiny "OVAL WINDOW - INNER EAR STAFF" hatch. Make them LITERAL: a little carpenter's hammer, a blacksmith's
  anvil, a horse-riding stirrup, each with a museum label ("MALLEUS", "INCUS", "STAPES - smallest bone in your body").
- The ROOM: warm wallpaper with a tiny ear pattern, a rug, an armchair, a standing lamp, a coat rack, framed pictures
  that SWING a little on earAt.tilt (the plane climbs), a potted plant. Leave the back-wall spots free for props (map
  left, altimeter centre, the porthole sign over the mouth). Keep the floor zone IN_BOX open for the molecule crowd.
- The SECRET TUNNEL MOUTH at DOOR_AT: a brass porthole frame with rivets, stencilled "SECRET TUNNEL" above (+ a tiny
  "(shhh)"), around a soft fleshy round mouth that is SQUEEZED SHUT like tightly pursed lips (doorOpen 0; on
  earAt.squeeze it pinches tighter with a squish), then SNAPS open (doorOpen with overshoot) into a round tunnel lined
  with STRING LIGHTS curving down out of sight. The TUBE (TUBE_PATH, r TUBE_R): a pink ribbed water slide with a
  shallow sheen of "slide water", a sign "THROAT ->" partway down; the camera rides it at 626-654, so the inside must
  look great close up (string lights whizzing past).

### 3. CAST: `cast.ts`, `cast_*.ts` (sandbox ear_cast)
Contract: `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)`, `handAt(id,t,who)`, `BEAN_SC`, `BEAN_PLANE`, `EAR_AT`
(== story EAR_L: draw his LEFT ear there, shots 1 + 3), `PASSENGERS`, `ATT_FROM`, `ATT_AT`, `ATT_SC`, `attAt(id,t)`,
re-exported `GUARD_AT`, `FOLK_SC`, `MOL_SC`, `type Mol`, `molsAt(id,t)`, `DOC_AT`, `DOC_NEAR`, `DOC_SC`, `docAt(id,t)`,
`PATIENT_AT`, `PATIENT_EAR`. All drawings NEW (technique: knuckle/cast_bean.ts + cast_doc.ts + cast_folk.ts +
cast_kit.ts, bridge/toon.ts Pen). Expressions land 0-3 frames before their word. One feeling per line.
- BEAN (shots 1, 3, 6; SEATED in the window seat, card yaw FIXED 0): striped tee, messy hair, a neck pillow round his
  neck (gag). Shot 1: WINCE (hookAt.wince: one eye squeezed, hand clamped over his RIGHT ear (screen left), teeth
  gritted; keep the LEFT ear at EAR_AT clear: the cutaway opens there), SLY (hookAt.secret: eyes slide sideways, a
  conspiratorial look), CURIOUS (hookAt.curious: one eye rolled toward his own ear/cutaway). Shot 3 **THE MEME**
  (peakAt.pop): eyes HUGE round and bulging, mouth a perfect round "O", hair blown straight up, cheeks sucked in, the
  hand flung off the ear (the cork + POP! are fx's); alternate 2 drawings on peakAt.buzz (jitter, not strobe);
  peakAt.settle eases it. Shot 6: DEADPAN (half-lidded, flat mouth, holding a tiny spoon) while the attendant talks;
  endAt.lookDown: eyes + head drop to the pudding; endAt.slide: one finger pushes it away (the finger ends at handAt).
- PASSENGERS (rows behind, heads over the seat backs): a snoozing man with an eye mask + neck pillow (zzz), a lady
  reading, a BABY crying with hands on its ears in shot 1 (its ears hurt too) -> grinning in shot 3 + 6, a guy with
  huge headphones. They are background: small, readable, never upstaging BEAN.
- The FLIGHT ATTENDANT (shot 6, attAt): neat navy uniform, scarf, a tight bun, a FROZEN professional smile, hands
  folded; leans in from the aisle toward BEAN; endAt.talk: the mouth flaps on "Enjoy your flight" (keep the smile).
  One feeling: cheerful professionalism (the joke is the contrast with what we just saw).
- The AIR MOLECULES (shots 2 + 4, molsAt: positions, side, mood, alpha are placeholders: you own the logic): little
  two-ball "dumbbell" molecules (N2/O2) with tiny faces, arms + legs, pale sky blue / white, 3-4 variants. OUTSIDE:
  floating happily -> on earAt.thin most drift away up toward OPENING_AT waving "bye" (fade + shrink as they go, never
  pop), the few left SHIVER (one wraps a tiny scarf). INSIDE: chilling (tea, cards) -> earAt.stay: they PLANT themselves
  (arms crossed, one sits down on the floor, one holds a protest sign "WE'RE NOT MOVING" on "put" 416) -> earAt.bulge:
  pressed up under the dome, cheeks squashed against the membrane, one bouncing on it like a trampoline -> earAt.rush:
  they stream into the mouth and down the slide (tubeAt) arms up "WHEEE", one with a rubber ring (cards follow
  tubeAt; scale down as they go; never pop). Shot 4: a few above + a few below WAVE at each other through the drum.
  MOL_SC cards are small: keep ink weight readable at that size.
- The GUARD (shots 2 + 4, at GUARD_AT): a beefy pink striped-muscle bouncer (the tensor veli palatini, but nobody needs
  to know), tight black tee "SECURITY", sunglasses, an earpiece. Arms crossed -> earAt.squeeze: BEAR-HUGS the tunnel
  mouth shut -> earAt.yawn: catches the yawn, a HUGE yawn, arms stretching up (letting go) -> earAt.gulp: jolted ->
  earAt.open: startled, then shrugs as the crowd rushes past. Shot 4: leaning, relaxed, thumbs up.
- The DOCTOR (shot 5, docAt): a generic cartoon 1700s physician: a big white POWDERED WIG (curls), a long burgundy coat,
  lace cravat, round spectacles. NO likeness of the real person, NO name. bolAt.doc turns to us; pinch: pinches his own
  nose, eyes squeezed; blow: cheeks BALLOON, face red, eyes bulging; wig (0..1): the wig pops up off his bald head
  (draw the wig as a separate card part so it can rise + tilt; it lands crooked); bow: a deep flourish bow; invent:
  finger up, eureka; nose2: he steps in and pinches the PATIENT's nose; duck: he ducks as the blob flies past;
  deadpan: looks at the splatted page, then at us, unbothered.
- The PATIENT (shot 5, seated on the stool at PATIENT_AT): a sad villager in a nightcap, a bandage tied round his head
  with a bow on top (toothache style) and a red swollen sore ear (screen left, at PATIENT_EAR); blow2: puffs up red
  (pinched nose); on the splat: relief/bliss (bolAt.relief: the ear deflates to normal, eyes closed, a happy sigh).

### 4. PROPS + FX: `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` (sandbox ear_fx)
Contract: `MAP_AT`, `MAP_SIZE`, `mapRoute(id,t)`, `ALT_AT`, `ALT_R`, `altFeet(id,t)`, `altNeedle(id,t)`, `SIGN_AT`,
`SIGN_SIZE`, `signFlip(id,t)`, `LEVEL_AT`, `levelBubble(id,t)`, `DATE_AT`, `DATE_SIZE`, `NOTE_AT`, `noteAt(id,t)`,
`BOOK_AT`, `SPLAT_AT` (== BOLOGNA + story SPLAT_L, exactly), `SPLAT_R`, `splatK(id,t)`, `TRAY_AT`, `TRAY_SIZE`,
`PUDDING_AT` (== PLANE + story PUDDING_L, exactly), `PUDDING_R`, `puddingAt(id,t)`, `TROLLEY_AT`,
`class Props { root; update(id,t,f,cam) }`, `fxAt(id,t,cam): FxPlace[]`, `pusAt(id,t)`.
- props.ts (3D): the YOU ARE HERE MAP (a mall-directory style board: BEAN's head in profile, cross-section, the ear,
  a red "YOU ARE HERE" dot at the middle ear, a dotted route down to "THROAT" that TRACES on mapRoute, little icons
  "CANAL", "DRUM", "SECRET TUNNEL (shhh)"; draw on ONE canvas, update when the trace step changes, cap at ~30 steps); the
  cabin ALTIMETER (a classic aircraft dial: black face, white numerals 0-9, a long needle spinning on altNeedle, a
  rolling counter "FT 8000" via altFeet, a brass bezel, a label "CABIN ALT"; the counter canvas updates per 10 ft step,
  not per frame); the porthole SIGN over the mouth ("OPEN" / "CLOSED" double-sided board on a hook, flips about its
  horizontal axis on signFlip with a little swing; readable both ways, not mirrored); the SPIRIT LEVEL hanging on the
  drum hoop (shot 4: a yellow level with a green bubble that drifts to the centre mark on levelBubble, labelled
  "BALANCED" when centred); the DATE STONE (a carved stone tablet "MDCCIV" with a laurel), the paper NOTE "= 1704" (a
  scrap pinned under it, drops in on noteAt with a flutter; it's the joke: Roman numerals translated for us); the open
  BOOK on the reading stand (old leather, two pages of handwritten Latin-ish squiggles + a hand-drawn ear diagram; its
  right page carries the SPLAT decal: a round comic green splat with a few droplets + a glossy highlight, scaling in on
  splatK with a squash, centred EXACTLY on SPLAT_AT: it is the portal 2 face, crisp at fov 50 from ~0.8 m); the cabin
  TRAY (armrest tray, shot 6) + the PUDDING cup (a clear plastic cup of bright green pistachio pudding with a swirl
  top, a foil lid peeled back, a tiny spoon: it is the portal 2 landing, so the top must look like the splat's twin:
  round, green, glossy), sliding on puddingAt; the drinks TROLLEY in the aisle (shot 6, behind the attendant).
- fx.ts (cards): shot 1 ear-pain zigzags, the X-RAY CUTAWAY (a round magnifier-style window, thin brass rim, opening on
  hookAt.xray, centred 5 cm in front of EAR_AT, XRAY_D across: inside, a clean cartoon cross-section of the head (canal,
  drum, little room, a tiny door) with the dotted SECRET TUNNEL glowing down to the throat on hookAt.tunnel and a little
  "SECRET" tag: it is the portal 0 out face, so it must stay crisp as the camera pushes to 0.5 m); shot 2 the map's
  pulse, squeeze squeak lines, "bye!" bubbles over the leaving molecules (read molsAt), a shiver "brrr", stretch creak
  lines on the drum + "BOING!" on "balloon" (492), the giant "YAAAWN" letters rolling up out of the tunnel mouth
  (527-545), "GULP!" (548), the "SNAP!" burst on the mouth (584), speed lines + "WHEEE!" in the rush; shot 3 the giant
  "POP!" + the CORK flying out of BEAN's ear + concentric pressure rings (two-drawing buzz, no strobe); shot 4 a soft
  "ahh"; shot 5 "PFFF" by the doctor's cheeks, the WIG POWDER PUFF (822-840), the date stone glint, the eureka "!",
  the patient's "PFFF", the PUS BLOB in flight (pusAt: a glossy comic green blob with a cute stretch along its velocity,
  990-999), "SPLORT!" at the ear (990), a few droplets, "SPLAT!" lettering at the page (999); shot 6 a "ding" sparkle on
  the attendant's smile, a single sweat drop on BEAN when he looks down (1064).

### 5. LOOKS + LIGHT: `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox ear_looks)
Contract: `LookDef`, `LOOKS: Record<Look, LookDef>` (all 10 looks), `class LightFx { root; update(id,t,f,cam,sunDir,
look) }`.
- looks.ts: tune ALL 10 looks per RULE 3 (the first pass + the colour arc are in the file header). Equal az/el inside
  each sun group (see Looks above). Check every look on stills, including the ramps (283, 463, 588, 959) and THE TURN
  (720-760: 1704 must feel like a DIFFERENT, mysterious light at once). The ear interior has no real sky: its "sky"
  colours only show past the diorama's edges, so keep them a warm dark vignette that frames the set.
- lightfx.ts (all NOINK, transparent, depthWrite false): haze SHAFTS from the cabin's LEFT oval windows (sets.WINDOWS,
  place "plane"; oval cross-section, aligned with the frozen sunDir) slanting across the aisle with drifting DUST
  MOTES (shots 1, 3, 6; warmer + longer in "dusk"); the round light pouring DOWN through the drum skylight into the ear
  room (a soft cone from DRUM_AT, brighter + tighter as drumBulge grows, a gentle caustic shimmer on the floor), the
  canal's warm glow from OPENING_AT; the tunnel STRING LIGHTS' glow once earAt.open (along TUBE_PATH; they must look
  great during the RUSH ride); the cyan POP rim in the peak; the round crimson DUSK SHAFT through the OCULUS (sets
  WINDOWS place "bologna", round) with smoke haze + motes, warm CANDLE glows (sets CANDLES, a gentle deterministic
  flicker, no strobe), and in "reveal" one candle spotlight pool on the patient + doctor (the others dim). Keep
  backgrounds SHARP: glow, don't fog out detail.

### cam (lead, second wave): story.ts CAMS / RIDE / PORTALS only, after the merge.

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives are the
  lead's exception).
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (seats, molecules' 3D bits, candles), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/ear_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ear_<name>/index.tsx COMP=EarShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/ear/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use a temporary DEBUG camera in your own module if they don't show your work, but
  turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 10, 40, 66, 85 | ear 142, 170, 228, 245, 290, 340, 416, 492, 530, 548, 594, 630, 648 | peak 657,
  672 | balanced 690 | bologna 745, 800, 826, 860, 910, 960, 990, 999, 1008 | button 1040, 1052, 1068, 1090.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
