# "Nose Hum" (you can't hum with your nose closed + your nose says every M and N): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 31.2 s (TOTAL **936 frames @ 30 fps** = `HUM_FRAMES`; voice 30.28 s, last word
"facts." 891-905 + a ~1 s loop tail), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Blind Spot" (src/videos/blind, brief /home/user/lookmatch/BLIND_BRIEF.md). **READ THE QA:
/home/user/lookmatch/BLIND_QA_A.md + BLIND_QA_B.md: every finding there is a mistake you must not repeat** (the "Lessons" list below
is the short version). Same post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN, and the kits (already copied
in from blind's FINAL versions: sets_kit / sets_tex / sets_btex / sets_wtex / sets_ftex / sets_dzkit / sets_dztex / sets_paint / sets_mat /
sets_ph / lightfx_kit / body_kit / body_mat / body_tex / body_art / props_tex / props_draw / cast_kit / cast_bean / **cast_nb** (BEAN:
nbBody, nbFront, nbHead with cheeks / nosR / nosL (pinched -1) / press / shut / cross / bulge / blush / sweat, POSES) / **cast_bsb** (BEAN
TURNED: yawHead / yawBody for the 3/4 profile, memeBean, followSign) / **cast_p3** (REAL 3D hands + arms projected onto cards) / cast_hb /
cast_yawn / cast_crew / cast_ptr / cast_fgb / cast_body / cast_folk / cast_officer / cast_editor / cast_wt / fx_draw / fx_pop / fx_cards /
fx_nose / fx_port / fx_cam / fx_wt / fx_nc).
Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes: **blind** sets_street.ts (low-sun storybook town: the model
for THE BALCONY's town), lightfx_place.ts (StreetFx haze + motes + guards), body_crowd.ts (the INSTANCED crowd: the model for THE AIR
CROWD), body_plug.ts (a plug + a damped wobble: THE CORK), body_proj.ts (a hinged lever: the trapdoor, the peg jaws), **cast.ts (povArm +
pointAtViewer: THE REAL 3D POINTING ARM, the model for "Try it." + the pinch)**; **nostril** / **nose** (the nose interiors); **finger**
sets_theatre (a cosy stage).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black
ink lines. Family-friendly (the head inside is a cosy CUT-AWAY DOLL'S HOUSE with little rooms: no real anatomy cutaways, no gore; the
cold's plug is a cartoon cork of goo, never realistic snot). Every character GENERIC. **No real people, no likenesses, no real logos /
brands / product names / platform UI** (a generic town; the cold GERM is a generic cartoon germ, no mascot likeness; the FOLLOW sign is a
generic pink pill with a drawn "+"). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on
(common/Watermark.tsx, common/Captions.tsx, wired in Hum.tsx; CAP_Y per frame range; **CAP_WORDS snaps the words that start on a hard cut
to switch exactly on the cut frame AND trims the hang of the word before EVERY boundary (a cut or a CAP_Y switch)**: cuts 251, 538, 572,
803, 852; `capStrong` = the dark halo where the background is busy). **Emoji are DRAWN, never typed.**
**The director standard (/home/user/templates/director_standard.txt) applies**: a scroll-stopping frame 0 (no intro), 2-8 s build-up,
8-20 s escalation (unexpected visual jokes), a final payoff, a SEAMLESS LOOP (935 flows into 0), perfect character consistency,
anticipation / impact / follow-through on every action, deliberate comic pauses (no constant jitter), show-don't-explain, BACKGROUND GAGS,
secondary animation everywhere (cloth, hair, ambient life), SFX on every impact, music never over the voice, no black frames / freezes /
accidental cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body
facts" ending STAY.**

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange, PERSONAL, CHECKABLE fact ("You can't hum with your nose closed."). **THE TEST (the viral read: shot 2,
   74-194)**: the viewer PINCHES THEIR NOSE AND HUMS during the 2 s pause (128-188): the hum dies. Climbing to ONE twist: your nose
   secretly says every M and N, so with a cold "my nose" turns into "by dose". Facts: /home/user/hum-short/SCRIPT.md (a hum = voicing with
   the lips shut + the velum lowered: the air leaves through the NOSE; pinched = sealed: the pressure equalises and voicing stops; M / N
   are nasal: blocked -> [b] / [d]). Say "air", "nose", "mouth", "soft palate trapdoor": never "disease", nothing gross.
2. CAMERA: few cuts. Travel, LAND, then the key word on a still camera. Glides (**>= 18 frames, eased, the subject in frame on EVERY
   frame: no whips**) + 5 HARD CUTS (**251** "A hum": INTO THE HEAD HOUSE (a MATCH CUT: the push into BEAN's nose 233-251 continues as the
   pull back out of the nostril doors 251-272); **538** THE TURN "Now"; **572** "Your nose talks"; **803** THE PEAK "by dose"; **852**
   "Follow") + 3 SEAMLESS changes (**74** hook -> try; **194** try -> dies; **697** talk -> cold) + THE LOOP (935 flows into 0).
3. LIGHT: low sun, long shadows, blue shade, haze. The BALCONY in the LOW GOLDEN SUN (sinking over the town ahead-left of the front
   cameras: long shadows across the deck toward the camera, blue shade under the rail, warm haze over the roofs) -> THE HEAD HOUSE (the low
   sun streams in through the EYE WINDOW: a warm shaft over the cut-away rooms, blue shade in the throat + corridors) -> **THE TURN "Now the
   weird part" (538, HARD CUT, a STILL frame in the NOSE STUDIO): the NOSE bean grabs the SHUTTER CORD (538-540) and YANKS it (541): the
   nose tower's two bridge SHUTTERS fly open (541-546, overshoot) and the LOW SUN POURS IN (two hot golden shafts, long shadows across the
   studio floor, a puff of dust), the red ON AIR lamp lights (546); LOOK_RAMPS head -> onair 542-554. Cause (cord + shutters + the sun
   beyond) and effect (shafts, lamp, the warm studio) in ONE frame.** -> the head house ON AIR (6-7) -> HARD CUT the balcony (8 meme, 9
   follow = exactly the hook's light, for the loop).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **HARD CUT in at 803 (the first frame of "by", snapped from 804.3):
   BEAN close-up on the balcony WITH A COLD (head >= 40 % of the frame height): a HUGE swollen RED runny nose (a clear-blue drip
   stretching from a nostril), droopy heavy-lidded WATERY eyes, flat sad brows, a wobbly flat mouth, a woolly scarf, a CRUMPLED TISSUE in
   his hand; DEADPAN-MISERABLE (stillness is the joke: a slow miserable blink 824-830, a big wet SNIFF 836 that pulls the drip back up, the
   tissue dabs 840-850); the speech bubble "BY DOSE" (ov_bubble, pops 805-810). His head OUTLINE intact. Held to the HARD CUT OUT at 852
   (never fades). Clean exit, no double exposure.** Generic cartoon, no likeness.

## Lessons from the blind QA (binding)
- **Captions off faces + key reads; no previous word on a cut frame; the caption Y changes ONLY in word gaps** (QA-A B8, B17). CAP_WORDS
  (Hum.tsx) snaps the cut words + trims the hang before every boundary; CAP_Y switches at 74, 194, 251, 538, 572, 697, 803, 852, all in
  word gaps. **If the cam pass moves a CAP_Y switch it must stay inside a gap** (words.ts gaps, frames: 50-54, 68-74, 100-106, 124-194,
  206-215, 235-251, 355-363, 390-399, 433-443, 476-481, 518-538, 567-572, 609-617, 691-697, 734-753, 761-765, 833-852). `capStrong` (the
  dark halo) on busy backgrounds (0-852 first pass).
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920 = x < 560, y 200-290 at 1440x2560) stays CLEAR** of anything readable
  or busy on EVERY frame (QA-A 13, 22, 23; QA-B 20): no laundry / line / bunting / antenna / roof ridge there, no SNAP! / CLAMP! / SPLOT! /
  BONK!, no letter, no notes, no shutters, no FOLLOW sign, no overlay. Speed lines + squiggles masked out of it.
