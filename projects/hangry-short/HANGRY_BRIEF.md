# "Hangry" (why hunger makes you angry + the voodoo-doll twist): build brief (shared by all agents)

Bean Stories short #31. Vertical cartoon science short, 30.0 s (TOTAL **900 frames @ 30 fps** = `HANGRY_FRAMES`; voice 29.02 s,
last word "sandwich." 849-865 + a 1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Fake Fire" (src/videos/chili, brief /home/user/lookmatch/CHILI_BRIEF.md). **READ THE QA:
/home/user/lookmatch/CHILI_QA_A.md + CHILI_QA_B.md (and NOSE_QA_A/B, BLUSH_QA_A/B, TALL_QA_A/B): every finding there is a mistake
you must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark,
portal machinery, BEAN, the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph /
lightfx_kit / cast_kit / cast_bean / cast_yawn / cast_body / cast_folk / cast_editor / **cast_officer** / fx_draw / fx_pop /
fx_cards / fx_nose / body_kit / body_mat / body_tex / props_tex / props_draw: already copied in from chili's FINAL versions;
fx_port keeps the eye functions + new placeholder pictures). Copy in (READ-ONLY sources) whatever else fits, under your own file
prefixes:
- **chili = the latest everything**: sets_street.ts (the golden market street: START THE CAFÉ TERRACE FROM IT), sets_hq.ts (Brain
  HQ: START HQ FROM IT), lightfx_place.ts (street shafts + motes, HQ spill + the siren sweeps), props_hq.ts (the FIRE button on its
  hazard pedestal = how the EMERGENCY LEVER's box is built; the sirens = the alarm lamps; the "FIRE" box sign = big lettering),
  props_art.ts / body_scr.ts (Dyn canvases that redraw only on change, round screens in a bezel), body_alarm.ts (a cute machine
  with a crisp portal lamp), cast.ts (BEAN poses, the meme head layer, the portal self-check), cast_officer.ts (already here),
  cast_thermo.ts (a calm deadpan character with stubby arms), cast_burglar.ts / cast_bird.ts / cast_mother.ts (new-character
  technique), fx_chili.ts (flames, steam, tumbleweed), fx_vision.tsx (LeafWipe: a rich full-frame SVG wipe = the napkin's model).
- **yawn** cast_bean "seat" mode (BEAN SEATED: poses "lap" / "tap" / "fists" / "slump" ...: already in cast_bean.ts) + yawn/cast.ts
  (how the seated card is placed: origin = the seat point, lowered by DANGLE); **blush** cast_red.ts (the meme head + its
  self-check), fx_blush.ts (pop-art burst ring, STEAM puffs); **nose** cast_editor / fx_nose (impact rings, stars).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, no real logos / brands / shop or
product names** (the café has picture signs only, no name; the sandwich's cocktail flag is plain; the bottles say "STRESS" only;
the sloth is a generic cartoon sloth, NOT any existing mascot; the scientist + the couple are generic beans, NOT the study's
authors). The voodoo dolls are CUTE felt dolls with button eyes; pins have big round candy-coloured heads; the dolls go "eep":
NEVER creepy, no stabbing motion at a face. ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark +
captions on (common/Watermark.tsx, common/Captions.tsx, wired in Hangry.tsx; captions take a per-frame `y`, Hangry.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Being hangry is real science."), climbing to ONE twist: **scientists gave married couples
   a little DOLL of their partner and PINS: the hungrier they were, the more pins went in.** Button: the partner snaps at BEAN
   (a tiny BEAN doll + a pin raised!), BEAN calmly hands over a sandwich: instant calm, happy chewing, a little heart.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 18 frames, eased, the subject in
   frame on EVERY frame: no whips**) + 1 PORTAL (the HANGRY-METER's round dial on BEAN's table -> the round BLOOD SUGAR dial on
   Brain HQ's sugar tank: bounce, dissolve 66-78, the pull-back reveals the tank by 92) + 2 HARD CUTS (**324 THE PEAK**, 361
   "Except there's no bear.") + 2 NAPKIN WIPES (**446 = THE TURN**, 739 = back to the café: a giant gingham café napkin swoops over
   the frame, the cut hides under it) + 3 SEAMLESS shot changes (153, 215 in Brain HQ; 644 in the lab: one continuous camera per
   place: NOTHING may change visibly at those frames).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden late-afternoon CAFÉ TERRACE -> Brain HQ (dim, warm, the tank's
   golden syrup glow) -> **RED ALARM on "panics" (128-136)**, warm again for the feast (148-160), **RED ALARM on the LEVER
   (246-254)** -> pop-art MEME -> the café (deadpan) -> **THE TURN "Now the weird part" (453, under napkin wipe 1, cut 446):
   everything after it is the LAB AT BLUE DUSK: cool blue shade everywhere, ONE warm lamp over the table (a honey pool on the
   couple, the dolls + the pins), a big window of dusk sky** -> napkin wipe 2 -> **the café at DUSK** for the button (the sun almost
   down: rosy key, deep blue shade, the string lights + the café window glowing warm).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 324 ("fight" 324, "bear" 333) to BEAN in
   FULL RAGE MODE: beet-red face, bulging forehead VEINS, STEAM jetting from his ears, FISTS UP like a boxer, a huge ROARING mouth,
   hair on end, roaring at... NOTHING (to screen-left). Held to the hard cut at 361.** Then **"Except there's no bear." (361-404)
   DEADPAN: the EMPTY spot where the bear should be, ONE leaf blows across it**; **"Just a slow waiter." (405-434): a generic
   SLOTH waiter inching toward BEAN's table with ONE plate.**

## Lessons from the chili (+ nose / blush / tall) QA (binding)
- **Captions OFF faces** (nose B #1, blush B #16): CAP_Y per shot (Hangry.tsx), every switch in a word gap; keep faces, the
  meter's "HANGRY", the tank dial, the "20 %", "EMERGENCY", "STRESS", the dolls, the PIN COUNTER digits + the sandwich out of the band.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable (nose B #7, #18; chili A
  #11 a siren + a sign icon entered it during a pull-back): no steam, sparks, leaves, hair, alarm lamps, pie signs, pipes' labels,
  board corners there, ON EVERY FRAME of every move (check the portal pull-back 72-92 and the HQ glides).
- **Every bubble, burst, label, card, note, star, leaf, steam jet and heart sits fully INSIDE the frame on every frame it is on**
  (nose B #7, #14; chili B #8 a candy clipped). Anchor bursts toward screen-centre, hold them >= 10 frames.
- **Characters fully in frame, ARMS PRESENT** on their key words; **no arm-pose flicker** (chili B #1: an arm swung out on every
  other frame-pair; A #4: four poses in four frames; B #3 snapping BONK poses): a two-drawing alternation (the fork tap, the
  fists pump, chewing) changes ONE small part, never the whole arm path; pose changes cross-fade along a path >= 8 frames.
- **Held props stay IN hands** (chili A #5 + B #3: the milk glass floated / detached; nose B #6 a floating toothbrush): BEAN's
  fork, the sloth's plate, the dolls, the pins, the tiny BEAN doll, the sandwich (from PICK_F) are drawn BY CAST ON THE HAND'S
  CARD, positioned from the posed hand every frame. The sandwich on the plate (props) and in the hand (cast) meet at the same spot
  on PICK_F; the hand-over at HAND_F is a hand-to-hand contact.
- **No flat single-colour portal frames; the push FILLS the frame before the dissolve** (chili A #2: the lamp only 55 % wide, a
  muddy dissolve; blush B #2; nose B #17): portal 1 = settling bounce, kMid 0.215, aimed: the meter's dial spans ~100 % of the frame
  WIDTH from ~66 (numbers, zones, needle, bezel screws read), both dials painted from ONE fx_port drawDial with the same layout,
  needle positions matched (no double exposure: chili A #8: two uvulas).
- **The key action must READ at phone size** (chili B #6 seeds 1.5 %, #7 gulps 1 %, #8 candy 2 %, #9 BONK 3 %; A #9 the peak a
  thin beam in a full-figure frame, A #10 the officer 30 %): **make signs, gags and small characters BIG**: "HANGRY" on the meter
  (>= 6 % of the frame height in C1hook), the growl rumble (>= 6 %), the tank's level falling (>= 40 % of the tank height, the
  tank >= 50 % of the frame height), the officer's panic (him >= 45 % of the frame height in C2panic), the brain gobbling (the
  brain >= 45 %, the cubes >= 2.5 % each), "20 %" (>= 8 %), the lever + "EMERGENCY" (>= 5 %) + the CLUNK, "STRESS" (>= 5 %) +
  the pour, the MEME (head >= 35 % of the frame height, steam + fists inside the frame), the LEAF (>= 6 %), the SLOTH (>= 20 %
  of the frame height) + its plate, the dolls (>= 8 % each), the pins (heads >= 1 %, the hedgehog silhouette obvious), the PIN
  COUNTER digits (>= 6 %), the HUNGER gauge, the partner's snap + the doll + pin (>= 6 %), the sandwich (>= 6 %), the heart (>= 5 %).
- **Frame shots so all key props read** (chili B #4 a hand covered a face; B #5 the bird left the frame on its key word; A #7 the
  burglar's entrance off-screen; A #14 a field hidden behind the hero): every shot's key props fully in frame, nobody's hand or
  prop over another face, every entrance / exit ON screen (the sloth's inch, the scientist's hand-over, the bottles' pour).
- **Meme exits clean, no double exposure** (blush B #3; nose C #21): the meme NEVER fades: it holds to the hard cut at 361.
  `memeAt.meme` is 1 for the whole shot 5. The rage drawing alternates small parts on frame pairs (veins, fists, steam), never two
  whole heads at 50 %.
- **Wipes ease smoothly** (chili B #2: the leaf wipe snapped ~60 % open in ONE frame): the napkin's travel per frame stays below
  ~12 % of the frame width at every frame of the close and the whip-off (story napkinAt: smooth close over 9 frames, cubic ease-out
  over 10: fx_vision must not add its own jumps); it COVERS 100 % for the whole shut span (443-449, 736-742).
- **No one-frame lighting pops** (chili A #1: the camera crossed a plane and the whole rig flipped): lightfx / rig changes ramp
  over >= 8 frames, never keyed to a camera crossing a surface.
- **Emissives stay coloured** (chili A #12: overdriven sirens went white): cap red emissives ~1.0-1.2, keep the dome saturated.
- Plus: no camera whips; no fx over faces; no face shadow seams (no character card receives sun shadows); small labels >= 5 % of
  the frame height or left out; no limb cut by a canvas edge (pad every card that reaches / pulls / pumps); no prop tangent on a
  head; no near-lens fly-bys; one shared drawing per portal face (fx_port.ts drawDial).

## Read first
- Script/facts: /home/user/hangry-short/SCRIPT.md; words: /home/user/hangry-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; repeats get suffixes: your2, the2..the6, a2..a4, bear2, just2, pins2, so2, you2).
- Timeline + contracts: **src/videos/hangry/story.ts** (header = the three places; BEAT; SHOTS; XFADE; LOOK_RAMPS; SUN_FROM; the
  state functions; contract points; CAMS / PORTAL_SPANS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Hangry.tsx (captions + watermark + the meme flash at 324 +
  fx_vision.tsx's `NapkinWipe` (story napkinAt) over the 3D layers, under the captions). Card near-cull: cards closer than 0.6 m (x
  their scale) to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character
  card receives sun shadows.**
- **Brain HQ shots 2, 3, 4 share ONE timeline; the lab shots 7, 8 share ONE timeline**: their state functions (hqAt, labAt) take
  the global t and return the same values whatever the id (story `inHq(id)`, `inLab(id)`); every module draws HQ / the lab
  identically for those ids.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Hangry.tsx CAP_Y
  (first pass: 0.88-0.9; the cam pass re-checks).
- Quality bar: /home/user/chili-short/fake_fire_2k.mp4, /home/user/nose-short/invisible_nose_2k.mp4,
  /home/user/blush-short/red_alert_2k.mp4, /home/user/yawn-short/catch_this_yawn_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 30 (the hook: seated BEAN + the meter), 100 (the tank), 340 (THE
  PEAK), 600 (the lab), 860 (the button). Placeholders everywhere (boxes, labelled blobs) EXCEPT BEAN (seated / standing / meme).
- Fast typecheck of hangry + the hg_* sandboxes (~15 s): `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.hg.json 2>&1 |
  grep -v TS6133 | grep "hg_<name>"` (the whole-project tsc takes ~2-3 min).

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| CAFE | (0,0,0) | a storybook CAFÉ TERRACE in the golden late afternoon (shots 1, 5 pop-art, 6, 9 dusk). **BEAN SEATED at his round bistro table: his SEAT point BEAN_L (0,0.45,0) (SEAT_Y 0.45; cast_bean "seat" mode as in yawn: the body card lowered by DANGLE, head centre HEADP_L (0,1.28,0.035))**; STANDING beside it in shots 5, 6 (soles BEANUP_L (-0.35,0,0.3), head HEADUP_L (-0.35,1.3,0.335)). **The TABLE TABLE_L (0.3,0,0.55), top TABLE_Y 0.74, TABLE_R 0.4 (a long chequered cloth to the floor); THE HANGRY-METER on it (METER_L; dial centre METERP_L (0.5,1.06,0.66) facing +z, METER_D 0.36 = PORTAL 1's OUT FACE); BEAN's PLATE PLATE_L (0.08,0.74,0.72)**; the PARTNER's seat point PAL_L (1.0,0.45,0.12) (shot 9); **the EMPTY BEAR SPOT BEARSPOT_L (-1.7,0,0.7)** (shot 6); the café DOOR DOOR_L (-2.2,0,-3.4); the sloth's marks SLOTH_L0 (-1.9,0,-1.9) (shot 6) / SLOTH_L1 (-0.9,0,-0.7) (shot 9). The low sun rakes ACROSS the terrace from screen-left. CAFED camera space x -1.3..1.9, z 0.9..4.0, y 0.7..2.0 EMPTY. |
| HQ | (1000,0,0) | BRAIN HQ (shots 2, 3, 4; one camera). Front wall HQ_FRONT -3.0, room x +-4.0, ceiling 5.4. Screen-left: **the SUGAR TANK TANK_L (-2.3,0,-2.0), TANK_R 0.75, TANK_H 3.0; its BLOOD SUGAR DIAL TDIAL_L (-2.3,1.55,-1.2) facing +z, TDIAL_D 0.56 = PORTAL 1's INN FACE**; the CONVEYOR CONV_A (-1.6,0.95,-1.7) -> CONV_B (-0.55,0.95,-1.15). Centre: **THE BRAIN BRAIN_L (-0.25,0,-1.55) at its table BTABLE_L (-0.25,0,-1.05), top 0.78; the "20 %" PIE sign PIE_L (-0.25,3.15,-2.94), PIE_R 0.62**. Screen-right: **the OFFICER OFFICER_L (1.35,0,-1.45) at his CONSOLE CONSOLE_L (1.2,0,-1.95); the EMERGENCY LEVER LEVER_L (2.05,0,-1.3), pivot LEVER_PIV (2.05,0.55,-1.3), knob at rest LEVER_KNOB (2.05,1.45,-1.42), swings LEVER_SWING 1.0 rad toward the camera; the STRESS SHELF SHELF_L (2.35,2.55,-2.88); the PIPES PIPE_K (up from the funnel, along the ceiling, out of the screen-left wall)**; the alarm lamps SIREN_L. HQD camera space z -0.4..3.0, \|x\| < 2.8, y 1.0..3.4 EMPTY. |
| LAB | (2000,0,0) | the LAB AT BLUE DUSK (shots 7, 8; one camera). Room x +-3.5, ceiling 3.6, back wall LAB_BACK -2.7 with a BIG WINDOW screen-left (x -3.1..-0.8). **The LAB TABLE LTABLE_L (0.35,0,-0.5), top 0.74, LTABLE_W 1.9 (front panel to the floor); the COUPLE SEATED behind it: WIFE_L (0,0.45,-0.95) screen-left, HUSB_L (0.72,0.45,-0.95) screen-right (seat points); the SCIENTIST SCI_L (-0.95,0,-0.45) standing; the PIN CUSHION CUSHION_L (0.36,0.74,-0.3); the ONE WARM LAMP LAMP_L (0.36,2.35,-0.6); the BOARD BOARD_L (0.36,2.2,-2.66), BOARD_W 2.2 x BOARD_H 0.9 (HUNGER gauge left, PIN COUNTER right)**. LABD camera space \|x\| < 1.6, z 0.4..3.8, y 0.9..2.0 EMPTY. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-72 (portal 1 dissolve 66-78) | CAFE | cafe | **On frame 0: BEAN seated at his café table, an EMPTY plate, tapping his fork (tap 0-40, frame-pair ticks), the big HANGRY-METER on the table beside him.** "Being HANGRY (11)": the meter's needle slides FINE -> PECKISH -> into the red HANGRY zone (8-22, overshoot wobble to 32), the red zone PINGS (18-30), BEAN's brows CRASH down (glare 9-15); "is REAL (28) SCIENCE (36).": his stomach GROWLS (growl 26-46: big rumble lines, the plate + meter rattle), he glares at the café door; still from 48; slow push 0-54; **PORTAL 1 (settling bounce) pushes into the meter's DIAL (54-72), the dial fills the frame by ~66** |
| 2 SUGAR DROP | 72-153 (dissolve 66-78; **SEAMLESS out**) | HQ | hq -> **alarm (128-136)** -> hq (148-160) | out of the tank's round BLOOD SUGAR dial the camera pulls back (72-92) onto the tall SUGAR TANK (cubes + golden syrup, FULL): **"When your BLOOD SUGAR (86) DROPS (95)...": still camera: the tank DRAINS (95-118: the cubes tumble + sink, a whirlpool, glug bubbles, the dial needle swings to E / red)**; glide (112-128) to the OFFICER at his console: **"your BRAIN (124) PANICS (132).": he panics (hands on head, eyes bulging, cap popping, papers flying, sweat), the red ceiling lamps spin, RED ALARM** |
| 3 THE HUNGRIEST ORGAN | 153-215 (**SEAMLESS in + out**) | HQ | hq | glide (146-162) along the conveyor of sugar cubes to **THE BRAIN: a giant cute pink brain character in a BIB with a knife + fork at its little table: "It's the HUNGRIEST (163) ORGAN (177) you HAVE (190).": it GOBBLES the cubes off the conveyor (eat 158-212, chomps on frame pairs, crumbs), the big "20 %" PIE sign above pops its slice out (pie 176-186) and the brain grabs + chomps the slice** |
| 4 THE LEVER | 215-324 (**SEAMLESS in; HARD CUT out**) | HQ | hq -> **alarm (246-254)** | glide (203-221) to the officer beside the huge red EMERGENCY LEVER: **"So it PULLS (223) the EMERGENCY (235) LEVER (250)...": he grabs it (222-236: palm ON the knob), heaves with his whole body (240-250), CLUNK at 250 (a camera kick, a klaxon), RED ALARM**; **"the same STRESS (286) HORMONES (297)": the shelf of chunky brown STRESS bottles tips + POURS (282-312) glowing orange into the funnel; the PIPES fill with the orange glow (flow 288-324), out toward BEAN**; "you'd use to..." the flow races off-screen-left; HARD CUT on "fight" |
| 5 **PEAK** | 324-361 (**HARD CUT in, HARD CUT out**) | CAFE | meme | **THE PEAK (324): BEAN's RAGE MEME fully on 324 (one warm-white flash + a camera kick) on "FIGHT (324) a BEAR (333).": he has leapt up beside his table: beet-red face, bulging forehead VEINS (throbbing on frame pairs), STEAM jets from both ears, FISTS UP like a boxer (pumping on frame pairs), hair standing on end, a HUGE roaring mouth, roaring at screen-left at... NOTHING; a red pop-art burst ring behind his head; it never fades: holds to the hard cut** |
| 6 NO BEAR | 361-446 (**HARD CUT in**; napkin wipe 434-459, cut 446) | CAFE | cafe | **"EXCEPT (361) there's NO (377) BEAR (382).": DEADPAN wide: BEAN (screen-right, fists still up, his rage fizzling: deflate 362-378, one slow blink 384-392) faces the EMPTY terrace spot (screen-left): nothing. ONE LEAF tumbles across it on the breeze (366-400). A beat of silence.** Glide (396-412) to the café door: **"Just a SLOW (414) WAITER (422).": the SLOTH waiter (waistcoat, bow tie, towel over its arm, ONE plate held high) inching toward BEAN's table in slow motion (400-446); BEAN's eye twitches (414-440), fists sinking (396-410)**; NAPKIN WIPE 1 (434-459): the napkin swoops in from screen-right (434-443), shut (443-449, the cut at 446) |
| 7 THE TURN: THE LAB | 446-644 (napkin off 449-459; **SEAMLESS out**) | LAB | **lab** | **THE TURN: "NOW (453) the WEIRD (463) part.": the napkin is whipped off to screen-left onto the LAB AT BLUE DUSK: the window's dusk sky, ONE warm lamp pooling over the table, the couple seated behind it, the scientist beside**; slow push (446-538); **"SCIENTISTS (504) GAVE MARRIED COUPLES (537)": the scientist presents a little box (present 500-520), the couple's shy wave (520-536, rings glint)**; glide (538-556) closer; **"a little DOLL (559) of their PARTNER (574)...": the scientist hands each a felt DOLL (give 548-562: in their hands from GIVE_F 558): each doll looks like the OTHER partner; they hold them up, "it's YOU!" (compare 574-596)**; **"and PINS (612).": a big tomato PIN CUSHION bristling with big round-headed pins lands on the table (cushion 608-616, a bounce)** |
| 8 THE PINS | 644-739 (**SEAMLESS in**; napkin wipe 727-752, cut 739) | LAB | lab | glide (628-646) onto the couple + the BOARD: **"The HUNGRIER (650) they WERE (666)...": the HUNGER gauge on the board climbs (646-676), stomachs growl (650-670), their faces go hangry (brows down, teeth gritted)**; **"the MORE (698) PINS (704) went IN (718).": still camera: they jab pins into the dolls (stab frame pairs 694-726), the dolls turn into little HEDGEHOGS of pins with worried "eep" faces (cute), the PIN COUNTER races 0 -> 51**; NAPKIN WIPE 2 (727-736 in, shut 736-742, the cut at 739) |
| 9 THE BUTTON | 739-900 (napkin off 742-752) | CAFE | **dusk** | the café at DUSK (string lights on): BEAN, now FED + calm (crumbs, a sandwich on his plate: the sloth finally delivered: it inches away toward the door in the background 739-900), his PARTNER across the table: **"So if someone SNAPS (768) at you TODAY (788)...": the partner SNAPS (snap 762-800: red face, a little rage puff, holding up a tiny felt BEAN doll + a pin!), the meter swings to HANGRY (764-778)**; BEAN's serene knowing look (calm 790-); **"maybe just HAND (838) them a SANDWICH (849).": BEAN picks up the sandwich (pick 828-836, in his hand from PICK_F 830) and hands it across (hand 836-849, in the partner's hand from HAND_F 849); CHOMP (852-860): instant calm, blissful chewing (860-900), the doll + pin set down, a little HEART rises (866-890), the meter swings back to FINE (856-870)** |

Transitions: 1->2 PORTAL 1 (settling bounce): push into the meter's dial (props' crisp dial, fx_port drawDial "hangry") -> 12-frame
dissolve at the same screen size into the tank's BLOOD SUGAR dial (body, fx_port drawDial "sugar", same bezel + zone geometry) ->
pull back + tilt onto the tank (80-92) | 2->3, 3->4 SEAMLESS (one HQ camera) | 4->5 HARD CUT (THE PEAK) | 5->6 HARD CUT ("Except
there's no bear.") | 6->7 NAPKIN WIPE 1 (the cut at 446 under the napkin: THE TURN) | 7->8 SEAMLESS (one lab camera) | 8->9
NAPKIN WIPE 2 (the cut at 739).

## Beat list (frame per key word; story.ts W / WF / BEAT)
being 0 (BEAN + the meter + the empty plate on from frame 0; tap 0-40) | **hangry 11** (needle 8-22, glare 9-15, ping 18-30) | is
22, **real 28, science 36** (growl 26-46) | still 48- | push 0-54 | portal 1 54-92 (dissolve 66-78) | when 69, your 75, **blood 79,
sugar 86** | **drops 95** (drain 95-118, glug 95-120) | glide 112-128 | your2 119, **brain 124, panics 132** (panic 127-150, ALARM
128-136, alarm lamps 128-152) | glide 146-162 | its 153, the 160, **hungriest 163** (eat 158-212), **organ 177** (pie 176-186), you
186, **have 190** | glide 203-221 | so 215, it 220, **pulls 223** (grab 222-236), the2 232, **emergency 235, lever 250** (pull
240-250, CLUNK 250, ALARM 246-254) | the3 273, same 277, **stress 286, hormones 297** (pour 282-312, flow 288-324) | you'd 309, use
315, to 320 | **cut 324 (HARD CUT: THE PEAK)**, **fight 324**, a 331, **bear 333** (roar 324-348, steam 326-) | **cut 361 (HARD
CUT)**, **except 361**, there's 370, **no 377, bear2 382** (deflate 362-378, leaf 366-400, blink 384-392) | glide 396-412 | just
405, a2 412, **slow 414, waiter 422** (sloth inch 380-446, twitch 414-440) | NAPKIN 1 434-459 (cut 446) | **now 453 (THE TURN)**,
the4 459, **weird 463**, part 471 | push 446-538 | **scientists 504** (present 500-520), gave 520, married 527, **couples 537** (wave
520-536) | glide 538-556 | a3 549, little 551, **doll 559** (give 548-562, GIVE_F 558), of 566, their 568, **partner 574** (compare
574-596) | and 606, **pins 612** (cushion 608-616) | glide 628-646 | the5 644, **hungrier 650** (hunger 646-676, growl 650-670),
they 661, **were 666** | the6 694, **more 698, pins2 704** (stab 694-726, counter 694-724, eep 700-), went 712, **in 718** | NAPKIN
2 727-752 (cut 739) | **so2 748**, if 753, someone 757, **snaps 768** (snap 762-800, meter 764-778), at 779, you2 784, **today
788** | calm 790- | **maybe 824**, just2 832, **hand 838** (pick 828-836, PICK_F 830; hand 836-849), them 843, a4 847, **sandwich
849** (HAND_F 849; chomp 852-860, bliss 856-866, meter back 856-870) | chew 860-900, heart 866-890 | TOTAL 900.

## THE PEAK: frame 324
The hard cut is at **324** (BEAT.cut, the first frame of shot 5) and the RAGE MEME is FULLY on at **324** ("fight" 324, "bear"
333). Why here: (1) the line is a wind-up and a punch: "the same stress hormones you'd use to..." (the orange STRESS flow races out
of HQ toward BEAN) "...FIGHT A BEAR." The face lands ON "fight"; (2) it pays off everything we saw: the tank drained, the brain
panicked + ate, the lever was pulled, the hormones poured: now BEAN IS the emergency; (3) it is the biggest jump in the film: a dim
red HQ -> BEAN's huge face in hot pop-art light; (4) "Except there's no bear." then lands DEADPAN on the hard cut to the EMPTY
terrace: the contrast IS the joke. Make it hilarious: a boxer's stance, both FISTS UP in front of his chest (big, clenched, knuckles
drawn), eyes narrowed to furious slits or bulging with tiny pupils, a HUGE square roaring mouth (teeth, a wobbling uvula), beet-red
face, bulging forehead + temple VEINS (the cartoon "anger cross" marks), STEAM jets from both ears (white, puffy, rising), hair on
end, sweat flecks, a red pop-art burst ring behind his head. Roaring to screen-LEFT (where the bear "should" be: BEARSPOT_L). Never
strobe: two-drawing small-part alternations on frame pairs (memeAt.buzz / veins / fists). The meme head sits clear of the caption
band and the watermark corner; the steam + fists stop short of the frame edges + the watermark. **It never fades: shot 5 ends on
the hard cut to "Except there's no bear." (361): no double exposure.**

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (900), `MIX_SAMPLES` (1440000), `FPS`, `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`, `Look`
  ("cafe" | "hq" | "alarm" | "meme" | "lab" | "dusk"), `Place` ("cafe" | "hq" | "lab"), `inHq`, `inLab`, `keys`, `beat2`, `smooth`,
  `glide`, `BRAIN_PCT` (20), `PINS_MAX` (51), `SEAT_Y`; overlays (global f): `napkinAt(f)` ({shut, n, out}), `NAPKINS`, `meterAt(f)`
  (the meter needle 0 FINE .. 1 HANGRY); state: `hookAt` (tap, glare, ping, growl, still), `hqAt` (sugar, glug, dial, panic, alarm,
  spin, conveyor, eat, chomp, pie, grab, pull, pour, flow), `memeAt` (meme, buzz, roar, steam, veins, fists), `nobearAt` (deflate,
  leaf, blink, twitch, lower), `slothAt` (pos, on, step, plate), `labAt` (present, wave, give, compare, cushion, hunger, growl,
  pinsK, pinsIn(i), counter, stab, eep; `GIVE_F`), `buttonAt` (snap, calm, pick, hand, chomp, chew, bliss, heart; `PICK_F`,
  `HAND_F`); palettes `EYE_PAL`, `DIAL_PAL`, `SUGAR_PAL`, `STRESS_PAL`, `FELT_PAL`; contract points CAFE / HQ / LAB, BEAN_L, HEADP_L,
  BEANUP_L, HEADUP_L, TABLE_L / TABLE_Y / TABLE_R, METER_L, METERP_L / METER_D, PLATE_L, PAL_L, BEARSPOT_L, DOOR_L, SLOTH_L0 /
  SLOTH_L1, HQ_FRONT / HQ_HW / HQ_H, TANK_L / TANK_R / TANK_H, TDIAL_L / TDIAL_D, CONV_A / CONV_B, BRAIN_L, BTABLE_L / BTABLE_Y,
  PIE_L / PIE_R, OFFICER_L, CONSOLE_L, LEVER_L / LEVER_PIV / LEVER_KNOB / LEVER_SWING, SHELF_L, PIPE_K, SIREN_L, LAB_HW / LAB_H /
  LAB_BACK, LTABLE_L / LTABLE_Y / LTABLE_W, WIFE_L, HUSB_L, SCI_L, CUSHION_L, LAMP_L, BOARD_L / BOARD_W / BOARD_H; `CAMS`, `RIDE`,
  `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `CAFED`, `HQD`, `LABD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 6),
  `SunKey` ("cafe" | "hq" | "lab"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`
  (lightfx_place `CafeFx`, `HqFx`, `LabFx`).
- body.ts (b): `TANK_AT`, `TDIAL_AT`, `syrupY(id,t)`, `CONV_A_AT`, `CONV_B_AT`, `SHELF_AT`, `FUNNEL_AT`, `class Body`.
- props.ts (b): `METER_AT`, `PLATE_AT`, `leverKnobAt(id,t)`, `PIE_AT`, `CUSHION_AT`, `BOARD_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "officer" | "brain" | "sloth" | "sci" | "wife" | "husb" |
  "pal"), `handAt(id,t,who)`, `sandwichAt(id,t)`, `BEAN_SC`, `BEAN_AT`, `beanUp(id)`, `beanAt(id,t)` (seat point when seated, soles
  when standing), `OFFICER_SC`, `OFFICER_AT`, `BRAIN_SC`, `BRAIN_AT`, `SLOTH_SC`, `slothWorld(id,t)`, `SCI_SC`, `SCI_AT`, `COUPLE_SC`,
  `WIFE_AT`, `HUSB_AT`, `PAL_SC`, `PAL_AT`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `DIALPORT_C`, `portK(id,f)`; fx_port.ts (THE shared pictures) `drawDial(g, cx, cy, R,
  {kind, needle, ping})` (props' meter = portal out face, body's tank dial = portal inn face, fx's optional DIALPORT card),
  `drawSugarCube(g, cx, cy, s, rot)` (body's cubes, cast's brain food), `drawSandwich(g, cx, cy, w, rot, {bite})` (props' plate,
  cast's hands), `drawDoll(g, cx, cy, h, {who, pins, eep})` (cast's hands, props' board icon), `drawPin(g, x, y, a, L, r, col)`
  (props' cushion, cast's dolls + the raised pin), + chili's `drawEyeFace` / `drawIris` / `irisAt` / `drawEyeBezel`;
  fx_vision.tsx `NapkinWipe({f, shut, n, out})`.

## Looks (looks.ts; first pass in place)
cafe (the golden late-afternoon terrace: a honey low sun raking across from screen-left, long table + chair shadows, blue shade,
warm haze) -> hq (Brain HQ: dim + warm, the tank's golden syrup glow) -> **alarm (128-136 "panics"; back to hq 148-160; again
246-254 the LEVER: a RED wash, maroon shade, faces readable)** -> HARD CUT meme (pop-art rage: hot red-orange key, magenta shade)
-> HARD CUT cafe (deadpan, the same golden terrace) -> **lab (THE TURN, under napkin 1 at 446: BLUE DUSK everywhere, ONE warm lamp
key over the table: felt the instant the napkin whips off)** -> **dusk (napkin 2 at 739: the café again, the sun almost down: a rosy
low key, deep blue shade, the string lights + the café window glowing)**. SUN GROUPS (SUN_BEARING / SUN_EL): cafe = cafe + meme +
dusk (shots 1, 5, 6, 9; SUN_FROM 5:1, 6:1, 9:1); hq = hq + alarm (2, 3, 4; SUN_FROM 3:2, 4:2); lab = lab (7, 8; SUN_FROM 8:7; the
"sun" is the lamp, high over the table).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/hg_<name>/videos/hangry/` (already created from the base; merge base =
/home/user/lookmatch/hangry_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Hangry.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the
lead merges. Do NOT touch src/videos/hangry (the lead's base), src/videos/chili, nose, blush, tall, yawn or any other short (copy
what you reuse INTO your sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the
machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | hg_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_cafe / sets_hq / sets_lab (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | hg_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | hg_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor, cast_officer), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox hg_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: hqAt (alarm / spin: the red sweeps; sugar: the syrup glow
dims; flow: the pipe glow), memeAt (the rage glow), buttonAt (nothing to draw), nobearAt.leaf (keep its path clear), PORTAL_SPANS.
Technique: chili sets_street.ts + lightfx_place.ts (outdoor set + shafts), chili sets_hq.ts (Brain HQ), sets_kit imat / Aperture /
lset, own rigs per look (rigAt).
- **THE CAFÉ TERRACE (sets_cafe.ts; CAFED)**: the hero set (shots 1, 5, 6, 9). A gorgeous storybook café terrace: warm terracotta
  / stone paving with painted joints, the café FRONT behind BEAN (a big window with half café-curtains + a warm interior glow,
  the DOOR at DOOR_L the sloth comes out of, a red-and-cream STRIPED AWNING, a chalkboard with a CUP + SANDWICH PICTURE (no
  words), a row of hanging STRING LIGHTS (lit warm in "dusk")), more little bistro tables + chairs (EMPTY: no customers), planters
  with geraniums + a little lemon tree, a cobbled street + low facades + a painted skyline beyond screen-left. **THE EMPTY BEAR SPOT
  (BEARSPOT_L, shot 6): plain paving + a calm readable backdrop (a hedge / the street, maybe ONE abandoned chair): the emptiness is
  the joke: nothing busy.** Behind BEAN in C1hook / C5meme / C9two: the café front + awning, SHARP + readable, never a busy pattern
  right behind a face or the meter's dial. Rigs: cafe (golden), meme (pop-art: hot red-orange, magenta shade, the café still
  readable), dusk (rosy low sun, deep blue shade, string lights + window glow).
- **BRAIN HQ (sets_hq.ts; HQD)**: chili's final HQ shell re-dressed as the brain's FUEL ROOM + canteen: the TANK corner (screen-left:
  a tiled plinth, a gauge panel of little round dials (no words)), the brain's DINING NOOK (centre: a checked wall panel, a framed
  "menu" of PICTURES (a cube, a cake, a lollipop), a little pendant lamp), the CONTROL corner (screen-right: dark padded wall, a
  hazard-striped floor patch for props' lever, pipe brackets, a chevron "danger" band). Keep body's SHELF (SHELF_L) + the pipe run
  (PIPE_K) + props' PIE (PIE_L) + the alarm lamps (SIREN_L) CLEAR. Rigs: hq (warm dim practicals + the syrup glow), alarm (a RED
  wash, faces readable).
- **THE LAB (sets_lab.ts; LABD)**: a COSY friendly storybook lab at blue dusk (never creepy, no skeletons): the big multi-pane
  WINDOW screen-left onto a BLUE DUSK sky (deep blue -> a last violet-peach band low, a far skyline, the first stars), shelves of
  glass beakers + flasks (a few softly glowing), books, a chalkboard of doodles (a heart, a fork, a pin: no words), potted ferns, a
  wooden floor + a rug; THE ONE WARM LAMP (LAMP_L: a green-glass banker's shade on a long cord). Cool blue shade everywhere else.
  Keep props' BOARD rectangle CLEAR; nothing busy behind the couple's faces or the dolls. Rig: lab.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). THE TURN (449-459: the napkin whips off straight onto the
  blue-dusk lab: a different world at once); "alarm" red but faces readable; "meme" pop-art; "dusk" clearly later than "cafe".
- **LIGHTFX (lightfx.ts + lightfx_place.ts CafeFx / HqFx / LabFx, all NOINK, transparent, depthWrite false)**: see the lightfx.ts
  header: the café's low shafts under the awning + dust motes + a warm rim behind BEAN; the meme's pop-art rage glow behind his
  head; shot 6: ONE sunbeam on the EMPTY bear spot ("a spotlight on nothing"); "dusk": the string-light bulbs + glows, the window
  spill; HQ: the tank's syrup glow (dims with hqAt.sugar), the alarm lamps' rotating red sweeps (>= 6 frames per sweep), the
  brain's pendant pool, the orange glow down the pipes (hqAt.flow); the lab: the lamp's cone + honey pool + slow motes, the cool
  window light, a faint star twinkle. Guard faces (cast headAt), the dials, "20 %", the BOARD. Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox hg_interior)
Contract: see "Contract exports". Story state: meterAt, hookAt (ping, growl), hqAt, labAt, buttonAt (PICK_F), PORTAL_SPANS,
DIAL_PAL / SUGAR_PAL / STRESS_PAL / FELT_PAL. Technique: chili body_alarm.ts + body_scr.ts (a crisp portal face on a 2048 Dyn
canvas, redraw on change), chili props_hq.ts (the button pedestal, the sirens, big lettering), props_art.ts, body_mat Batch /
glassMat / tmat.
- **THE HANGRY-METER (props.ts, shots 1, 9)**: PORTAL 1's OUT FACE. A chunky chrome gauge on a little cast-iron stand on the table
  (METER_L, dial centre METERP_L, METER_D): fx_port drawDial(kind "hangry", needle = meterAt(f), ping = hookAt.ping) on a CRISP 2048
  Dyn canvas (redraw only when the needle moves); "HANGRY" >= 6 % of the frame height in C1hook; at the dissolve (66-78) the dial
  fills ~100 % of the frame width: bezel screws, zones, numbers, the needle read: never a flat disc; it rattles on hookAt.growl.
- **THE SUGAR TANK (body.ts, shot 2)**: PORTAL 1's INN FACE = its BLOOD SUGAR DIAL (TDIAL_L, TDIAL_D, glass >= 1 cm off its
  bracket): fx_port drawDial(kind "sugar", needle = hqAt.dial) on a crisp 2048 Dyn canvas: through the dissolve it shows the SAME
  layout at the SAME size as the meter (the needle in the matching place), then the needle swings to E with the drain. The tank: a
  tall glass cylinder on a riveted brass plinth, a domed lid + a filler funnel, FULL of glossy SUGAR CUBES (instanced) in golden
  SYRUP with a warm inner glow; it DRAINS on hqAt.sugar (95-118: the level falls >= 40 % of the tank height, the cubes tumble +
  settle, a whirlpool dimple, glug bubbles on hqAt.glug): it must READ on a still camera. THE CONVEYOR (CONV_A -> CONV_B): a belt
  on rollers carrying cubes to the brain's plate (scrolls with hqAt.conveyor).
- **THE STRESS SHELF + PIPES (body.ts, shot 4)**: chunky brown apothecary bottles with BIG cream labels "STRESS" (>= 5 % of the frame
  height in C4lever, a lightning icon) on a wall shelf over a brass funnel: on hqAt.pour they TIP (staggered) and pour glowing
  orange (STRESS_PAL) into the funnel; the glass-windowed copper PIPES (PIPE_K) fill with the glow as a travelling front on
  hqAt.flow (bubbles), out through the screen-left wall under a painted arrow + a little BEAN-head pictogram.
- **PROPS (props.ts)**: CAFE: BEAN's TABLE (a wrought-iron base under a long red/white chequered cloth to the floor: it hides the
  seated legs; a vase with one daisy), BEAN's PLATE (EMPTY with crumbs + a fork-and-knife in shots 1-6; **the SANDWICH (fx_port
  drawSandwich) on it in shot 9 until PICK_F, then gone: cast has it in BEAN's hand at the same spot**), a water glass, the chairs
  (BEAN's + the partner's), nothing in CAFED's camera space, the BEAR SPOT + the sloth's path EMPTY. HQ: **the CONSOLE** (brass +
  green, dials, chunky buttons, a red phone), **THE EMERGENCY LEVER** (LEVER_L: a hazard-striped box with a BIG "EMERGENCY" plate (>=
  5 % in C4lever) + a little lamp; a long lever with a fat red knob on LEVER_PIV; it swings LEVER_SWING toward the camera on
  hqAt.pull with an overshoot + bounce at the CLUNK 250; export leverKnobAt: the officer's palm is ON the knob), **the RED ALARM
  LAMPS** (SIREN_L: ceiling beacons, rotors on hqAt.spin, lit on hqAt.alarm, saturated red, never white), **the brain's DINING
  TABLE** (BTABLE_L: a checked cloth, a big plate where the cubes land), **THE "20 %" PIE SIGN** (PIE_L, PIE_R: a framed pie chart
  "the body's sugar": a pink 20 % slice with a tiny brain icon SLIDES OUT on hqAt.pie (wobble) + a BIG "20 %" (>= 8 % in C3brain)
  scales in beside it). LAB: **the LAB TABLE** (a wooden bench with a front panel to the floor, a notepad, a jar of pins, the dolls'
  little open box), **THE PIN CUSHION** (CUSHION_L: a big red TOMATO cushion with a green felt top bristling with big round-headed
  pins (fx_port drawPin), ~0.22 m across; lands on labAt.cushion with a squash + bounce), **THE BOARD** (BOARD_L: a cork board in a
  wooden frame: LEFT the HUNGER gauge (a tall tube with a fork + knife icon + a cartoon stomach, level on labAt.hunger, "HUNGER"),
  RIGHT the PIN COUNTER (chunky flip digits showing labAt.counter 0 -> 51, a pin icon, "PINS"): digits >= 6 % of the frame height in
  C8pins; crisp Dyn canvases, redraw on change). No logos. Nothing in a camera space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox hg_cast)
Contract: see "Contract exports". All new drawings in the chili / nose / blush style (technique: chili cast.ts (BEAN poses, the
meme head layer, the portal self-check), cast_kit (faces + hands), yawn's seated BEAN (cast_bean "seat" mode + yawn/cast.ts
placement), blush cast_red.ts (the meme head), chili cast_officer.ts (here), cast_thermo.ts (a deadpan non-bean character), blush
fx_blush.ts (steam)). Expressions land 0-3 frames before their word. One feeling per line.
- **BEAN** (chili's BEAN; striped tee, joggers, the green headset round his neck). Shots 1, 9 SEATED at the table (seat mode: the
  seat point BEAN_L, head HEADP_L; the cloth hides his legs). Shot 1: tapping his fork on the empty plate (a 2-drawing tap: only the
  fork hand moves), the brows CRASH down on "hangry" (glare), clutching his GROWLING stomach (growl: an "ouch" face, the other hand
  keeps the fork), a dead-still glare at the café door from 48. Shot 5: **THE RAGE MEME** (see THE PEAK; a bigger MEME head card +
  the fists on the body card; standing at BEANUP_L; jitter on memeAt.buzz; the fists pump on memeAt.fists). Shot 6: the rage
  DEFLATING into a DEADPAN stare at the empty spot (fists still up, then sinking on nobearAt.lower), one slow blink, then the eye
  TWITCH watching the sloth. Shot 9: fed + serene (crumbs on his cheek), the knowing calm look, the sandwich pick-up + the
  hand-over (drawn IN his hand from PICK_F; his arm reaches across the table to the partner's hand at HAND_F), a little wink.
- **THE OFFICER** (cast_officer.ts, chili's final; shots 2-4): the panic (hqAt.panic: hands clutching his head, eyes bulging, cap
  popping up, sweat; papers are fx), back to work, then the GRAB + the PULL (hqAt.grab / pull: both hands on the knob, leaning back
  with his whole body, his palm ON props leverKnobAt every frame; feet braced). Pad his card. >= 45 % of the frame height in
  C2panic / C4lever.
- **THE BRAIN** (new cast_brain.ts; shots 2-4): a giant CUTE pink brain character (soft folds, a glossy highlight, two big round
  eyes, a wide mouth, stubby arms + little legs dangling from its chair) wearing a white BIB (a little sugar-cube print), a knife +
  fork in its fists: gobbling (hqAt.eat / chomp: the mouth wide on even pairs, cheeks stuffed on odd, cubes drawn IN its mouth +
  fork, fx_port drawSugarCube), grabbing the "20 %" slice on hqAt.pie, blissfully greedy eyes. Seen in shots 2 + 4 in the
  background (still eating). It must READ: >= 45 % of the frame height in C3brain.
- **THE SLOTH WAITER** (new cast_sloth.ts; shots 6, 9): a generic cartoon SLOTH (shaggy brown fur, a dark eye-mask patch, a sleepy
  content smile, long gentle claws) in a waiter's waistcoat + bow tie, a towel over its arm, ONE plate (a covered cloche or the
  sandwich: fx_port drawSandwich) held high on its claw (slothAt.plate); a SLOW-MOTION stride (slothAt.step: a smooth continuous
  cycle, NOT frame pairs: it must look slow, never strobe), feet at slothAt.pos. >= 20 % of the frame height in C6sloth. Shot 9:
  plate-less, inching away toward the door in the background.
- **THE SCIENTIST** (new cast_sci.ts from cast_folk; shots 7, 8): a generic bean in a white lab coat, round glasses, a clipboard /
  the little box of dolls (present), handing the dolls over (give: each doll leaves her hand at GIVE_F into the partner's hand: the
  two hands meet), then watching + taking notes.
- **THE COUPLE** (new cast_couple.ts; shots 7, 8): two generic beans SEATED (seat points WIFE_L, HUSB_L): the WIFE (pink top, a bun,
  a ring), the HUSBAND (blue top, a moustache, a ring); shy wave; each holds a FELT DOLL OF THE OTHER (fx_port drawDoll who =
  "husb" / "wife": same hair + top colour as the partner, >= 8 % of the frame height), "it's YOU!" (compare: holding them up beside
  each other's faces, never over a face); the hangry faces (labAt.hunger: brows down, teeth gritted); the pins going in (labAt.stab
  frame pairs: ONLY the pin hand moves; the doll fills with labAt.pinsIn(i) pins: a little HEDGEHOG, eep face on labAt.eep). CUTE,
  never violent: a dainty "boop" with the pin, not a stab motion at a face.
- **THE PARTNER** (new cast_pal.ts; shot 9): BEAN's partner (generic; the wife's look is fine) seated at PAL_L: snaps (buttonAt.snap:
  red face, angry brows, a tiny felt BEAN doll (drawDoll who "bean") in one hand + a pin raised in the other), receives the
  sandwich (in her hand from HAND_F, the doll + pin set down on the table), the CHOMP (a bite out of the sandwich: drawSandwich
  bite), blissful chewing (buttonAt.chew frame pairs: ONLY the jaw/cheeks), melted calm (bliss).
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts / fx_nose.ts + new fx_*.ts): see the fx.ts header for the full
  list. Musts: the GROWL rumble (>= 6 %); the glug bubbles; the officer's PANIC "!" + papers; brain crumbs + sparkles; the CLUNK
  burst; the pour splashes; THE MEME's EAR STEAM + the rage burst ring behind his head + anger marks; THE LEAF (one leaf, >= 6 %,
  tumbling across the empty spot: the shot's whole joke); slow-mo streaks behind the sloth; the hand-over sparkle; growl lines on
  the couple; pin glints; the dolls' sweat drops; the SNAP puff; CHOMP crumbs; THE HEART (>= 5 %). Optional: the DIALPORT card (portK)
  only if props' meter texture cannot hold detail at the dissolve (decide with b; off by default). **fx_vision.tsx `NapkinWipe`**
  (Hangry.tsx draws it): a giant red-and-white GINGHAM café napkin (a folded hem with stitching, soft cloth folds + shading, a
  billowing leading edge, ink outline) swoops in from screen-right and **COVERS the frame 100 % during the shut spans (443-449,
  736-742)**, then is WHIPPED off to screen-left with a flutter (>= 70 % open on "Now" 453); smooth on EVERY frame (no jumps), rich
  at 1440x2560. Two-drawing alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone
  before its shot's portal push / hard cut / napkin wipe.

**cam (lead, second wave, not a build agent):** story.ts CAMS / PORTAL1 + Hangry.tsx CAP_Y, after the merge (the hook framing +
the push into the meter, the pull-back onto the tank, the officer framing, the brain framing, the lever + shelf framing, the meme
framing (head + fists + steam big), the empty-spot deadpan + the sloth framing, the lab wide + the dolls framing + the board
framing, the button two-shot).

## AUDIO (sound agent; audio = /home/user/hangry-short/audio/mix.wav, muxed by out/runhangry.sh with -shortest)
Copy the synth pipeline from **/home/user/chili-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only,
no samples, no downloads, no voice cloning) into /home/user/hangry-short/audio/, retarget build.py (FPS 30, **TOTAL 900, DUR 30.0
s, N = 1440000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (48 kHz mono, 29.02 s), words ../voice/words.json),
and write **mix.wav: exactly 1440000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice, stem_music,
stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave (frames == 1440000). The
voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (hangry, real
science, blood sugar, drops, brain, panics, hungriest, organ, pulls, emergency, lever, stress hormones, fight, bear, no bear, slow
waiter, now, weird, scientists, married couples, doll, partner, pins, hungrier, more pins, in, snaps, today, hand, sandwich).
Sound world: the café = a warm late-afternoon terrace (a soft distant street murmur (no words), a cup clink far off, a sparrow
chirp, a light breeze; at dusk crickets + a soft hum of the string lights); Brain HQ = the fuel room (a low machine hum, a
bubbling syrup tank, relay clicks); the lab = quiet blue dusk (a soft fridge-like hum, a clock tick, a far evening bird).
**The PEAK sting must be LOUD and COMEDIC**: at the hard cut 324 everything cuts dead and a huge cartoon sting hits: a brass
"BWAAAH" stab + an orchestra hit + a cymbal crash + a ROAR (a big growly synth roar, NOT a real animal or voice sample: layered
detuned saws + a formant sweep + noise), two kettle-whistle STEAM shrieks (327, 340), a boxing-bell "DING DING" (330), a rumbling
low drum roll under "bear" (333-347); it CUTS DEAD at 361 to near-silence: **the deadpan**: one dry breeze whoosh + a papery LEAF
skitter (366-400) + a single cricket "chirp" (385) (the silence IS the joke); "Just a slow waiter.": a slowed-down, lazy tuba / bass
clarinet "plod" (405-446, one note every ~0.6 s, pitch-sagging) + a tiny plate rattle. Make the peak the loudest moment of the
mix (the hit stem near the limiter; the voice stays intelligible).
Music map: A HOOK (0-72) a cheeky, impatient café tune (a plucky mandolin-ish pluck + a bouncy upright bass + a little accordion
drone, light brushes) in a "tapping foot" rhythm locked to the fork taps; a sliding "bwOOp" as the needle swings to HANGRY (11-22)
+ a red-zone "ding" ping (20); a big comic STOMACH GROWL (26-46: a low wobbly rumble, rubbery, 2 swells); a whoosh + a glassy "dial
tick" into the portal (54-78); B HQ (72-215) the tune turns into a mechanical fuel-room groove (marimba + a tick-tock clock bass):
a hollow "GLUG-GLUG-gloop" drain + a falling slide whistle (95-118); a rising alarm "WEE-OO" + klaxon on "panics" (128-150) + the
officer's panic squeak; the conveyor's little clatter (150-215) + chomping "NOM NOM" crunches on the brain's chomps (160-212, synth
crunches, NOT a voice) + a cash-register-ish "ka-CHING" on the 20 % slice (178); C LEVER (215-324) a tense build (low strings-ish
pad + timpani): the officer's strain grunt-free creak (240-250), a huge mechanical "KA-CLUNK" (250) + a klaxon blare (250-262), the
bottles' glassy tip "clink-clink-clink" (282-292) + a glugging pour (286-312) + a rising bubbling pipe whoosh (290-324), a riser
INTO the cut; D THE PEAK (above); E NO BEAR (361-446) near-silence, the leaf, the cricket, the sloth's lazy plod; the NAPKIN WIPE 1:
a cloth "FWUMP" as it covers (434-446) + a magician's "ta-DA" flourish whoosh as it whips off (449-459); F THE TURN: THE LAB
(446-739) a curious, slightly mysterious dusk theme (a celesta + pizzicato strings + a soft vibraphone, a warm pad under the
lamp): a little "ting" of the rings on the wave (526), a soft magical "pling" as each doll is handed over (556, 560), a squeaky
toy "eep" for the dolls (562 + 700-), a boing + soft thud as the pin cushion lands (612); G PINS (644-739) the theme turns
grumpy: two stomach growls (652, 662), a ratcheting tension as the HUNGER gauge climbs (646-676); "the more pins went in": a run
of tiny "pik-pik-pik" pin plinks accelerating (694-726, one per stab, pitch climbing) + the counter's mechanical flip clicks, a
comic "eep!"; NAPKIN WIPE 2 (727-752) the same cloth FWUMP + whip; H BUTTON (739-900) the café at dusk: the cheeky café tune
returns, slower + warmer (crickets, string-light hum); the partner's SNAP: a sharp comic "SNAP!" whip-crack + a tiny angry trumpet
"wah!" (768); BEAN's calm: the music settles to a gentle lullaby-ish waltz (790-); "hand them a sandwich": a soft "swish" as it
slides over (838-849), a big crunchy CHOMP (852), contented "mm" chewing crunches (860-900: synth, NOT a voice), a warm harp
glissando + a little heart "bloop" (866), a final cheerful two-note button + the sloth's last slow plod, out by 900 (no tail past
30.0 s).

| frame | cue |
|---|---|
| 0-72 | the CAFÉ TERRACE ambience (street murmur, a far cup clink, a sparrow); the cheeky café tune, the fork taps (0-40) |
| **8-22** | "hangry": a sliding "bwOOp" as the needle swings into the red, a red-zone "ding" (20) |
| **26-46** | "real science": a big comic STOMACH GROWL (two rubbery swells) + the plate/meter rattle |
| **54-78** | PORTAL 1: a whoosh into the dial + a glassy "dial tick" at the dissolve (72) |
| 72-215 | BRAIN HQ: the fuel-room hum, the bubbling tank; the mechanical marimba groove |
| **95-118** | "drops": a hollow "GLUG-GLUG-gloop" drain + a falling slide whistle |
| **128-150** | "panics": a rising alarm "WEE-OO" + klaxon, the officer's panic squeak, papers flutter |
| 150-215 | the conveyor's clatter; the brain's chomping crunches (160-212), a "ka-CHING" on the 20 % slice (178) |
| **222-262** | "pulls the emergency lever": a creaking strain (240-250), a huge "KA-CLUNK" (250) + a klaxon blare (250-262) |
| **282-324** | "stress hormones": the bottles' glassy "clink-clink-clink" (282-292), a glugging pour (286-312), a bubbling pipe whoosh + riser into the cut |
| **324** | THE HARD CUT: everything cuts dead -> |
| **324-361** | THE PEAK: brass "BWAAAH" stab + orchestra hit + cymbal crash (324), the synth ROAR (324-348), a boxing-bell "DING DING" (330), kettle-whistle steam shrieks (327, 340), a low drum roll under "bear" (333-347); cuts dead at 361 |
| **361-404** | "Except there's no bear.": near-silence: a dry breeze, a papery LEAF skitter (366-400), ONE cricket chirp (385) |
| **405-446** | "Just a slow waiter.": a lazy, pitch-sagging tuba plod, a tiny plate rattle |
| **434-459** | NAPKIN WIPE 1: a cloth "FWUMP" (434-446), a magician's "ta-DA" whip-off whoosh (449-459) |
| 446-739 | THE LAB: a quiet dusk room tone (a clock tick, a far evening bird); the curious celesta + pizzicato theme |
| **520-562** | the shy wave: a ring "ting" (526); the dolls handed over: two soft magical "pling"s (556, 560) + a squeaky "eep" (562) |
| **608-616** | "pins": a boing + soft thud as the pin cushion lands (612) |
| **646-676** | "the hungrier they were": two stomach growls (652, 662), a ratcheting tension rise |
| **694-726** | "the more pins went in": accelerating "pik-pik-pik" pin plinks (pitch climbing), the counter's flip clicks, a comic "eep!" (700) |
| **727-752** | NAPKIN WIPE 2: the cloth FWUMP + whip-off |
| 739-900 | THE CAFÉ AT DUSK: crickets, a soft string-light hum; the café tune returns slower + warmer |
| **762-800** | "snaps": a sharp comic "SNAP!" whip-crack + a tiny angry trumpet "wah!" (768) |
| **790-838** | BEAN's calm: the music settles to a gentle waltz |
| **838-866** | "hand them a sandwich": a soft "swish" across the table (838-849), a big crunchy CHOMP (852) |
| **860-900** | contented chewing crunches, a harp glissando + a heart "bloop" (866), a cheerful two-note button + the sloth's last plod, out by 900 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the needle swings, the meter ping, the panic burst, the
  pie slice, the CLUNK burst, the pour, the steam, the leaf, the cushion, the pins, the counter digits (flip, not swap), the
  heart; colours blend, never switch). Steps ONLY at: the cuts (324, 361, 446, 739), the sandwich hand-offs (PICK_F 830 plate ->
  hand: the same spot; HAND_F 849 hand -> hand: the two hands touching), the dolls' hand-over (GIVE_F 558: the hands touching).
- **Seamless boundaries 153, 215, 644**: every module draws HQ / the lab as a function of the global frame (story inHq / inLab):
  nothing may change between frames 152/153, 214/215, 643/644 except continuous motion (check them as pairs).
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal push are the
  lead's exceptions). Nothing in the CAFE / HQ / LAB camera spaces or the portal's dolly line (meter -> camera, tank dial -> the
  landing at C2LAND_POS).
- **Props, cords, effects sane**: nothing crosses a face; held props are drawn IN the hand; no limb cut by a canvas edge (pad every
  card that reaches, pulls, pumps or hands over); no prop reads as something rude or violent (the pins are a dainty "boop" into
  felt, cute; nothing ever points at a real face); no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words (arms present)**: BEAN + the meter + the plate on hangry / science; the tank whole +
  its dial on drops; the officer whole + the alarm lamps on panics; the brain + the conveyor + the "20 %" on hungriest / organ; the
  officer + the lever + "EMERGENCY" on pulls / lever; the shelf + the pour + the pipes on stress hormones; the meme head + both
  fists + the steam on fight / bear; BEAN + the EMPTY spot + the leaf on no bear; the sloth + its plate + BEAN on slow waiter; the
  couple + the scientist on scientists / couples; the dolls in hands + both faces on doll / partner; the cushion on pins; the BOARD
  (gauge + counter) + both dolls on hungrier / more pins / in; BEAN + the partner + the doll + pin on snaps; the sandwich + both
  hands on hand / sandwich; the heart on the button.
- **No sun-shadow seams on faces** (world.ts: no character card receives sun shadows); no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the dials' glass >= 1 cm in front of their backs; side-by-side cards >= 3 cm apart in z; the
  board >= 2 cm off the wall). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (sugar cubes, paving, pins, beakers, leaves, string-light bulbs, motes),
  textures <= 2048, CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.hg.json 2>&1 | grep "sandboxes/hg_<name>" | grep -v TS6133`
  (~15 s; the whole-project `npx tsc --noEmit -p .` takes ~2-3 min: run it in the background).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/hg_<name>/index.tsx COMP=HangryShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/hangry/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local
  to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS: its E() helper offsets x by 1000 = HQ;
  the LAB is 2000), but turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 11, 20, 30, 40, 50, 60, 66, 72 | HQ 76, 84, 92, 96, 106, 118, 124, 132, 140, 152/153, 160, 170, 180, 190,
  205, 214/215, 222, 236, 244, 250, 256, 270, 290, 300, 315, 323 | peak 324, 330, 340, 350, 360 | no bear 361, 370, 380, 390, 400,
  410, 420, 430, 438, 443, 446, 449, 453, 458 | lab 470, 500, 520, 540, 556, 560, 575, 590, 612, 625, 643/644, 655, 670, 690, 700,
  712, 724, 730, 736, 739, 742, 748 | button 752, 768, 780, 800, 830, 840, 849, 856, 870, 885, 899.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
