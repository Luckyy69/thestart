# "Déjà Vu" (the brain's wrong button + the fact-checker twist): build brief (shared by all agents)

Bean Stories short #33. Vertical cartoon science short, 29.5 s (TOTAL **885 frames @ 30 fps** = `DEJA_FRAMES`; voice 28.47 s,
last word "it." 841-848 + a 1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Shower Star" (src/videos/shower, brief /home/user/lookmatch/SHOWER_BRIEF.md). **READ THE QA:
/home/user/lookmatch/SHOWER_QA_A.md + SHOWER_QA_B.md + HANGRY_QA_A/B.md + CHILI_QA_A/B.md: every finding there is a mistake you
must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark, BEAN,
the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph / lightfx_kit / cast_kit /
cast_bean / **cast_hb** (BEAN's head + body + the never-flipping arm solve) / cast_yawn / cast_body / cast_folk (`armsFn` /
`frontFn` / `coat` / `ring` / `flush` hooks) / **cast_officer** (THE OFFICER BEAN: reuse him as the clumsy console officer) /
**cast_editor** (the rubber STAMP prop: the fact-checker's stamp) / fx_draw / fx_pop / fx_cards / fx_nose / body_kit / body_mat /
body_tex / props_tex / props_draw: already copied in from shower's FINAL versions). Copy in (READ-ONLY sources) whatever else
fits, under your own file prefixes:
- **Brain HQ** (the inside-the-head control room): the earlier Brain HQ shorts' sets (grep src/videos/*/sets_hq*.ts,
  src/videos/freeze, src/videos/headrush, src/videos/funny: consoles, monitors, the warm practicals), cast_brain.ts (hangry).
- **shower** = the latest everything: cast.ts (BEAN via cast_hb, the meme head layer = the DIVA: model THE OVER-CONFIDENT meme on
  it), props_cafe / body_dial (crisp Dyn canvases = the buttons, the monitor, the scan screen), lightfx_place.ts (shafts, motes,
  lamp pools = the street sun, the lab's blind stripes), fx_vision.tsx (CurtainWipe: the eased full-frame wipe = ScanWipe's model).
