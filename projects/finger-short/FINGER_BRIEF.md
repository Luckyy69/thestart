# "Puppet Fingers" (finger tendons + the ring-finger trick): build brief (shared by all agents)

Bean Stories short #37. Vertical cartoon science short, 33.0 s (TOTAL **990 frames @ 30 fps** = `FINGER_FRAMES`; voice 32.0 s, last
word "facts." 943-957 + a ~1.1 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Breathe It Out" (src/videos/weight, brief /home/user/lookmatch/WEIGHT_BRIEF.md). **READ THE QA:
/home/user/lookmatch/WEIGHT_QA_A.md + WEIGHT_QA_B.md + NOSTRIL_QA_A.md + NOSTRIL_QA_B.md: every finding there is a mistake you must not
repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark, BEAN, and the kits
(already copied in from weight's FINAL versions: sets_kit / sets_tex / sets_btex / sets_wtex / sets_dzkit / sets_dztex / sets_paint /
sets_mat / sets_ph / lightfx_kit / cast_kit / cast_bean / cast_hb / cast_yawn / cast_body / cast_folk / cast_officer / cast_editor /
**cast_nb** (BEAN: POSES stand / invite / up / clench / shrug; nbBody, nbFront, nbHead, headDefaultsNB) / **cast_crew** (the TEAL + ORANGE
crew beans) / cast_wt / fx_draw / fx_pop / fx_cards / fx_nose / fx_port / fx_cam / fx_wt / fx_nc / body_kit / body_mat / body_tex /
body_art / props_tex / props_draw). Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **weight** (the latest everything): sets_bed.ts / sets_lab.ts (shell + dressing technique), lightfx_place.ts (window shafts + haze
  guards), body_*.ts (crisp Dyn canvases), cast.ts (BEAN seated poses, the crew), fx_wt (dFollowBig = THE FOLLOW badge).
- **nostril** sets_hq.ts + body_hq (THE SIDE-ON LAB LEVER = the model for THE BIG LEVER); **tall** sets_room.ts (a sunny room + window);
  **butterfly** fx_vision.tsx (the iris rim technique); **hangry / yawn / dizzy** (crew beans, hand drawings).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black
ink lines. Family-friendly (the hand + forearm are CUTE: no gore, no real anatomy cutaways: the "X-ray" is a stylised cyan glow with
cartoon bones; the inside of the forearm is a cosy PUPPET THEATRE). Every character GENERIC. **No real people, no likenesses, no real
logos / brands / product names / platform UI** (a generic kitchen, a generic desk lamp, a generic puppet theatre; the FOLLOW badge is a
generic rounded pill with a drawn "+"). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on
(common/Watermark.tsx, common/Captions.tsx, wired in Finger.tsx; CAP_Y per frame range; **CAP_WORDS snaps the words that start on a hard
cut to switch exactly on the cut frame AND pulls the previous word off**: cuts 459, 502, 644, 682, 900). **Emoji are DRAWN, never typed.**

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange, PERSONAL, CHECKABLE fact ("There's not a single muscle in your fingers."): the VIRAL formula = a claim
   the viewer can TEST right now. **Two copyable tests: (a) "Wiggle them... and watch your forearm" = a clear close-up of BEAN's hand
   wiggling with his FOREARM visibly RIPPLING; (b) THE RING-FINGER TRICK: palm flat on the table, the MIDDLE finger folded UNDER
   (548-579), the RING finger strains to lift (603-622) and STAYS STUCK, staged so the viewer can copy it exactly.** Climbing to ONE twist:
   the ring finger can't lift because its strings (tendons) are TIED to its neighbours'. Button: "your ring finger isn't lazy. It's
   tangled." Facts: /home/user/finger-short/SCRIPT.md (finger-moving muscles sit in the forearm + palm and pull through long tendons; the
   ring finger's extensor tendon is linked to the middle + little fingers' by juncturae tendinum: say "tied / tangled", never "broken").
2. CAMERA: few cuts. Travel, LAND, then the key word on a still camera. Glides (**>= 18 frames, eased, the subject in frame on EVERY
   frame: no whips**) + 5 HARD CUTS (**459** THE TURN "Now"; **502** "Lay" the trick; **644** THE PEAK "You can't."; **682** "Its" the
   knot; **900** "Follow") + 2 SEAMLESS shot changes (**74** the hook glides onto the wiggle; **365** the puppets widen to the strings;
   **762** the knot glides to the button) + 1 **FOREARM IRIS** (204-219: a circle opens from BEAN's rippling forearm onto THE PUPPET
   THEATRE inside it).
3. LIGHT: low sun, long shadows, blue shade, haze. The kitchen in the low MORNING sun (behind-left window, long shadows across the table
   toward the camera, blue shade) -> the theatre (warm footlights + a warm stage flood, a blue house, haze in the light) -> **THE TURN
   "Now the weird part" (459, HARD CUT, a STILL side-on frame): the STAGEHAND throws THE BIG LEVER (462-469): CLUNK! (469), the footlights
   DIE (469-475) and ONE dramatic SPOTLIGHT bangs on (frame-pair flicker 469-473) and swings onto the RING puppet (471-479); LOOK_RAMPS
   stage -> spot 469-481. Cause (lever + fixture) and effect (beam) in ONE frame.** -> the kitchen at golden DUSK with the desk LAMP on
   (shots 6, 7, 10: the lamp is in frame = its visible cause) -> the theatre under the spot (8-9).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **HARD CUT in at 644 ("You can't."): BEAN close-up (head >= 35 % of
   the frame) at the table, his hand flat in front of him in frame: STRAINING with ALL his might: face TOMATO RED from the cheeks up
   (a flush in the DRAWING, never an orange light), a throbbing forehead VEIN, EYES BULGING, TEETH GRITTED, a head shudder (frame pairs),
   sweat flying, while his RING finger trembles on the table and REFUSES TO BUDGE. His head OUTLINE stays intact (no cheek distortion,
   no flat wedges). Held to the HARD CUT OUT at 682 (never fades). Clean exit.**