- **Everything readable / every bubble / every character fully INSIDE the frame on every frame it is on** (QA-A 7, 15; QA-B 9, 13, 16),
  held >= 10 frames, **text >= 6 % of the frame height** when it matters (PINCH + HUM, ON AIR, BY DOSE, FOLLOW, the letters M / N / B / D).
  Pad every card that reaches / points / waves. **Characters fully in frame, FEET ON THE GROUND** (QA-A 5: no floating hops without a
  contact shadow).
- **REAL 3D ARMS for the point + the pinch** (QA-A 1, 2, 9): "Try it." = a real 3D arm + pointing hand (cast_p3, blind cast.ts
  pointAtViewer), big, foreshortened at the lens, centred, with tick lines; NEVER a flat skin blob, NEVER two arms cross-faded (no ghost
  arms): ONE arm, animated (elbow + grip lerp; swap the hand drawing at k 0.5 behind motion lines if needed). The pinch = the SAME arm, a
  continuous chain shoulder -> elbow -> wrist, inside the frame, the fingers ON the nostrils.
- **Stage key actions in PROFILE / side-on so they READ at phone size** (QA-A 3: the kick read end-on and failed): the peg flying in +
  snapping on (3/4 profile, the peg in silhouette against the sky), the giant peg CLAMP (profile of the nose tower), the air pile-up behind
  the nostril doors, the cheek balloon, the letters leaving the nostrils vs the mouth (profile), the BONK (side-on: the cork + the letter
  in silhouette), the cord YANK (side-on: his whole body leans into it).
- **Signs >= 6 % of the frame height** (QA-B 4, 19) and never two signs stacked / overlapping (QA-B 4).
- **CUMULATIVE effects only ever GROW, never flicker back** (QA-B A1: the paint swaths re-opened): the cheek puff (homeAt.puff), the red
  face, the air pile (houseAt.pile), the cheek room (houseAt.cheek): monotonic + deterministic (fill the pile in a fixed order). Re-render
  the ranges every frame and check coverage only grows.
- **Eased loop orbits, no whips** (QA-A 6, QA-B A3): THE LOOP's return to C1hum (900-936) is one eased glide; the hook's glide 40-54 too.
  The subject never crosses the frame edge for >= 2 frames.
- **Clean meme exits**: hard cut in at 803, hard cut out at 852: no fade, no double exposure; two-drawing alternations only (shiver) on
  frame PAIRS, never a strobe. The bubble ends on the cut (no fade).
- **The loop seam** (QA-B 18): frame 0 must not add anything 935 lacks (the notes are periodic: story noseNotes; any impact ring starts
  at zero size).