- **blush** fx_blush.ts (pop-art burst ring, sparkles = the PEAK), **hangry** sets_lab.ts (a cosy room = the lab shell).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, NO real scientists, no real logos /
brands / product names** (the shop on the corner has no words; the scanner is a generic cartoon ring, no maker's mark; the scan
is a cartoon brain, not a real image; the coffee mug plain). ZERO glitches (renders unattended). **Backgrounds SHARP, not
blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Deja.tsx; captions take a per-frame `y`,
Deja.tsx CAP_Y). **Captions must render "Déjà vu" WITH its accents** (words.ts WORDS keeps the spoken text; the caption font
covers é / à: never ASCII-fold displayed text).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Déjà vu happens when your brain hits the wrong button."), climbing to ONE twist: **brain
   scans show it's NOT your memory glitching, it's your brain's FACT-CHECKER catching the mistake: so déjà vu means your brain is
   WORKING** (and it fades with age). Button: GRANDPA strolls round the same corner without a flicker; BEAN double-takes.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 18 frames, eased, the subject in frame
   on EVERY frame: no whips**) + 1 **BRAIN IRIS** (29-43: a circle opens from BEAN's head onto Brain HQ, "brain" 37) + 2 SEAMLESS
   shot changes (**92** in HQ; **433 THE TURN** in the lab: one continuous camera per place: NOTHING may change visibly at those
   frames except the light) + 4 HARD CUTS (**186 THE PEAK**; **224** "But it doesn't."; **308** "Scientists"; **743** the dusk
   button) + 1 **SCAN WIPE** (close 571-584, shut 584-586, **the cut at 586 = THE FACT-CHECKER**, opens 586-599).
3. LIGHT: low sun, long shadows, blue shade, haze. The STREET CORNER in the late afternoon (the low sun pours out of the cross
   street, long raking shadows, blue shade, warm haze) -> Brain HQ (dim + cosy: warm practicals, the glowing console, the "NOW
   SHOWING" monitor) -> THE PEAK (pop-art: the street re-lit hot, a turning sunburst) -> HQ, then a sad dim RED "FALSE ALARM" wash
   (270-280) -> THE LAB in late sun (warm venetian-blind STRIPES across the room, blue shade) -> **THE TURN "Now the weird part"
   (433, SEAMLESS, no cut): the scientist yanks the blinds down (432-440): the stripes die and the room drops to a DARK, COOL
   SCANNER ROOM (look lab -> scan 433-445), the scanner ring + the giant SCAN SCREEN glow up cyan/blue** -> the FACT-CHECK office
   (dark cool room, the HOT orange frontal panels behind him) -> the street corner at DUSK (sun nearly down, rosy sky, warm street
   lamps, long blue shadows). The turn must READ as a light change at once.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 186 ('"I know this!"') to BEAN wildly
   OVER-CONFIDENT on the street corner: eyes HUGE + sparkly, a smug giant grin, brows sky-high, a finger JABBING at the lens, the
   "I KNOW THIS!" shout bubble, a "100% SURE" stamp slamming on (196-201). Held to the hard cut at 224 (it never fades).** "But it
   doesn't." (224-270) is DEADPAN: the clerk yanks the memory drawer: EMPTY, a single dusty moth flutters out. "False alarm."
   (271-307): the alarm lamp gives one sad droopy "wee-oo", the FALSE ALARM sign flips down, the officer rubs his neck.

## Lessons from the shower + hangry + chili QA (binding)
- **Captions OFF faces + key signs**: CAP_Y per shot (Deja.tsx), every switch in a word gap (186, 224, 308, 433, 586, 743); keep
  faces, the SEEN IT! button + ticket, the "NOW SHOWING" monitor, the name tag, the "I KNOW THIS!" bubble, the "100% SURE" stamp,
  FALSE ALARM, the word cards, the SLEEP? bubble, "MEMORY" + the zzz on the scan, "ERROR!", the thumbs up out of the band.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable ON EVERY FRAME of every move:
  the monitor, the FALSE ALARM sign, the alarm lamp, the word board, the scan screen's labels, the shop awning: none there. Check
  the glides 8-28, 80-102, 248-268, 366-381, 452-478, 598-618, 660-680.
- **Every bubble, banner, card, ring, sparkle, stamp sits fully INSIDE the frame on every frame it is on.** Anchor toward
  screen-centre, hold >= 10 frames. (The lead's placeholder "100% SURE" stamp + "I KNOW THIS!" bubble were clipped at the frame
  edge in the skeleton still 200: build the real ones inside.)
- **Characters fully in frame, ARMS PRESENT** on their key words; **no arm-pose flicker / snaps** (hangry A2, shower QA): use cast_hb
  solveArm (fixed elbow side); pose changes cross-fade along a path >= 8 frames; a two-drawing alternation (jab, wave, talk)
  changes ONE small part, never the whole arm.
- **Held props stay IN hands and never cross faces**: the officer's coffee mug beside (never over) his mouth, the scientist's
  clicker at waist height, the fact-checker's MAGNIFIER between his eye and the ticket ONLY (the eye-in-lens gag: the lens sits on
  his eye, the rim never cuts his mouth/nose), the stamp handle IN his fist, the ticket held below his chin, grandpa's cap in his
  hand on the tip. Drawn by cast on the hand's card every frame.
- **The THUMBS UP must read as UP** (fact-checker 706+): thumb vertical, pointing at the ceiling, knuckles to camera, >= 6 % of the
  frame height, clear of his face + the caption band.
- **No fx re-trigger ghosts** (shower A#1): every show condition is a closed frame range or a pulse that ENDS.
- **Foreground prop outlines must not cut through text overlays**: the console edge, the desk edge, the stool, the scanner ring's
  ink lines stay out of the bubble / card / stamp / zzz areas (or the overlay sits in front with its own fill).
- **No double exposure at transitions**: the iris is two clean layers (no fade), the scan wipe COVERS 100 % 584-586, the meme never
  fades; no dissolves in this short.
- **The key action must READ at phone size (key words >= 6 % of the frame height)**: the SEEN IT! button + its DING (the ring >= 8 %
  across), the "SEEN IT!" ticket, the name tag "HELLO, I'M NEW" (>= 5 %), the clerk's "!!" burst, "I KNOW THIS!" (>= 7 %), "100%
  SURE" (>= 6 %), the moth (>= 4 %), FALSE ALARM (>= 6 %), each word card (>= 6 % in C6board), SLEEP? (>= 6 %), "MEMORY" on the scan
  (>= 5 %) + the zzz (>= 5 %), "ERROR!" (>= 6 %), the thumbs up (>= 6 %), BEAN's "?!" (>= 5 %).
- **Don't reveal a gag before the narration mentions it**: the NEW MOMENT appears in the doorway at 114 (moment 110); the clerk stays
  head-down until 156 (memory 159); the meme only at 186; the drawer stays shut until 226 (doesn't 232) and the moth is unseen
  until 234; the FALSE ALARM sign is folded flat (unreadable) until 271; the word cards pop at CARD_F (381-405: list 388, words 398),
  the board blank before; the scan screen DARK until 438; "MEMORY" lit + zzz only from 516 (memory 534); the frontal lobe hot only
  from 562; ERROR! only from 645; grandpa unseen until 760.
- **Meme exits clean**: memeAt.meme = 1 for the whole shot 4; small-part two-drawing alternations only (jab / sparkle), never two
  heads at 50 %.
- **Wipes ease smoothly: <= 12 % of the frame width per frame**: story irisAt + scanAt are trapezoids (max ~10-12 %/frame);
  fx_vision must not add jumps.
- **Light changes READ**: the turn at 433 is warm-striped -> dark-and-cool in 12 frames; the FALSE ALARM red wash visible, not subtle.
- **No one-frame lighting pops**: lightfx / rig changes ramp over >= 8 frames (the blinds drop is the cause of the turn: the stripes
  die WITH the blinds 432-440). **Emissives stay coloured** (the buttons, the alarm red, the scan cyan/orange: never blown white).
- Plus: no camera whips; no fx over eyes/mouths; no face shadow seams; small labels >= 5 % of the frame height or left out; pad
  every card that reaches / jabs / stamps / waves (no limb cut by a canvas edge); no prop tangent on a head; no near-lens fly-bys;
  one shared drawing per thing (fx_port: the ticket, the word cards, the buttons).

## Read first
- Script/facts: /home/user/deja-short/SCRIPT.md; words: /home/user/deja-short/voice/words.json (-> words.ts, generated: W = word
  starts (s), WE = ends, WF = start frames; keys are ASCII-folded + lower-cased: `deja`, `vu`, `doesnt`, `its`, `brains`,
  `factchecker`; repeats get suffixes: your2-5, it2/3, in2, a2/a3, the2-5, brain2/3, memory2, its2, deja2, vu2, and2, you2; `WORDS`
  keeps the accented spoken text).
- Timeline + contracts: **src/videos/deja/story.ts** (header = the four places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; IRIS / irisAt /
  layersAt; SCANWIPE / scanAt; the state functions; contract points; palettes; CAMS). Key everything off these. NEVER hard-code
  seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` cards + `fxAt()` cards. Composition = Deja.tsx (layersAt: during the iris 29-43 TWO shot layers render, shot 2 clipped
  to a CSS circle; fx_vision `BrainIris` on the rim; the peak flash at 186; fx_vision `ScanWipe` (story scanAt) over the 3D layers,
  under the captions + watermark). Card near-cull: cards closer than 0.6 m (x scale) to the camera are dropped EXCEPT keys starting
  "bean". A card with `yaw` undefined faces the camera. **No character card receives sun shadows; a cast card key containing
  "|noshadow" casts none either.**
- **HQ shots 2-3 share ONE timeline (hqAt, global t; seamless at 92); the LAB shots 6-7 share ONE timeline (labAt; seamless at
  433)** (story `inHQ(id)` (2, 3, 5), `inLab(id)` (6, 7)): every module draws them identically for those ids. Shot 5 is HQ too but
  its own moment after a hard cut (hqAt covers it: the SEEN IT! button stays lit, the ticket hangs, the new moment + clerk keep
  their shot-3 end states).
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Deja.tsx CAP_Y
  (first pass 0.86-0.88; the cam pass re-checks).
- Quality bar: /home/user/shower-short/shower_star_2k.mp4, /home/user/hangry-short/hangry_2k.mp4, /home/user/chili-short/fake_fire_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 36 (the iris opening onto HQ), 200 (THE PEAK meme), 455 (the lab
  after the turn). Placeholders everywhere EXCEPT BEAN (standing / meme mode).
- Fast typecheck (~10 s): `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.dj.json 2>&1 | grep -v TS6133 | grep "dj_<name>"`.

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| STREET | (0,0,0) | a storybook STREET CORNER, late afternoon (shots 1, 4 THE PEAK, 9 at dusk). **The CORNER building screen-right: its corner edge CORNER_L (0.8,0,-1.2), the block fills x > 0.8, z > -1.2 (a little shop: awning, flower boxes, NO words); the PAVEMENT from the kerb STREET_KERB x -1.7 to the building runs away along -z; the CROSS STREET at z < -1.2 runs along x: the LOW SUN pours out of it from screen-right. BEAN walks round the corner along BEAN_WALK to BEAN_L (0.25,0,-0.55) (head HEAD_L (0.25,1.3,-0.515)) by 26; the meme stands on BEAN_L; shot 9: BEAN on BEAN9_L (-0.3,0,-1.15), GRANDPA strolls along GPA_WALK (760-885, from (2.35,0,-2.2) to (0.55,0,0.75)).** STREETD camera space in sets_layout. |
| HQ | (1000,0,0) | BRAIN HQ inside BEAN's head (shots 2, 3 one camera; 5). Room x +-4.0 (HQ_HW), ceiling 4.2, the FRONT wall at z -3.0 (cameras look -z). **CONSOLE zone screen-left: the CONSOLE CONSOLE_L (-2,0,-2.2) 1.6 x 0.7, slanted panel from CONSOLE_Y 1.0 up to 1.25; two BIG BUTTONS NEWBTN_L (-2.38,1.1,-2.08) green "NEW" + SEENBTN_L (-1.62,1.1,-2.08) amber "SEEN IT!", BTN_R 0.15; the ticket PRINTER_L (-1.08,1.02,-1.95); the "NOW SHOWING" MONITOR_L (-2,2.35,-2.96) 1.6 x 1.0 (shows the street corner); the OFFICER at OFFICER_L (-1.2,0,-1.72) (shot 5: sheepish in the doorway OFFICER5_L (0.35,0,-2.45)). The archive DOORWAY ARCHDOOR_L (0.35,0,-3.0) 0.95 x 2.1 onto a warm corridor, the ALARM lamp ALARM_L (0.35,2.5,-2.9) above it. The MEMORY ARCHIVE screen-right: cabinets x 0.95..3.35 at z -2.5, height 2.1; the hero DRAWER DRAWER_L (1.85,1.15,-2.5) 0.5 x 0.3, slides out 0.45 on hqAt.drawer; the CLERK on a stool CLERK_L (2.5,0,-1.8) (seat STOOL_Y 0.68), shot 5 at CLERK5_L (2.3,0,-1.95); the NEW MOMENT's mark NEWMO_L (0.6,0,-1.7); the FALSE ALARM sign FASIGN_L (1.6,2.55,-2.42) 1.4 x 0.5, hinged at its top.** HQD camera space in sets_layout. |
| LAB | (2000,0,0) | the SCANNER LAB (shots 6, 7 one camera). Room x +-3.2, ceiling 3.0, back wall z -2.6. **The big WINDOW in the screen-left wall WIN_L (-3.15,1.55,-0.8) 2.4 x 1.7 with VENETIAN BLINDS (up until 432, DROP 432-440); the giant SCAN SCREEN SCREEN_L (0.15,1.75,-2.57) 2.0 x 1.8 (dark until labAt.screen; the picture: a side-view cartoon brain, FRONT to screen-left, SCAN_MEM_UV (0.56,0.6) "MEMORY", SCAN_FRONT_UV (0.26,0.4) the frontal lobe; scanPt(u,v)); the WORD BOARD WORDBOARD_L (-1.45,1.45,-1.55) 1.2 x 1.75, five slots CARD_Y [2.0,1.72,1.44,1.16,0.88], CARD_H 0.26; the SCIENTIST SCI_L (-0.55,0,-1.15); the SCANNER gantry SCANNER_L (1.85,0,-1.75), bore BORE_Y 1.0, GANTRY_R 0.95, axis turned SCANNER_YAW -0.55; the bed's free end BED_END_L = VOL_L (0.9,0.72,-0.7) where the VOLUNTEER sits.** LABD camera space in sets_layout. |
| FRONT | (3000,0,0) | the FACT-CHECK OFFICE at the front of Brain HQ (shot 8). Room x +-2.4, ceiling 3.0, **the back wall z -2.0 = the big glowing FRONTAL PANELS (brain folds behind frosted glass, lit HOT orange); the DESK FCDESK_L (0,0,-0.85) 1.7 x 0.7, top FCDESK_Y 0.82, the IN tray INTRAY_L (-0.55,0.82,-0.78), the STAMP PAD STAMPPAD_L (0.5,0.82,-0.7), a desk lamp; the FACT-CHECKER standing behind it FC_L (0.08,0,-1.4).** FRONTD camera space in sets_layout. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-43 (**BRAIN IRIS out 29-43**) | STREET | street | **On frame 0: BEAN mid-step rounding the street corner in the low sun (walk 0-26, eases to a stop on BEAN_L), long shadows.** "DÉJÀ (0) VU (10) HAPPENS (17) when..." a faint familiar shimmer; he stops, a tiny "huh... familiar" squint (huh 26-34); the camera pushes onto his head (C1walk -> C1head 8-28, his head on IRIS.c from 23); **"your BRAIN (37)": THE BRAIN IRIS opens from his head (29-43): a pink brain-fold ring, HQ inside** |
| 2 WRONG BUTTON | 43-92 (iris in; **SEAMLESS out**) | HQ | hq | **"HITS (45) the WRONG (55) BUTTON (64).": the clumsy OFFICER at the console leans in for a sip of coffee (lean 44-56), his ELBOW slips onto the big "SEEN IT!" button (elbow 54-58, press 57: it lights amber, DING ring, a kick), the printer spits a "SEEN IT!" ticket (64-80), his "oops" face (62-74)**; the green "NEW" button sits unpressed beside it; the "NOW SHOWING" monitor shows the street corner |
| 3 NEW MOMENT | 92-186 (**SEAMLESS in; HARD CUT out**) | HQ | hq | glide 80-102 to the archive (C3archive): **"A BRAND (96) NEW (105) MOMENT (110) WALKS (119) IN (129)...": a fresh generic bean with a "HELLO, I'M NEW" name tag walks in through the doorway (newmo 114-138), a cheery "hi!" wave (140-160); "and your MEMORY (159) YELLS (169),": the CLERK looks up from his cards (156-162), JUMPS off his stool pointing + yelling (yell 167-172, a "!!" burst), held to 185** |
| 4 **PEAK** | 186-224 (**HARD CUT in + out**) | STREET | meme | **THE PEAK (186): '"I (186) KNOW (193) THIS (199)!"': BEAN THE OVER-CONFIDENT MEME on the street corner (meme fully on 186, one flash + a kick), the "I KNOW THIS!" bubble (186-191), the "100% SURE" stamp (196-201), a pop-art sunburst (burst), held to 223: it never fades** |
| 5 FALSE ALARM | 224-308 (**HARD CUT in + out**) | HQ | hq -> **alarm (270-280)** | **DEADPAN: "BUT (224) it DOESN'T (232).": the clerk yanks the drawer (226-234): EMPTY (234-240); a dusty MOTH flutters out (moth 234-272); the clerk's deadpan (240-248)**; glide 248-268 to the wide (C5wide); **"FALSE (271) ALARM (281).": the FALSE ALARM sign flips down (271-279), the alarm lamp's weak droopy "wee-oo" (272-300), a dim red wash, the officer in the doorway rubs his neck (sheep 276-288)** |
| 6 THE LAB | 308-433 (**HARD CUT in; SEAMLESS out**) | LAB | lab | **"SCIENTISTS (308) can even TRIGGER (338) it in a LAB (358)...": the sunny lab, warm blind stripes; the scientist talks (308-372), clicks his clicker (338); the volunteer sits on the scanner bed**; glide 366-381 onto the board (C6board): **"with a LIST (388) of WORDS (398).": the cards pop on one by one: BED REST TIRED DREAM YAWN (381-405)**; glide 406-424 to the two-shot (C6sleep): **the volunteer proudly: a bubble with the LURE card "SLEEP" + a big red "?" (sleep 412-432; SLEEP was never on the board), the scientist checks the board + shakes his head (418-430)** |
| 7 THE TURN | 433-586 (**SEAMLESS in; SCAN WIPE out**) | LAB | lab -> **scan (433-445)** | **THE TURN: "NOW (433) the WEIRD (443) part (451).": the scientist yanks the blinds cord (428-433), the blinds DROP (432-440): the warm stripes die, the room goes DARK + COOL (still camera), the scanner ring + the SCAN SCREEN power up (438-452), the bed slides into the bore (446-472)**; glide 452-478 onto the screen (C7screen): **"BRAIN (481) SCANS (492) SHOW (504) it's NOT (519) your MEMORY (534) GLITCHING (544).": the cartoon brain; the "MEMORY" area stays DARK, asleep, "zzz" (516-560)**; **"It's (566) your BRAIN'S (577)...": the FRONT lights up HOT (562-576), the camera pushes into it (566-586), the SCAN WIPE bursts from it (571-584, full cover 584-586)** |
| 8 THE FACT-CHECKER | 586-743 (**SCAN WIPE in; HARD CUT out**) | FRONT | front | **"FACT-CHECKER (587)...": the office opens out of the glow (586-599): the fact-checker at his desk, glowing frontal panels; he lifts the SEEN IT! ticket from the IN tray (590-604), squints; "CATCHING (628) the MISTAKE (643).": magnifier up (612-626, his eye huge in the lens), "caught it!" (628-636), STAMP! (636-656, slam 646 + a kick): red "ERROR!" (645), holds it up to camera (652-690)**; **"So DÉJÀ (684) VU (694) MEANS (701) your BRAIN (714) is WORKING (725).": he turns to camera: a clear THUMBS UP (706-716, held to 743), the panels pulse warm (712-730)** |
| 9 THE BUTTON | 743-885 (**HARD CUT in**) | STREET | dusk | **"And (743) WEIRDLY (749)...": the same corner at dusk, BEAN on BEAN9_L with a faint déjà-vu frown; GRANDPA (glasses, cardigan, flat cap; generic) strolls round the corner, serene, humming (760-885); "the OLDER (791) you GET (804),": BEAN DOUBLE-TAKES (796 at grandpa, 806 the corner, 814 grandpa again); "the LESS (825) you HAVE (835) it (841).": still camera, grandpa tips his cap (840-857), BEAN baffled (816+), a "?!"**; hold to 885 |

Transitions: 1->2 BRAIN IRIS (29-43) | 2->3 SEAMLESS (92, one HQ camera) | 3->4 HARD CUT (186 THE PEAK) | 4->5 HARD CUT (224) |
5->6 HARD CUT (308) | 6->7 SEAMLESS (433 THE TURN: only the light changes) | 7->8 SCAN WIPE (cut 586) | 8->9 HARD CUT (743).

## Beat list (frame per key word; story.ts W / WF / BEAT)
**déjà 0, vu 10, happens 17** (walk 0-26, huh 26-34) | when 28, your 32, **brain 37** (IRIS 29-43) | **hits 45**, the 52, **wrong 55,
button 64** (lean 44-56, elbow 54-58, PRESS 57 + ding 57-66 + kick, ticket 64-80, oops 62-74) | glide 80-102 | **a 92 (SEAMLESS),
brand 96, new 105, moment 110, walks 119, in 129** (newmo 114-138, wave 140-160) | and 149, your2 154, **memory 159** (look 156-162),
**yells 169** (yell 167-172, held to 185) | **HARD CUT 186 THE PEAK: "I 186, know 193, this 199"** (bubble 186-191, stamp 196-201,
jab/sparkle pairs) | **HARD CUT 224: but 224**, it 229, **doesn't 232** (drawer 226-234, empty 234-240, moth 234-272, dead 240-248) |
glide 248-268 | **false 271, alarm 281** (sign 271-279, lamp 272-300, sheep 276-288, LOOK hq -> alarm 270-280) | **HARD CUT 308:
scientists 308** (talk 308-372), can 326, even 331, **trigger 338** (click 338-344), it2 349, in2 352, a2 355, **lab 358** | glide
366-381 | with 379, a3 385, **list 388**, of 395, **words 398** (CARD_F 381/387/393/399/405) | glide 406-424 | sleep bubble 412-432,
sure 410-430, shake 418-430 | yank 428-433 | **now 433 THE TURN** (blinds 432-440, LOOK lab -> scan 433-445, screen 438-452),
the2 439, **weird 443**, part 451 (bed 446-472) | glide 452-478 | **brain2 481, scans 492, show 504**, it's 512, **not 519**, your3
527, **memory2 534, glitching 544** (zzz 516-560) | front 562-576 | **it's2 566**, your4 573, **brain's 577** (push 566-586; SCAN
WIPE close 571-584, shut 584-586) | **CUT 586: fact-checker 587** (wipe opens 586-599; lift 590-604) | mag 612-640 | **catching
628** (catch 628-636), the3 640, **mistake 643** (stamp 636-656, SLAM 646 + kick, err 645, show 652-690) | so 677, **déjà2 684, vu2
694, means 701**, your5 709, **brain3 714**, is 721, **working 725** (thumbs 706-716 held to 743, glow 712-730) | **HARD CUT 743:
and2 743, weirdly 749** (grandpa 760+) | the4 786, **older 791**, you 800, **get 804** (take 790-814) | the5 820, **less 825**, you2
831, **have 835, it3 841** (cap 840-857, baffled 816+) | button hold to 885 | TOTAL 885.

## THE PEAK: frame 186
The hard cut is at **186** (BEAT.peak, the first frame of shot 4) and the OVER-CONFIDENT MEME is FULLY on at **186** ('"I know
this!"'). Why here: (1) the setup is a calm, bureaucratic HQ: a wrong button pressed by accident; (2) the punch is BEAN being 100 %
CERTAIN of something that never happened; (3) it is the biggest jump in the film: a dim control room -> a blazing pop-art street;
(4) the deadpan answer ("But it doesn't." + an empty drawer + a moth) lands right after. Make it hilarious: eyes HUGE, bulging and
sparkling, a giant smug grin (teeth), brows sky-high, chin up, one finger jabbing at the lens (memeAt.jab on frame pairs: only the
forearm/finger moves), the other hand on his hip; "I KNOW THIS!" in a huge jagged comic bubble (words >= 7 %), a red "100% SURE"
rubber stamp slamming on beside him (196-201, a dust ring); a turning pop-art sunburst behind (memeAt.burst), halftone dots. Never
strobe: small-part alternations on frame pairs. The head sits clear of the caption band + the watermark corner; the bubble and
the stamp FULLY in frame. **It never fades: shot 4 ends on the hard cut at 224.**

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (885), `MIX_SAMPLES` (1416000), `FPS`, `BEAT`, `FLASHES` ([186]), `SHOTS`, `shotAt`, `XFADE`
  ({}), `LOOK_RAMPS`, `SUN_FROM` ({3:2, 4:1, 5:2, 7:6}), `Look` ("street" | "meme" | "hq" | "alarm" | "lab" | "scan" | "front" |
  "dusk"), `Place` ("street" | "hq" | "lab" | "front"), `inHQ`, `inLab`, `keys`, `beat2`, `smooth`, `glide`, `clamp01`; overlays
  (global f): `IRIS` / `irisAt(f)` ({r, on, cx, cy}) / `layersAt(f)`, `SCANWIPE` / `scanAt(f)` ({cover, out, r, cx, cy}); state:
  `streetAt` (bean, yaw, step, huh, gpa, gstep, take, cap, baffled; `BEAN_WALK`, `GPA_WALK`), `memeAt` (meme, jab, sparkle, bubble,
  stamp, burst), `hqAt` (lean, elbow, press, seen, ding, ticket, oops, newmo, wave, look, yell, drawer, empty, dead, sign, lamp,
  sheep), `newmoAt`, `mothAt(f)` ({p, on, wing}), `labAt` (talk, click, sleep, sure, shake, yank, blinds, screen, bed, scan, zzz,
  front, push), `CARD_WORDS`, `LURE`, `CARD_F`, `cardK(i, f)`, `frontAt` (lift, mag, catch, stamp, err, show, thumbs, glow);
  palettes `EYE_PAL`, `DEJA_PAL`; contract points STREET / HQ / LAB / FRONT, CORNER_L, STREET_KERB, BEAN_L, HEAD_L, BEAN9_L,
  HQ_HW / HQ_H / HQ_FRONT, CONSOLE_L / CONSOLE_W / CONSOLE_D / CONSOLE_Y, NEWBTN_L, SEENBTN_L, BTN_R, PRINTER_L, MONITOR_L /
  MONITOR_W / MONITOR_H, OFFICER_L, OFFICER5_L, ARCHDOOR_L, ALARM_L, CAB_X0 / CAB_X1 / CAB_Z / CAB_H, DRAWER_L / DRAWER_W /
  DRAWER_H / DRAWER_OUT, CLERK_L, CLERK5_L, STOOL_Y, NEWMO_L, FASIGN_L / FASIGN_W / FASIGN_H, LAB_HW / LAB_H / LAB_BACK, WIN_L /
  WIN_W / WIN_H, SCREEN_L / SCREEN_W / SCREEN_H, WORDBOARD_L / BOARD_W / BOARD_H, CARD_H, CARD_Y, SCI_L, SCANNER_L, BORE_Y,
  GANTRY_R, SCANNER_YAW, BED_END_L, VOL_L, SCAN_MEM_UV, SCAN_FRONT_UV, `scanPt(u,v)`, FRONT_HW / FRONT_H / FRONT_BACK, FCDESK_L /
  FCDESK_W / FCDESK_D / FCDESK_Y, INTRAY_L, STAMPPAD_L, FC_L; `CAMS`, `RIDE`, `PORTAL_SPANS` ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `STREETD`, `HQD`, `LABD`, `FRONTD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS`
  (all 8), `SunKey` ("street" | "dusk" | "hq" | "lab" | "front"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type
  FK`, `fkAt`, `class LightFx` (lightfx_place `StreetFx`, `HqFx`, `LabFx`, `FrontFx`).
- body.ts (b): `BTN_AT` ({new, seen}), `ticketAt(id,t)`, `MONITOR_AT`, `ALARM_AT`, `SIGN_AT`, `signAngle(id,t)`, `drawerAt(id,t)`,
  `drawerHandle(id,t)`, `BORE_AT`, `bedEnd(id,t)`, `SCREEN_AT`, `screenPt(u,v)`, `class Body`.
- props.ts (b): `BOARD_AT`, `cardAt(i)`, `STOOL_AT`, `FCDESK_AT`, `INTRAY_AT`, `STAMPPAD_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` / `handAt(id,t,who)` (who: "bean" | "officer" | "newmo" |
  "clerk" | "sci" | "vol" | "fc" | "gpa"), `BEAN_SC`, `beanAt(id,t)` (soles), `OFFICER_SC`, `officerAt`, `NEWMO_SC`, `CLERK_SC`,
  `clerkAt`, `SCI_SC`, `SCI_AT`, `VOL_SC`, `FC_SC`, `FC_AT`, `GPA_SC`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`; fx_port.ts (THE shared pictures) `drawTicket(g, cx, cy, w, rot, {err})` ("SEEN IT!" + the
  red ERROR! stamp: body's printer ticket, cast's held ticket, fx), `drawWordCard(g, cx, cy, h, word, {q})` (props' board cards,
  fx's SLEEP? lure card), `drawBtn(g, cx, cy, r, "new" | "seen", {lit, press})` (body's console buttons), + shower's `drawEyeFace` /
  `drawIris` / `drawEyeBezel`; fx_vision.tsx `BrainIris({f, r, cx, cy})`, `ScanWipe({f, cover, out, r, cx, cy})`.

## Looks (looks.ts; first pass in place)
street (late-afternoon corner: a LOW warm sun from the cross street (screen-right), long raking shadows, blue shade, warm haze) ->
IRIS -> hq (dim cosy control room: warm practicals, glowing console, cool fill) -> HARD CUT meme (pop-art: the street re-lit hot,
saturated, magenta/yellow) -> HARD CUT hq -> **alarm (270-280: a dim sad red wash)** -> HARD CUT lab (late sun through the blinds:
warm stripes, blue shade, motes) -> **scan (THE TURN 433-445: dark, cool, cyan/blue: the scanner + screen are the light)** -> SCAN
WIPE front (dark cool office, the hot orange frontal panels as a big warm back light) -> HARD CUT dusk (sun nearly down, rosy sky,
long blue shadows, warm street lamps). SUN GROUPS (SUN_BEARING / SUN_EL): street (1, 4: SUN_FROM 4:1) 333 / 10 deg; dusk (9) 333 /
4; hq (2, 3, 5: SUN_FROM 3:2, 5:2) 150 / 30; lab (6, 7: SUN_FROM 7:6) 197 / 14; front (8) 270 / 20.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/dj_<name>/videos/deja/` (already created from the base; merge base =
/home/user/lookmatch/deja_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Deja.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the
lead merges. Do NOT touch src/videos/deja (the lead's base), src/videos/shower or any other short (copy what you reuse INTO your
sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | dj_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_street / sets_hq / sets_lab / sets_front (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | dj_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | dj_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor, cast_officer), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox dj_sets)
Contract: see "Contract exports". Story state you read: streetAt (for the shadows only), memeAt (burst), hqAt (lamp, sign: the red
wash), labAt (blinds, screen, front, scan), frontAt (glow), LOOK_RAMPS. Each sets_*.ts placeholder has a BUILD header: follow it.
- **THE STREET CORNER (sets_street.ts; STREETD)**: the hero exterior, used 3x (afternoon, pop-art, dusk). A storybook corner: the
  corner SHOP screen-right (warm brick/plaster, a striped awning, a bay window with generic shapes, flower boxes, a bench, NO
  words/logos), the pavement with kerb + slabs, the cross street opening (the sun's source: deep enough to read as a street: a few
  houses beyond), trees, a lamp post (lit at dusk), a few generic distant buildings, sky. Backgrounds SHARP. The camera looks
  roughly -z along the pavement; BEAN walks out of the cross street round the corner edge. The meme look re-lights the same set.
- **BRAIN HQ (sets_hq.ts; HQD)**: a cosy cartoon CONTROL ROOM inside the head: pink-ish brain-fold ceiling/arches, riveted panels,
  warm practicals (cage lamps), cable runs; the front wall with the archive DOORWAY (a short warm corridor behind) and the filing
  CABINET wall (screen-right: many drawers with blank label slots; the hero drawer is body's); the console alcove (screen-left).
  Keep the console, the cabinets' front face, the doorway opening and the camera space clear. Rigs: hq, alarm.
- **THE LAB (sets_lab.ts; LABD)**: a clean, friendly science lab: pale walls, a tiled floor, the big window with the BLINDS (sets
  owns the window frame + the blinds geometry: raised = a bunched pelmet; labAt.blinds drops the slats 432-440 with a bounce),
  cabinets, a sink, a plant, a wall clock (no brand); the back wall framing the SCAN SCREEN opening (body fills it). Rigs: lab, scan.
- **THE FACT-CHECK OFFICE (sets_front.ts; FRONTD)**: a small dark-cool office: the back wall = the glowing FRONTAL PANELS (frosted
  glass panes with brain-fold relief, lit hot orange, pulsing with frontAt.glow), filing shelves, a coat stand, a ceiling lamp.
- **LOOKS (looks.ts)**: tune all 8 per RULE 3 (first pass in the file). THE TURN (433-445) must read at once; the alarm wash must be
  visible; the meme look loud.
- **LIGHTFX (lightfx.ts + lightfx_place.ts StreetFx / HqFx / LabFx / FrontFx, all NOINK, transparent, depthWrite false)**: the
  street's low-sun haze + motes + god rays out of the cross street; the meme's sunburst + halftone glow; HQ lamp pools + the
  monitor's glow + the alarm's red sweep (hqAt.lamp, droopy, never a strobe); the lab's BLIND STRIPES (warm bars of sun across the
  floor/wall/people: they DIE with the blinds 432-440, never a one-frame pop) + motes, then the scan room's cyan scanner glow, the
  screen spill, a cool haze; the office's panel glow + rim light; the dusk lamp pools. Guard faces (cast headAt). Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox dj_interior)
Contract: see "Contract exports". Story state: hqAt (press, seen, ticket, drawer, sign, lamp), labAt (screen, bed, scan, zzz,
front), cardK / CARD_F / CARD_WORDS, frontAt (lift), DEJA_PAL. Technique: shower props / body_dial (crisp Dyn canvases, redraw on
change), body_mat Batch / glassMat / tmat. Use fx_port drawBtn / drawTicket / drawWordCard (one shared drawing per thing).
- **THE CONSOLE (body)**: chunky retro console, slanted panel, small knobs/lights; **the two BIG BUTTONS** (green NEW, amber SEEN
  IT!: domes with labels >= 5 % in C2console; SEEN IT! presses down on hqAt.press + lights on seen, emissive <= 1.2); **the TICKET
  PRINTER** (the ticket slides out of the slot on hqAt.ticket 64-80, hangs, curls a little; ticketAt); **the "NOW SHOWING" MONITOR**
  (a Dyn canvas showing the street corner + BEAN, a scanline flicker that never strobes).
- **THE ARCHIVE (body)**: the hero DRAWER (slides out on hqAt.drawer with an overshoot, empty inside, a little dust; export
  drawerHandle for the clerk's hand), the ALARM LAMP (a red rotating beacon: one sad slow turn on hqAt.lamp), the FALSE ALARM SIGN
  (folded flat under its bar until 271, flips down on signAngle with a bounce: "FALSE ALARM" >= 6 %).
- **THE LAB MACHINES (body)**: THE SCANNER (a friendly cartoon ring gantry, no maker's mark, a glowing ring from labAt.screen, the
  BED sliding into the bore on labAt.bed, bedEnd), **THE SCAN SCREEN** (a Dyn canvas: dark until 438; then the side-view cartoon
  brain, FRONT to screen-left, a sweep line (labAt.scan), "MEMORY" (>= 5 %) labelled at SCAN_MEM_UV, DARK + dull blue; the FRONTAL
  lobe at SCAN_FRONT_UV goes HOT orange on labAt.front; export screenPt).
- **PROPS (props.ts)**: HQ: the officer's coffee mug (plain), the clerk's tall STOOL + index cards, a pneumatic tube, cable reels.
  LAB: **THE WORD BOARD** (a whiteboard with five slots; the cards pop on at CARD_F with a squash (cardK), each word >= 6 % in
  C6board; SLEEP is NEVER on the board), the scientist's desk + a laptop (no logo), a coat hook. FRONT: **THE DESK** (the IN tray
  with the SEEN IT! ticket until frontAt.lift, the STAMP PAD, a desk lamp, a pencil cup, a "CHECKED" tray). STREET: a postbox (no
  emblem), a bin, flower planters, a bike rack. Nothing in a camera space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox dj_cast)
Contract: see "Contract exports". All new drawings in the shower / hangry style (cast_hb BEAN + the meme head layer, cast_folk +
hooks, cast_officer, cast_editor's stamp). Expressions land 0-3 frames before their word.
- **BEAN** (cast_hb). **Shot 1**: walking round the corner (streetAt: bean, yaw, step: a clean walk cycle, arms swinging, NO arm
  pops when he stops at 26), then a faint "huh, familiar" squint (huh). **Shot 4 THE PEAK**: the OVER-CONFIDENT meme (see THE PEAK;
  a bigger meme head card; standing on BEAN_L). **Shot 9**: on BEAN9_L, a faint déjà-vu frown, then the DOUBLE TAKE (streetAt.take:
  three clear head holds, 790-814), baffled (816+: mouth open, one brow up).
- **THE OFFICER** (cast_officer: the officer bean, a cap + a mug): leans for a sip (lean), his ELBOW lands on SEENBTN (elbow:
  the elbow ON BTN_AT.seen 54-66, solveArm, no flip), "oops" face (oops); shot 5 in the doorway at OFFICER5_L, sheepish neck rub
  (sheep).
- **THE NEW MOMENT** (cast_folk: a fresh shiny bean, bright clothes, a "HELLO, I'M NEW" name tag >= 5 %): walks in along newmoAt
  (a walk cycle tied to distance), a cheery wave (wave frame pairs: the forearm only).
- **THE CLERK** (cast_folk: an old archivist bean: cardigan, half-moon glasses, a pencil behind his ear): head-down sorting index
  cards on his stool; looks up (look), JUMPS off the stool pointing + yelling (yell); shot 5 at CLERK5_L: yanks the drawer (hand
  ON drawerHandle), peers in, deadpan (dead).
- **THE SCIENTIST** (cast_folk: lab coat, goggles on the forehead, a clicker): talking (talk pairs: mouth only), clicks (click),
  checks the board + shakes his head (shake), yanks the blinds cord (yank 428-433: hand ON the cord).
- **THE VOLUNTEER** (cast_folk: a hospital-style gown or a T-shirt, sitting on the bed end VOL_L; proud "SLEEP!" face (sure);
  lies back + slides in with the bed (bed 446-472)).
- **THE FACT-CHECKER** (cast_folk + cast_editor stamp: a tidy bean, sleeve garters, a green visor, round glasses): lifts the
  ticket (lift), the MAGNIFIER (mag: his eye HUGE in the lens: the gag), "caught it!" (catch), STAMPS (stamp: the stamp arm 0 ->
  0.5 raised -> 1 slammed at 646 on STAMPPAD/ticket, no arm flip), holds the ERROR! ticket up (show, below his chin), THUMBS UP
  (thumbs: UP, >= 6 %, knowing grin).
- **GRANDPA** (cast_folk: glasses, cardigan, flat cap, a walking stick; generic): strolls along GPA_WALK (gstep), serene, humming,
  tips his cap (cap: the cap IN his hand, never over his face).
- **FX** (fx.ts; drawings in fx_draw / fx_pop / fx_cards / fx_port + new fx_*.ts): see the fx.ts header for the full list. Musts:
  the DING ring + stars, the "!!" burst, THE "I KNOW THIS!" BUBBLE + "100% SURE" STAMP (fully in frame!), the moth, the alarm
  squiggle, the card pop bursts, THE SLEEP? BUBBLE (the lure card + a red "?"), the zzz, the stamp SPLAT + THUNK ring, the
  thumbs-up twinkle + check tick, grandpa's notes, BEAN's "?!". **fx_vision.tsx** (Deja.tsx draws them): **`BrainIris`** (the
  pink brain-fold RIM on the iris circle 29-43: wrinkly gyri, ink both sides, warm inside / cool outside, gone at 43) and
  **`ScanWipe`** (a HOT frontal-lobe glow bursts from scanAt's (cx, cy) as a disc of radius r, COVERS the frame 100 % 584-586,
  then a hole opens from c1 and the glow ring sweeps out; edges follow r exactly; rich at 1440x2560, no banding). Two-drawing
  alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's hard cut /
  the wipe.

**cam (lead, second wave, not a build agent):** story.ts CAMS + Deja.tsx CAP_Y, after the merge (the walk + the push onto his head
for the iris, the console framing (buttons + officer + monitor), the glide to the archive, the meme framing (head >= 35 %, bubble
+ stamp in), the drawer close + the HQ wide, the lab wide, the board close, the two-shot + THE TURN still, the scan screen, the
push into the frontal lobe, the office desk / close / thumbs, the dusk wide).

## AUDIO (sound agent; audio = /home/user/deja-short/audio/mix.wav, muxed by out/rundeja.sh with -shortest)
Copy the synth pipeline from **/home/user/shower-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only,
no samples, no downloads, no voice cloning, no recognisable melodies of real songs) into /home/user/deja-short/audio/, retarget
build.py (FPS 30, **TOTAL 885, DUR 29.5 s, N = 1416000 samples, 48 kHz stereo**, assert `TOTAL * SR // FPS == N == 1416000`; voice
= ../voice/voice.wav (28.47 s), words ../voice/words.json (keys "w", "s", "e")), and write **mix.wav: exactly 1416000 samples,
integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg
ebur128 (integrated + true peak) and soundfile / wave (frames == 1416000). The voice sits on top: duck music/sfx under every word
(-6..-9 dB), keep sfx short + punchy, never mask a key word (déjà vu, brain, wrong button, brand new moment, memory yells, I know
this, doesn't, false alarm, scientists, trigger, lab, list of words, now, weird, brain scans, not, memory, glitching, fact-checker,
catching, mistake, working, weirdly, older, less). No reverb on the narration.
**THE CONCEPT FOR THE SOUND: A MISFIRING "FAMILIAR" MOTIF.** A short 4-note music-box motif = "déjà vu": it plays once at 0-20,
then RETURNS as a slightly detuned, echoing "haven't I heard this?" copy whenever the brain misfires (the SEEN IT! press 57, the
yell 169, the meme 186); at THE TURN it is gone (the lab goes quiet + clinical); the fact-checker's "ERROR!" stamp chops it off; at
the dusk button grandpa HUMS a calm, simple tune with NO echo (no déjà vu for him) while BEAN's motif tries to echo and fizzles.
Sound world: the street = soft birds, a distant bicycle bell (generic), a breeze; Brain HQ = a warm machine hum, relay clicks,
a soft ventilation; the lab = a fluorescent buzz + a clock tick, then a deep scanner hum + rhythmic scanner knocks after the turn;
the office = a quiet room + a desk lamp hum; dusk = crickets, a far-off street lamp buzz.
**The PEAK must be LOUD and COMEDIC**: at the hard cut 186 everything cuts dead and a huge cocky sting hits: a brass "TA-DAA" stab
+ an orchestra hit + a cymbal + a game-show "correct!" ding-ding-ding (synth), a sparkle shimmer (186-200), a rubber-STAMP "KA-CHUNK"
on "100% SURE" (196-201), a smug synth "wah-wah-WAH" rise; it CUTS DEAD at 224 (hard cut) into total silence + one dry relay click
(the deadpan). Make the peak the loudest moment (the hit stem near the limiter; the voice still intelligible).
Music map: A HOOK (0-43) a light, curious, slightly dreamy street tune (music box + soft pizzicato + brushed snare), the familiar
motif; the BRAIN IRIS (29-43) a soft wet "fwump" + a rising shimmer as we dive into the head; B HQ (43-186) a bouncy bureaucratic
office groove (bassoon-ish synth bass, marimba, a typewriter-tick hi-hat): a coffee slurp (synth, 48-54), the button "CLUNK" +
"DING!" (57) + the detuned motif echo, the printer "brrrt-zzt" (64-80), a little "oops" bassoon bend (64); the archive: footsteps +
a cheery "doo-dee" for the new moment (114-138), a little "hi!" chirp (140); the clerk's yell: a slide-whistle up + a "BOING" jump
(167-172) + the motif echo; C THE PEAK (above); D FALSE ALARM (224-308) deadpan: a drawer SCREECH-thunk (226-234), silence, a moth's
soft flutter (234-270, tiny), then a sad, wheezing, droopy "wee-ooo" siren (272-300, pitch falling, deflating) + a sign "flap-clack"
(271-279) + a sad trombone-ish 2-note (285-300, synth); E THE LAB (308-433) a clean, curious "science" groove (pizzicato, glock,
light pulse): a clicker "click" (338), card "thwip"s on each pop (381, 387, 393, 399, 405, pitched upward), a proud "ding?" that
goes sour on the SLEEP? bubble (412-418), a tiny "nope" two-note (420); F THE TURN (433): a venetian-blind RATTLE-CLACK (432-440),
the groove CUTS, a deep power-down "vmmm" then the scanner power-UP whine + a hum (438-452), the bed's servo slide (446-472);
dark ambient pads + slow scanner knocks under "brain scans show"; a soft snore "zzz" synth (516-560, comic, quiet); the frontal
lobe ignites: a rising shimmer + a heartbeat-like pulse (562-584) building into the SCAN WIPE: a bright "WHOOMPH" burst (571-586)
+ a glassy shimmer as it opens (586-599); G THE FACT-CHECKER (586-743) a tidy, satisfied detective-ish groove (walking bass,
muted trumpet-ish synth, finger snaps): paper rustle (590-604), a magnifier "ting" glint (612-626), a "hmm?!" two-note sting on
catching (628), a big rubber-STAMP "KA-THUNK" on 646 (+ low thump) and the motif chopped off, a proud "ta-da" (652); on "your brain
is working" a warm, resolved chord swell + a cheerful "ding" on the thumbs-up (712); H BUTTON (743-885): dusk ambience, a gentle
tune; grandpa's calm hum (a simple soft whistle/ocarina-like synth, 760-840, NO echo); BEAN's double-take "bwip-bwip" (796, 806,
814), the motif tries to echo and FIZZLES (816-830), a soft "huh?" bassoon bend (820), a final gentle two-chord button; out by
885 (no tail past 29.5 s: fade the tails by 883).

| frame | cue |
|---|---|
| 0-43 | the street: birds, breeze; a curious dreamy music-box tune, the 4-note "familiar" motif (0-20) |
| **29-43** | the BRAIN IRIS: a soft wet "fwump" + a rising shimmer into the head |
| 43-92 | Brain HQ: machine hum + relay clicks; a bouncy bureaucratic office groove; a coffee slurp (48-54) |
| **57-80** | the SEEN IT! press: a chunky "CLUNK" + "DING!" (57) + a detuned echo of the motif; the printer "brrrt-zzt" (64-80); an "oops" bassoon bend (64) |
| **114-160** | the new moment: footsteps + a cheery "doo-dee" (114-138), a "hi!" chirp (140) |
| **167-185** | the clerk's yell: a slide-whistle up + a "BOING" jump + the motif echo |
| **186** | HARD CUT THE PEAK: brass "TA-DAA" + orchestra hit + cymbal + game-show "correct!" ding-ding-ding + a sparkle shimmer (186-200) |
| **196-201** | "100% SURE": a rubber-stamp "KA-CHUNK"; a smug "wah-wah-WAH" rise to 223 |
| **224** | HARD CUT: dead silence + one dry relay click (deadpan) |
| **226-270** | the drawer SCREECH-thunk (226-234), silence, a tiny moth flutter (234-270) |
| **271-300** | "false alarm": a sign "flap-clack" (271-279), a sad deflating "wee-ooo" siren (272-300), a sad 2-note trombone-ish synth (285-300) |
| 308-433 | THE LAB: fluorescent buzz + clock tick; a clean curious science groove; a clicker "click" (338) |
| **381-405** | the word cards: a "thwip" per card (381, 387, 393, 399, 405), stepping up in pitch |
| **412-430** | the SLEEP? bubble: a proud "ding?" that goes sour (412-418), a "nope" two-note (420) |
| **432-452** | THE TURN: the blinds RATTLE-CLACK (432-440), the groove CUTS, a power-down "vmmm", then the scanner power-up whine + a deep hum (438-452) |
| 446-560 | the bed's servo slide (446-472); dark ambient pads + slow scanner knocks; a quiet comic snore "zzz" (516-560) |
| **562-599** | the frontal lobe ignites: a rising shimmer + pulse (562-584), the SCAN WIPE "WHOOMPH" (571-586), a glassy opening shimmer (586-599) |
| 586-743 | THE FACT-CHECKER: a tidy detective-ish groove; paper rustle (590-604), a magnifier "ting" (612-626), a "hmm?!" sting (628) |
| **646** | the STAMP: a big "KA-THUNK" + low thump; the motif chopped off; a proud "ta-da" (652) |
| **706-730** | "your brain is working": a warm resolved chord swell + a "ding" on the thumbs-up (712) |
| **743** | HARD CUT: dusk: crickets, a lamp buzz, a gentle tune |
| **760-840** | grandpa's calm hum/whistle (NO echo); BEAN's double-take "bwip"s (796, 806, 814); the motif tries to echo and FIZZLES (816-830); a "huh?" bend (820) |
| 840-885 | the cap tip: a tiny "ting"; a gentle two-chord button; tails faded by 883 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the ticket, the name tag, the bubble, the stamp, the moth,
  the sign, the cards, the screen picture, the zzz, ERROR!, notes; colours blend, never switch). Steps ONLY at: the hard cuts (186,
  224, 308, 743), the iris end (43: only shot 2 renders from there), the cut under the scan wipe (586).
- **Seamless boundaries 92, 433**: every module draws HQ / the lab as a function of the global frame (story inHQ / inLab): nothing
  may change between frames 91/92, 432/433 except continuous motion + the turn's ramps (check pairs).
- **The iris (29-43)**: shot 1 and shot 2 both render; shot 2's world must be fully valid from frame 29 (the officer, the console,
  the monitor), nothing in shot 2 may "start" at 43.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the STREET / HQ / LAB / FRONT camera spaces (sets_layout *D).
- **Props, cords, effects sane**: nothing crosses a face; held props drawn IN the hand; no limb cut by a canvas edge (pad every card
  that jabs, waves, yanks, stamps, tips); no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words (arms present)**: BEAN whole on déjà vu; BEAN's head centred on brain (the iris);
  the officer + his elbow on the button + the button on wrong button; the new moment + his tag on brand new moment walks in; the
  clerk + his pointing arm on memory yells; the meme head + the jabbing finger + bubble + stamp on I know this; the clerk + the open
  drawer + the moth on doesn't; the sign + the lamp + the officer on false alarm; the scientist + the board + the volunteer on
  scientists / lab; the board's five words on list of words; the volunteer + the SLEEP? bubble; the scientist + the blinds on now
  weird; the scan brain + MEMORY on memory glitching; the fact-checker + the magnifier + the ticket on catching; the stamp + ERROR!
  on mistake; his thumbs up on working; grandpa + BEAN whole on older / less.
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the screen picture >= 5 mm off the screen, the sign >= 1 cm off its bar, card faces >= 3 mm
  off the board, labels >= 2 mm off cabinets). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (drawers, blind slats, bricks, panels, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes (the monitor, the scan screen, the buttons).
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.dj.json 2>&1 | grep "sandboxes/dj_<name>" | grep -v TS6133`
  (~10 s; the whole-project `npx tsc --noEmit -p .` takes ~2-3 min: run it in the background).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/dj_<name>/index.tsx COMP=DejaShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/deja/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local
  to the shot's place) or body_kit DEBUG_CAMS (world coordinates: HQ is x +1000, LAB x +2000, FRONT x +3000), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 10, 20, 26, 29, 33, 37, 40, 42/43 | button 45, 52, 55, 57, 60, 64, 70, 80, 91/92 | moment 96, 102, 110,
  119, 129, 140, 150, 159, 165, 169, 175, 185 | peak 186, 190, 193, 196, 199, 205, 215, 223 | alarm 224, 228, 232, 236, 245, 255,
  268, 271, 275, 281, 290, 307 | lab 308, 330, 338, 358, 370, 381, 390, 398, 405, 412, 420, 428, 432/433 | turn 436, 440, 445, 452,
  465, 478, 492, 519, 534, 544, 560, 566, 571, 578, 584, 585 | office 586, 590, 599, 612, 628, 636, 643, 646, 652, 670, 690, 706,
  716, 730, 742 | button 743, 760, 791, 796, 806, 814, 825, 841, 857, 884.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