## Lessons from the weight + nostril QA (binding)
- **Captions off faces + key reads; no previous word on a cut frame** (CAP_WORDS handles 459, 502, 644, 682, 900; check those + the iris
  end 219). CAP_Y per range (Finger.tsx): 0-74 .87, 74-219 .88, 219-365 .90, 365-459 .93, 459-502 .92, **502-644 .15 (top: the trick hand
  is low)**, 644-682 .93, 682-762 .92, 762-900 .92, 900-990 .87. The cam pass re-checks each against faces + signs. ".15" sits just under
  the watermark row: nothing readable may crowd it.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable on EVERY frame: the "MUSCLES: 0"
  tag, the FOREARM / PALM / TENDONS / LAZY? signs, CLUNK!, the guide arrows, the X stamp, the FOLLOW badge (top-CENTRE / right).
- **Everything readable fully INSIDE the frame on every frame it is on**, held >= 10 frames, **text >= 6 % of the frame height** when it
  is spoken (MUSCLES: 0, FOREARM, PALM, TENDONS, LAZY?, FOLLOW). Bubbles / signs / badges inside the frame.
- **Characters fully in frame, FEET ON THE GROUND**: BEAN SEATED on his chair (seat SEAT_Y, soles BEAN_SOLES on the floor under the
  table); the puppets' soles ON the stage deck STAGE_Y (they hop on their strings in the dance, land on the deck); the puppeteers ON the
  bridge BRIDGE_Y; the PALM helper on his balcony; the stagehand on the house floor at STAGEHAND_L.
- **No arm X's, no arm-pose snaps, no hand swaps, no prop teleports, no 2-frame pose pops** (cast_hb solveArm, a fixed elbow side; pose
  changes along a path >= 8 frames). BEAN uses his LEFT hand (screen-RIGHT) for everything so his fingers read thumb..little LEFT->RIGHT
  on the raised hand (palm to camera) = the puppet row order. The raise, the lay-flat (502-516), the point up (900-910) all travel.