- **No murky light** (QA-A 10, QA-B 8, 17): faces never grey, haze never milky over the upper frame; the hook + follow have the golden look.
- **A visible cause for every light change**: the low sun (balcony), the EYE WINDOW (head), the CORD + SHUTTERS + the sun beyond (the turn).
- **Haze / glow never washes characters out, tints faces orange, or lays a seam across a face**: guard a cylinder round every character.
- No near-lens fly-bys (BEAN's "bean*" cards are exempt for the nose push); no fx over eyes / mouths; every show condition a closed frame
  range; no coplanar faces (signs >= 1-2 cm off their boards).

## Read first
- Script/facts: /home/user/hum-short/SCRIPT.md; words: /home/user/hum-short/voice/words.json (-> **words.ts**, generated: W = word starts
  (s), WE = ends, WF = start frames, WEF = end frames; keys ASCII-folded + lower-cased (quotes dropped): `cant`, `thats`, `m`, `n`; repeats
  get suffixes: your2..your7, nose2..nose7, hum2, hum3, it2, pinch2, and2..and4, the2..the4, air2, is2, every2, out2, with2, a2, weird2).
- Timeline + contracts: **src/videos/hum/story.ts** (header; BEAT (every gag frame documented); SHOTS; LOOK_RAMPS; SUN_FROM; PROMPT /
  BUBBLE / popAt / layersAt; the state functions with their frame ranges in the doc comments; contract points; geometry (beanNose,
  germSoles, letterAt, LETTERS, NOSE_PATH / MOUTH_PATH / LUNG_PATH, noseNotes); palettes (HM_PAL); CAMS). Key everything off these.
  NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Hum.tsx (layersAt; PromptCard + BubbleCard over the layer; the meme grade + flash in shot 8). Card
  near-cull: cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera.
  No character card receives sun shadows; a cast card key containing "|noshadow" casts none.
- **One timeline per run of seamless shots**: the balcony 1-3 (`inHome`, seamless at 74 + 194); the head house ON AIR 6-7 (`inTalk`,
  seamless at 697). Check the pairs 73/74, 193/194, 696/697. **THE LOOP: frame 935 -> frame 0**: endAt at 936 == homeAt at 0 (camera
  C1hum, BEAN's 3/4 humming pose with closed eyes, the notes (noseNotes), the hero peg on the line, the towel, the light, every periodic
  background gag: periods must divide 936 = 2^3 * 3^2 * 13, e.g. 12, 18, 24, 26, 36, 39, 52, 72, 78, 104, 117, 156, 234, 312, 468).
- Placeholders: every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every item:
  read your headers, they are part of this brief.
- **The first-pass cameras are rough**: frame your work against the CONTRACT points, not the current framing; the cam pass fixes them.
- Fast typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.hm.json 2>&1 | grep -v TS6133 | grep "hm_<name>"`
  (the full-project tsc can OOM: never run it).

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts HOMED / HEADD)
| place | offset | what |
|---|---|---|
| HOME | (0,0,0) | **A SUNNY ROOFTOP BALCONY over a storybook town** (shots 1-3, 8, 9). Deck DECK_Y 0. BEAN's soles BEAN_L (0,0,0); his head centre y BEAN_HEAD_Y 1.34; **his nose tip = `beanNose(id, t)`** (THE contract: the peg clamps there, the notes leave there, the pinch grips there; cast draws the nose ON it). In the hook he stands in 3/4 PROFILE facing screen-right (+x), from 44 he faces the lens (+z). The rail at RAIL_Z -0.95 (top RAIL_Y 1.0) with flower boxes, the town falling away beyond (-z) into the low sun. **THE LAUNDRY LINE** screen-right LINE_A (0.55,1.78,-0.7) -> LINE_B (2.4,1.78,-0.7); **the hero PEG's home PEG_HOME_L (1.05,1.76,-0.7)** clipping THE TOWEL's corner. THE PIGEON on the rail PIGEON_L (-0.78,1.0,-0.95); the neighbour's CAT at CAT_L (2.7,1.05,-2.6). Cameras at +z. |
| HEAD | (1000,0,0) | **THE HEAD HOUSE** (shots 4-7): BEAN's head as a giant CUT-AWAY DOLL'S HOUSE in PROFILE facing +x, the cut face on z = 0 toward the cameras, rooms 1.2 m deep, on his striped-tee collar as a plinth, in a warm hazy sky. LUNGS_L (-0.75,0.25,-0.55) the BELLOWS; the THROAT stairwell (x -0.75..-0.25, y 0.9..2.6); **VOX_L (-0.5,1.5,-0.25) the voice-box stage (the SINGER)**; the junction (y 2.6..3.0); **VELUM_L (-0.1,2.95,-0.3) the soft-palate TRAPDOOR**; the MOUTH room (x 0..1.35, y 2.1..2.8) + **MOUTH_DOOR_L (1.45,2.42,-0.3) the lip doors**; **CHEEK_L (0.6,2.45,-0.75) the cheek balloon** (CHEEK_R0 0.34 -> CHEEK_R1 0.78); the NOSE corridor (x -0.1..1.4, y 3.0..3.5) -> **THE NOSE TOWER** (x 1.4..2.15, y 2.85..3.95): the NOSE STUDIO (STUDIO_L (1.72,3.32,-0.5); the NOSE bean's soles NOSEBEAN_L (1.55,3.32,-0.25); the MEGAPHONE MEGA_L (1.85,3.55,-0.45)), **the twin NOSTRIL DOORS at NOSTRIL_L (2.05,2.98,-0.45) +- NOSTRIL_DZ 0.2** (CORK_L (2.12,2.98,-0.45) the cork's seat), **the bridge WINDOWS + SHUTTERS at SHUTTER_L (1.95,3.75,-0.55)** (THE TURN's cause); **EYE_WIN_L (0.95,4.1,-1.1) the eye window** (the "head" light); the cap roof (y 4.6..5.3); the outside LEDGE under the nose (GERM_LEDGE_Y 2.62; the germ at GERM_L (2.45,2.62,-0.2)). Routes: LUNG_PATH, NOSE_PATH (-> the nostrils), MOUTH_PATH (-> the mouth door), OUT_NOSE / OUT_MOUTH (the drift outside). CAMERA SPACE z > 0.4 EMPTY. |

## Shot table
| shot | frames | place | look | cut in | beats |
|---|---|---|---|---|---|
| 1 HOOK | 0-74 | home | sun | start / THE LOOP | **frame 0 = the scroll-stopper** (C1hum, 3/4 from front-right): BEAN humming in the low sun, eyes blissfully CLOSED, mouth SHUT, little MUSIC NOTES streaming from his NOSTRILS up-right into the glowing sky (noseNotes); the hero peg on the laundry line JIGGLES (14-20), launches (20), tumbles through the air (20-32, jaws open 26-30) and **SNAPS onto his nose (32: SNAP!, squash, his eyes POP open)**; the notes JAM + crumple against it (33-42); cross-eyed at it, deadpan (36-50); the glide to the front (40-54); he turns to the lens (42-54) and **"Try it." POINTS AT THE VIEWER (55-61, held to 70: a REAL 3D arm)**, the peg still on his nose |
| 2 TRY | 74-194 | home | sun | seamless 74 | the hand comes back (70-77), **PLUCKS the peg (77)** and flicks it away (78-83): it spins back onto the line (92: a background gag: back exactly where it started); the same hand **PINCHES his nose (84-90)**; the push to C2pinch (78-96), then **STILL (96-233)**; "and hum" (111): eyes close, the cheeks PUFF (only grow), the face reddens, squeezed notes press at his fingers; **THE PROMPT "PINCH + HUM" (ov_prompt, 108-194)**; **THE PAUSE 128-188: CALM** (the viewer tries it): BEAN holds, a slow blink (148-154), ONE gentle gag: the PIGEON on the rail tries it too (puffs into a ball 140-176, deflates "pff" 186) |
| 3 DIES | 194-251 | home | sun | seamless 194 | "See?" one eye rolls to the lens (194-200); **the LAST NOTE squeezes out (198-206), SPUTTERS (206-220) and DIES (220: droops, wilts, flops onto the deck 220-232, X eyes)**; he lets go + EXHALES "PAH" (226-238, cheeks deflate); **the camera pushes into his NOSE (233-251)**, he goes cross-eyed watching it |
| 4 INSIDE | 251-538 | head | head | **HARD 251** (match cut) | the pull back out of the nostril doors (251-272) to the whole cut-away head (C4house, still 272-436); the bellows pump, AIR BEANS climb the throat, pass the SINGER ("mmm") and turn musical, **TIPTOE through the trapdoor and OUT of the nostrils as notes (279-365)**; "mouth stays shut": one air bean tries the MOUTH DOOR (326-336: locked, rattle), shrugs (336-350); **"Pinch the nose": THE GIANT PEG swings in (352-363) and CLAMPS the nose tower (365: CLAMP!)**; the air PILES UP behind the nostril doors (368-440, banging 400-440); the glide to C4cheek (436-454); **"cheeks puff up": the CHEEK room inflates like a balloon (448-478)**; **"the sound chokes": the crowd squashes the singer (488-500), his last note STRANGLED (500-516)**; hold |
| 5 TURN | 538-572 | head | head -> onair 542-554 | **HARD 538** | a STILL frame in the NOSE STUDIO (C5studio): the nose bean grabs the cord (538-540), **YANKS (541): the SHUTTERS fly open (541-546), the low sun POURS in (two hot shafts, long shadows), the ON AIR lamp lights (546)**; he squints, taps the mic, grins (550-566) |
| 6 TALK | 572-697 | head | onair | **HARD 572** | C6talk (the head's front, sunlit): **"Your nose TALKS too": the nose bean talks into the megaphone, squiggles out of the nostrils (587-610)**; the glide to C6letters (609-624), held; **"Every M (628) and every N (649)": the trapdoor DROPS, a big red 3D "M" bursts out of the NOSTRILS (628), an "N" (649)**, while yellow E / A / E / O / S letters leave through the MOUTH door (618-664); M + N take a little bow outside in the sun |
| 7 COLD | 697-803 | head | onair | seamless 697 | **"That's why with a cold": a generic green COLD GERM bounces in along the ledge (699-714) carrying a gooey CORK and JAMS it into the nostril doors (716-722: SPLOT 720)**, dusts its hands, smug; the push to C7bonk (734-752, in the gap), held; **"my": the M flies up the nose and BONKS the cork (758), drops back and comes out of the MOUTH as a dizzy "B" (762-768); "nose": the N BONKS (770) and comes out as a dizzy "D" (775-780)**; B + D hang outside the mouth door, dazed (to 803) |
| 8 PEAK | 803-852 | home | meme | **HARD 803** + flash | THE MEME (rule 4); "BY DOSE" bubble (805-852); the sniff (836); out on the hard cut |
| 9 FOLLOW + LOOP | 852-936 | home | sun | **HARD 852** | BEAN (healthy) holds up the FOLLOW sign (852-864: dip, up, bounce, held); wink (880-890); THE LOOP: the sign goes down out of frame with his hand on the pole (898-908), he turns back to 3/4 profile (900-918), closes his eyes (908-914), HUMS (notes from 906/912); the camera glides back to C1hum (900-936) = frame 0 |

## Beat list (frame per key word; story.ts W / WF / BEAT; word ends in WEF)
You 0 | can't 7 | hum 16 | nose 30 | closed 37 (ends 50) | Try 54 | it 62 | Pinch 74 | nose 86 | and 106 | hum 111 (ends 124) | (PAUSE
128-188) | See 194 | It 215 | dies 220 (ends 235) | A 251 (snapped) | hum 257 | air 270 | sneaking 279 | out 292 | nose 307 | mouth 326 |
shut 342 (ends 355) | Pinch 363 | nose 377 | air 408 | trapped 418 | cheeks 450 | puff 460 | up 468 | sound 490 | chokes 502 (ends 518) |
Now 538 (snapped from 537.5) | weird 548 | part 556 | Your 572 (snapped) | nose 578 | talks 587 | too 597 | Every 617 | M 628 | every
640 | N 649 | comes 658 | nose 678 (ends 691) | That's 697 | cold 717 (ends 734) | my 753 | nose 765 | turns 775 | into 785 (ends 803) |
by 803 (snapped from 804.3) | dose 817 (ends 833) | Follow 852 (snapped) | facts 891 (ends 905).

## Key reads (>= sizes at phone size; check in the named cameras)
**frame 0** (C1hum: BEAN's blissful closed-eyed hum + >= 3 dark NOTES leaving his NOSTRILS (the biggest >= 4 % of the frame height) against
a clean glowing sky; the peg visible on the line); **the peg SNAP onto his nose** (in profile, the peg >= 6 % of the frame height); **the
point AT THE VIEWER** (real 3D arm, big); **the pinch** (thumb + index ON his nostrils); **the puffed red cheeks** (huge by 194); **THE
PROMPT** ("PINCH + HUM" >= 6 %); **the dying note** (sputter + flop, >= 4 %); **the head house read** (the nose / mouth / throat obvious
in ONE frame: C4house); the notes leaving the nostrils; the locked mouth door; **the giant peg CLAMP** (profile); the pile-up; the cheek
balloon; the squashed singer; **THE TURN** (cord + shutters + sun + ON AIR in one still frame; "ON AIR" >= 6 %); **the M / N out of the
NOSTRILS vs the other letters out of the MOUTH** (letters >= 6 %); **the cork + the BONK + M -> B / N -> D** (side-on); **the meme** (head
>= 40 %, the drip, the tissue, "BY DOSE" >= 6 %); **"FOLLOW" >= 6 %**.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): `TOTAL` (936), `MIX_SAMPLES` (1497600), `FPS`, `BEAT`, `FLASHES` ([803]), `SHOTS`, `shotAt`, `shotStart`, `XFADE` ({}),
  `LOOK_RAMPS` ([head -> onair 542-554 head]), `SUN_FROM` ({2:1, 3:1, 8:1, 9:1, 6:5, 7:5}), `Look` ("sun" | "meme" | "head" | "onair"),
  `Place` ("home" | "head"), `HOME`, `HEAD`, `inHome`, `inHead`, `inTalk`, `inPlace`, `keys`, `beat2`, `pair`, `smooth`, `glide`, `clamp01`,
  `along3`, `polyLen3`; overlays: `PROMPT`, `BUBBLE`, `popAt(f, f0, f1, inn, out)`, `layersAt(f)`;
  state: `homeAt` (hum, eyes, pegJig, pegFly, snap, pegOn, jam, cross, turn, point, toPeg, pluck, pegBack, pinch, hum2, puff, red, press,
  blink, pigeon, see, sputter, die, exhale, push), `noseNotes(id, t)` ({k, age, jam}[]; `NOTE_P` 12, `NOTE_LIFE` 30), `houseAt` (flow,
  sing, sneak, mouthTry, rattle, pegIn, clamp, clampHit, pile, bang, cheek, squash, choke, aph), `turnAt` (grab, yank, shutters, sun,
  onAir, grin), `LETTERS` + `letterAt(id, t, i)` ({P, s, ch, bonk, dazed, on}), `coldAt` (speak, velum, mouthOpen, germIn, plug, splot,
  smug, bonk), `memeAt` (meme, drip, sniff, droop, blink, tear, tissue, shiver), `endAt` (sign, wink, down, turnBack, eyes, hum);
  geometry: **`beanNose(id, t)`**, `BEAN_HEAD_Y`, **`germSoles(id, t)`**, `LUNG_PATH`, `NOSE_PATH`, `MOUTH_PATH`, `OUT_NOSE`, `OUT_MOUTH`,
  every contract point in "Places"; palettes `HM_PAL` (+ `EYE_PAL`, `BF_PAL`, `WT_PAL`, `NC_PAL` compat); `CAMS`, `RIDE`, `PORTAL_SPANS`
  ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `HOMED`, `HEADD`, `worldSun`, `rigAt`, `class Sets` (sets_home `HomeShell`, sets_head `HeadShell`: it
  builds + animates THE SHUTTERS on turnAt.shutters); looks.ts `LookDef`, `LOOKS` (all 4), `SunKey` ("sun" | "head" | "onair"),
  `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK` (sun, motes, haze, eyeShaft, noseShaft, onAir, glow), `fkAt`,
  `class LightFx` (lightfx_place `HomeFx`, `HeadFx`).
- body.ts (b): `velumAt(id, t)` ({hinge, open}), `mouthDoorAt` ({c, open, rattle}), `cheekAt` ({c, r}), `nostrilDoorsAt` ({c, open, shut}),
  `PILE_FRONT`, `pileAt` ({front, n}), `giantPegAt` ({tip, open, on}), `corkAt` ({c, squash, plugged}), `class Body`.
- props.ts (b): `PEG_AT`, **`pegSt(id, t)`** ({P, spin, open, home, onNose, grip, on}: the hero peg), `CORD_AT`, `cordAt` ({handle}),
  `MEGA_AT`, `ONAIR_AT`, `onAirAt` ({c, lit}), `class Props`. **ov_prompt.tsx (b): `PromptCard({f})`; ov_bubble.tsx (b): `BubbleCard({f})`**.
- cast.ts (c): `castAt(id, t, cam, light)`, `Who` ("bean" | "pigeon" | "cat" | "singer" | "air" | "nosebean" | "germ"), `BEAN_SC` (0.95),
  `CREW_SC` (0.8), `beanAt(id, t)` (soles), `headAt(id, t, who?, i?)`, `noseAt` (= beanNose), `mouthAt`, `handAt`, `SINGER_AT`,
  `NOSEBEAN_AT`, `PIGEON_AT`, `CAT_AT`.
- fx.ts (c): `fxAt(id, t, cam): FxPlace[]`.

## Looks (looks.ts; first pass in place)
sun (the low golden sun over the town, bearing 235 / 9 deg: long shadows across the deck toward the camera, blue shade under the rail,
warm haze over the roofs, a glowing clean sky behind BEAN's head) -> head (the eye-window sun, bearing 35 / 16: a warm shaft across the
rooms, blue shade in the throat, a warm hazy sky outside) -> **onair (THE TURN 542-554: hotter + lower, bearing 20 / 8: the nose shafts,
long shadows, contrast up, the shade stays blue)** -> meme (the balcony, punchier + a touch cooler: he has a cold; Hum.tsx MEME_GRADE; never
murky) -> sun (9 = EXACTLY the hook's look for the loop).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/hm_<name>/videos/hum/` (already created, with videos/bridge + videos/common;
merge base = /home/user/lookmatch/hum_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Hum.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WF / WE / BEAT and tell
the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the lead merges.
Do NOT touch src/videos/hum (the lead's base), src/videos/blind or any other short (copy what you reuse INTO your sandbox under your own
prefix), or any other sandbox. **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | hm_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_home / sets_head (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS + THE OVERLAYS | hm_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art), `props.ts`, `props_*.ts` (props_tex, props_draw), **`ov_prompt.tsx`, `ov_bubble.tsx`, `ov_*.tsx`** |
| c CAST + FX | hm_cast | `cast.ts`, `cast_*.ts` (cast_nb, cast_bsb, cast_p3, cast_kit, cast_bean, cast_hb, cast_yawn, cast_crew, cast_ptr, cast_fgb, cast_body, cast_folk, cast_officer, cast_editor, cast_wt), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox hm_sets)
Story state you read: turnAt (shutters, sun, onAir), LOOK_RAMPS, the HOMED / HEADD contract points (the openings for body's doors,
trapdoor + cheek; the laundry line's sag passing exactly through PEG_HOME_L for props' peg). sets_home.ts, sets_head.ts, lightfx.ts, lightfx_place.ts carry BUILD
headers: follow them.
- **THE BALCONY (sets_home.ts; HOMED)**: a sunny little rooftop balcony (warm deck planks, a white rail + geranium boxes, a lemon tree, a
  deck chair, the laundry line posts + line + socks; the hero peg + towel are props'), the storybook town falling away (terracotta roofs,
  chimneys, a distant hill) into the low sun + haze, SHARP. **Frame 0 must STOP THE SCROLL**: a clean, glowing sky behind BEAN's head so
  the dark notes read; the line + towel screen-right. Calm band behind his head in the front cameras. **Watermark corner = clean sky.**
  Background gags (periods dividing 936): the towel sways (props), a weather vane, a chimney's smoke ring every 78 frames, far pigeons.
- **THE HEAD HOUSE (sets_head.ts; HEADD)**: the cut-away doll's house (BEAN's head silhouette: hair thatch, cap roof, ear, the RED NOSE
  TOWER, chin; an inked skin-coloured wall section at the cut), the rooms (basement, throat stairwell, voice-box landing + stage, junction,
  trapdoor frame, mouth room, cheek opening, nose corridor, THE NOSE STUDIO (egg-crate foam, a desk), the nostril door openings, the eye
  window + curtain, the attic), the outside ledge under the nose, **THE BRIDGE SHUTTERS** (blue wooden, closed until turnAt.shutters flings
  them open 541-546 with an overshoot: THE TURN's cause), a warm hazy sky with clouds. Background gags: a slow pendulum clock in the
  junction, the eye-window curtain breathing, a sleepy thought-bean in an attic hammock.
- **LOOKS (looks.ts)**: tune all 4 per RULE 3.
- **LIGHTFX (lightfx.ts + lightfx_place.ts HomeFx / HeadFx, all NOINK, transparent, depthWrite false)**: the balcony's warm haze over the
  roofs + sun bars + motes (periodic over 936), the eye-window shaft (head), **THE TURN's two nose shafts** (growing with turnAt.shutters,
  dust swirling, long shadows) + the ON AIR glow. **Guards: never over a face, the notes, the letters, the cork, the overlays' boxes.**

