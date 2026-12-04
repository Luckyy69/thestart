# "Gut Texts" (why you get butterflies in your stomach): build brief (shared by all agents)

Bean Stories short #34. Vertical cartoon science short, 29.33 s (TOTAL **880 frames @ 30 fps** = `BUTTERFLY_FRAMES`; voice 28.28 s,
last word "you." 836-843 + a 1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Déjà Vu" (src/videos/deja, brief /home/user/lookmatch/DEJA_BRIEF.md). **READ THE QA:
/home/user/lookmatch/DEJA_QA_A.md + DEJA_QA_B.md + SHOWER_QA_A.md + SHOWER_QA_B.md (+ HANGRY_QA_A/B, CHILI_QA_A/B): every finding
there is a mistake you must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system,
captions, watermark, BEAN, the kits (already copied in from deja's FINAL versions: sets_kit / sets_tex / sets_btex / sets_dzkit /
sets_dztex / sets_paint / sets_mat / sets_ph / lightfx_kit / cast_kit / cast_bean / **cast_hb** (BEAN's head + body + the never-flipping
arm solve) / cast_yawn / cast_body / cast_folk (`armsFn` / `frontFn` / `coat` / `ring` / `flush` hooks, deja's walk `stride`) /
**cast_officer** (THE OFFICER BEAN: reuse him) / cast_editor (edIK) / fx_draw / fx_pop / fx_cards / fx_nose / **fx_port** (the eye
drawings + NEW placeholder `drawButterfly` / `drawChat` / `drawPhone`) / body_kit / body_mat / body_tex / props_tex / props_draw).
Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **deja** (the latest everything): sets_hq.ts + body_hq.ts (THE BRAIN HQ room + console), sets_street.ts (the low-sun storybook
  street = gut town's houses), sets_lab.ts (the turn's light change), lightfx_place.ts (sun shafts, motes, the blind stripes, the scan
  glow), fx_vision.tsx (BrainIris = TummyIris's model; ScanWipe = NerveWipe's model), cast.ts (BEAN via cast_hb, the meme head layer,
  the officer, the walk cycle), fx_dj.ts.
- **shower** (the studio / curtain cloth, the window sunbeam), **hangry** (cast_brain.ts, body_stress.ts), **chili** (the market street
  houses + cobbles, the peak burst), **blush** (body_lever.ts = THE RUN! LEVER's model; fx_blush pop-art burst), **growl** (cast.ts: the
  STOMACH crew = THE STOMACH's model).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, no real logos / brands / product names /
app logos** (the phone is a generic rounded slab, the chat UI generic: a header "GUT" + a drawn butterfly avatar, rounded bubbles, NO
real app's colours or icons; the theatre has no school name). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.**
Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Butterfly.tsx; captions take a per-frame `y`,
Butterfly.tsx CAP_Y; **CAP_WORDS strips the quote marks** ('"Hey!' -> 'Hey!', 'going?"' -> 'going?') and snaps the words that start on
a hard cut to switch exactly on the cut frame). **Emoji are DRAWN, never typed** (headless Chrome has no emoji font: the 🦋 in "GUT 🦋"
and in the chats is fx_port `drawButterfly`).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Butterflies in your stomach are a stress alarm."), climbing to ONE twist: **your gut has its
   OWN nervous system (hundreds of millions of nerve cells) and it talks to your brain WAY MORE than your brain talks back: the
   butterflies are your GUT TEXTING YOU.** Button: BEAN reads the gut's text ("u got this" + a butterfly), breathes, and walks out
   into the warm spotlight. Facts (SCRIPT.md): fight-or-flight shifts blood from the gut to the muscles (Cannon 1915; Browning &
   Travagli 2014); the enteric nervous system has ~200-600 million neurons (Furness 2012: **keep it fuzzy: "HUNDREDS OF MILLIONS", never
   an exact count**); ~80 % of vagus fibres are afferent, gut -> brain (Breit et al. 2018): **the message COUNTER ends at 80 up vs 20
   down (~4 : 1)** while the visible replies are a few tiny "k"s.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 18 frames, eased, the subject in frame
   on EVERY frame: no whips**) + 1 **TUMMY IRIS** (26-40: a circle opens from BEAN's tummy onto GUT TOWN, "stomach" 24) + 2 SEAMLESS
   shot changes (**298** in gut town: the map glide lands in the emptied square; **616** in the nerve city: the rise up the vagus cable)
   + 6 HARD CUTS (**82** "When" -> HQ; **131** "ready" -> backstage; **173** "Blood" -> the gut map; **400 THE PEAK**; **440 THE TURN**;
   **712** "So" -> the button) + 1 **NERVE WIPE** (close 474-484, shut 484-486, **the cut at 486 = THE SECOND BRAIN**, opens 486-498).
3. LIGHT: low sun, long shadows, blue shade, haze. **BACKSTAGE at a school talent show at GOLDEN HOUR** (the low sun pours in
   horizontally through the half-open scenery DOCK DOOR from screen-left: long raking shadows to screen-right, blue shade, dusty golden
   haze; WARM STAGE LIGHT leaks through the curtain gap) -> **GUT TOWN** (the stomach's cosy little town, lit by its big warm SUN LAMP
   low on the skyline: long shadows toward camera, blue shade, peach haze) -> Brain HQ (dim + cosy, the LIVE monitor) -> THE PEAK (a
   queasy green spotlight backstage) -> **THE TURN "Now the weird part" (440, HARD CUT in, then a STILL camera): the stomach yanks the
   town's big LIGHT SWITCH (440-446): the SUN LAMP clicks off (446-458): the warm light dies, the town drops to a cool NIGHT BLUE, and the
   hidden NERVE NETWORK in its streets glows up CYAN (450-470)** -> the NERVE WIPE -> **THE SECOND BRAIN**: a glowing blue nerve-network
   city at night, cool haze -> backstage again, golden, BEAN walks out into the warm spotlight. **The turn must READ at once as a light
   change, with its CAUSE (the switch + the lamp going out) visible in the same still frame.**
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 400 ("flutter.") to BEAN PALE GREEN and wobbly,
   cheeks puffed, eyes spiralling, a SWARM of cartoon butterflies pouring out of his collar and the corners of his mouth: held to the
   hard cut at 440 (it never fades).**

## Lessons from the deja + shower QA (binding)
- **Characters stand ON the ground** (deja QA A#1 / B#2: buried feet): every floor in this short is at **y 0** (backstage boards, gut
  cobbles, the nerve plaza: NO raised slabs under a walk lane). If a set adds a slab, it exports its height and cast adds it. Sneakers
  drawn at the leg ends (deja QA A#18), never stumps.
- **Props never cover faces** (deja QA A#2 the mug, A#6 the stamp): BEAN's phone below his chin (the screen faces camera), the
  stomach's phone at its lap, the officer's hands on the lever handle at chest height, beside (never over) his face.
- **Sound words never cover the label they comment on** (deja QA A#3): "CLANG!" sits BESIDE the tower, never over "STRESS ALARM";
  the slam star never over "RUN!"; nothing over "ARMS" / "LEGS", "SECOND BRAIN", the label, the counter's digits, the phone's chat.
- **No coplanar faces / z-fighting** (deja QA B#1: the tile wall): skin boxes end >= 1 cm off the faces they back; signs >= 1-2 cm
  off their boards / walls; the counter's face >= 5 mm off its box; tape >= 2 mm off the boards; the manhole >= 3 mm above the cobbles.
- **Captions off faces + key labels**: CAP_Y per shot (Butterfly.tsx), every switch on a hard cut or in a word gap; the cam pass
  re-checks (C11phone: the phone's chat vs the caption band!).
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable ON EVERY FRAME of every move:
  the LIVE monitor (C3hq: its top edge below 0.13 of the frame), the STRESS ALARM sign, the town sign, the road signs, the label, the
  brain building, the chat bubbles, the counter: none there. Check the glides 6-22, 222-244, 274-300, 470-486, 530-552, 612-640,
  738-756, 780-820.
- **Everything readable fully INSIDE the frame on every frame it is on** (bubbles, signs, the label, the counter, chats): anchor
  toward screen-centre, hold >= 10 frames.
- **Characters fully in frame, ARMS PRESENT** on their key words; **no arm-pose snaps** (deja QA B#12-13, A#21): cast_hb solveArm
  (fixed elbow side); pose changes cross-fade along a path >= 8 frames; two-drawing alternations change ONE small part.
- **Props stay IN hands, no teleporting props** (deja QA B#3 the stamp, A#15 the index cards): the phone, the officer's grip on the
  lever, the stomach's switch-pull: drawn on the hand's card every frame, travel >= 6 frames.
- **Gestures read correctly** (shower QA B#1 thumbs reading as down; deja QA A#8 the jab): the sprinter's crouch must read as a
  SPRINTER'S CROUCH (side-on, one knee down, fingertips on the boards, bum up, eyes on the dock door); "arms out" = palms up, a shrug;
  the stomach's switch-pull = a hand ON the handle, pulled DOWN; BEAN's breath = shoulders up + eyes shut + cheeks full, then out.
- **The key action READS at phone size (key words >= 6 % of the frame height)**: "STRESS ALARM" (>= 6 % in C2square), the bell's
  swing, "RUN!" (>= 7 %), the crouch, the cars (>= 6 % in C2square), "ARMS" / "LEGS" (>= 6 % in C5fork), "HEY!" (>= 8 %) + "WHERE'S
  EVERYBODY GOING?" (>= 5 %), the meme head (>= 35 % of the frame height), the switch + the lamp in C8turn, "SECOND BRAIN" (>= 6 %),
  "HUNDREDS OF MILLIONS" (>= 7 %) / "OF NERVE CELLS" (>= 6 %), the up bubbles (>= 4 %), the hero "k" (>= 4 %), the counter digits
  (>= 6 %), the phone's "u got this" (>= 6 % in C11phone).
- **No gag revealed early**: the ARMS / LEGS signs + the fork are HIDDEN from the square cameras (C2square, C6square, C8turn: behind
  the houses / the gate: the skeleton's placeholder town shows them: FIX in sets_gut + props + the cam pass); the cars stay parked
  until 176; the tumbleweed from 300; the HEY bubble from 324; the meme only at 400; the switch stays UP until 440; the network is
  invisible before 450; the SECOND BRAIN sign lies flat (unreadable) until 512; the label from 555; the brain building is out of frame
  (or lost in haze) until the rise 612-640; no chat bubble before 628, no "k" before 677; the phone stays dark/pocketed until the buzz
  734; the chat pops at 748; the curtain parts from 798.
- **Clean meme exits**: memeAt.meme = 1 for the whole shot 7; small-part two-drawing alternations only (wobble skew, cheek puff, wing
  flaps), never two heads at 50 %; the shot ends on the hard cut 440.
- **Wipes ease <= 12 % of the frame width per frame**: story irisAt + wipeAt are trapezoids; fx_vision must not add jumps; the wipe's
  closing + opening colours MATCH at 486 (deja QA B#14: a one-frame colour flash).
- **The turn must clearly read as a light change, with its cause visible** (deja QA B#9: the blinds were off screen): C8turn holds the
  stomach + its hand on the SWITCH + the SUN LAMP on the skyline in ONE still frame; the lamp dies WITH the switch (446-458), the
  network glows up after (450-470): warm -> cool in ~12 frames, never a one-frame pop.
- Plus: no camera whips (deja QA A#13: a glide >= 20 % of the frame per frame is a whip); no fx over eyes/mouths; no near-lens
  fly-bys (shower QA B#6); no face shadow seams; pad every card that reaches / pulls / waves / types (no limb cut by a canvas edge);
  no prop tangent on a head; one shared drawing per thing (fx_port: the butterfly, the chat bubble, the phone); captions one frame
  late/early at cuts (deja QA B#17: handled by CAP_WORDS); no fx re-trigger ghosts (every show condition is a closed range).

## Read first
- Script/facts: /home/user/butterfly-short/SCRIPT.md; words: /home/user/butterfly-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; keys are ASCII-folded + lower-cased: `youre`, `hey`, `wheres`, `going`; repeats get
  suffixes: your2-9, stomach2, to2-4, and2/3, gut2/3, nervous2, of2, it2, brain2, talks2, butterflies2, you2).
- Timeline + contracts: **src/videos/butterfly/story.ts** (header = the four places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; IRIS / irisAt
  / layersAt; NERVEWIPE / wipeAt; the state functions; contract points; palettes; CAMS). Key everything off these. NEVER hard-code
  seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Butterfly.tsx (layersAt: during the iris 26-40 TWO shot layers render, shot 2 clipped to a
  CSS circle; fx_vision `TummyIris` on the rim; the peak flash at 400; fx_vision `NerveWipe` (story wipeAt) over the 3D layers, under
  the captions + watermark). Card near-cull: cards closer than 0.6 m (x scale) to the camera are dropped EXCEPT keys starting "bean".
  A card with `yaw` undefined faces the camera. **No character card receives sun shadows; a cast card key containing "|noshadow"
  casts none either.**
- **Gut town shots 5-6 share ONE timeline (gutAt + carAt, global t; seamless at 298); the nerve city shots 9-10 share ONE timeline
  (nerveAt; seamless at 616)** (story `inGut(id)` (2, 5, 6, 8), `inNerve(id)` (9, 10), `inBack(id)` (1, 4, 7, 11)): every module draws
  them identically for those ids. Shots 2 and 8 are gut town too, their own moments after a cut (gutAt has their own keys: shot 2 = the
  busy square + the bell; shot 8 = the EMPTY square + the turn).
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Butterfly.tsx CAP_Y
  (first pass 0.86-0.88; the cam pass re-checks).
- Quality bar: /home/user/deja-short/deja_vu_2k.mp4, /home/user/shower-short/shower_star_2k.mp4, /home/user/hangry-short/hangry_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 33 (the iris opening onto gut town), 250 (the fork), 420 (THE PEAK
  placeholder), 660 (texting); + 0, 60, 110, 150, 330, 455, 530, 760, 850. Placeholders everywhere EXCEPT BEAN (standing / meme
  stand-in) and the kits.
- Fast typecheck (~15 s): `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.bf.json 2>&1 | grep -v TS6133 | grep "bf_<name>"`.

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| BACK | (0,0,0) | **BACKSTAGE** in the wings of a small school theatre at a talent show, golden hour (shots 1, 4, 7 THE PEAK, 11). Boards at y 0. **The red velvet MAIN CURTAIN across at CURT_Z -2.2 (x +-4); its GAP GAP_L (0.5,0,-2.2), GAP_W 0.7 (parts to GAP_W2 1.5 on backAt.part 798-812), blazing warm stage light; the STAGE beyond: the SPOTLIGHT pool SPOT_L (0.55,0,-3.3) r SPOT_R 0.9, a dim audience far beyond. The DOCK DOOR in the screen-left wall DOCK_L (-4,1.4,0.4), 1.8 (along z) x 2.8: the LOW golden sun. BEAN: peeks at BEAN_PEEK (0.45,0,-1.95), stands on BEAN_L (0.2,0,-1.45) (tummy TUMMY_L (0.2,0.7,-1.41), head HEAD_L (0.2,1.3,-1.415)), walks out along BEAN_OUT (BEAN_L -> the gap -> SPOT_L).** BACKD camera space in sets_layout. |
| HQ | (1000,0,0) | **BRAIN HQ** (shot 3): deja's room (HQ_HW 4, HQ_H 4.2, front wall HQ_FRONT -3). **The CONSOLE CONSOLE_L (-2,0,-2.2) 1.6 x 0.7, top 1.0; the LIVE MONITOR MONITOR_L (-1.6,2.2,-2.96) 1.4 x 0.9 (the stage + the audience's eyes); the OFFICER OFFICER_L (-1.2,0,-1.7); THE RUN! LEVER RUNLEVER_L (-0.45,0,-1.95): pivot LEVER_Y 1.0, arm LEVER_LEN 0.75, angle leverAng(slam) (-0.6 rad back .. +1.15 rad thrown toward +z), the handle leverHandleL(id,t).** HQD camera space. |
| GUT | (2000,0,0) | **GUT TOWN** (shots 2, 5, 6, 8). **The SQUARE SQUARE_L (0,0,-1.2) r 2.4; the BELL TOWER BELLTOWER_L (-1.75,0,-2.7) 0.9 sq x 3.4, the bell at BELL_Y 2.75 (bellSwing), the "STRESS ALARM" sign BELLSIGN_L (-1.75,1.75,-2.24) 1.3 x 0.42; the STOMACH's mark STOM_L (0.35,0,-1.3); the LIGHT SWITCH SWITCH_L (0.95,0,-1.5), box at SWITCH_Y 1.0; the SUN LAMP SUNLAMP_L (3.6,2.2,-10) r 0.9; the MANHOLE GRATE_L (-0.25,0,-0.55) r 0.35; the town GATE GATE_L (0.6,0,-3.6) ("STOMACH" sign); the highway ROAD_MAIN [(0.3,-2.2),(0.6,-3.6),(0.6,-6.5)] -> the FORK FORK_L (0.6,0,-6.5) -> ROAD_ARMS (to (-4.2,-10.5)) / ROAD_LEGS (to (5.4,-10.5)); the road signs ARMSIGN_L (-0.55,1.45,-6.2) + LEGSIGN_L (1.75,1.45,-6.2), 1.6 x 0.62, tilted back 0.35 rad; the cars' parking spots PARK / PARK_YAW (8).** GUTD camera spaces. |
| NERVE | (3000,0,0) | **THE SECOND BRAIN** nerve city at night (shots 9, 10). **The HUB plaza HUB_L (0,0,-1.6); the VAGUS cable from VAGUS_BASE (0.3,0.9,-2.6) up to VAGUS_TOP (0.3,4.55,-3.3) (cablePt(u), a gentle S-bow); the BRAIN building BRAIN_L (0.3,5.25,-3.5) 2.2 x 1.5, its window BRAINWIN_L (0.75,5.0,-2.85) (the officer); the COUNTER COUNTER_L (1.5,2.55,-2.9) 1.0 x 0.8; the SECOND BRAIN sign SBSIGN_L (-1.05,1.35,-1.9) 1.5 x 0.55; the stomach typing at TYPER_L (-0.35,0,-2.3) on a cable reel (seat 0.42); the WORKERS (1,0,-1.5), (-1.7,0,-2.9), (1.9,0,-3.8).** NERVED camera space. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-40 (**TUMMY IRIS out 26-40**) | BACK | back | **On frame 0: BEAN (talent-show bow tie + a star badge) PEEKING through the curtain gap at the blazing stage (his back to us, the stage light slicing round him; through the gap: the spotlight + the dark audience).** "BUTTERFLIES (0) in your STOMACH (24)": he pulls back (6-16) and turns to us, a big GULP (14-20), both hands CLUTCH his tummy (18-26); 3-4 little butterflies flutter round his tummy; the camera pushes onto his tummy (C1peek -> C1tummy 6-22); **"STOMACH" (24): THE TUMMY IRIS opens from his tummy (26-40): a pink tummy-wall rim, gut town inside** |
| 2 STRESS ALARM | 40-82 (iris in; **HARD CUT out**) | GUT | gut | **"are a STRESS (44) ALARM (55).": GUT TOWN's square in the warm sun-lamp light: BUTTERFLIES swirl over the cobbles, the blood-cell beans' little red cars parked round the square, THE STOMACH in the middle; the STRESS ALARM BELL RINGS on 55 (swing 52-82, a kick), "CLANG!" beside the tower, the stomach claps its hands over its ears (56-64)** |
| 3 NERVOUS | 82-131 (**HARD CUT in + out**) | HQ | hq | **"WHEN (82) you're NERVOUS (93),": Brain HQ: the OFFICER watches the LIVE monitor (rows of staring audience eyes), GULPS, sweats (93-105); "your BODY (118) GETS (125)": he grabs the giant RUN! lever with both hands (108-118) and SLAMS it down (120-127, a kick, an impact star; "RUN!" on the plate >= 7 %)** |
| 4 READY TO RUN | 131-173 (**HARD CUT in + out**) | BACK | back | **"READY (131) to RUN (141).": BEAN DROPS into a SPRINTER'S CROUCH on his tape mark, aimed at the sunny dock door (131-141), legs quivering (143-172), eyes darting to the exit (150-158), sweat; speed lines; held to 172** |
| 5 BLOOD RUSHES | 173-298 (**HARD CUT in; SEAMLESS out**) | GUT | gut | **"BLOOD (173) RUSHES (181) AWAY from your STOMACH (207)...": the road map from above (C5map): the blood-cell beans in their little red cars drive OUT of the square one after another (carAt 176-300) through the STOMACH gate onto the highway; glide 222-244 up the highway (C5fork); "to your ARMS (248) and LEGS (261).": the cars split at the FORK under the big ARMS / LEGS signs (even cars -> ARMS, odd -> LEGS)**; glide 274-300 back down over the empty road into the square |
| 6 HEY! | 298-400 (**SEAMLESS in; HARD CUT out**) | GUT | gut | **"Your GUT (304) GOES (310),": the EMPTIED square: the stomach alone, a TUMBLEWEED rolls through (300-345); '"HEY! (324) WHERE'S EVERYBODY GOING?" (357)': arms out (316-326), the big speech bubble (324-378); "And it STARTS (388) to...": it shakes + FLUTTERS (shakeAt 384-400), butterflies lifting off it (388-400)** |
| 7 **PEAK** | 400-440 (**HARD CUT in + out**) | BACK | meme | **THE PEAK (400): "FLUTTER.": BEAN THE QUEASY MEME backstage on BEAN_L: pale green, wobbly, cheeks PUFFED, eyes SPIRALLING, a SWARM of butterflies pouring out of his collar + the corners of his mouth (swarmAt), a queasy green top-spot, one flash + a kick; held to 439: it never fades** |
| 8 THE TURN | 440-486 (**HARD CUT in; NERVE WIPE out 474-498**) | GUT | gut -> **night (446-458)** | **"NOW (440) the WEIRD (450) PART (458).": a STILL camera (C8turn) on the EMPTY square: the stomach (still a bit dizzy, 440-450) yanks the LIGHT SWITCH down (440-446, its hand ON the handle); click: the SUN LAMP on the skyline dies (446-458), the town drops to night blue, the NERVE NETWORK in the streets + walls glows up cyan (450-470), the MANHOLE glows (450-466)**; the camera pushes down into the glowing manhole (470-486, C8dive); **THE NERVE WIPE bursts out of it (474-484, full cover 484-486)** |
| 9 THE SECOND BRAIN | 486-616 (**NERVE WIPE in; SEAMLESS out**) | NERVE | nerve | **"Your GUT (503) HAS (508) ITS OWN (519) NERVOUS SYSTEM (526-548)...": the glowing nerve city opens out of the wipe (486-498): nerve-cell workers in hard hats, the "SECOND BRAIN" sign swings up (512-522, a "ding" 519)**; glide 530-552 to the wide (C9label): **"with HUNDREDS (561) of MILLIONS (577) of NERVE CELLS (599).": the label "HUNDREDS OF MILLIONS OF NERVE CELLS" (555-612), the whole city twinkles (561-575)** |
| 10 TEXTING | 616-712 (**SEAMLESS in; HARD CUT out**) | NERVE | nerve | rise 612-640 up the vagus cable (C10cable: the stomach at the bottom, the brain at the top, the counter between): **"And it TALKS (624) to your BRAIN (640) WAY MORE (650-661)": the stomach types like mad on its phone, a FLOOD of chat bubbles ("u ok??", "!!!", a butterfly, "WE'RE NERVOUS", ...) shoots UP the cable (628-700), the COUNTER races up (up 80 / down 20 by 700); "than your brain TALKS BACK (677-696).": the bored officer at the brain's window sends down ONE tiny "k" (677-703) (+ two tinier later: 692, 700)** |
| 11 THE BUTTON | 712-880 (**HARD CUT in**) | BACK | back | **"SO (712) NEXT TIME you GET (734) BUTTERFLIES (739)...": backstage, BEAN nervous again (two little butterflies at his collar); his PHONE BUZZES (734-746); he lifts it (740-754), the camera pushes onto it (738-756, C11phone): a chat from "GUT" + a butterfly avatar: "u got this" + a butterfly (748-754, held); "LISTEN. (782)": he closes his eyes, a big calm breath (782-798), his butterflies settle into a neat V (784-800), he SMILES (794-804); he walks through the parting curtain into the warm SPOTLIGHT (798-826; glide 798-820 to C11spot); "Your GUT (815) is TEXTING (823) YOU (836).": still camera from 820: BEAN in the spotlight glances back at the wings with a confident grin (826-836); one last buzz + a butterfly out of his pocket (836-850); hold to 880** |

Transitions: 1->2 TUMMY IRIS (26-40) | 2->3 HARD CUT (82) | 3->4 HARD CUT (131) | 4->5 HARD CUT (173) | 5->6 SEAMLESS (298, one
gut-town camera) | 6->7 HARD CUT (400 THE PEAK) | 7->8 HARD CUT (440 THE TURN) | 8->9 NERVE WIPE (cut 486) | 9->10 SEAMLESS (616, one
nerve-city camera) | 10->11 HARD CUT (712).

## Beat list (frame per key word; story.ts W / WF / BEAT)
**butterflies 0** (peek 0-8, pull back 6-16, turn 8-16), in 17, your 20, **stomach 24** (gulp 14-20, clutch 18-26; IRIS 26-40) | **are
36, a 41, stress 44, alarm 55** (bell 52-82 + CLANG + kick 55, ears 56-64) | **HARD CUT 82: when 82**, you're 87, **nervous 93**
(watch 82-92, gulp 93-105), your2 112, **body 118, gets 125** (grab 108-118, SLAM 120-127 + kick 127) | **HARD CUT 131: ready 131**,
to 138, **run 141** (crouch 131-141, quiver 143-172, dart 150-158) | **HARD CUT 173: blood 173, rushes 181, away 191**, from 197, your3
202, **stomach2 207** (cars leave 176 + 5 i) | glide 222-244 | to2 237, your4 242, **arms 248**, and 256, **legs 261** (the split at
the fork) | glide 274-300 | **SEAMLESS 298: your5 298, gut 304, goes 310** (tumble 300-345, arms 316-326) | **hey 324, wheres 336,
everybody 345, going 357** (bubble 324-378) | and2 379, it 385, **starts 388**, to3 397 (shake 384-400, lift 388-400) | **HARD CUT 400:
flutter 400 THE PEAK** (meme to 439) | **HARD CUT 440: now 440** (pull 440-446, click 446 + kick) the 447, **weird 450, part 458**
(lamp 446-458, LOOK gut -> night 446-458, net 450-470, grate 450-466) | push 470-486, **NERVE WIPE 474-498 (cut 486)** | your6 496,
**gut2 503, has 508**, its 514, **own 519** (sign 512-522), **nervous2 526, system 535** | glide 530-552 | with 555, **hundreds 561**,
of 573, **millions 577**, of2 589, **nerve 592, cells 599** (label 555-612, twinkle 561-575) | rise 612-640 | **SEAMLESS 616: and3 616**,
it2 622, **talks 624**, to4 632, your7 635, **brain 640** (type 620-700, flood 628-700) **way 650, more 656**, than 662, your8 666,
brain2 670, **talks2 677, back 685** (k 677-703; k 692; ok 700) | **HARD CUT 712: so 712, next 718, time 724**, you 730, **get 734,
butterflies2 739** (buzz 734-746, lift 740-754, chat 748) | push 738-756 | **listen 782** (breathe 782-798, formation 784-800, smile
794-804) | part 798-812, walk 804-826, glide 798-820 | your9 808, **gut3 815**, is 820, **texting 823, you2 836** (glance 826-836, buzz
836-846) | button hold to 880 | TOTAL 880.

## THE PEAK: frame 400
The hard cut is at **400** (BEAT.peak, the first frame of shot 7) and the QUEASY MEME is FULLY on at **400** ("flutter."). Why here:
(1) the setup builds pressure: an alarm, a lever, a sprint crouch, a whole town of blood driving away, a lonely stomach yelling "HEY!";
(2) the punch is the literal picture of the phrase: BEAN visibly FULL OF BUTTERFLIES; (3) it is the biggest jump in the film: a cosy
peach town -> a lurid green backstage close-up; (4) "Now the weird part" right after resets the mood. Make it hilarious: his face
PALE GREEN (a sickly mint over the skin, darker green under the eyes), cheeks PUFFED like a hamster (the lips pressed shut, a wobbly
seam), eyes SPIRALLING (hypno spirals turning on memeAt.spiral, never a strobe), brows knotted up, a sweat bead or two; his whole
body WOBBLES (memeAt.wobble: a small skew, frame pairs); BUTTERFLIES squeeze out of his COLLAR and out of the CORNERS OF HIS MOUTH in a
fountain (swarmAt: a steady stream, each flapping on frame pairs, flying UP and OUT, never across his eyes); a queasy green top-spot
+ a slow-turning green/violet spiral burst behind his head (sets); one flash + a kick. The head sits clear of the caption band + the
watermark corner, >= 35 % of the frame height; the swarm stays inside the frame (it may exit at the TOP / SIDES only by flying off,
fading 3+ frames before the edge). **It never fades: shot 7 ends on the hard cut at 440.**

## THE TURN: frame 440 (rule 3)
A hard cut from the meme to the EMPTY golden gut-town square on a STILL camera (C8turn, held 440-470). The cause and the effect in ONE
frame: the stomach (screen-centre-left) reaches up, grabs the LIGHT SWITCH's handle (SWITCH_L, screen-centre-right) and yanks it DOWN
(440-446); the switch's cable runs off over the rooftops to the SUN LAMP low on the skyline (screen-right, in frame): CLICK (446): the
lamp's bulb dies (446-458, an afterglow filament, never a pop), the warm long light + god-rays die with it, the sky + the town drop to
NIGHT BLUE (LOOK gut -> night 446-458), and the hidden NERVE NETWORK in the cobbles + walls glows up CYAN with running pulses (450-470),
the MANHOLE glows (450-466): "the weird part" is under the streets. Then the camera pushes down into the manhole (470-486) and the NERVE
WIPE bursts out of it.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (880), `MIX_SAMPLES` (1408000), `FPS`, `BEAT`, `FLASHES` ([400]), `SHOTS`, `shotAt`, `XFADE` ({}),
  `LOOK_RAMPS`, `SUN_FROM` ({4:1, 7:1, 11:1, 5:2, 6:2, 8:2, 10:9}), `Look` ("back" | "meme" | "hq" | "gut" | "night" | "nerve"),
  `Place` ("back" | "hq" | "gut" | "nerve"), `inGut`, `inNerve`, `inBack`, `keys`, `beat2`, `smooth`, `glide`, `clamp01`, `alongXZ`,
  `polyLen`; overlays (global f): `IRIS` / `irisAt(f)` ({r, on, cx, cy}) / `layersAt(f)`, `NERVEWIPE` / `wipeAt(f)` ({cover, out, r,
  cx, cy}); state: `backAt` (bean, yaw, peek, turn, gulp, clutch, crouch, quiver, dart, nerv, buzz, lift, chat, breathe, smile, part,
  walk, glance, formation; `BEAN_OUT`), `memeAt` (meme, wobble, spiral, puff, swarm, green), `swarmAt(i, f)` ({u, ang, src, wing, on};
  `N_SWARM` 20), `hqAt` (watch, nervous, grab, slam, live), `leverAng(slam)`, `leverHandleL(id,t)`, `gutAt` (flutter, bell, ears,
  tumble, arms, hey, shake, lift, dazed, pull, lamp, net, grate, pulse), `bellSwing(id,t)`, `shakeAt(id,t)`, `carAt(i, f, id)` ({p,
  yaw, k, on, wheel}; `N_CARS` 8, `CAR_SPEED`), `nerveAt` (sign, work, fire, twinkle, label, type, flood, k), `bubbleUp(i, f)` /
  `bubbleDown(j, f)` ({u, side, text, on}; `N_UP` 14, `N_DOWN` 3, `UP_TEXTS`, `DOWN_TEXTS`, `DOWN_F`), `countAt(f)` ({up, down});
  palettes `EYE_PAL`, `BF_PAL`; contract points BACK / HQ / GUT / NERVE, BACK_HW / BACK_H, CURT_Z, GAP_L / GAP_W / GAP_W2, SPOT_L /
  SPOT_R, DOCK_L / DOCK_W / DOCK_H, BEAN_PEEK, BEAN_L, TUMMY_L, HEAD_L, HQ_HW / HQ_H / HQ_FRONT, CONSOLE_L / CONSOLE_W / CONSOLE_D /
  CONSOLE_Y, MONITOR_L / MONITOR_W / MONITOR_H, OFFICER_L, RUNLEVER_L / LEVER_Y / LEVER_LEN, SQUARE_L / SQUARE_R, BELLTOWER_L /
  BELLTOWER_W / BELLTOWER_H / BELL_Y, BELLSIGN_L / BELLSIGN_W / BELLSIGN_H, STOM_L, SWITCH_L / SWITCH_Y, SUNLAMP_L / SUNLAMP_R,
  GRATE_L / GRATE_R, GATE_L, ROAD_MAIN / ROAD_ARMS / ROAD_LEGS, FORK_L, ARMSIGN_L / LEGSIGN_L / ROADSIGN_W / ROADSIGN_H /
  ROADSIGN_TILT, PARK / PARK_YAW, NERVE_HW, HUB_L, VAGUS_BASE / VAGUS_TOP / `cablePt(u)`, BRAIN_L / BRAIN_W / BRAIN_H, BRAINWIN_L,
  COUNTER_L / COUNTER_W / COUNTER_H, SBSIGN_L / SBSIGN_W / SBSIGN_H, TYPER_L, WORKERS; `CAMS`, `RIDE`, `PORTAL_SPANS` ([]), `camAt`,
  `dofAt`.
- sets.ts / sets_layout.ts (a): `BACKD`, `HQD`, `GUTD`, `NERVED`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 6),
  `SunKey` ("back" | "hq" | "gut" | "nerve"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class
  LightFx` (lightfx_place `BackFx`, `HqFx`, `GutFx`, `NerveFx`).
- body.ts (b): `MONITOR_AT`, `LEVER_AT`, `leverHandle(id,t)`, `BELL_AT`, `BELLSIGN_AT`, `SUNLAMP_AT`, `SWITCH_AT`, `switchHandle(id,t)`,
  `GRATE_AT`, `cableAt(u)`, `BRAIN_AT`, `BRAINWIN_AT`, `COUNTER_AT`, `class Body`.
- props.ts (b): `ARMSIGN_AT`, `LEGSIGN_AT`, `TOWNSIGN_AT`, `SBSIGN_AT`, `sbSignAngle(id,t)`, `TYPER_SEAT_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` / `handAt(id,t,who)` (who: `Who` = "bean" | "officer" | "stomach" |
  "worker"), `phoneAt(t)`, `BEAN_SC`, `beanAt(id,t)` (soles), `OFFICER_SC`, `officerAt(id)`, `STOM_SC`, `stomAt(id)`, `CAR_SC`,
  `WORKER_SC`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`; fx_port.ts (THE shared pictures) `drawButterfly(g, cx, cy, h, rot, wing, kind)` (fx's
  butterflies + the swarm, cast's collar/mouth butterflies, the chat icon, the counter icon), `drawChat(g, cx, cy, h, text, side)`
  (fx's up/down bubbles, the phone's chat), `drawPhone(g, cx, cy, h, {chat, buzz})` (cast's phone in BEAN's hand) + deja's
  `drawEyeFace` / `drawIris` / `drawEyeBezel`; fx_vision.tsx `TummyIris({f, r, cx, cy})`, `NerveWipe({f, cover, out, r, cx, cy})`.

## Looks (looks.ts; first pass in place)
back (golden hour backstage: a LOW warm sun through the dock door from screen-left, long raking shadows to screen-right, blue shade,
dusty haze, warm stage light through the gap) -> IRIS -> gut (the warm SUN LAMP low on the skyline, long shadows toward camera, blue
shade, peach haze) -> HARD CUT hq (dim cosy, the monitor's cool spill) -> HARD CUT back -> HARD CUT gut -> HARD CUT meme (queasy: a
harsh pale-green key, magenta/violet shade) -> HARD CUT gut -> **night (THE TURN 446-458: dark, cool navy; the cyan network glow + the
manhole are the light)** -> NERVE WIPE nerve (a dark cool city lit by its own cyan/violet glow, cool haze) -> HARD CUT back (golden
again). SUN GROUPS (SUN_BEARING / SUN_EL): back (1, 4, 7, 11) 159 / 10 deg (the dock door); hq (3) 150 / 30; gut (2, 5, 6, 8) 292 /
10 (the SUN LAMP's bearing from the square); nerve (9, 10) 250 / 35. **"night" must be visibly darker + cooler than "gut" at 458 (not
a purple dusk: navy, with the cyan network clearly the brightest thing); the skeleton's first pass is NOT dark enough yet.**

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/bf_<name>/videos/butterfly/` (already created from the base; merge base
= /home/user/lookmatch/butterfly_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Butterfly.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the
lead merges. Do NOT touch src/videos/butterfly (the lead's base), src/videos/deja or any other short (copy what you reuse INTO your
sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bf_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_back / sets_hq / sets_gut / sets_nerve (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | bf_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | bf_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor, cast_officer), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox bf_sets)
Contract: see "Contract exports". Story state you read: backAt (part: the curtain parting; for the shadows only otherwise), memeAt
(spiral: the burst), gutAt (lamp, net, pulse: the network; the turn), nerveAt (fire, twinkle, flood), LOOK_RAMPS. Each sets_*.ts
placeholder has a BUILD header: follow it.
- **BACKSTAGE (sets_back.ts; BACKD)**: the hero interior, used 4x (hook, crouch, meme, button). The red velvet MAIN CURTAIN with REAL
  3D folds + its blazing GAP (it PARTS on backAt.part 798-812, never pops), the stage + the SPOTLIGHT + a dim audience beyond (seen
  through the gap in C1peek + C11spot), the wings (pin rail, ropes, sandbags, a costume rail, a make-up mirror with bulbs, tape marks),
  the half-open DOCK DOOR with the LOW golden sun pouring in. Boards at y 0. The meme look re-lights the same set (+ a spiral burst
  behind BEAN). Calm areas behind BEAN's head in every BEAN framing.
- **BRAIN HQ (sets_hq.ts; HQD)**: copy deja's FINAL sets_hq.ts (only the console corner is filmed: C3hq). Rig: hq.
- **GUT TOWN (sets_gut.ts; GUTD)**: a soft, rounded, pink-peach storybook town (deja's street + chili's market as technique): the
  square, 6-9 houses, the bell TOWER (body: the bell + the sign), the GATE arch, the HIGHWAY to the fork reading as a ROAD MAP from
  above, the valley hills, the warm sky; **the houses + the gate HIDE the fork + the ARMS / LEGS signs from the square cameras
  (C2square, C6square, C8turn)** (no early reveal; the skeleton shows them: fix it with the house layout, tell the lead if a camera
  must move); **THE HIDDEN NERVE NETWORK** in the streets + walls (invisible in gut; glows cyan on gutAt.net with pulses). Rigs: gut ->
  night (446-458): **THE TURN must READ at once** (see "THE TURN"); keep the line of sight from C8turn to the SUN LAMP clear.
- **THE SECOND BRAIN (sets_nerve.ts; NERVED)**: a glowing blue nerve-network city at night: neuron towers + dendrite streets + synapse
  sparks, layers to z -14 + haze (it reads HUGE), the hub plaza, a calm dark sky behind the brain building (body). Rig: nerve.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). The turn's "night" must be clearly darker + cooler; the meme
  queasy + loud; backstage golden with blue shade.
- **LIGHTFX (lightfx.ts + lightfx_place.ts BackFx / HqFx / GutFx / NerveFx, all NOINK, transparent, depthWrite false)**: see the
  lightfx.ts header: the dock-door sun shafts + motes, the stage light through the gap + the spotlight cone, the queasy top-spot; HQ
  pools + the monitor spill + the slam flash; the sun lamp's glow + rays (dying WITH the lamp 446-458, never a one-frame pop), the
  network glow + the manhole's light column; the nerve city's glow layers, haze, the cable's pulse. Guard faces (cast headAt) + every
  readable sign. Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox bf_interior)
Contract: see "Contract exports". Story state: hqAt (slam, live), leverAng / leverHandleL, gutAt (lamp, pull, grate), bellSwing,
nerveAt (sign, flood), countAt, cablePt, BF_PAL. Technique: deja's body_hq / body_lab (crisp Dyn canvases, redraw on change),
body_mat Batch / glassMat / tmat, blush's body_lever.ts (THE lever). Use fx_port drawButterfly / drawChat (one drawing per thing).
See the body.ts + props.ts headers for every item. Musts:
- **HQ**: the console (deja's, no NEW / SEEN IT! buttons), **the LIVE MONITOR** (the stage + rows of staring audience eyes, blinking in
  slow groups), **THE RUN! LEVER** (hazard plinth, the arm on leverAng, the red ball handle = leverHandle, the big red "RUN!" plate >=
  7 %, the arm never covers it).
- **GUT TOWN**: **THE STRESS ALARM BELL** (swing on bellSwing, clapper opposite) + **its sign** (>= 6 % in C2square, >= 2 cm off the
  tower); **THE SUN LAMP** (a giant warm bulb in a reflector on a curvy pole: dies 446-458 to a dead grey glass with a fading filament)
  + its cable over the rooftops to **THE LIGHT SWITCH** (a knife switch on a post, sun icon up / moon icon down, the handle on gutAt.pull,
  switchHandle for the stomach's hand); **THE MANHOLE** (glowing slots on gutAt.grate). PROPS: **the ARMS / LEGS road signs** (green
  boards, white words >= 6 % in C5fork, DRAWN arrows along their roads), **the "STOMACH" town sign** on the gate, square dressing
  (café table, tubs, a bench, bunting: no words), nothing in GUTD's flight space.
- **NERVE**: **THE VAGUS CABLE** (thick, braided, glowing, a pulse running up on nerveAt.flood; a junction tower at its foot), **THE
  BRAIN BUILDING** (a friendly pink cartoon brain, the lit round window for the officer), **THE COUNTER** (an up arrow + countAt.up in
  warm yellow, a down arrow + countAt.down in grey; DRAWN arrows; digits >= 6 % in C10cable, rolling, redraw only on change; ends 80 /
  20). PROPS: **the "SECOND BRAIN" hard-hat sign** (yellow-black hazard board, black words >= 6 % in C9arrive, swings up on
  sbSignAngle 512-522), cones, glowing cable reels (the stomach's seat TYPER_SEAT_AT), a barrier with slow amber blinkers, a toolbox.
- **BACKSTAGE props**: the costume rail, the prop table (crown, toy trumpet, rubber chicken, a cardboard star), coiled ropes +
  sandbags, a stool, a fire bucket, the make-up mirror, spike-tape crosses (one on BEAN_L, >= 2 mm off the boards). Clear of BEAN_OUT.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox bf_cast)
Contract: see "Contract exports". All new drawings in the deja / shower style (cast_hb BEAN + the meme head layer, cast_folk + hooks,
cast_officer). Expressions land 0-3 frames before their word. See the cast.ts + fx.ts headers for every item. Musts:
- **BEAN** (cast_hb; a little red bow tie + a sparkly star badge: talent-show night). **Shot 1**: from BEHIND peeking through the gap
  (a back-of-head drawing, his head + one hand on the curtain edge), pulls back + turns (a clean back -> front cross-over along backAt
  .turn, never two heads at 50 %), the GULP, both hands CLUTCHING his tummy (the iris opens from there: TUMMY_L on IRIS.c). **Shot 4**:
  THE SPRINTER'S CROUCH side-on (profile facing screen-left: one knee down, fingertips on the tape line, bum up, eyes to the dock door,
  sweat), legs quivering (frame pairs). **Shot 7 THE PEAK** (see THE PEAK; a bigger meme head card; standing on BEAN_L). **Shot 11**:
  nervous, the PHONE (fx_port drawPhone on his hand card: below his chin, screen to camera, buzz offset; the chat >= 6 % in C11phone),
  the breath (eyes shut, cheeks + chest up, then out), the smile, the WALK through the curtain (a walk cycle tied to distance; his
  back while walking), the glance back + confident grin, the phone in his back pocket (one last buzz).
- **THE OFFICER** (cast_officer, deja's: shot 3): watching the monitor, the GULP + sweat (nervous), both hands ON the lever handle
  (leverHandle, solveArm, no flips) for the grab + SLAM (a big effort face, then "phew"); shot 10: leaning out of the brain's window
  (BRAINWIN_AT: head + shoulders + one arm), bored, thumbing a tiny phone: sends the "k".
- **THE STOMACH** (new: a cute pink stomach-shaped bean, see cast.ts STOM_SC; growl's stomach crew as reference): shot 2 ears covered
  at the bell; shot 6 alone, arms OUT (palms up) on "HEY!", then the SHAKE + flutter (shakeAt frame pairs: a small skew + wobble lines;
  butterflies lifting off it); shot 8 dazed (440-450), its hand ON switchHandle pulling DOWN (440-446), then awe at the glowing streets
  (452-470); shot 10 on the cable reel, thumbs a blur on a phone (nerveAt.type), tongue out in concentration.
- **THE BLOOD-CELL BEANS + CARS** (new: shot 2 parked + chatting, shot 5 driving off along carAt; front / back / side car drawings by
  heading vs the camera, wheels turning, exhaust puffs (fx); >= 6 % in C2square; readable in the map: bold red + a white highlight).
- **THE NERVE-CELL WORKERS** (new: glowing star-shaped neuron beans with wiggly dendrite hair + a long axon tail, YELLOW HARD HATS: one
  hammering a fibre (nerveAt.work), one with a clipboard, one waving at the camera on "own" 519).
- **FX** (fx.ts; drawings in fx_draw / fx_pop / fx_cards / fx_port + new fx_*.ts): see the fx.ts header for the full list. Musts: the
  BUTTERFLIES (shared drawing, frame-pair flaps), "CLANG!" (beside the tower), the slam star, the crouch speed lines, the exhaust puffs,
  the TUMBLEWEED, THE "HEY! WHERE'S EVERYBODY GOING?" BUBBLE (fully in frame, tail to its mouth), THE SWARM, the switch's CLICK spark,
  THE LABEL "HUNDREDS OF MILLIONS OF NERVE CELLS" (two lines, fully in frame, clear of the watermark + the captions), THE CHAT FLOOD
  (bubbleUp: drawChat "gut" >= 4 %) + the "k"s (bubbleDown: grey, the hero "k" >= 4 %), the phone buzz lines, the FORMATION (a neat
  V of 5 butterflies, calm), the last butterfly. **fx_vision.tsx** (Butterfly.tsx draws them): **`TummyIris`** (the soft pink
  tummy-wall RIM on the iris circle 26-40: deja's BrainIris scallops re-coloured, warm inside / cool outside, 2-3 butterflies riding
  the rim, gone at 40) and **`NerveWipe`** (a branching cyan NERVE-FIBRE burst from wipeAt's (cx, cy) as a disc of radius r, COVERS
  the frame 100 % 484-486, then a hole opens from c1 and the fibre ring sweeps out; the closing + opening colours MATCH at 486; edges
  follow r exactly; rich at 1440x2560, no banding). Two-drawing alternations on frame pairs, never a per-frame strobe; scale/fade in,
  never pop; every effect gone before its shot's hard cut / the wipe.

**cam (lead, second wave, not a build agent):** story.ts CAMS + Butterfly.tsx CAP_Y, after the merge (the peek + the push onto his tummy
for the iris, the square + the bell, the HQ lever framing, the crouch, the map -> fork glide + the glide back into the square, the meme
framing (head >= 35 %, the swarm in), THE TURN still (stomach + switch + lamp), the dive into the manhole, the nerve arrival, the label
wide, the rise up the cable (stomach + counter + brain in one frame), the phone close, the walk-out wide through the gap).

## AUDIO (sound agent; audio = /home/user/butterfly-short/audio/mix.wav, muxed by out/runbutterfly.sh with -shortest)
Copy the synth pipeline from **/home/user/deja-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs) into /home/user/butterfly-short/audio/, retarget
build.py (FPS 30, **TOTAL 880, DUR 29.3333 s, N = 1408000 samples, 48 kHz stereo**, assert `TOTAL * SR // FPS == N == 1408000`; voice =
../voice/voice.wav (28.28 s, 48 kHz MONO: put it centre), words ../voice/words.json (keys "w", "s", "e")), and write **mix.wav: exactly
1408000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify
with ffmpeg ebur128 (integrated + true peak) and soundfile / wave (frames == 1408000). The voice sits on top: duck music/sfx under every
word (-6..-9 dB), keep sfx short + punchy, never mask a key word (butterflies, stomach, stress alarm, nervous, body, ready to run,
blood rushes, stomach, arms, legs, gut, hey, where's everybody going, flutter, now, weird part, gut, own nervous system, hundreds of
millions, nerve cells, talks, brain, way more, talks back, next time, butterflies, listen, gut, texting you). No reverb on the
narration. Cut everything at the hard cuts (82, 131, 173, 400, 440, 712) with a 3-4 ms gate, as deja did.
**THE CONCEPT FOR THE SOUND: A FLUTTER MOTIF + A NOTIFICATION "PING".** A light, fluttery 4-note pizzicato/celesta figure = "the
butterflies" (trills, quick grace notes): it flutters nervously under the hook, races at the alarm, and at THE PEAK explodes into a
frantic flutter swarm; at THE TURN it is gone (the town goes quiet, then the deep electric hum of the network). The GUT's "voice" is a
generic soft two-tone message PING (synth, not any phone maker's sound): it starts as a single ping when the network lights up (452),
becomes a machine-gun flood of pings up the cable (628-700) vs ONE dull little "bonk" for the brain's "k" (677), and the button is ONE
warm, clear ping as BEAN reads "u got this" (748) and a final soft ping on the last buzz (836).
Sound world: backstage = a muffled audience murmur through the curtain, a distant piano noodle on stage (generic, not a real tune),
the creak of boards, a soft breeze from the dock door; the gut town = little birds (generic chirps), a gentle "tummy gurgle" bed (very
soft, cute, never gross), car putts; Brain HQ = a warm machine hum, relay clicks; the nerve city = a deep electric hum, soft crackles,
synapse "tinks".
**The PEAK must be LOUD and COMEDIC**: at the hard cut 400 everything cuts dead and a huge queasy sting hits: a wobbly detuned brass
"WAH-WAAH" stab + an orchestra hit + a cymbal, a frantic FLUTTER of hundreds of tiny wing-flaps (granular paper-flutter synth, panned
wide, 400-439), a cartoon "URP" cheek-puff blort (402), a seasick slide-whistle wobble (405-435); it CUTS DEAD at 440 (hard cut) into
near silence + one clean switch CLICK (446) and the power-down "vmmm" as the lamp dies (446-458). Make the peak the loudest moment
(the hit stem near the limiter; the voice still intelligible).
Music map: A HOOK (0-40) a light, nervous, sweet "backstage jitters" tune (celesta + pizzicato + a soft brushed snare), the flutter
motif; the TUMMY IRIS (26-40) a soft wet "blup" + a rising shimmer; B STRESS ALARM (40-82): a big brass handbell CLANG-CLANG (55, then
decaying swings 55-80) + the motif racing; C HQ (82-131): a tense office pulse (ticking hi-hat, a nervous bassoon line), a gulp (95), the
lever ratchet (110-120) + a huge "KA-CHUNK" SLAM (127) + an alarm "WHOOP"; D READY TO RUN (131-173): a sprinter's "on your marks" drum
roll tension (no words), a squeaky sneaker scuff (133), quivering knees (a tiny wobble trill 143-172); E BLOOD RUSHES (173-298): a jaunty
"road trip" bounce (tuba + banjo-ish pluck + woodblock), little car "putt-putt" + horn "meep-meep"s (generic, 176-260), a doppler
whoosh past the fork (248, 261: the left/right split panned left/right); F HEY! (298-400): the music DROPS to an empty-town silence:
a lonely whistle of wind + a tumbleweed rustle (300-345), a tiny echo on "Hey!" is NOT allowed on the voice: instead a short synth
"...ey ...ey" echo tail in the music bed (330-345, quiet); the shake: a rising nervous tremolo + flutter (384-399) building INTO the
peak; G THE PEAK (above); H THE TURN (440-486): silence, the CLICK (446), the lamp power-down (446-458), then a deep electric hum swells
+ the first network crackles + ONE soft ping (452) as the streets glow; the dive: a rising whoosh (470-486) into the NERVE WIPE: a
glassy electric "ZZHHWOOMP" (476-486) + a sparkling opening shimmer (486-498); I THE SECOND BRAIN (486-616): a wondrous, pulsing synth
groove (arpeggiated mallets over a soft electric bass, synapse "tinks" on the beat), a sign "clank-ding" (519), a big glittering swell on
"hundreds of millions" (561-580); J TEXTING (616-712): the groove speeds up: a frantic typing clatter (620-700) + the FLOOD of message
pings rising in pitch as they climb (628-700, many, panned), the counter's rolling ticks; the brain's "k": one dull, low "bonk" (677)
+ a tiny comic pause, two more tiny bonks (692, 700); K BUTTON (712-880): backstage again: the murmur + the jitter tune, the phone BUZZ
(a generic vibrate rattle, 734-746), ONE warm clear ping (748), "listen": the music drops out to a long calm breath-in + out (a soft
airy pad swell 782-804), the flutter motif returns SLOW, gentle + in tune (784-800), then a warm, confident walk-out theme (strings
+ a little piano) into the spotlight (804-860), a soft audience "ooh" murmur swell (no words, synth crowd bed), the last soft ping +
a single gentle flutter (836-846), a warm final chord; out by 880 (no tail past 29.33 s: fade the tails by 878).

| frame | cue |
|---|---|
| 0-40 | backstage: muffled audience murmur, board creaks, a breeze; a sweet nervous celesta/pizzicato tune, the flutter motif |
| 14-20 | BEAN's gulp (a cartoon "glk") |
| **26-40** | the TUMMY IRIS: a soft wet "blup" + a rising shimmer into the tummy |
| 40-82 | gut town: little birds, a soft tummy-gurgle bed; the motif races |
| **52-80** | the STRESS ALARM: a big handbell CLANG (55) + decaying clangs; a tiny "eep" from the stomach (57) |
| **82** | HARD CUT: HQ: machine hum, relay clicks, a tense office pulse |
| 93-105 | the officer's GULP (95) + a nervous bassoon slide |
| **108-130** | the lever: a ratchet (110-120), a huge "KA-CHUNK" SLAM (127) + a short alarm "WHOOP" |
| **131** | HARD CUT: backstage: a drum-roll tension, a sneaker squeak (133), a knee-wobble trill (143-172) |
| **173** | HARD CUT: the road map: a jaunty road-trip bounce (tuba, pluck, woodblock) |
| 176-260 | the cars: putt-putts, a few "meep-meep" horns (generic), engine whirs |
| **244-270** | the fork: doppler whooshes, ARMS panned left (248), LEGS panned right (261) |
| **298** | SEAMLESS: the music drops out: wind whistle, a tumbleweed rustle (300-345) |
| 324-378 | "Hey!": the bed stays sparse; a faint synth "...ey ...ey" echo tail (330-345) in the music only (the voice DRY) |
| **384-399** | the shake: a rising nervous tremolo + flutter, building INTO the peak |
| **400** | HARD CUT THE PEAK: a wobbly detuned brass "WAH-WAAH" + orchestra hit + cymbal; a frantic wing-FLUTTER swarm (400-439, wide); an "URP" blort (402); a seasick slide-whistle wobble (405-435) |
| **440** | HARD CUT: dead silence |
| **446-470** | the switch CLICK (446), the lamp power-down "vmmm" (446-458), a deep electric hum swells + crackles, ONE soft ping (452) |
| **470-498** | the dive whoosh (470-486); the NERVE WIPE "ZZHHWOOMP" (476-486) + a sparkling opening shimmer (486-498) |
| 486-616 | THE SECOND BRAIN: a wondrous pulsing synth groove, synapse "tinks"; the sign "clank-ding" (519) |
| **555-580** | "hundreds of millions": a big glittering swell (561-580) |
| **616-700** | TEXTING: the groove speeds up; a typing clatter (620-700); the FLOOD of message pings, rising (628-700); counter ticks |
| **677-700** | the brain's "k": one dull low "bonk" (677) + a beat of silence in the pings; tiny bonks (692, 700) |
| **712** | HARD CUT: backstage: the murmur + the jitter tune |
| **734-754** | the phone BUZZ (a generic vibrate rattle, 734-746), ONE warm clear ping (748) |
| **782-804** | "listen": the music drops; a calm breath-in/out pad swell; the flutter motif slow + gentle (784-800) |
| 804-860 | the walk-out: a warm confident theme into the spotlight, a soft crowd "ooh" swell (no words) |
| 836-846 | the last soft ping + one gentle flutter |
| 846-880 | a warm final chord; tails faded by 878 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the butterflies, the bubble, the sign, the label, the chat
  bubbles, the counter digits roll, the phone's chat, the network glow; colours blend, never switch). Steps ONLY at: the hard cuts (82,
  131, 173, 400, 440, 712), the iris end (40: only shot 2 renders from there), the cut under the nerve wipe (486).
- **Seamless boundaries 298, 616**: every module draws gut town / the nerve city as a function of the global frame (story inGut /
  inNerve): nothing may change between frames 297/298, 615/616 except continuous motion (check pairs).
- **The iris (26-40)**: shot 1 and shot 2 both render; shot 2's world must be fully valid from frame 26 (the stomach, the parked cars,
  the butterflies, the tower), nothing in shot 2 may "start" at 40.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the BACK / HQ / GUT / NERVE camera spaces (sets_layout *D).
- **Props, cables, effects sane**: nothing crosses a face; held props drawn IN the hand; no limb cut by a canvas edge (pad every card
  that reaches / pulls / types / waves); no floating detached parts; the lamp's cable + the vagus cable attached at both ends.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words (arms present)**: BEAN + the gap on butterflies; his hands on his tummy on stomach;
  the stomach + the bell + the sign on stress alarm; the officer + the monitor on nervous; the officer + both hands on the handle + RUN!
  on gets; BEAN's whole crouch on ready to run; the cars leaving on blood rushes; the fork + both signs + cars on arms / legs; the
  stomach whole, arms out + the bubble on hey; the meme head + the swarm on flutter; the stomach + the switch + the lamp on now; the
  sign + workers on own nervous system; the label + the city on hundreds of millions; the stomach + the cable + the counter + the brain on
  talks / way more; the officer at the window + the "k" on talks back; BEAN + the phone + the chat on get butterflies; BEAN's face on
  listen; BEAN whole in the spotlight on texting you.
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (see Lessons). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (cobbles, houses' windows, curtain folds, neuron towers, synapse sparks, motes,
  bubbles), textures <= 2048, CPU-friendly frames; canvases redraw only when their content changes (the monitor, the counter, the
  signs).
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.bf.json 2>&1 | grep "sandboxes/bf_<name>" | grep -v TS6133`
  (~15 s; the whole-project `npx tsc --noEmit -p .` takes ~2-3 min: run it in the background).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bf_<name>/index.tsx COMP=ButterflyShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/butterfly/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: HQ is x +1000, GUT x +2000, NERVE x +3000), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 6, 12, 18, 22, 26, 30, 34, 38/40 | alarm 44, 52, 55, 60, 70, 81 | HQ 82, 93, 100, 110, 118, 124, 127, 130 |
  crouch 131, 136, 141, 150, 160, 172 | road 173, 190, 207, 222, 232, 244, 248, 261, 274, 286, 297/298 | hey 304, 320, 324, 340, 357,
  378, 388, 395, 399 | peak 400, 405, 410, 420, 430, 439 | turn 440, 443, 446, 450, 455, 458, 465, 470, 478, 484, 485 | city 486, 490,
  498, 503, 512, 519, 530, 541, 552, 561, 577, 599, 610, 615/616 | text 624, 630, 640, 650, 656, 670, 677, 685, 695, 711 | button 712,
  734, 740, 748, 756, 770, 782, 790, 798, 806, 815, 823, 830, 836, 846, 860, 879.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