- **The key action READS at phone size, staged SIDE-ON / in the picture plane**: the lever swings in x-y; the strings run vertically from
  the bars down to the puppets in front of a dark backdrop; THE FOLD (C6flat: high 3/4 front, all five fingers countable) and THE LIFT
  ATTEMPT (C6side: low 3/4 side: the ring finger's tip + its drop shadow on the wood: the gap never opens); the knot heave side-on.
- **BIG hands, 5 COUNTABLE FINGERS**: the hand drawing is a hero (thumb, index, middle, ring, little: separate, readable cartoon fingers
  with ink outlines + gaps between them; the hand card >= 25 % of the frame width in C2hand / C6flat / C6side).
- **No early gag reveal**: the tag only 17-68; the iris only from 204; the TENDONS sign up in the flies until 412; the spotlight dark
  until 469; the knot only from 682; LAZY? only from 766; the X stamp 824; the tangle 846; the FOLLOW badge from 902.
- **A visible cause for every light change**: the kitchen window (sun); the footlights + flood (theatre); THE TURN = the lever + the
  spotlight fixture in frame; the dusk kitchen = the desk lamp in frame.
- **Haze / glow must NOT wash characters out, tint faces orange, or lay a seam across a face**: guard a cylinder round every character
  (soles to head, r >= 0.35) in every lightfx layer (BEAN seated, 5 puppeteers, helper, stagehand, 5 puppets).
- **Gestures read correctly**: the point UP at the badge = index straight UP (the other fingers curled); the shrug = both palms up.
- **Clean meme**: two-drawing alternations only (vein, sweat, quake) on frame PAIRS, never a strobe; the head outline intact.
- **No flat single-colour portal frames; wipes / irises ease <= 12 % of the frame per frame**: THE FOREARM IRIS carries a RICH rim
  (skin outside with a soft ink edge, a cyan X-ray band with cartoon tendon lines, ink both sides), never a flat ring.
- **No strings / rails through bodies or faces**: string paths run above the puppets' heads + in front of the bars; the bridge rail
  flanks the puppeteers at hip height; the lever never crosses the stagehand's face.
- **BIG gag props**: the lever (>= 10 % of the frame height), the spotlight, the strings (>= 3 px at 1080 wide), the knot bow (>= 6 % of
  the frame width), the tangle (~0.5 m), the X stamp (>= the placard's height), the guide arrows (>= 8 %).
- **No coplanar faces / z-fighting**: signs >= 1-2 cm off their boards; lens >= 5 mm proud.
- Plus: no near-lens fly-bys; no fx over eyes / mouths; pad every card that reaches / points / waves; every show condition a closed
  frame range.

## Read first
- Script/facts: /home/user/finger-short/SCRIPT.md; words: /home/user/finger-short/voice/words.json (-> **words.ts**, generated: W = word
  starts (s), WE = ends, WF = start frames, WEF = end frames; keys ASCII-folded + lower-cased: `theres`, `somethings`, `cant`, `isnt`;
  repeats get suffixes: your..your8, in2/in3, fingers2, forearm2, and2-and4, them2, the2, finger/finger2/finger3, ring2, strings2, are2,
  its/its2/its3 ("its" = "Its" 682, "its2" = 718, "its3" = "It's" 851), weird2).
- Timeline + contracts: **src/videos/finger/story.ts** (header = the two places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; IRIS / irisAt /
  layersAt; the state functions with their frame ranges in the doc comments; contract points; geometry (leverAngle, leverGrip,
  pupSoles, stringBot, ctrlAt, knotAt, stringPath, palmString); palettes; CAMS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Finger.tsx (layersAt: during the iris 204-219 TWO shot layers render, shot 3 clipped to a CSS
  circle; fx_vision `ForearmIris` on the rim; the meme grade in shot 7). Card near-cull: cards closer than 0.6 m to the camera are
  dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. No character card receives sun shadows; a cast card
  key containing "|noshadow" casts none either. Modules hide groups by SHOTS[id-1].place.
- **One timeline per run of seamless shots**: the hook 1-2 (`inHook`, seamless at 74); the show 3-4 (`inShow`, seamless at 365); the
  knot 8-9 (`inKnot`, seamless at 762). Check the pairs 73/74, 364/365, 761/762.
- Placeholders: every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every item:
  read your headers, they are part of this brief. BEAN in the hook is a cast_nb card sunk behind the table (placeholder).
- Quality bar: /home/user/weight-short/breathe_it_out_2k.mp4, /home/user/nostril-short/nose_shifts_2k.mp4.
- **The first-pass cameras are rough**: frame your work against the CONTRACT points, not the current framing; the cam pass fixes them.
- Fast typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.fg.json 2>&1 | grep -v TS6133 | grep "fg_<name>"`
  (the full-project tsc can OOM: never run it).

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts DESKD / THD)
| place | offset | what |
|---|---|---|
| DESK | (0,0,0) | **BEAN's KITCHEN** (shots 1-2, 6, 7, 10). Room DK_HW 3 (x +-3), DK_H 2.7, back wall DK_BACK -2.6; THE WINDOW behind-left WINDOW_L (-1.25,1.5,-2.6) 1.3 x 1.2 (the low sun through it). THE TABLE TABLE_L (0.1,0,-1.05) 1.5 x 0.85, top TABLE_Y 0.68; THE CHAIR CHAIR_L (0.1,0,-1.78), seat SEAT_Y 0.56, BEAN's soles BEAN_SOLES (0.1,0,-1.5). His LEFT hand RAISED (1-2): elbow ELBOW_L (0.42,0.71,-1.32) on the table, palm HANDUP_L (0.44,1.22,-1.3) to the camera, FOREARM_MID_L (0.43,0.92,-1.31) = the ripple + THE IRIS centre. FLAT (6-7): palm HAND_L (0.26,0.68,-0.98), back up, fingers toward the camera. THE DESK LAMP LAMP_L (-0.6,0.68,-1.3), shade LAMPHEAD_L (-0.32,1.12,-1.02) aimed down at HAND_L. |
| THEATRE | (1000,0,0) | **THE PUPPET THEATRE inside the forearm** (shots 3-5, 8-9). Hall TH_HW 4.2, TH_H 5.4, back TH_BACK -3.6; THE STAGE STAGE_C (0,0,-1.55) 3.2 x 1.3, deck STAGE_Y 0.8, front edge STAGE_FRONT -0.9 (footlights). FIVE FINGER PUPPETS (wooden marionettes, thumb..little left->right) at PUP_X (-0.9,-0.45,0,0.45,0.9), PUP_Z -1.5, heights PUP_H (0.5,0.66,0.74,0.68,0.54). THE BRIDGE (puppeteers' gallery) BRIDGE_Y 2.55, BRIDGE_Z -2.35, BRIDGE_HW 1.5, rail RAIL_Y; puppeteers at PTR_X = PUP_X. "FOREARM" sign FOREARMSIGN_L (0,3.05,-1.93) 1.6 x 0.42 on the rail front. THE PALM BALCONY PALM_L (1.85,1.55,-1.2) (the helper) + "PALM" sign PALMSIGN_L (1.85,1.75,-0.93) 0.8 x 0.3. THE LEVER LEVER_PIVOT (-2.15,0.45,-0.6) LEVER_LEN 1.05, stagehand STAGEHAND_L (-2.75,0,-0.6). THE SPOTLIGHT SPOT_L (-1.85,3.4,-0.8). THE KNOT KNOT_L (0.55,2.35,-1.62). "TENDONS" TENDONSIGN_L (-1.75,2.35,-1.1) 1.3 x 0.42 (flies in); "LAZY?" LAZYSIGN_L (0.45,2.05,-1.25) 0.9 x 0.42 (flies in). |

## Shot table
| shot | frames | place | look | cut in | beats |
|---|---|---|---|---|---|
| 1 HOOK | 0-74 | desk | sun | start | BEAN seated at the sunny kitchen table, his LEFT hand RAISED palm-to-camera, BIG, five countable fingers; the hand's X-RAY glow (15-68: cyan, cartoon finger bones, NO muscle) + the "MUSCLES: 0" tag (17-68) above the fingers; a little palms-up shrug of the hand on "fingers" (44-52) |
| 2 WIGGLE | 74-219 | desk | sun | seamless 74 | the glide in to the hand: THE WIGGLE (74-100, all five fingers rippling in a wave); "watch your forearm": he looks down his arm (104-112), the camera glides down to THE FOREARM (C2arm): **lumps RIPPLE under the skin along it (112-200), clearly travelling** toward the elbow; "Something's moving in there" (154-179): he STARES, horrified + curious (150), a gulp (180-185); the push in to the forearm (186-204) -> THE FOREARM IRIS (204-219) |
| 3 PUPPETS | 219-365 | theatre | stage | iris 204-219 | THE PUPPET THEATRE: five finger-PUPPETS on a little stage under warm footlights; the "ta-da" BOW on "puppets" (238-253); the tilt up to the BRIDGE: five worker-bean PUPPETEERS lean over the rail + WAVE (310-328) under the "FOREARM" sign ("forearm" 314); the PALM balcony: the helper's tug (330-346) under "PALM" ("palm" 332) |
| 4 STRINGS | 365-459 | theatre | stage | seamless 365 | C4wide: the bars, the five LONG STRINGS, the puppets: THE DANCE (371-448: each bar works up + down, each puppet hops on its string); the "TENDONS" sign FLIES IN (412-424) with a painted arrow at the strings on "tendons" (420) |
| 5 TURN | 459-502 | theatre | stage -> spot 469-481 | **HARD 459** | a STILL side-on frame: the STAGEHAND throws THE BIG LEVER (wind-up 459-462, throw 462-469, overshoot 471): CLUNK! (469); footlights die (469-475); THE SPOTLIGHT bangs on (469-473 frame pairs) + swings onto the RING puppet (471-479); the puppets look up, blinking (476-500); the puppeteers shield their eyes (473+) |
| 6 TRICK | 502-644 | desk | lamp | **HARD 502** | the dusk kitchen, the lamp ON over the table: BEAN lays his hand FLAT (502-516), pats it on "flat" (520); the glide C6flat -> C6side (522-546); THE FOLD: the MIDDLE finger curls + tucks UNDER (548-566, held: a knuckle bump stays); index + little lift freely (594-608: the hand works); **"lift your ring finger" (603-622): the ring finger STRAINS (606+), trembles (frame pairs), tip rises <= 4 mm, its shadow never separates: STUCK**; BEAN's effort face builds (606-616); guide arrows (fx) |
| 7 MEME | 644-682 | desk | meme | **HARD 644** | THE MEME (rule 4): BEAN close-up straining, red, vein, bulging eyes, gritted teeth, quake, sweat; the ring finger trembling on the table, not moving; held to the hard cut |
| 8 KNOT | 682-762 | theatre | spot | **HARD 682** | under the spot: the RING puppeteer HEAVES on his bar with all his might (a pull every 16 frames 684-750, feet braced, red face); his string is KNOTTED in a BIG red BOW to the MIDDLE + LITTLE strings (KNOT_L) on "tied to its neighbours" (705-723); the neighbours' puppets jerk with each heave; the MIDDLE puppeteer is fast ASLEEP slumped on his bar, holding his string down (Zzz); the MIDDLE puppet is folded over (= the folded finger) |
| 9 BUTTON | 762-900 | theatre | spot | seamless 762 | "So no...": the "LAZY?" placard flies in over the ring puppet (766-780); the puppeteers look down (790+); **the big red X STAMP slams onto it on "lazy" (824-828)**; it flies out (840-850); "It's tangled": the ring string whips round the ring puppet into a HUGE comic TANGLE (846-858); it SHRUGS from inside (860-870), "?" |
| 10 FOLLOW | 900-990 | desk | lamp | **HARD 900** | BEAN at the lamp-lit table points straight UP (900-910) at the FOLLOW badge (902-910 in, then a slow pulse); the wink + grin (926-936); two little finger wiggles (944-956); end clean |

## Beat list (frame per key word; story.ts W / WF / BEAT; word ends in WEF)
There's 0 | not 9 | single 17 | muscle 26 | in 36 | fingers 43 | Wiggle 74 | them 83 | and 98 | watch 104 | forearm 114 |
Something's 154 | moving 168 | in 177 | there 179 | Your 220 | fingers 226 | are 236 | puppets 240 | The 277 | muscles 282 | sit 293 |
back 300 | forearm 314 | and 328 | palm 332 | and 365 | pull 371 | them 378 | long 388 | strings 397 | called 410 | tendons 420 |
Now 459 | weird 468 | part 476 | Lay 502 | hand 513 | flat 520 | Fold 548 | middle 562 | finger 569 | under 579 | and 596 | lift 603 |
ring 616 | finger 622 | You 644 | can't 649 | Its 682 | strings 689 | tied 705 | neighbours 723 | So 762 | no 768 | ring 803 |
isn't 818 | lazy 826 | It's 851 | tangled 858 | Follow 900 | weird 925 | body 934 | facts 943 (ends 957).

## THE TRICK (rule 1: the viral read; shot 6)
trickAt(id, t): lay, pat, fold, lift, strain, tremble, ringUp, others, lookDown (frame ranges in story.ts). The viewer copies it, so:
**the hand is BIG (>= 25 % of the frame width), the five fingers separate + countable, on bare mid-tone wood under the lamp pool (drop
shadows READ)**. C6flat (502-522, high 3/4 front): lay flat + pat. Glide 522-546. C6side (546-644, low 3/4 side, STILL): the fold
(548-566) reads as the middle finger curling DOWN + UNDER the palm (seen from the side), then the ring finger's effort: it trembles, its
tip lifts <= 4 mm, its shadow never separates. **No early reveal: the ring finger never visibly lifts.** CAP_Y .15 (top) in 502-644.

## THE TURN: frame 459 (rule 3)
C5turn is STILL 459-502, side-on: the stagehand at STAGEHAND_L with both hands ON the lever grip (leverGrip), THE LEVER (pivot box on the
floor, swinging in x-y), the SPOTLIGHT fixture on the left proscenium column (SPOT_L), the stage + the five puppets, all in ONE frame.
The look ramps stage -> spot 469-481; the beam (lightfx) starts at spotLens(id, t) and lands on spotAim(id, t). Faces stay readable in
the spot look (a cool blue house fill, never black); the beam never lays a hard edge across a face.

## Key reads (>= sizes at phone size; check in the named cameras)
the raised hand + five fingers + the X-ray bones (C1hook); **"MUSCLES: 0" >= 6 %** (C1hook); the wiggle (C2hand); **the forearm ripple
lumps** (C2arm: big, slow, travelling); BEAN's stare (C2stare); the iris rim; the puppets' bow (C3stage); **"FOREARM" >= 6 %**
(C3bridge); **"PALM" >= 6 %** (C3palm); the five strings + the dance + **"TENDONS" >= 6 %** (C4wide); the lever + CLUNK! + the spot bang-on
(C5turn); **THE TRICK hand** (C6flat / C6side); the meme head >= 35 % (C7meme) + the ring finger in frame; the KNOT bow >= 6 % width +
the heave + the sleeping middle puppeteer's Zzz (C8knot); **"LAZY?" >= 6 % + the X** (C9lazy); the TANGLE + the shrug (C9tangle); **"FOLLOW"
>= 6 %** + the upright pointing finger (C10end).

## Contract exports (code against these names; the lead merges)
- story.ts (lead): `TOTAL` (990), `MIX_SAMPLES` (1584000), `FPS`, `BEAT`, `FLASHES`, `SHOTS`, `shotAt`, `shotStart`, `XFADE` ({}),
  `LOOK_RAMPS` ([stage -> spot 469-481 theatre]), `SUN_FROM` ({2:1, 4:3, 7:6, 8:5, 9:5, 10:6}), `Look` ("sun" | "stage" | "spot" |
  "lamp" | "meme"), `Place` ("desk" | "theatre"), `DESK`, `THEATRE`, `inHook`, `inShow`, `inKnot`, `inDesk`, `inTheatre`, `keys`, `beat2`,
  `pair`, `smooth`, `glide`, `clamp01`, `along3`, `polyLen3`; overlays: `IRIS` ({into 3, f0 204, f1 219, c [0.5,0.5], rim 70}) / `irisAt(f)`
  / `layersAt(f)`; fingers: `FINGERS` (thumb, index, middle, ring, little), `N_FINGERS`, `MIDDLE` (2), `RING` (3); state: `deskAt` (raise,
  xray, tag, shrugH, wiggle, wph, lookArm, ripple, rph, stare, gulp, push), `stageAt` (foot, lever, clunk, spot, aim, dance, lookUp),
  `tiedAt` (knot, heave, strain, tug, sleep, sign, stamp, tangle, shrug), `pupAt(i, id, t)` (lift, arms, tilt, bow, fold, strain, tremble,
  tangle, shrug, spotFace), `crewAt(i, id, t)` (pull, wave, strain, sleep, look, spotUp, pullP), `trickAt` (lay, pat, fold, lift, strain,
  tremble, ringUp, others, lookDown), `memeAt` (meme, strain, red, vein, bulge, grit, quake, sweat, ring), `endAt` (point, badge, wink,
  wiggle); geometry (world, shared by cast + body so strings meet hands): `leverAngle(id, t)`, `leverGrip(id, t)`, `pupSoles(i, id, t)`,
  `stringBot(i, id, t)` (the puppet's string ring), `ctrlAt(i, id, t)` (the puppeteer's control bar end), `knotAt(id, t)`,
  `stringPath(i, id, t)` (polyline bar -> [knot] -> puppet), `palmString(id, t)`; every contract point in "Places"; palettes `FG_PAL` (+
  `EYE_PAL`, `BF_PAL`, `WT_PAL`, `NC_PAL` compat); `CAMS`, `RIDE`, `PORTAL_SPANS` ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `DESKD`, `THD`, `worldSun`, `rigAt`, `class Sets` (sets_desk `DeskShell`, sets_theatre `TheatreShell`);
  looks.ts `LookDef`, `LOOKS` (all 5), `SunKey` ("sun" | "dusk" | "flood" | "spot"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`;
  lightfx.ts `type FK` (sun, motes, haze, lamp, foot, flood, spot), `fkAt`, `class LightFx` (lightfx_place `DeskFx`, `TheatreFx`).
- body.ts (b): `LEVER_AT`, `SPOT_AT`, `spotAim(id, t)`, `spotLens(id, t)`, `FOOT_AT`, `tangleAt(id, t)` ({c, r, k}), `class Body`.
- props.ts (b): `TABLE_AT`, `LAMP_AT`, `lampOn(id, t)`, `FOREARMSIGN_AT`, `PALMSIGN_AT`, `tendonsSign(id, t)` ({c, k}),
  `lazySign(id, t)` ({c, k}), `class Props`.
- cast.ts (c): `castAt(id, t, cam, light)`, `Who` ("bean" | "puppet" | "puppeteer" | "helper" | "stagehand"), `BEAN_SC` (0.95),
  `beanAt(id, t)` (soles), `headAt(id, t, who?, i?)`, `mouthAt(id, t)`, `handAt(id, t)` (BEAN's working hand), `fingerTipAt(id, t, i)` (BEAN's
  fingertips: the tag, arrows, wiggle ticks aim there), `forearmAt(id, t)` (the ripple + the iris centre), `CREW_SC` (0.8),
  `puppeteerAt(i, id, t)`, `HELPER_AT`, `STAGEHAND_AT`.
- fx.ts (c): `fxAt(id, t, cam): FxPlace[]`; fx_vision.tsx `ForearmIris({f, r, cx, cy})`.

## Looks (looks.ts; first pass in place)
sun (the kitchen morning: low sun through the behind-left window, long shadows across the table toward the camera + screen-right, blue
shade, warm haze in the window light) -> iris stage (the theatre: warm footlights from below + a warm flood from the front-left, a deep
blue house, haze in the light; the backdrop SHARP) -> HARD CUT stage -> **spot (THE TURN 469-481: the footlights out, ONE hard white-gold
SPOTLIGHT from high left onto the ring puppet, a deep blue-violet house with a cool fill so every face still reads, haze in the beam)**
-> HARD CUT lamp (the kitchen at golden DUSK: the sun low + orange through the window, the warm DESK LAMP pool on the table under the
hand, blue shade elsewhere; BEAN's face neutral-lit, NEVER orange) -> HARD CUT meme (the lamp look, hotter + saturated) -> HARD CUT
spot (8-9) -> HARD CUT lamp (10). SUN GROUPS (SUN_BEARING / SUN_EL): sun 235 / 12; dusk 215 / 5; flood 195 / 14; spot 125 / 55 (the spot
key from high left: the sets agent tunes this azimuth so the key's shadows fall away from SPOT_L). **"spot" must be visibly darker +
more dramatic than "stage" by 481; the beam + the ring puppet the brightest things.**

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/fg_<name>/videos/finger/` (already created from the base; merge base =
/home/user/lookmatch/finger_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Finger.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WF / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the lead
merges. Do NOT touch src/videos/finger (the lead's base), src/videos/weight or any other short (copy what you reuse INTO your sandbox
under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | fg_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_desk / sets_theatre (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_dzkit, sets_dztex, sets_paint, sets_mat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | fg_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | fg_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_officer, cast_editor, cast_nb, cast_crew, cast_wt), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox fg_sets)
Story state you read: stageAt (foot, spot, aim), LOOK_RAMPS, body spotLens / spotAim, props lampOn / LAMP_AT. sets_desk.ts +
sets_theatre.ts carry BUILD headers: follow them.
- **THE KITCHEN (sets_desk.ts; DESKD)**: a cosy, sunny generic kitchen: pale sage plaster, a honey-wood dado, a tiled splashback +
  shelves with jars on the far right / back, THE WINDOW behind-left (a real hole: a soft SHARP garden + roofs view; a low morning sun; at
  dusk an orange sky), a wood floor. **Calm plain wall behind BEAN's head + raised hand** in C1hook / C2hand (the tag above the fingers)
  and C7meme; the top-centre / right of C10end calm for the FOLLOW badge. Rigs: sun, lamp, meme.
- **THE PUPPET THEATRE (sets_theatre.ts; THD)**: a little wooden marionette theatre INSIDE the forearm: a painted proscenium (gold +
  red, generic: no real theatre's look) with SPOT_L's bracket on its left column, a dark blue velvet backdrop behind the puppets (the
  ivory strings READ against it), a plank stage deck STAGE_Y with a front apron (footlight trough), THE BRIDGE (a wooden puppeteers'
  gallery up at BRIDGE_Y behind + above the stage: a plank floor, a hip-high rail (the "FOREARM" sign on its front), lit by little
  lanterns), THE PALM BALCONY at screen-right (a little box with a rail; "PALM" sign on its front), the side walls warm "forearm"
  pink-plaster with soft sinew-stripe wainscot (cute, never anatomical), fly lines + sandbags at the sides, a dark house floor
  (the lever + stagehand stand on it). Rigs: stage, spot.
- **LOOKS (looks.ts)**: tune all 5 per RULE 3.
- **LIGHTFX (lightfx.ts + lightfx_place.ts DeskFx / TheatreFx, all NOINK, transparent, depthWrite false)**: the kitchen window shafts +
  motes + soft haze (sun); the warm dusk window glow + THE LAMP CONE + its pool on the table round HAND_L (lamp; never washing the
  hand out: the fingers' edges + shadows must read); the footlights' warm upglow on the backdrop (stage); the flood's soft haze; **THE
  SPOT BEAM** (a cone from spotLens to spotAim, haze + motes in it, a pool on the deck round the ring puppet; it grows with stageAt.spot,
  follows stageAt.aim). **Guard every character + every sign: haze never washes anyone out.** Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox fg_interior)
Story state: stageAt (foot, lever, spot, aim), tiedAt (knot, tug, sign, stamp, tangle), leverAngle / leverGrip, stringPath /
palmString / knotAt / pupSoles, lampOn, FG_PAL. Technique: weight's body_*.ts + body_art (crisp Dyn canvases, redraw on change),
nostril's side-on lever. See the body.ts + props.ts headers for every item. Musts:
- **THE STRINGS (the TENDONS: the hero)**: five long ivory strings EXACTLY along stringPath (>= 3 px at 1080 wide in C4wide), the palm
  helper's short string (palmString); through THE KNOT in 8-9.
- **THE KNOT** (8-9 only): a BIG red cartoon BOW + knot at knotAt (jerks on tiedAt.tug). **THE TANGLE** (846-858 winding on, held): a
  huge scribbly loop-ball round the ring puppet, face + arms clear.
- **THE BIG LEVER** (riveted pivot box, fat red knob, a ratchet quadrant) swinging in x-y on leverAngle through leverGrip; **THE
  SPOTLIGHT** fixture (drum, lens, barn doors, yoke) aiming with spotAim, the lens glowing on stageAt.spot; **THE FOOTLIGHTS** (shell
  lamps along STAGE_FRONT, dying 469-475).
- **PROPS**: the kitchen table (bare wood under HAND_L), the chair, mug + toast far left, THE DESK LAMP (generic teal anglepoise, the bulb
  on lampOn); the theatre signs "FOREARM", "PALM" (fixed), "TENDONS" (flies in 412-424 with an arrow), "LAZY?" (flies in 766-780, out
  840-850): cream boards, gold frames, chunky ink letters >= 6 %; theatre dressing (fly lines, sandbags, bucket + broom by the lever).

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox fg_cast)
See the cast.ts + fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb; a cosy jumper, SEATED at the table: a seated drawing, his torso + head above the table edge, his legs under it).
  **THE HAND (a new big drawing, the hero)**: his LEFT hand, two views: RAISED (palm to the camera, five separate countable fingers,
  the X-ray overlay: cyan glow + cartoon bones, the forearm sleeve pushed up showing the RIPPLE lumps travelling under the skin) and FLAT
  on the table (back up, fingers toward the camera, perspective-correct for C6flat + C6side: the fold = the middle finger curling under,
  the ring finger's strain + tremble, tip <= 4 mm, its shadow attached). The wiggle (a finger WAVE, thumb -> little, phase wph). The stare
  + gulp; the lay, pat, effort face; THE MEME head (>= 35 %: red, vein, bulging eyes, gritted teeth, quake, sweat, outline intact); the
  point UP (index straight up, others curled), the wink, the finger wiggles.
- **THE FIVE FINGER PUPPETS** (wooden marionettes: a bean-head, a numbered-free cute face each, a wooden body, a string RING on top at
  stringBot; thumb short + stubby .. little small; sizes PUP_H): the bow, the dance (lift / arms / tilt), the spotlight blink, the MIDDLE
  folded over (8-9), the RING straining on tiptoe + trembling, the RING tangled + shrugging (arms poking out).
- **THE PUPPETEERS** (five worker beans on the bridge, overalls + caps, cast_crew style: each holds a wooden CONTROL BAR whose end is
  ctrlAt): the bar work in the dance, the wave over the rail, eyes shielded (5), the RING one HEAVING (red face, feet braced), the MIDDLE
  one ASLEEP slumped on his bar, the look down (9). **The PALM HELPER** on the balcony (one short string, the tug). **THE STAGEHAND** (a
  worker bean in a cap at STAGEHAND_L, BOTH hands on the lever grip all through 459-502: the wind-up + throw, side-on).
- **FX** (fx.ts header): "MUSCLES: 0" tag, wiggle ticks, ripple "!" marks, sweat + gulp, the ta-da sparkle, tug ticks, boing curls +
  notes, CLUNK! (>= 6 %), lens ping rays, the puppets' "!", THE GUIDE ARROWS (fold-under + up with "?", >= 8 %, drawing on), strain
  ticks, the meme strain lines + sweat, the knot "!" + Zzz, THE RED X STAMP, the "?" + dust puff, **THE FOLLOW badge** (fx_wt dFollowBig).
  **fx_vision.tsx `ForearmIris`** (re-skin weight's TummyIris: skin outside, a cyan X-ray band with cartoon tendon lines, a stitched
  sleeve-cuff edge, ink both sides; gone at 219).

**cam (lead, second wave, not a build agent):** story.ts CAMS + Finger.tsx CAP_Y after the merge: the hook (BEAN + the raised hand +
the tag, head NOT clipped), the wiggle close-up, the forearm (ripple + his face for the stare), the iris push, the stage, the bridge
tilt, the palm balcony, the wide, THE TURN still, the trick (C6flat -> C6side), the meme, the knot, the lazy sign, the tangle, the end.
Glides >= 18 frames (the 98-114 hand -> arm glide is 16: fixed in the cam pass).

## AUDIO (sound agent; audio = /home/user/finger-short/audio/mix.wav, muxed by out/runfinger.sh with -shortest)
Copy the synth pipeline from **/home/user/weight-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles / notification sounds) into
/home/user/finger-short/audio/, retarget build.py (FPS 30, **TOTAL 990, DUR 33.0 s, N = 1584000 samples, 48 kHz stereo**, assert
`TOTAL * SR // FPS == N == 1584000`; voice = ../voice/voice.wav (32.0 s, 48 kHz MONO: centre), words ../voice/words.json (keys "w",
"s", "e")), and write **mix.wav: exactly 1584000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice,
stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and wave (frames == 1584000). The voice
sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (not a single muscle, fingers,
wiggle, forearm, something's moving, puppets, forearm and palm, strings, tendons, now the weird part, lay your hand flat, fold, middle
finger under, lift your ring finger, you can't, tied, neighbours, lazy, tangled, follow). No reverb on the narration. **Cut everything at
the hard cuts (459, 502, 644, 682, 900) with a 3-4 ms gate (CUTS = [0, 459, 502, 644, 682, 900, 990]); the FOREARM IRIS (204-219) is NOT
a cut: a whoosh carries across it; 74, 365, 762 are seamless (no gate).**

**THE CONCEPT FOR THE SOUND: A MARIONETTE SHOW.** Two motifs: (1) THE STRINGS: a plucked-string motif (pizzicato / harp-like plucks,
own synthesis) = the tendons: every finger wiggle and every puppet hop is a pluck, rising thumb -> little; (2) a playful wooden
"clip-clop" puppet-show waltz (woodblocks, a little toy accordion/reed pad, celesta) in the theatre. Sound world: the kitchen morning =
soft birdsong outside, a fridge hum, a ticking kitchen clock; the forearm = a muffled squishy "glorp" for each ripple lump; the theatre =
a warm room tone, creaky wooden boards, a faint audience murmur-free hush (NO crowd); the spot = a hollow, dramatic hum; the dusk kitchen
= evening birds, the lamp's faint buzz.
**The PEAK must be LOUD and COMEDIC**: at the hard cut 644 everything cuts dead: a long strained "NNNNGGGHHH" rubbery synth groan
(644-680, pitch wobbling with memeAt.quake), a creaking-rope / stretched-string tension "eeeeEEE" rising, a throbbing vein "dum-dum"
(4-frame steps), little sweat "plip"s, a brass "WAH" + orchestra hit + cymbal on 644; CUT DEAD at 682.

| frame | cue |
|---|---|
| 0-74 | the sunny kitchen: birdsong, a clock tick; a cheeky pizzicato hook tune; an X-ray "vwomm" shimmer as the hand glows (15-21); a dry "zero" ding on "muscle" (26) + a little tag "pop-in" (17-23); a puzzled "hm?" pluck on the hand shrug (44) |
| 74-110 | THE WIGGLE: a rippling run of five plucks (thumb -> little, repeating on wph) under "wiggle them" (74-100) |
| 112-204 | "watch your forearm": squishy "glorp" lumps travelling (one per ripple lump, panned slightly), a creepy-curious low woodwind; the stare (150): a tense held note; the GULP (180-185) |
| 186-219 | the push in + THE FOREARM IRIS: a rising whoosh + shimmer (186-219, carries across 219) |
| 219-365 | the theatre: the puppet-show waltz in (woodblocks, celesta, reed pad); a "ta-da!" fanfare stab + sparkle on "puppets" (240, the bow 238-253); creaky boards; a friendly "hey!" boop chorus on the wave (310-328); a single tug "twang" on "palm" (332) |
| 365-459 | THE STRINGS: the waltz full, a pluck per puppet hop (frame-locked to pupAt lift), little "boing"s; the TENDONS sign flies in: a rope whizz + a wooden "clonk" landing (412-424) |
| **459** | HARD CUT THE TURN: the music cuts; a wooden lever creak wind-up (459-462), a huge metallic "KA-CHUNK" + "CLUNK!" (469), the footlights fizzing out (469-475), a heavy spotlight "THOOM" + an arc buzz (469-473), a dramatic low drone + timpani roll under "now the weird part" (468-500) |
| **502** | HARD CUT the dusk kitchen: evening birds, the lamp's soft buzz; a sneaky, tiptoeing pizzicato "trick" theme (low, sparse: the voice leads) |
| 502-600 | the hand lays down: a soft "pat" (520); the glide; THE FOLD: a slow comic "creeeak" bend + a soft tuck "fwip" (548-566); the index + little lifting freely: two light plucks (594-602) |
| 603-644 | "lift your ring finger": a rising strain "eee" + a stuck-string "twang-twang-twang" on the tremble pairs (606-644), building, unresolved |
| **644** | HARD CUT THE PEAK (see the concept): the groan, the stretched-string tension, the vein throb, the hit; LOUDEST moment; CUT DEAD at 682 |
| **682** | HARD CUT the theatre under the spot: the dramatic drone; each HEAVE (every 16 frames 684-750) = a grunt "hup!" + a taut rope creak + a rattling "boing" from the neighbours' strings; the sleeping MIDDLE puppeteer's slow snore (in + whistle out) |
| 762-860 | "So no...": a deadpan two-note "nope" (768); the LAZY? placard flying in on its lines (766-780: a rope whizz + a swing creak); a judge-like drum roll (816-824) then the big red STAMP "KA-THUNK" (824-828) + ink splat; the placard whizzing out (840-850); THE TANGLE: a frantic whirring string "zzzip-zip-zip" winding on (846-858) + a "boing" |
| 860-900 | the shrug: a sheepish little "eh?" pluck pair (860-870); the waltz returns softly |
| **900** | HARD CUT the kitchen: a warm reprise of the hook tune; the point up "tink" (906), the FOLLOW badge "bloop" + sparkle (902-910), the wink "ting" (930), two tiny plucks for the finger wiggles (944-956); a warm final chord; tails faded by 987 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the tag, the X-ray glow, the ripple, the signs fly, CLUNK!, the
  beam, the arrows, the knot (on at the hard cut only), the stamp (a slam over 4 frames), the tangle, the badge; colours blend, never
  switch). Steps ONLY at: the hard cuts (459, 502, 644, 682, 900) and the iris end (219).
- **Seamless boundaries 74, 365, 762**: every module draws as a function of the global frame (inHook / inShow / inKnot): nothing may
  change between frames 73/74, 364/365, 761/762 except continuous motion.
- **The iris (204-219)**: shot 2 and shot 3 both render; shot 3's world must be fully valid from frame 204 (the puppets, the stage,
  footlights on, the puppeteers), nothing in shot 3 may "start" at 219.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the DESKD / THD camera spaces (sets_layout).
- **Strings + hands meet exactly**: the puppeteers' bar ends = ctrlAt, the puppets' rings = stringBot, the strings = stringPath (cast and
  body BOTH read story: never offset one locally); the stagehand's hands = leverGrip.
- **Props, effects sane**: nothing crosses a face; held props drawn IN the hand (control bars, the lever grip); no limb cut by a canvas
  edge (pad every card that reaches / points / waves); no floating detached parts.
- **Characters fully in frame on the key words (arms present)**: BEAN + the raised hand + tag on "single muscle"; the hand on "wiggle";
  the forearm on "forearm" (114); BEAN's face on "something's moving"; the puppets on "puppets"; the puppeteers + FOREARM sign on
  "forearm" (314); the helper + PALM on "palm"; strings + TENDONS on "tendons"; the stagehand + lever + spot on "now the weird part";
  the hand on "lay / flat / fold / middle / ring finger"; the meme head + hand on "you can't"; the knot + heaving puppeteer on "tied to
  its neighbours"; LAZY? + X on "lazy"; the tangle on "tangled"; BEAN + finger + badge on "follow".
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face; no haze over a character.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (footlights, sandbags, motes), textures <= 2048; canvases redraw only when their
  content changes (signs, the hand drawing's pose key).
- Typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.fg.json 2>&1 | grep "sandboxes/fg_<name>" | grep -v TS6133`
  (never the full-project tsc: it can OOM).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/fg_<name>/index.tsx COMP=FingerShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/finger/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: THEATRE is x +1000), but turn it OFF before reporting. Delete scratch stills
  you no longer need.
- Check frames: hook 0, 17, 26, 43, 60, 73/74 | wiggle 80, 90, 104, 114, 130, 154, 168, 182, 196, 204, 210, 218 | puppets 219, 226,
  240, 260, 282, 300, 314, 332, 350, 364/365 | strings 371, 390, 410, 420, 440, 458 | turn 459, 462, 466, 469, 471, 474, 481, 490, 501 |
  trick 502, 510, 520, 530, 546, 556, 566, 579, 598, 606, 616, 622, 635, 643 | peak 644, 648, 656, 664, 672, 681 | knot 682, 690, 705,
  714, 723, 740, 761/762 | button 768, 780, 800, 818, 824, 828, 845, 852, 858, 866, 885, 899 | follow 900, 906, 912, 930, 945, 960, 989.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