### b. INTERIOR / PROPS + THE OVERLAYS: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox hm_interior)
Story state: homeAt (pegJig, pegFly, snap, pegOn, pluck, pegBack), houseAt (all), turnAt (yank, onAir), coldAt (velum, mouthOpen, plug,
splot, bonk), LETTERS / letterAt, NOSE_PATH / MOUTH_PATH / LUNG_PATH, beanNose, germSoles, PROMPT / BUBBLE / popAt, HM_PAL. See the body.ts
+ props.ts + ov_prompt.tsx + ov_bubble.tsx headers for every item. Musts:
- **THE HERO PEG (props pegSt)**: a chunky cartoon wooden clothes-peg (>= 6 % of the frame height on his nose in C1hum): on the line at
  frame 0 + 92-935 (THE LOOP), the jiggle, the tumble, **the SNAP exactly on beanNose (32)**, riding his nose, plucked (77), flicked back
  onto the line (78-92). THE TOWEL (its corner droops while the peg is away).
- **THE AIR CROWD** (instanced fluffy cloud beans: climb, turn musical, tiptoe out of the nostrils as notes; the PILE (only grows); the
  overflow into the cheek), **the bellows, the trapdoor, the mouth door + padlock, the cheek balloon (only grows), the nostril doors,
  THE GIANT PEG (the same peg design, huge: the CLAMP in profile), THE LETTERS (chunky extruded 3D, faces, >= 0.35 m; M / N red, mouth
  letters yellow, B / D dizzy), THE CORK** (gooey, cartoon, squash on the BONKs).
