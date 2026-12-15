# "Bones" (YOUR SKELETON IS YOUNGER THAN YOU: bones aren't dead rock; tiny cells munch old bone and build new bone, all day, every day. THE TWIST: they replace your WHOLE skeleton about every ten years, so if you're thirty, your bones are basically TEN): build brief (shared by all agents)

Comp **BonesShort** (src/videos/bones, Bones.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 663
frames = 22.1 s**, mix **exactly 1060800 samples @ 48 kHz**. Voice /home/user/bones-short/voice/{voice.wav, words.json} (21.09 s, 53
words, the long breath already in it before "Now" ("day." ends 317, "Now" 367); IGNORE the *_raw files). Output
/home/user/bones-short/bones_younger_2k.mp4 via **out/runbones.sh** (chunks out/chunks_bones, seams on the cuts 0 / 150 / 367 / 492 / 663;
150 sits under THE DIVE WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Upside Down" (UPSIDE_BRIEF.md / UPSIDE_QA.md) + "Stomach Eats Itself" (STOMACH_QA.md): the same kit, pipeline, sandboxes and rules.
**Other agents are working on other shorts ("babymem" rendering, "upside" being fixed in ud_qa): never touch src/videos/{babymem,upside,
stomach}, src/sandboxes/{bm_*,ud_*} (or any other short / sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE (after "Upside Down")
1. **HOOK TEXT (lead-owned, DONE, wired in Bones.tsx exactly like upside): "YOUR SKELETON / IS YOUNGER / THAN YOU"** ("YOU" yellow), THREE
   lines. "YOUR SKELETON" (13 characters) is the widest: HookText fits all three lines to ~123 px (HOOK_SIZE 140 is the cap), `HOOK_WORD_GAP
   0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches ON "you" 39 (HOOK_PULSE), fades 62-75, gone by
   **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .31**.
   **Everyone: nothing important under it 0-75**: BEAN's face, the bone buddy's face and the "?" puff below **HOOK_CLEAR_Y .34** in C1hook. No
   face, sun or label behind the letters. Captions are off 0-60 (CAP_OFF; "Seriously." 63 is the first caption, at the bottom).
2. **LENGTH 22.1 s**, 4 shots, 3 hard cuts (150 under THE DIVE WIPE, 367, 492), a gag on every key word. THE BREATH (317-367) is the only
   pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included. Never a lone upright middle finger.** Every arm turn through edge-on uses cast.ts
  **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`. Prefer open palms / fists.
- **Hand vocabulary:** OPEN; GRIP (the FOLLOW pole, the buddy's "10" badge, a fork, a trowel, a carried brick, a coffee mug, the chief's
  clipboard: ALL at CHEST height); PRESENT (open palms at chest height); WAVE (open palm, fingers together, shoulder height); CLAP (open
  mittens at chest height); **HAND ON HEART** (THE MEME: BEAN's flat palm on his chest, fingers together); REST. Nothing else.
- **THE BONE RULE (this short's special risk): a bone is a stick with knobs. NO bone, femur, dog-bone or any long knobbed shape is EVER
  held, carried or shown at belly / hip / crotch height or pointing out from a body, and no bone shape is EVER in front of anyone's lower
  body.** Bones appear ONLY as:
  - (a) **THE BONE BUDDY**: a cute kids'-Halloween-sticker kid skeleton: a big ROUND skull-head with BIG CUTE CARTOON EYES (never empty
    sockets, never a nose hole, never a jaw gap), a happy smile with a simple tooth line, rosy cheeks, a LONG-SLEEVED orange T-shirt (no arm
    bones show), mitten hands; it stands BEHIND A PLANTER and is only ever seen CHEST-UP (no ribs, no spine, no pelvis, no legs on screen);
  - (b) **THE PLAN's outline + THE X-RAY POSTER**: the same buddy silhouette in T-shirt + shorts (legs = plain rounded columns, NO knobs, NO
    pelvis, NO ribs), flat on a board / poster on the wall;
  - (c) **THE INSIDE of a bone = THE BONE SITE**: a cosy building site of honeycomb bone BRICKS (rounded cream blocks with round pores).
  - Nothing scary: no empty sockets, no blood, no fractures, no marrow, no red, no vessels, no medical gore, no microscopy.
- **THE CELL RULE:** "munchers" (osteoclasts) are cute ROUND, WIDE purple-blue blob workers with tiny chef bibs + chef hats and SHORT forks,
  NIBBLING old grey bricks (puffed cheeks, a closed-mouth chew: never a chomping wedge-mouth game look, never a tongue); "builders"
  (osteoblasts) are cute ROUND, WIDE orange blob workers in yellow hard hats + hi-vis vests, laying fresh white bricks with SHORT trowels at
  CHEST height. Round + wide, **never tall capsules.**
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's hoodie cuffs, the buddy's long orange sleeves, the crew's stubby blob arms). **No bare sleeve
    TUBES, no long tan arm curves, no blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach ->
    TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** forks + trowels are SHORT and held at CHEST height
    (tines / blade toward the brick or up); the FOLLOW pole at chest height; no canes, levers, handles, telescopes, scaffold poles, ladders.
  - **No tube-, worm-, cable-, hose-, ribbon-like shapes or fx** (no scaffold tubes, no lamp cables, no balloon strings: the "10" is a BADGE;
    the floodlight stands on a chunky BOX stand; the confetti is round + square bits).
  - **No tongue anywhere** (open mouths are a dark plum shape with no pink lower fill). **No nose-picking.**
  - **No tall pink capsule silhouettes** (the FOLLOW pill is a horizontal board; the party hat is a short cone on BEAN's hair).
- **NO smoking, NO alcohol** (coffee mugs only; the party is a hat, a badge and confetti).
- **Eyes stay CUTE CARTOON EYES** (simple lids with a few lashes; never half-lidded, bloodshot, veiny, realistic or anatomical; THE MEME's
  tear is ONE cute sparkly cartoon drop; eyes stay round + glossy, never puffy).
- **NEVER stage a character directly behind another's hips** (the buddy stands behind a PLANTER, beside BEAN, never behind him; the crew
  stand beside the walls, never behind each other; the chiefs flank the board).
- **Arms never cross faces.** The hand on heart stays on the chest; the FOLLOW board screen-LEFT of BEAN's head above the buddy, the pole
  never slanting across a face; the coffee sips come up FROM BELOW.
- **Faces are never cropped** (every camera, every glide: BEAN + the buddy leave C1hook during the glide 78-100, never on a hold).
- Generic characters only. No name, no logos, brands, real app / platform UI. Spelling exactly as in the text list below.

## THE FACT (everyone must understand it)
1. **Bone is ALIVE and remodels all life long:** osteoclasts resorb old bone, osteoblasts lay down new bone, continuously (Manolagas SC,
   "Birth and death of bone cells", Endocrine Reviews 2000).
2. **THE TWIST:** in adults ~10 % of the skeleton is remodelled per year, so it is effectively replaced about every 10 years (Manolagas 2000;
   NIH/NIAMS bone health overview; US Surgeon General's Report on Bone Health 2004). Framed as "about" / "basically".

How we show it:
- **THE PARK + THE EXHIBIT (shot 1):** frame 0 = a golden-hour park: BEAN (looks ~30: a tiny grey tuft) big, fully in frame, CONFUSED,
  looking at THE BONE BUDDY beside him (chest-up above its flower PLANTER, its head at BEAN's shoulder height) who WAVES at the lens; a "?"
  PUFF beside BEAN's head; THE SUN DISC low screen-right. "younger" 25: the buddy's happy hop, BEAN's brows climb; "Seriously." 63: BEAN's
  deadpan look into the lens + nod, the puff pops. Glide 78-100 to THE EXHIBIT: two museum plinths: a grey ROCK with a "DEAD ROCK" plate,
  **crossed out in red ON "aren't" 113-119, settled for "dead rock" 121-128** (the rock thunks ON 121), and the BONE BRICK beside it WAKES UP
  ALIVE on "rock" 128 (glow, breath, a tiny happy face). The PUSH into the brick 136-150; **THE DIVE WIPE** (a honeycomb iris) 141-158, HARD
  CUT 150 under it ->
- **THE BONE SITE (shot 2):** the iris opens onto a cosy building site INSIDE the bone; **"Tiny cells" 150-161: the crew pop up + wave**;
  **"munching old bone" 176-196: the munchers nibble the OLD grey wall** (bites 177..201, crumbs = sparkles); glide 197-215; **"building new
  bone" 217-232: the builders lay fresh WHITE bricks** (lays 219..240); glide 245-263; **C2site "All day" 263: a noon SUN in THE SUN WINDOW;
  "Every day" 296-314: two quick day / night swoops**, the crew keeps going with COFFEE MUGS; THE BREATH 317-367: dusk -> night. HARD CUT ->
- **THE PLAN CORNER (shot 3):** "Now" 367: cool blue night, **THE SITE FLOODLIGHT CLUNKS ON ON 367** (+ THE YEARS COUNTER's backlight) ->
  "flood" by 375. "They replace" 403-425: the chiefs present the RENOVATION PLAN; **the skeleton outline fills block by block 409-433,
  COMPLETE ON "whole skeleton" 429-436**; glide 440-460; **THE YEARS COUNTER rolls 0 -> 10 450-465, "10 YEARS" SETTLED ON 467-474**, the
  chiefs cheer. HARD CUT ->
- **THE PARK again (shot 4):** "So" 492: BEAN + the buddy; **"thirty" 505: a PARTY HAT + a "30" BADGE pop on BEAN (settled ON 505) +
  confetti**; "your bones" 529: BEAN glances at the buddy, **the buddy holds up its "10" BADGE (settled ON "basically" 544)**; **THE MEME
  "THE PROUD PARENT TEAR" 546-576**; **FOLLOW 577-583** (board above the buddy, screen-left of BEAN's head); POOF 626-634; the glide back to
  C1hook 632-654; the "?" puff + the confused look + the buddy's wave return = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Your skeleton is younger than you. Seriously."), ONE explanation ("Bones aren't dead rock. Tiny cells are
   munching old bone and building new bone. All day. Every day."), ONE twist ("Now the weird part. They replace your whole skeleton about
   every ten years."), the peak ("So if you're thirty... your bones are basically ten."), follow.
2. **CAMERA:** 3 hard cuts (150, 367, 492) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **younger 25, Seriously 63, dead rock 121-128, Tiny cells 150-161, munching old bone 176-196, building new bone 217-232, All day 263-271,
     Every day 296-307, Now 367, whole skeleton 429-436, ten years 467-474, thirty 505, basically ten 544-558, follow 577.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass: C1hook STILL 0-78 -> glide 78-100 ->
     C1plinth STILL 100-136 -> the PUSH (RIDE) 136-150 into the brick (C1in, under the wipe); C2munch STILL 150-197 -> glide -> C2build STILL
     215-245 -> glide -> C2site STILL 263-367; C3plan STILL 367-440 -> glide -> C3years STILL 460-492; C4duo STILL 492-522 -> push-in ->
     C4meme STILL 542-632 -> glide 632-654 -> C1hook STILL 654-663.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Park "golden" (1 + 4 = THE LOOP):** the LOW sun PARK_SUN_BEARING 281 / EL 6: warm rims, long shadows, blue shade, warm haze + motes.
     **THE SUN DISC in frame** (C1hook low screen-right; C4meme beside them; never in the watermark corner, behind the hook letters, a face,
     the puff, a badge or the FOLLOW board).
   - **THE BONE SITE "site" (2):** a warm honey key (work lamps + THE SUN WINDOW), cream bounce, honey-amber shade; THE SUN WINDOW's day /
     night (dayAt) changes only the window glow (each state held >= 4 frames: never a strobe). Never dark.
   - **THE PLAN CORNER "dim" -> "flood" (3) with a VISIBLE cause:** a cool readable blue night at 367 (never black), THE SITE FLOODLIGHT
     CLUNKS ON ON 367 (floodAt.on: already 0.4 on the cut frame, overshoot 1.3 at 369, settled 373), crisp warm-white "flood" by 375
     (LOOK_RAMPS). Cause + effect in ONE frame (C3plan ON 367: the lamp in frame).
4. **FACES:** one feeling per line. **THE MEME only at the peak (546-576): "THE PROUD PARENT TEAR"** (memeAt): BEAN (party hat on) looks from
   the buddy (holding its "10") to the lens, lays his RIGHT hand FLAT ON HIS HEART (chest), his chin wobbles, ONE cute sparkly tear wells
   (552) and rolls down his cheek (556-568), a wobbly proud closed-mouth smile, ONE slow proud nod (562-574): "my bones grow up so fast". NEW
   vs earlier shorts: NOT the slow clap, statue, secondhand cringe, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck,
   totally-normal sip, smug chew, buffering stare, stare-down, nope, side-eye, proud nightlight; no wink, no jaw drop.

## Lessons (binding; UPSIDE + STOMACH + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's rest / look (0-78, 654-663), the hand on heart + its way to the
  FOLLOW grip (547-583), FOLLOW (577-634), the poof; the buddy's wave / hop / clap / badge (0-66, 505-634, 640-663); the crew's hello / bites /
  lays / mugs / stretch (150-366); the chiefs' present / cheer (403-491).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** The "?" puff scales; the party hat + "30" badge + "10" badge settle with a scale; **FOLLOW: the board and the
  pole appear TOGETHER as ONE piece, scaling about the grip (never a lone stick in a fist: babymem A1 / upside B1)**; the POOF shrinks the
  WHOLE sign + pole + hat + badges uniformly; a laid brick hands over from cast (carried) to body (laid) on ONE frame at ONE spot (drawn
  once); a bitten brick shrinks away over 3 frames; the plan blocks fill over 3 frames each; the counter digits flip; the floodlight's clunk
  eases.
- **Plates appear only after the camera LANDS:** "DEAD ROCK" is there from 100 (C1plinth landed), crossed out 113-119, settled ON 121;
  "RENOVATION PLAN" there on 367 (lit with the floodlight); "10 YEARS" settled ON 467 on a still C3years; "30" settled ON 505 on a still
  C4duo; "10" settled ON 544 on a still C4meme.
- **Hands sit ON their contact points:** the bitten brick (body `biteBrickAt` / story `oldBrickPt`), the laid brick (body `layBrickAt` /
  story `newBrickPt`), the pallet (story `palletPt`), the FOLLOW pole (cast `signAt`), the heart (BEAN's chest). The gripping hand draws IN
  FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word; every label >= 6 % of the frame height:** "DEAD ROCK"
  121 (C1plinth, two lines, each >= 6 %), "RENOVATION PLAN" 403-436 (C3plan), "10 YEARS" 467 (C3years), "30" 505 (C4duo), "10" 544 (C4meme),
  FOLLOW 577+ (C4meme), the "?" (C1hook). No partial words on holds; no label cut by a frame edge.
- **Signs have poles** (FOLLOW); **a pole never slants across a head.** Plates sit on the plinth front; the plan board stands on its own legs.
- **Poof / pop circles are FILLED** (glyph drawPoof).
- **Frame 0 is a scroll-stopper.** BEAN big, FULLY in frame, face below the hook, the buddy waving (chest-up, cute, NOT scary), the "?"
  puff, the sun disc low. Motion from frame 1 (the wave, the puff bob, breathing, motes).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for park shots 1 / 4,
  `inWatermarkBone` for 2 / 3). No sun, glint, label, lamp, window or prop there.
- **Lighting rules:** no hard light-shaft or laser lines (THE SUN WINDOW and THE FLOODLIGHT are soft feathered blooms + pools, never cones);
  no floating box sets (the park reaches far hills + a little town; THE BONE SITE is a CLOSED vaulted room); every set has a VISIBLE light
  source.
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, motes, the puff bob, the buddy's wave, the crew's bites / lays / sips on the beat, the
  window's sky, the floodlight buzz, blinks (BLINKS, BUDDY_BLINKS, CREW_BLINKS, CHIEF_BLINKS).
- **THE LOOP is seamless (662 -> 0).** 663 = 8 x 82.875 EXACTLY (CYC_P 82.875; BEAT_P 20.719 = 86.88 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 663. At 663: C1hook, endAt == hookAt(0), puff on, buddy waving (buddyAt.wave 1, wag cycSin).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/bones/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `bone2` 232, `day2` 307, `your2` 423, `skeleton2` 436, `every2` 458, `your3` 529, `bones2` 534, `are2` 541, `ten2` 558,
  `weird2` 599. "facts." ends at frame 627.
- **Timeline + contracts: src/videos/bones/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, THE BONE RULE, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points,
  BN_PAL (UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS / RIDE / KICKS /
  dofAt.
- **world.ts / Bones.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (the dive wipe) switch overlays
  off for stills; `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, **`drawCross`** (the red X), **`drawBadge`** ("30" / "10" rosettes),
  **`drawConfetti`**, `drawBubble`, `cloudPts` / `cloudPath`, `drawThought`, `drawQuestion`, `drawSweat`, `drawSpeedLines`, `drawTicks`,
  `drawPoof`, `drawPuff`, `drawStars`, `drawDroplet`, `drawWobble` (+ kit `drawCalPage`, `drawDial`).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no lids, no party things, no FOLLOW board yet); the buddy, the crew and the chiefs are labelled placeholder figures; sets /
  body / props draw grey boxes + labels (body already wires the cross-out, the brick glow, the eaten / laid bricks, the window's day / night,
  the floodlight, the plan blocks + the counter); fx draws rough glyphs; ov_dive draws a rough working honeycomb wipe. The first-pass cameras
  are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the upside FINAL modules (src/videos/upside: the golden park, the standing BEAN with lids, FOLLOW + poof + loop,
  Brainy behind his desk, the lens wipe overlay, the lens-window glow, the chandelier flare), the stomach FINAL modules (Tummy's crew of round
  blob workers, the closed cosy room). Copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PARK (golden hour) | (0,0,0) | 1, 4 | grass; **BEAN** BEAN_L (0,0,.1) yaw .08, head ~BEAN_HEAD (0,1.32,.12); **THE BONE BUDDY** BUDDY_L (-.62,0,-.05) BUDDY_SC .82, head ~BUDDY_HEAD (-.62,1.06,-.03) (= BEAN's shoulder height) behind **THE PLANTER** PLANTER_C (-.62,0,.2) .6 x .3, top .6; **"?" PUFF** PUFF_C (.42,1.55,.2) r .13 (screen-right of BEAN); **FOLLOW** board FOLLOW_C (-.44,1.64,.2) .56 x .26 (screen-left of BEAN's head, above the buddy); **TREE** TREE_C (-2.8,0,-3.4); **THE EXHIBIT** (screen-right, 2.4 m off): ROCK_PLINTH_C (2.05,0,-.5) + BRICK_PLINTH_C (2.7,0,-.5), PLINTH .5 x .46, top .85; ROCK_C r .19; BRICK_C size .28; **"DEAD ROCK" plate** DEAD_PLATE_C (2.05,.52,-.26) .46 x .36; DIVE_SCR .58/.52; sun PARK_SUN 281 / 6 |
| BONE (THE BONE SITE + THE PLAN CORNER) | (1000,0,0) | 2, 3 | x BN_X0 -3.2..BN_X1 3.2, z BN_BACK_Z -3..BN_FRONT_Z 5, vault BN_CEIL 3.4; bricks BRICK_W .3 x BRICK_H .15; **OLD WALL** OLD_WALL_C (-1.15,0,-1.7) / **NEW WALL** NEW_WALL_C (1.15,0,-1.7), 1.3 x .34 x .6 (slots oldBrickPt(k) / newBrickPt(k)); **PALLET** PALLET_C (2.25,0,-1.05) top .5; crew CREW_SC .62, ~CREW_H .85, chest ~.5: **MUNCHERS** MUNCH_L (-2.05,0,-1.25) / (-.28,0,-1.25) yaw ±.5, **BUILDERS** BUILD_L (.32,0,-1.25) / (2.0,0,-1.4); **SUN WINDOW** SUNWIN_C (0,2.25,-3) r .6; WORK_LAMPS (±2.3,1.9,-2.88); **PLAN CORNER** (left wall, faces +x): **RENOVATION PLAN** PLAN_C (-3.08,1.45,2.0) 1.5 x 1.5, **YEARS COUNTER** YEARS_C (-3.1,1.55,.55) .9 x .56, **X-RAY POSTER** XRAY_C (-3.15,1.6,3.45) .7 x .92, **FLOODLIGHT** FLOOD_C (-1,0,3.7) head 1.75, **CHIEFS** CHIEF_L m (-2.5,0,3.0) / b (-2.5,0,1.05); keys SITE_KEY 75 / 50, FLOOD_KEY 40 / 30 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-150 | park / golden | **C1hook STILL 0-78** -> glide 78-100 -> **C1plinth STILL 100-136** -> the PUSH 136-150 (RIDE) -> C1in | THE HOOK: frame 0 = BEAN confused, looking at THE BONE BUDDY (chest-up, waving), the "?" puff, the sun disc; "younger" 25: the buddy's hop, BEAN's brows; **"Seriously." 63: deadpan look + nod**, puff pops 64-70; glide to THE EXHIBIT; **"DEAD ROCK" crossed out 113-119, settled ON 121 (rock thunk ON 121)**; **"rock" 128: the bone brick wakes ALIVE**; the push into the brick; **THE DIVE WIPE 141-158**, full cover 149-151, **HARD CUT 150 under it** |
| 2 | 150-367 | bone / site | **C2munch STILL 150-197** -> glide -> **C2build STILL 215-245** -> glide -> **C2site STILL 263-367** | the iris opens 151-158; **"Tiny cells" 150-161: the crew pop up + hello wave**; **"munching old bone" 176-196: the bites (177..201), crumbs**; **"building new bone" 217-232: the lays (219..240), gleams**; **"All day" 263: noon sun in the window**; **"Every day" 296-314: two day / night swoops**, coffee mugs 288-366; THE BREATH 317-367 (dusk -> night, a stretch) -> HARD CUT |
| 3 | 367-492 | bone / **dim -> flood 367-375** | **C3plan STILL 367-440** -> glide 440-460 -> **C3years STILL 460-492** | **"Now" 367: THE FLOODLIGHT CLUNKS ON** (+ the counter's backlight); the chiefs squint, then present (403-425); **the outline fills 409-433, COMPLETE ON "whole skeleton" 429-436** + glow; **the counter rolls 450-465, "10 YEARS" ON 467-474**; cheer 466-491 -> HARD CUT |
| 4 | 492-663 | park / golden | **C4duo STILL 492-522** -> push-in 522-542 -> **C4meme STILL 542-632** -> glide 632-654 -> **C1hook STILL 654-663** | **"thirty" 505: party hat + "30" badge ON 505 + confetti**, grin, the buddy claps; **"basically ten" 544-558: the buddy's "10" badge ON 544**; **THE MEME "THE PROUD PARENT TEAR" 546-576**; **FOLLOW 577-583** (one piece), grin + nod 592-608, blinks 598 / 620; **POOF 626-634** (sign + hat + both badges); the glide back; the confused look + "?" puff + the buddy's wave return 640-656 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0, skeleton 8, is 21, **younger 25**, than 34, **you 39**, **seriously 63**, **bones 100**, **arent 112**, **dead 121**, **rock 128**,
**tiny 150**, **cells 161**, are 171, **munching 176**, **old 188**, **bone 196**, and 210, **building 217**, **new 227**, **bone2 232**,
**all 263**, **day 271**, **every 296**, **day2 307**, (breath 317-367), **now 367**, the 373, weird 377, part 384, **they 403**, **replace
411**, your2 423, **whole 429**, **skeleton2 436**, about 450, every2 458, **ten 467**, **years 474**, **so 492**, if 497, youre 499,
**thirty 505**, your3 529, **bones2 534**, are2 541, **basically 544**, **ten2 558**, **follow 577**, for 588, more 593, weird2 599, body
607, facts 614 (ends 627).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-78, 654-663):** BEAN big + FULLY in frame (head to sneakers), the buddy chest-up (cute, smiling, waving, NOT scary), faces + "?"
  puff BELOW .34 under the three-line hook; the sun disc low screen-right, clear of faces / puff / letters / the watermark corner.
- **C1plinth (100-136):** both plinths whole, "DEAD ROCK" (two lines, each >= 6 %) crossed out + readable ON 121, the brick waking ON 128;
  BEAN + the buddy fully OUT of frame (never half-cropped). The brick at DIVE_SCR when the wipe starts (141).
- **C2munch (150-197):** both munchers whole (round, wide), the old wall's top bricks at their chest, the bites + crumbs readable; the builders
  small beyond, never cropped mid-face (keep them fully in or fully out).
- **C2build (215-245):** both builders + the new wall + the pallet; the carried brick at chest height; the lays readable.
- **C2site (263-367):** the whole site: both walls + all four workers + THE SUN WINDOW (sun ON 263; the swoops 296-314).
- **C3plan (367-440):** THE FLOODLIGHT in frame ON 367 (cause + effect), "RENOVATION PLAN" >= 6 %, the whole outline (filling 409-433), the
  chiefs (faces clear of the board's outline).
- **C3years (460-492):** "10 YEARS" >= 6 % ON 467, the builder chief cheering beside it.
- **C4duo (492-522):** BEAN + the buddy, the party hat + "30" badge (>= 6 %) ON 505, the sun disc.
- **C4meme (542-632):** BEAN's face big enough for THE MEME (the tear readable), the buddy's "10" (>= 6 %) ON 544, then the FOLLOW board
  (whole, >= 6 %) screen-left of BEAN's head above the buddy; the sun disc beside them (clear of faces, badges, the board, the watermark).

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, XFADE, shotAt, shotStart, inHook / inPlace / inPark /
  inBone (+ compat helpers), HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / k1 / wob / settleAt /
  popOut / lidEnv and the other kit helpers.
  - **blinkAt(t)** (BLINKS [46, 517, 598, 620]); **buddyBlinkAt** (BUDDY_BLINKS [30, 520, 610]); **crewBlinkAt** (CREW_BLINKS [186, 240, 282,
    330, 350]); **chiefBlinkAt** (CHIEF_BLINKS [395, 445, 482]).
  - **hookAt(id, t)** {confused, look, brow, deadpan, nod}; **buddyAt(id, t)** {wave, wag, hop, look, clap, clapPh, badge, badgeWag, poof};
    **puffAt** {on, bob}; **deadAt** {s1, s2, thunk}; **aliveAt** {glow, face, breath, spark}; **diveAt(f)** {on, grow, open, cover, x0, y0}
    (THE DIVE WIPE); **crewAt** {pop[4], hello, mug, stretch}; **munchAt(t)** {p (0..1 old bricks eaten, cumulative), n, bite, who, crumb}
    (MUNCH_BITES); **buildAt(t)** {p (0..1 new bricks laid, cumulative), n, lay, who, gleam} (BUILD_LAYS); **dayAt(t)** {ph, night, sunA,
    moonA}; **floodAt(id, t)** {on, counter, buzz}; **planAt(t)** (0..1) + **planBlockAt(t, i)** + **planGlowAt(t)** (PLAN_BLOCKS);
    **yearsAt(t)** (0..10 float); **chiefAt** {squint, present, look, cheer, hop}; **memeAt** {on, look, heart, wobble, tear, roll, nod,
    smile}; **endAt** {thirty, confetti, grin, sign, grin2, nod, poof, look, confused}.
  - Anchors (world): **beanSoles**, **buddySoles**, **puffPt()**, **platePt()**, **rockPt()**, **brickPt()**, **munchSoles(i)**,
    **buildSoles(i)**, **oldWallTop()**, **newWallTop()**, **oldBrickPt(k)**, **newBrickPt(k)**, **palletPt()**, **sunWinPt()**,
    **planPt()**, **yearsPt()**, **floodPt()**, **chiefSoles(who)**.
  - Every BEAN_* / BUDDY_* / PLANTER_* / PUFF_* / FOLLOW_* / TREE_C / *_PLINTH_C / PLINTH_* / ROCK_* / BRICK_C / BRICK_S / DEAD_PLATE_* /
    DIVE_SCR / PARK_SUN_* / BN_* / BRICK_W / BRICK_H / *_WALL_* / PALLET_* / CREW_* / MUNCH_* / BUILD_* / SUNWIN_* / WORK_LAMPS / PLAN_* /
    YEARS_* / XRAY_* / FLOOD_* / CHIEF_L / SITE_KEY_* / FLOOD_KEY_* constant. **BN_PAL**, camAt / camBase / dofAt / CAMS / RIDE / KICKS
    ([121, .0004], [367, .0005], [505, .0004]).
- **glyph.ts (lead):** see above. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets, PARKD, BONED, worldSun, rigAt. **sets_layout.ts (a):** PARKD, BONED, worldSun, duskAt, rigAt, inWatermarkOf,
  inWatermark (1 / 4), inWatermarkBone (2 / 3). **sets_park.ts / sets_bone.ts (a):** ParkShell, BoneShell.
- **looks.ts (a):** LOOKS (golden, site, dim, flood), LookDef, SunKey ("park" | "site" | "flood"), sunKeyOf, SUN_BEARING, SUN_EL, sunTravel.
  **lightfx.ts (a):** LightFx, fkAt, FK {haze, halo, rim, motes, beams, practicals, window, flood, night, pools}. **lightfx_place.ts (a):**
  ParkFx, BoneFx.
- **body.ts (b):** Body, **brickBodyAt** (the living brick + aliveAt), **windowBodyAt** (the sun window + dayAt), **floodBodyAt** (the lamp
  head + floodAt), **biteBrickAt(t)** (the brick being bitten), **layBrickAt(t)** (where the brick being set lands).
- **props.ts (b):** Props (the planter + park dressing; the pallet + site dressing). **ov_dive.tsx (b):** **DiveWipe** (wired by the lead in
  Bones.tsx under the hook).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "buddy" | "m0" | "m1" | "b0" | "b1" | "cm" | "cb"), safeTurn(A, dir, keepIndex),
  headAt(id, t, who), noseAt, eyesAt, mouthAt, handAt(id, t, side, who), headScr, **signAt** (FOLLOW in 4), **hatAt** / **badgeAt** (the
  party hat + "30" badge in 4). **cast_bn_chars.ts (c):** bnChars, bnCharHead, bnHandAt, BnWho.
- **fx.ts (c):** fxAt (the "?" puff + its pop, the alive sparkles, crumbs, gleams, pop ticks, confetti, the tear glint, the poof).

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR SKELETON / IS YOUNGER / THAN YOU" (hook, lead), "DEAD ROCK" (plinth plate, two lines "DEAD" / "ROCK", b), "RENOVATION PLAN" (board
header, b), the counter's digits "0" .. "10" + "YEARS" (b), "30" (BEAN's badge, c), "10" (the buddy's badge, c), "?" (puff, c), "FOLLOW"
(c), the captions (lead). No words on the bricks, the pallet, the hard hats, the bibs, the mugs, the clipboard (squiggles only), the poster,
the floor chalk (X marks only) or any park item.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 4 | the park at golden hour: low sun 281 / 6, warm rims, long shadows, blue shade, warm haze + motes; THE SUN DISC (C1hook low screen-right; C4meme beside them); == the hook (THE LOOP) |
| site | 2 | THE BONE SITE: warm honey key from the work lamps + THE SUN WINDOW, cream bounce off the bricks, honey-amber shade; old bricks GREY vs new WHITE; faces warm + readable |
| dim | 3 at 367 only (ramps out by 375) | THE PLAN CORNER before the lamp: a cool readable blue night; never black |
| flood | 3 from 367-375 | THE SITE FLOODLIGHT on: crisp warm-white key on the board + counter, soft cool-violet shade at the edges |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/bn_<name>/videos/bones/` (with videos/bridge and videos/common; entry
`src/sandboxes/bn_<name>/index.tsx`). Sandboxes: **bn_sets, bn_interior, bn_cast.** The merge base is **/home/user/lookmatch/bones_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_bn*` / `lightfx_bn*`, `body_bn*` / `props_bn*` / `ov_*`,
  `cast_bn*` / `fx_bn*`).
- Do NOT edit story.ts, world.ts, Bones.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/bones (the lead's), src/videos/{babymem,upside,stomach} or any other short (copy what you reuse INTO your sandbox),
  any other sandbox (**never src/sandboxes/bm_* or ud_***), or src/Root.tsx. **Never pkill chrome.**
- **Keep CPU use modest (three builders share the machine, babymem is rendering): few stills, scale 0.4, one render at a time.** Disk is
  tight (every bundle copies public/, ~1.3 GB): delete your stills + any `remotion-webpack-bundle-*` YOU created (point REMOTION_TMP at your
  own dir; NOTE: with TMPDIR=/home/user/remotion-tmp the bundle lands in /home/user/remotion-tmp itself: note its name from the creation time
  and delete only that one; never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bn_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_bone** (placeholders), sets_ph, sets_kit, ... + new sets_bn*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_bn*) |
| b INTERIOR / PROPS + overlays | bn_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_bn* / props_bn*), `ov_*.tsx` (**ov_dive.tsx**) |
| c CAST + FX | bn_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_bn_chars** (placeholder) + new cast_bn*), `fx.ts`, `fx_*.ts` (+ new fx_bn*) |
| lead | (src/videos/bones) | `story.ts`, `world.ts`, `Bones.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| park ground, grass, the shade tree (TREE_C), far trees, hills, little far town, sky, clouds, a drifting leaf | a | sets_park |
| bone site shell: walls, the honeycomb VAULT, arches, the plank floor + chalk X marks, THE SUN WINDOW's opening + chunky round frame, the WORK LAMP fixtures (cages on short brackets), the calm wall patch of THE PLAN CORNER | a | sets_bone |
| all light: sun halo, haze, motes, rims, the living brick's bloom, the sun window's day / night glow, the work lamps' blooms, brick-dust motes, THE FLOODLIGHT's bloom + pool, the counter's backlight glow, the poster's blue glow | a | lightfx |
| THE PLANTER (sandstone box + soil + flowers + leaves) | b | props (the buddy stands behind it) |
| park dressing (daisies, clover, a far bench: nothing near anyone) | b | props |
| THE EXHIBIT: both plinths, THE DEAD ROCK (thunk), THE "DEAD ROCK" PLATE + its red marker X (deadAt), THE LIVING BONE BRICK (+ its glow emissive, breath, tiny face) | b | body (brickBodyAt) |
| THE OLD WALL + its bricks being bitten (notch + shrink) | b | body (munchAt, oldBrickPt) |
| THE NEW WALL + every brick from its lay frame on | b | body (buildAt, newBrickPt) |
| THE SUN WINDOW's sky disc + sun + moon + stars | b | body (dayAt; windowBodyAt) |
| the PALLET + its brick stack, box trestles + planks, a mortar bucket, a spare hard hat, the coffee flask + mug stack on a crate, a little brick cart | b | props |
| THE RENOVATION PLAN board + legs + "RENOVATION PLAN" header + the outline blocks + glow | b | body (planAt / planBlockAt / planGlowAt) |
| THE YEARS COUNTER + flip digits + "YEARS" strip + its backlit face | b | body (yearsAt, floodAt.counter) |
| THE X-RAY POSTER | b | body |
| THE SITE FLOODLIGHT (head + lens emissive + box stand) | b | body (floodAt; floodBodyAt); its bloom is a's |
| THE DIVE WIPE overlay | b | ov_dive.tsx (diveAt) |
| BEAN (+ hoodie, jeans, sneakers, grey tuft) + the PARTY HAT + the "30" BADGE + THE MEME's tear + the FOLLOW sign + pole | c | cast (endAt / memeAt; signAt, hatAt, badgeAt) |
| THE BONE BUDDY (+ shirt) + its "10" BADGE | c | cast_bn_chars (buddyAt) |
| THE MUNCHERS (+ bibs, chef hats, forks, coffee mugs), THE BUILDERS (+ hard hats, vests, trowels, coffee mugs, the CARRIED brick until its lay frame) | c | cast_bn_chars (crewAt, munchAt, buildAt; biteBrickAt / layBrickAt / palletPt) |
| THE CHIEFS (+ the muncher chief's tall chef hat + big fork, the builder chief's hard hat + clipboard) | c | cast_bn_chars (chiefAt) |
| the "?" puff + pop, alive sparkles, crumbs, gleams, pop ticks, confetti, the tear glint, the poof | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox bn_sets)
The sets_park / sets_bone / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE PARK:** a warm cartoon park at golden hour: soft rolling lawn, the big round tree screen-left behind BEAN + the buddy, far trees +
  hills + a little town, THE SUN DISC low at bearing 281 (framable in C1hook screen-right and C4meme), a few soft clouds; a calm patch of lawn
  + plain far hills behind THE EXHIBIT (C1plinth). Calm sky behind the hook band.
- **THE BONE SITE:** a cosy honeycomb bone-brick vault (CLOSED room), warm + cute, never anatomical; THE SUN WINDOW high in the back wall,
  work lamps; THE PLAN CORNER's calm wall on the left. Leave the walls / pallet / crew / board / counter / poster / floodlight spots clear.
- **Lightfx:** park halo + haze + motes + rims + the brick's bloom; the sun window's glow (day / night, held >= 4 frames per state), work
  lamps, motes; THE FLOODLIGHT's clunk-on bloom + soft pool (matching floodAt + LOOK_RAMPS 367-375). Never a veil over a face or a label.
  Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox bn_interior)
The body.ts / props.ts / ov_dive.tsx headers are the spec. The gag machines are yours: THE EXHIBIT (plinths, the dead rock + "DEAD ROCK" + the
red X, the living brick), the two walls of bricks (bites + lays), the sun window's sky, THE RENOVATION PLAN (the outline blocks), THE YEARS
COUNTER, the poster, THE FLOODLIGHT; THE PLANTER, the pallet + site dressing; THE DIVE WIPE. Bricks: ONE design (a rounded cream block with
round honey pores, chunky ink): the living brick, the new bricks, the vault (a's: match it) and the wipe's hex cells all read as the same
material; the OLD bricks are the same shape, dull grey with speckles.

### c. CAST + FX (sandbox bn_cast)
The cast.ts / cast_bn_chars.ts / fx.ts headers are the spec.
- **BEAN** (long-sleeved teal hoodie, navy jeans, white sneakers, a tiny grey tuft) WITH CARTOON LIDS (blinkAt): confused look at the buddy
  + brows + deadpan nod (shot 1); the party hat + "30" badge, the grin, the glance at the buddy, THE MEME (hand on heart, chin wobble, ONE
  tear, nod), FOLLOW (right fist, board screen-left above the buddy, ONE piece), grin + nod, the POOF, back to the confused look = THE LOOP.
  **Rebuild the rough standing card.**
- **THE BONE BUDDY** (see THE BONE RULE) behind its planter: wave (loop-safe), hop, clap, the "10" badge, the poof.
- **THE CREW** (two munchers, two builders: round + wide) + **THE CHIEFS**: pops, hello, bites, lays (the carried brick hands over to body on
  the lay frame), mugs, stretch, present, cheer.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .34, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame AND his face + the buddy's face + the puff below .34; the sun disc low screen-right clear of everything.
- **The glide 78-100:** BEAN + the buddy leave the frame cleanly (no half-cropped face on a hold); C1plinth: "DEAD ROCK" lines >= 6 %.
- **The push 136-150:** the brick at DIVE_SCR at 141 (the wipe's start).
- **C2munch / C2build:** the far pair never half-cropped on a hold; C2site: all four + the window.
- **C3plan:** the floodlight + board + counter edge in one frame ON 367; C3years: "10 YEARS" >= 6 %.
- **C4meme:** BEAN's face big enough for the tear AND the FOLLOW board + the buddy's face whole (the board sits above the buddy).
- **The loop glide 632-654** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/bones-short/audio/mix.wav, muxed by out/runbones.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/upside-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/bones-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones /
  noise only), no OS / app notification sound, no recognisable melody of any real song, jingle, ad, cartoon, film score or Halloween /
  "skeleton dance" tune**. ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 663, DUR 22.1 s, N = 1060800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1060800` and `abs(DUR - 663/30) < 1e-6`
  - **CUTS = [0, 150, 367, 492, 663]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / buddyAt / puffAt / deadAt / aliveAt /
    diveAt / crewAt / MUNCH_BITES / munchAt / BUILD_LAYS / buildAt / dayAt / floodAt / PLAN_BLOCKS / planAt / yearsAt / chiefAt / memeAt /
    endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (21.09 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The breath is already in it
  ("day." ends ~317, "Now" 367).

**Output and checks:**
- Write **mix.wav: exactly 1060800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1060800).

**THE SCORE: a playful ORIGINAL bouncy XYLOPHONE / MARIMBA "bone-rattle" score in a MAJOR key** at **86.88 BPM** (story BPM; BEAT_P 20.719
frames; **exactly 32 beats per 663-frame loop: beat b at b x 33150 samples**, so the loop is sample-exact; frame 0 = a downbeat).
Instruments: xylophone (lead, dry wooden "bone-rattle" mallets), warm marimba (chords + bass), a plucky upright-style bass, light woodblock +
temple-block clicks, shaker, a little glockenspiel sparkle; an ORIGINAL cheeky "rattle" motif (a bouncy up-down mallet figure with a little
xylophone glissando "rattle" on its turnaround).
- **Shot 1 (0-150):** the xylophone motif, light and cheeky (the buddy's waves); a mallet "tick-tick" question figure on the "?"; a stop-time
  beat on "Seriously" 63; THE EXHIBIT 100-136: a playful "museum" hush (soft marimba chord) under the stone thunk + the brick's wake-up
  sparkle; the dive 136-158: a rising wooden glissando sucked into the wipe.
- **Shot 2 (150-367): THE BONE SITE: the motif fuller** (xylophone + marimba + bass + woodblock) at the same tempo, a cheerful working
  rhythm; the bites + lays land ON their frames (they sit on the beat grid); "All day" 263 a bright sunny glock figure; "Every day" 296-314
  two quick swooping glissandi (day / night); THE BREATH 317-367 thins to marimba + soft shaker, a sleepy little descending figure into
  night.
- **Shot 3 from 367: turns into a BUSY CONSTRUCTION-PERCUSSION GROOVE** (still major, same BPM): the floodlight clunk is the downbeat; a
  driving groove of synth "hammer" taps (pitched metal-free wooden knocks), ratchet clicks, a synthesized "drill" buzz kept short + musical
  (never harsh), marimba ostinato + bass; the plan fill 409-433 rides it with a rising tick sequence; the counter roll 450-465 builds to a
  bell + stop-hit ON "ten years" 467.
- **Shot 4 (492-663):** back to the bouncy xylophone motif in the park, fuller + celebratory ("thirty" party horn), THE MEME 546-576: the band
  drops to a warm sustained marimba / glock chord swell ("aww"), then FOLLOW 577 kicks the motif back in; 640-662 builds into frame 0's
  downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit, peak in the first 40 ms: a tight low thump +
a cartoon "bone-rattle" sting (a quick xylophone stab + a dry wooden rattle flourish). It is ALSO the loop landing: 640-662 builds into it.

**THE AMBIENCE (stem_amb):** THE PARK (1, 4): golden-hour park: soft breeze, leaves rustling (filtered noise), synthesized tone-based BIRD
chirps (never a sample), loop-safe at 0 / 663. THE BONE SITE (2): a cosy small-room tone + soft far construction "tock"s on the off-beats
(quiet), a faint warm lamp hum; night (330-367): a few synthesized crickets (tone-based). THE PLAN CORNER (3): a quiet night room tone + the
floodlight's soft electrical hum (from 367).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- your skeleton is younger than you, seriously
- bones aren't dead rock, tiny cells are munching old bone and building new bone, all day, every day
- now the weird part, they replace your whole skeleton about every ten years, so if you're thirty, your bones are basically ten, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (150 is covered by the dive whoosh; 367 is the floodlight clunk;
492 is a hard stop after the counter bell tail). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-62** | **THE HIT on frame 0** + park birds + breeze + the xylophone motif; the buddy's wave (a cheeky two-note mallet "hi-hi" on 2 and 14); "younger" 25: the buddy's hop (a springy wooden "boing" made of a pitched woodblock + a tiny xylo gliss); "you" 39 (a mallet punch with the hook pulse) |
| **63-99** | **"Seriously." 63: a deadpan stop-time beat + one dry woodblock tap on the nod**; the "?" puff pops 64-70 (a soft "pip"); the glide 78-100 (a soft airy whoosh) |
| **100-140** | THE EXHIBIT: a soft "museum" marimba hush; **the red marker X 113-119: two quick squeaky marker strokes (synth: filtered noise with a pitch sweep, NOT a real marker recording), one per stroke (113, 116)**; **"dead rock" 121: a heavy STONE THUNK (a low dull knock + a short gravelly noise tail) + a small camera kick**; **"rock" 128: the brick wakes up: a warm rising "bloop" + a 3-note glock sparkle 130-140** |
| **136-160** | the push 136-150 (an accelerating airy whoosh + a rising wooden gliss); **THE DIVE WIPE 141-151: a warm honeycomb "whoomp" swell + a soft woody "pop" at full cover**; HARD CUT 150 under it; the cells open 151-158 (a reverse shimmer of little wooden clicks) |
| **150-175** | THE BONE SITE: the site ambience starts; **"Tiny cells" 151-167: four springy "pop" blips as the crew pop up (151, 154, 157, 160), a cheery xylophone "hello" twinkle 156-170** |
| **176-214** | **"munching old bone": TINY NIBBLE CRUNCH SFX on each bite (177, 183, 189, 195, 201: a short crisp "crnch" of filtered noise bursts + a tiny pitched wooden tick, cute, never gross) + a soft crumb sparkle tinkle after each**; the glide 197-215 (soft whoosh) |
| **215-262** | **"building new bone": on each lay (219, 226, 233, 240) a BRICK CLINK (a hollow ceramic "tok") + a short TROWEL SCRAPE (a band-passed noise swipe) + a gleam tinkle**; the glide 245-263 (soft whoosh) |
| **263-316** | **"All day" 263: a bright sunny glock figure**; the work rhythm (bites 270 / 290 / 310 crunches, lays 280 / 300 clinks, soft and on the grid); **"Every day" 296-314: two DAY / NIGHT SWOOSHES (a rising + falling airy swoosh per cycle: 296-305, 305-314) with a tiny high "ting" for each sun and a soft low "hoo" tone for each moon**; mugs clink 290-300 (a tiny china "tink") |
| **317-366** | THE BREATH: the music thins to marimba + shaker, a sleepy descending figure; bites 330 / 350 + lays 320 / 340 / 360 (quieter); the crew's stretch 330-346 (a little rising "mm-hm" slide-whistle-style synth, NOT a voice); night crickets from ~330 |
| **367-402** | HARD CUT: **"Now" 367: THE FLOODLIGHT CLUNK ON (a chunky heavy switch "KA-CHUNK" + an electrical buzz swell + a bright "fwump" of light) + a small camera kick -> the CONSTRUCTION-PERCUSSION GROOVE enters on it**; the counter's backlight blinks on 367-371 (two soft relay clicks); the chiefs squint (a tiny squeak) |
| **403-449** | "They replace": the chiefs present (a proud marimba flourish 405); **THE BLOCK FILL 409-433: a rising TICK sequence, one bright wooden "tick" per block (409, 412, ... 430), each a step higher (8 steps up a major scale), the last (430-433) landing on a satisfying "ding-dong" chime**; the plan's glow 434-446 (a soft shimmer) |
| **450-491** | the glide 440-460 (soft whoosh); **THE COUNTER ROLL 450-465: a fast mechanical flip-digit ratchet (accelerating then easing clicks, one per digit) + a rising sweep, landing ON 465-467 with a BRIGHT BELL ("ten years" 467) + a stop-hit**; the chiefs' cheer 466-491 (a happy xylophone run + two woodblock taps on the hop) |
| **492-545** | HARD CUT: the park (birds + breeze) + the bouncy xylophone motif back; **"thirty" 505: a PARTY HORN (a synthesized kazoo-free "blowout" buzz: a short bright pitched sawtooth honk with a little pitch bend, NOT a recording) + a confetti pop (a soft "pff" + tiny paper-flutter noise) + a small camera kick**; the buddy's claps 506-520 (soft mallet claps on the beat); the glance 529 (a curious two-note figure); **the "10" badge 538-544: a bright "ta-da" glock pop settled ON 544** |
| **546-576** | **THE MEME "THE PROUD PARENT TEAR": the band drops to a warm sustained marimba + glock chord swell ("aww"), the hand on heart 547 (a soft low heartbeat-free "thump" pad), the tear 552-568 (a single tiny high glassy "plink" as it wells + a soft descending glock glint as it rolls), the proud nod 562-574 (one soft woodblock)**; **576: a cute STING (a quick xylophone "bone-rattle" flourish) into FOLLOW** |
| **577-625** | **"follow" 577: the FOLLOW sign "bloop" + a bright proud sting**; the motif back in full; grin + nod 592-608 (two woodblock taps); the buddy's badge wiggle 590-612 (a tiny rattle); blinks silent |
| **626-662** | **the POOF 626-634 (three soft "pff" puffs: sign, hat, badge)**; the glide back 632-654 (soft whoosh); the "?" puff returns 648-656 (a soft "bloop"); the buddy's wave resumes 640-650 (the "hi-hi" mallet figure) + **BUILD INTO frame 0's HIT (640-662: a short wooden riser) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (150 under the dive wipe,
  367, 492).
- **No black frames:** THE PLAN CORNER's night is a readable blue; the dive wipe is warm honeycomb, never a dead frame.
- **THE BREATH (317-367):** THE BONE SITE keeps moving (the crew sips + works, the window slides to night, the stretch, blinks).
- **THE LOOP 662 -> 0:** every module draws as a function of the global frame (hookAt / endAt / buddyAt / blinkAt / puffAt). Frame 662 + 1
  == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 82.875 frames; 32 beats of BEAT_P 20.719).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / badge /
  glyph / counter textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bn.json 2>&1 | grep "sandboxes/bn_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && mkdir -p /home/user/remotion-tmp/bn_<name> && REMOTION_TMP=/home/user/remotion-tmp/bn_<name> TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bn_<name>/index.tsx COMP=BonesShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/bones/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noOverlays` hides the dive wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dir YOU created (see Sandboxes). Never delete anything else in
    /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + exhibit: 0, 1, 25, 39, 55, 63, 70, 78, 90, 100, 113, 116, 119, 121, 128, 133, 140, 141, 145, 149
  - bone site: 150, 152, 155, 158, 161, 170, 176, 177, 183, 189, 196, 201, 206, 215, 217, 219, 226, 232, 240, 250, 263, 271, 280, 296, 300,
    305, 310, 314, 330, 340, 350, 366
  - plan corner: 367, 369, 373, 375, 390, 403, 409, 415, 421, 427, 430, 433, 436, 446, 450, 455, 460, 465, 467, 474, 485, 491
  - park peak + follow + loop: 492, 500, 505, 510, 520, 529, 536, 542, 544, 548, 552, 556, 562, 568, 574, 577, 580, 583, 590, 600, 614, 626,
    630, 634, 640, 648, 654, 656, 660, 662 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