- **The studio kit**: the MEGAPHONE, the mic, the desk, THE CORD + handle (cordAt), **the ON AIR lamp** (lit on turnAt.onAir, "ON AIR"
  spelled exactly, >= 6 % in C5studio).
- **THE OVERLAYS**: ov_prompt.tsx "PINCH +" / "HUM" chalk slate (PROMPT.box, pop 108-114, STILL to 188, out 188-194); ov_bubble.tsx
  "BY" / "DOSE" bubble (BUBBLE.box + tail, pop 805-810, gone on the cut 852). Static SVG; only the pop transform changes.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox hm_cast)
See the cast.ts + fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb + cast_bsb: striped tee, messy hair, red nose, IDENTICAL in every shot; no headset): the 3/4 profile hum with closed
  eyes + SHUT mouth (frame 0); **his nose tip EXACTLY at beanNose**; the snap reaction (eyes pop, nostrils pinched, recoil, cross-eyed);
  the turn to the lens; **"Try it." = a REAL 3D arm + pointing hand at the lens** (blind cast.ts pointAtViewer); the same arm to the peg
  (pegSt().grip), pluck, flick, **the 3D PINCH on his nostrils**; the puffed cheeks (cumulative) + reddening + strain; the pause (calm,
  one slow blink); "See?" the eye roll; the exhale; cross-eyed on the push; **THE MEME** (rule 4: the cold face, the drip, the tissue in
  hand, the scarf); FOLLOW (the sign IN his hand, >= 6 %), the wink, THE LOOP (sign down with the hand on it, the turn back, eyes close,
  the hum pose = frame 0).
- **THE PIGEON** (the pause gag: it puffs itself up 140-176), **THE CAT** (background), **THE SINGER** (the voice box: "mmm" hum, squashed,
  strangled, sings the letters), **THE HERO AIR BEAN** (tries the mouth door, bangs on the nostril door), **THE NOSE BEAN** (the cord YANK
  side-on with his hand ON cordAt().handle, squint, grin, talks into the megaphone), **THE COLD GERM** (generic: hops in, carries the cork,
  rams it home, smug, cackles).
- **FX** (fx.ts header): THE NOSE NOTES (noseNotes: frame 0 + THE LOOP), SNAP!, motion arcs, the point's ticks, the squeezed notes at the
  pinch, the sputtering / wilting note, the PAH puff, CLAMP!, bang ticks, the cheek's stretch lines, the choke, the shutters' dust, the
  ON AIR rays, the megaphone squiggles, the letter exit pops, SPLOT!, BONK!, dizzy stars + the swap puff, the sniff, the wink sparkle.
  Nothing over faces, nothing in the watermark corner, no fx 900-935 except the nose notes (the loop converges on frame 0).

**cam (lead, second wave, not a build agent):** story.ts CAMS + RIDE + Hum.tsx CAP_Y after the merge: frame 0 (the scroll-stopper), the
glide to the front (40-54), the pinch close-up (still 96-233; PROMPT.box clear of his head), the nose push + the MATCH CUT at 251, the head
house wide + the cheek glide, the turn still, the talk / letters glides, the bonk frame, the meme (his mouth at BUBBLE.tail), the follow +
THE LOOP glide (900-936).

## AUDIO (sound agent; audio = /home/user/hum-short/audio/mix.wav, muxed by out/runhum.sh with -shortest)
Copy the synth pipeline from **/home/user/blind-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles / notification sounds / broadcast
idents) into /home/user/hum-short/audio/, retarget build.py (FPS 30, **TOTAL 936, DUR 31.2 s, N = 1497600 samples, 48 kHz stereo**, assert
`TOTAL * SR // FPS == N == 1497600`; voice = ../voice/voice.wav (30.28 s, 48 kHz MONO: centre; the 2 s pause 128-188 is already in it),
words ../voice/words.json (keys "w", "s", "e")), and write **mix.wav: exactly 1497600 samples, integrated -15 LUFS, true peak <= -1 dBTP**
(+ stems: stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and wave (frames ==
1497600). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (can't hum,
nose closed, try it, pinch your nose, and hum, see it dies, air, through your nose, mouth stays shut, pinch the nose, trapped, cheeks puff
up, chokes, now the weird part, your nose talks too, M, N, with a cold, my nose, by dose, follow). No reverb on the narration. **Cut
everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 251, 538, 572, 803, 852, 936]); 74, 194, 697 are seamless (no gate); the match
cut at 251 may carry a whoosh ACROSS the cut (it starts 233 and lands 255).** **THE LOOP: the last 0.3 s must flow into frame 0's sound
(the hum tone is ALREADY sounding at frame 0: the loop tail's hum (906-936) continues straight into it, same pitch + phase-continuous;
no hard tail, no fade to silence).**

**THE HUMS MUST BE SYNTHESIZED, NEVER A REAL VOICE**: a warm nasal "mmm" = a sine / sawtooth glottal source (~130-150 Hz, gentle vibrato
5 Hz, +-1.5 %) through nasal FORMANTS (a strong low nasal resonance ~250-300 Hz, an anti-resonance / notch ~ 800-1200 Hz, soft upper
formants ~2.2 / 3.3 kHz, lips closed = no bright mouth formants), its pitch following a cheeky little tune (own composition). Variants:
(1) **FREE HUM** (frame 0-32 + the loop 906-936): open, warm, happy; (2) **THE PEG SNAP CUT** (32): the hum chops off instantly into a
muffled "mmp!" (a 30 ms pressure bump, then silence: the tract sealed); (3) **THE PINCHED HUM** (111-206): the same tone but SEALED: muffled
(low-pass ~500 Hz, no nasal radiation), its level DROPPING + a rising strain (pitch creeping up ~1 semitone, a pressure "fullness"),
fading to a strangled whine by ~200; (4) **THE DYING NOTE** (198-232): a tiny squeezed note that sputters (amplitude-modulated pfft-pfft
puffs), pitch DROPPING (a sad slide down ~an octave), and a little "plip" as it flops on the deck (232); (5) **THE SINGER'S HUM** in the
head house (257-500): the same nasal "mmm" but a touch more "inside" (a soft room), with a pitch-wobble tune; (6) **THE CHOKE** (500-516):
the singer's note strangled: pitch up + squeezed + cut to a "hrk" (a short noisy formant burst). The M / N letters (628, 649) each get a
short bright nasal "mm!" / "nn!" blip (synth, nasal formants), the mouth letters little open "ah / oh" synth vowel blips (formant-swept
noise + tone, cartoon, NOT speech); the B / D come out as blunt stopped "b'!" / "d'!" plosive blips (a click + a short muffled tone).

**THE BED DURING THE PAUSE (128-188) IS QUIET** so the viewer can hear their own hum: no music melody, no sfx, only a very soft warm room
tone + birds far away (~ -38 LUFS short-term) and BEAN's pinched hum ducked well down (it must not mask the viewer's own attempt); no
swells, no risers, no tick. "See?" (194) lands on a tiny "ta-da?" pluck.
**The PEAK must be LOUD and COMEDIC (but deadpan)**: at the hard cut 803 everything cuts dead: a wet, nasal comedy "HONK" (a synthesized
stuffy-nose blow: a band-passed buzzy noise + a low tone), a sad trombone-like synth "wah-wah" (own, short, 2 notes) under "dose", a wet
SNIFF (836: filtered noise swept up), a tiny tissue rustle (840-850); CUT DEAD at 852.

**THE CONCEPT FOR THE SOUND: A HUMMING MUSIC BOX + A LITTLE RADIO STATION.** Two motifs: (1) THE HUM tune (the synth nasal "mmm", a cheeky
6-note phrase, own composition) carries the hook and returns in the head house (the singer) and at the loop; (2) a bouncy ukulele + pizzicato
+ soft glockenspiel bed (own) that turns into a jaunty "radio jingle"-style shuffle after THE TURN (generic, own, no real station ident).
Sound world: the balcony = soft swifts / far pigeons, a distant town hum, a light breeze, the towel flapping; the head house = a cosy wooden
house tone, creaky stairs, the bellows' leathery "fwoo-fwoo" (synth), tiny tiptoe ticks; the nose studio = a radio hiss + the sun's
warm "shimmer" after the turn.

| frame | cue |
|---|---|
| 0-32 | the balcony: birds, breeze; **THE FREE HUM** (synth nasal tune) on from frame 0 (the loop's landing: already sounding); the peg jiggle "tk-tk" on the line (14-20), a "fwip" launch (20) + a tumbling whirr (20-32) |
| 32-74 | **SNAP! (32: a wooden clack + spring "boing" + the hum chopped "mmp!")**; the jammed notes: a squished "mnk" (33-40); a deadpan beat (40-50: silence + birds); the glide whoosh (40-54); the point: a playful "you!" pluck (58) |
| 74-128 | the pluck "pok" (77) + a flick whoosh (78-83) + the peg's "tick" back on the line (92); the pinch: a squeaky rubbery "squeak" (88); "and hum": **THE PINCHED HUM starts (111)**; the prompt slate pops (108: a chalky "tok") |
| 128-188 | **THE PAUSE: QUIET** (see the concept): room tone + far birds only, BEAN's pinched hum straining but very low; the pigeon's tiny "pff" (186) |
| 188-251 | the slate pops away (190: soft); "See?" a "ta-da?" pluck (194); **THE DYING NOTE: squeeze, sputter "pfft-pfft", sad slide down, "plip" (232)**; the exhale "PAH" (226-238: a breathy synth puff); the push-in whoosh starts (233) and carries across the cut |
| **251** | HARD CUT (the match cut: the whoosh lands 255): the house tone; the bellows "fwoo-fwoo" (from 251); creaky stairs; **THE SINGER'S HUM (257-500)**; the air beans' tiptoe ticks (279-365); notes popping out of the nostrils as little glock "plinks" (290-365); the mouth door rattle + padlock clink (330-336) + a shrug "hm" synth (340) |
| 352-440 | the giant peg's swing whoosh (352-363) + **CLAMP! (365: a huge wooden clack + spring + a muffled thud; the hum muffles)**; the pile-up: squishy "squonk"s rising in density (368-440: only grows) + door bangs on the pairs (400-440) |
| 440-538 | the cheek balloon inflating: a rubbery rising squeak-stretch (448-478) + a taut "eek" (478); the squash (488-500: a squeeze "hnnng") + **THE CHOKE (500-516: strangled, "hrk")**; then a held silence + room tone (518-538: comic pause) |
| **538** | HARD CUT THE TURN: a dim radio hiss; the cord grab (538) + **the YANK (541: a rope "zzip") + the SHUTTERS flung open (542: a double wooden "BANG-BANG") + the SUN POURING IN (a warm rising shimmer / choir-pad swell, own synth, 542-554) + the ON AIR "ding" (546)**; the music turns into the jaunty radio shuffle under "the weird part" (548-570), low |
| **572** | HARD CUT: the radio shuffle (ducked); the megaphone talk: a squeaky "blah-blah" synth squiggle out of the nostrils (587-610); the letters: mouth letters "ah / oh / ss" synth blips (618, 635, 640, 658, 664), **M "mm!" (628) + N "nn!" (649): bright nasal blips + a "pop" each as they burst out of the nostrils** |
| 697-803 | the germ's hops "boing-boing-boing" (704, 709, 714) + a sniffly cackle (synth, generic), **SPLOT! (720: a gooey squelch)**, hand-dusting pats (724-730); **BONK! (758) + "b'!" (764); BONK! (770) + "d'!" (776)** + dizzy "twirl" chimes (762-803); everything thins out before the cut |
| **803** | HARD CUT THE PEAK (see the concept): the HONK + the sad "wah-wah" + the SNIFF (836) + tissue rustle; LOUDEST comic moment; CUT DEAD at 852 |
| **852** | HARD CUT FOLLOW: the hook tune's warm reprise (ukulele + glock), the FOLLOW sign "bloop" + sparkle (854-864), the wink "ting" (884); THE LOOP: the sign whoosh down (898-908), **the FREE HUM fades IN from 906 and is at full level by 930: it IS frame 0's hum** (the tune's phrase lands on its pickup into frame 0) |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in. Steps ONLY at: the hard cuts (251, 538, 572, 803, 852) and the
  frame-pair alternations named in story.ts.
- **Seamless boundaries 74, 194, 697 + THE LOOP 935 -> 0**: every module draws as a function of the global frame (inHome / inTalk); nothing
  may change between frames 73/74, 193/194, 696/697 except continuous motion; frame 935 + 1 == frame 0.
- **THE PAUSE 128-188 is CALM**: the camera holds (no drift), no new fx except the pigeon gag + the slow squirm; the prompt slate is still.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the exception for the nose push).
- **Hands meet their things exactly**: BEAN's pinch / the peg = beanNose; the pluck grip = pegSt().grip; the nose bean's hand =
  cordAt().handle; the germ's hands on corkAt().c until 716; the hero air bean's hand on the mouth door handle (mouthDoorAt) (cast and
  body / props BOTH read story: never offset one locally).
- **Props, effects sane**: nothing crosses a face; held props drawn IN the hand; no limb cut by a canvas edge; no floating parts.
- **Characters fully in frame on the key words (arms present)**: BEAN + the notes on "hum"; BEAN + the peg on "nose closed"; the point on
  "Try it"; the pinch on "pinch your nose"; the puffed cheeks on "and hum"; the dying note on "dies"; the nostril exits on "through your
  nose"; the mouth door on "mouth stays shut"; the giant peg on "pinch the nose"; the pile on "trapped"; the cheek balloon on "cheeks puff
  up"; the singer on "chokes"; the cord + shutters on "now the weird part"; the megaphone on "talks too"; the M / N leaving the nostrils on
  "M" / "N"; the cork + germ on "cold"; the BONK + B / D on "my nose"; the meme on "by dose"; BEAN + FOLLOW on "follow".
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face; no haze over a character.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, INSTANCE repeats (the air crowd, roof tiles, planks, motes), textures <= 2048; canvases redraw only
  when their content changes (letters, signs, overlays).
- Typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.hm.json 2>&1 | grep "sandboxes/hm_<name>" | grep -v TS6133`
  (never the full-project tsc: it can OOM).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/hm_<name>/index.tsx COMP=HumShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/hum/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"400":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: HEAD is x +1000), but turn it OFF before reporting. Delete scratch stills you no
  longer need.
- Check frames: hook 0, 8, 20, 26, 32, 34, 40, 48, 54, 58, 66, 73/74 | try 77, 82, 88, 96, 111, 130, 150, 170, 186, 193/194 | dies 198,
  206, 214, 220, 228, 236, 244, 250 | inside 251, 258, 272, 290, 310, 330, 345, 358, 365, 380, 410, 440, 450, 465, 478, 495, 505, 516, 537 |
  turn 538, 540, 541, 543, 546, 550, 560, 571 | talk 572, 590, 610, 622, 628, 632, 649, 653, 664, 680, 696/697 | cold 704, 714, 720, 730,
  745, 752, 758, 762, 770, 776, 790, 802 | peak 803, 806, 812, 826, 836, 846, 851 | follow 852, 858, 864, 885, 900, 910, 920, 930, 935 (vs 0).
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
