# "Stomach Eats Itself" (YOUR STOMACH EATS ITSELF: your stomach is full of acid strong enough to digest meat, like the meat you're made of. A thick layer of SLIME shields it. THE TWIST: it DOES eat itself, a little every day, so your stomach REBUILDS its whole lining every few days): build brief (shared by all agents)

Comp **StomachShort** (src/videos/stomach, Stomach.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 687
frames = 22.9 s**, mix **exactly 1099200 samples @ 48 kHz**. Voice /home/user/stomach-short/voice/{voice.wav, words.json} (21.88 s, 56
words, the 0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/stomach-short/stomach_eats_itself_2k.mp4 via
**out/runstomach.sh** (chunks out/chunks_stomach, seams on the cuts 0 / 18 / 187 / 491 / 595 / 687; 18 sits under THE CLOUD WIPE's full
cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Right Ear" (RIGHTEAR_BRIEF.md) + "Blink Blackout": the same kit, pipeline, sandboxes and rules.
**Other agents are working on other shorts: never touch src/videos/rightear, src/sandboxes/re_* (or any other short / sandbox), and never
pkill chrome.**

## THE CHANNEL UPDATE (thirteenth use, after "Right Ear")
1. **HOOK TEXT (lead-owned, DONE, wired in Stomach.tsx exactly like rightear): "YOUR / STOMACH / EATS ITSELF"** ("ITSELF" yellow), THREE
   lines (the brief's first choice "YOUR / STOMACH EATS / ITSELF" is too wide: "STOMACH EATS" is 12 characters, > 0.92 x 1080 at 140 px, so
   the planned fallback is used), `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), a pulse
   at 20 (HOOK_PULSE), gone by **HOOK_OUT 70**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-70**: BEAN's face, the burger, the "whoa" palm and THE THOUGHT BUBBLE (incl. the mini Tummy) below
   **HOOK_CLEAR_Y .37** in C1hook; in shot 2 (18-70) the gauge, "ACID", Tummy's face and the hatch / burger drop also below .37 in C2pool. No
   face, sun or label behind the letters. Captions are off 0-18 (CAP_OFF; they start at the cut into THE STOMACH).
2. **LENGTH 22.9 s**, 5 shots, 4 hard cuts (18 under the cloud wipe, 187, 491, 595), a gag on every key word. The pause (288-332) is the only
   breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN; **the "WHOA" PALM** (BEAN's right hand open beside his SHOULDER, fingers together + up, palm to the lens: the
  horror); GRIP (BEAN's BURGER at chest height, the FOLLOW pole at CHEST height, the crew's SHORT slime ROLLERS at chest height, the
  trowels at chest height, Tummy's LAST TILE at chest height); PRESENT (a flat open palm at chest height: Tummy presenting the pool); CHEER
  (open palms up at shoulder height); REST. Nothing else.
- **THE BELLY RULE (this short's special risk): nobody touches, rubs, pats or points at a belly, ever.** The stomach is NEVER shown as a
  body part: it is a separate cosy FACTORY PLACE reached through BEAN's THOUGHT BUBBLE (the cloud wipe), and its mascot is **TUMMY**, a pink
  bean in a yellow hard hat + hi-vis vest. No organs, no anatomy, no cross-sections, no X-ray, no goo.
- **Acid = a glowing LIME POOL with ROUND bubbles. Slime = a smooth GLOSSY blue-green COAT rolled onto pink wall tiles with SHORT rollers at
  chest height.** Never strings, drips, goo, tubes or worms. **The meat is a BURGER** (bun, patty, cheese, lettuce), nothing else.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's hoodie cuffs, the crew's long shirt sleeves, Tummy's short pink sleeves under the vest). **No
    bare sleeve TUBES, no long tan arm curves, no blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm).
    Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    The burger travels chest -> mouth FROM BELOW -> chest; never near his belly.
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** the FOLLOW pole, the roller handles, the trowel grips at
    chest height; the gauge stands on a sturdy pedestal with the dial at chest height; no levers, no hoses, no pipes, no cables anywhere; no
    hot dogs, sausages, bananas, baguettes or bottles at the picnic.
  - **No tube-, worm-, cable-, ribbon-like fx.** The chomper bubbles are round; crumbs are round; the splash is a round blob + round
    droplets; the cloud wipe is round lobes.
  - **No tongue anywhere** (and no pink lower-mouth fill that reads as one: open mouths are a dark plum shape). **No nose-picking.**
- **NO alcohol or drinks that read as alcohol** (the picnic jug is pale-yellow lemonade with lemon slices).
- **Eyes stay CUTE CARTOON EYES** (never bloodshot, veiny, pin-pupil or realistic; simple cartoon lids with a few lashes; never half-lidded:
  BEAN's horror = round eyes WIDE open; the meme's eyes = round + open + level).
- **NEVER stage a character directly behind another's hips** (the crew walk in a line along the walkway, spaced; Tummy beside them, never
  behind; monitor-BEAN is on a screen).
- **Arms never cross faces.** The whoa palm beside the shoulder; the burger at chest height (to the mouth only from below, 658-674); FOLLOW
  screen-left beside his head; the rollers + trowels below the chins.
- **Faces are never cropped** (every camera, every glide).
- Generic people only. No logos, brands, real people, real fast-food packaging or real app / platform UI. Spelling exactly as in the text list
  below.

## THE FACT (everyone must understand it)
1. **Gastric juice is hydrochloric acid (pH ~1.5-3.5) + pepsin, strong enough to digest meat (protein), the same stuff you're made of**
   (Guyton & Hall; Schubert 2014).
2. **A thick mucus-bicarbonate layer ("slime") shields the lining from the acid** (Allen & Flemström 2005).
3. **THE TWIST:** it still loses: the surface cells are worn away every day and the stomach REBUILDS its lining every few days (~3-5 days)
   (Karam 1999; standard histology).

How we show it:
- **THE PICNIC (shots 1 + 5 = THE LOOP):** a golden-hour park picnic, THE SUN DISC low behind trees. Frame 0: BEAN big + fully in frame beside
  the blanket, a BURGER (one bite out) in his left hand at chest height, cheeks full mid-chew, EYES WIDE IN HORROR, his right hand a "whoa"
  palm beside his shoulder; above him screen-right a THOUGHT BUBBLE with a tiny TUMMY lounging in a bubbling lime acid pool, WINKING. The camera
  pushes into the bubble (4-18), the bubble swells into THE CLOUD WIPE (9-16), HARD CUT 18 under full cover, the cloud BURSTS open 20-27 ->
- **THE STOMACH (shots 2-4):** a cosy pink FACTORY room: a big lime ACID POOL in a rounded basin ("STOMACH" plate on its rim), a walkway behind
  it along THE LINING WALL (a band of pink tiles), a brass ACID GAUGE, a ceiling HATCH, a retro MONITOR on a cart, THE BIG CEILING LAMP, a "!"
  warning gauge, a tear-off CALENDAR, a big two-sided PLATE on the wall.
  - **Shot 2:** Tummy presents the pool; **"acid" 30: the gauge needle settles in the red, "ACID" glows**. The hatch opens, a BURGER drops in
    (60-68), SPLASH ON 68, **"digest" 72-84: it FIZZES away, gone ON 84**, Tummy cheers. Glide to Tummy + the monitor showing BEAN munching his
    burger at the picnic: **"meat you're made of" 142-157:** Tummy slowly looks at the monitor, suspicious; BEAN gasps and hides his burger arm
    behind his back.
  - **Shot 3 (THE LINING WALL):** "why doesn't it eat itself?" Tummy shrugs, a big "?" (settled ON 208-213). **"slime" 273:** two crew beans
    roll a glossy blue-green coat onto the tiles (250-270), "SLIME SHIELD" plate settled ON 273, a gleam sweeps across. THE PAUSE: an acid blob
    splashes the coat and BOINGS off (296), the crew leave. **"Now" 332: THE BIG LAMP FLICKERS AMBER + the "!" gauge SPINS** (the turn's visible
    cause). **"does eat itself" 384-395:** little lime CHOMPER bubbles nibble three tiles (bites ON 384, 391, 395). **"a little every day"
    434-454:** tiles crack + crumble (434-452), the calendar flips ON 446 + 454.
  - **Shot 4 (THE REBUILD):** the wall worn + patchy; **"rebuilds" 512:** a TIME-LAPSE: the crew zip about, fresh shiny tiles bounce in
    diagonally 512-542, the calendar flips fast; **"lining" 538: the new coat GLEAMS**, the lamp back to white 540-548; the big plate flips
    to **"EVERY 3–5 DAYS" settled ON "every" 549**, calendar flips ON 549, 556, 562; Tummy presses the LAST TILE in ON 562, grins - and a
    chomper takes a bite of a fresh tile ON 576: **THE MEME "THE DEAD-INSIDE DEFLATE" 576-594**. HARD CUT ->
- **THE PICNIC again (shot 5):** the thought bubble POPS (595-600), BEAN gulps, relieved; **FOLLOW 595-601** in his right fist; proud grin +
  nod; he eyes the burger; POOF 650-658; he takes a BITE ON 666; horror 676-684 + the whoa palm + the bubble returns, the mini Tummy winks
  681-686 = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Your stomach is full of acid. Strong enough to digest meat. Like... the meat you're made of."), ONE
   explanation ("So why doesn't it eat itself? A thick layer of slime."), ONE twist ("Now the weird part. It does eat itself. A little, every
   day."), the peak ("So your stomach rebuilds its whole lining every few days."), follow.
2. **CAMERA:** 4 hard cuts (18, 187, 491, 595) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **acid 30, digest meat 72-84, meat you're made of 142-157, eat itself 208-213, slime 273, Now 332, does eat itself 384-395, a little
     every day 434-454, rebuilds 512, lining 538, every few days 549-564, follow 595.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass: C1hook STILL 0-4 -> the PUSH (RIDE) 4-18
     into the thought bubble (C1in, under the cloud wipe); C2pool -> C2tummy 96-114; C3wall -> C3tiles 350-372; C4crew -> the meme PUSH-IN
     574-592 (C4meme); C5follow -> C1hook 650-672.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Picnic "golden" (1 + 5 = THE LOOP):** the LOW sun from the back-right (PARK_SUN_BEARING 282 / EL 6): warm rims on BEAN, long shadows
     across the grass toward camera-left, blue shade, warm haze + motes. **THE SUN DISC in frame in at least one camera** (cam pass:
     C5follow; never in the watermark corner, behind the hook letters, a face, the FOLLOW board or the thought bubble).
   - **THE STOMACH "factory" (2, 3 to 332, 4 from 548):** warm white key from THE BIG CEILING LAMP (STOMACH_KEY 95 / 52), the lime pool's
     glow from below (soft green bounce on faces near it, never a green face), soft pink walls, warm bulbs on the plates. Closed room.
     **No hard shaft lines, no lasers.**
   - **"warning" (THE TURN 332-340, back to factory 540-548, warning again 577-583) with a VISIBLE cause:** THE BIG LAMP flickers (one soft
     dip at 335, never a strobe) and turns AMBER, the "!" gauge spins; amber floods the room, the pool glows a little more. Cause + effect in
     ONE frame (C3wall ON 332).
4. **FACES:** one feeling per line. **THE MEME only at the peak (491-594; it plays 576-594): "THE DEAD-INSIDE DEFLATE"** (memeAt): Tummy has
   just pressed the last tile in and grins; a chomper bites a FRESH tile ON 576; his grin drops to a FLAT-LINE mouth (577-580), he turns
   slowly to the LENS (578-584), and DEFLATES: a slow ~6 % squash + sinking shoulders (580-594) while his hard hat slides slowly askew; one eye
   outline twitches for 2 frames ON 588. Eyes round + open + level, normal pupils. NEW vs earlier shorts: NOT the eyebrow wiggle (rightear),
   NOT a smug chew, NOT a side-eye, NOT the staring contest / suspicious squint (blink), NOT the "buffering" stare (no spinning icon, no frozen
   pose: the deflate + the sliding hat are the joke), NOT a wink.

## Lessons (binding; RIGHTEAR + BLINK + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the whoa palm (0-18, 676-687), the burger hold + bite (0-18, 595-687,
  esp. 658-674), Tummy's present / cheer / shrug / trowel / last tile (18-594), the crew's rollers (230-325) + trowels (491-594),
  monitor-BEAN's arm hide (147-157), FOLLOW in the right fist (595-658), the poof (650-658).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the "?", the "SLIME SHIELD" plate (settleAt), the chompers, the fresh tiles, the last
  tile in Tummy's hand, FOLLOW, the thought bubble's return). The POOF shrinks the WHOLE sign + pole uniformly. The lamp eases amber (one soft
  dip). The last tile changes from cast (held) to body (in its slot) on ONE frame (562) at ONE spot (drawn once).
- **Plates appear only after the camera LANDS** (BLINK lesson: a plate visible during a glide reads as an error): "SLIME SHIELD" pops 268-273
  on a still C3wall; "EVERY 3–5 DAYS" flips 541-548 on a still C4crew.
- **Hands sit ON their contact points:** the burger (cast `burgerPt`), the FOLLOW pole (cast `signAt`), the rollers on the wall (story
  `crewAt.roller`), the last tile (story `tilePt(LAST_TILE)`). The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "ACID" 30 (C2pool), "STOMACH" rim plate (C2pool), "SLIME SHIELD" 273 (C3wall), "!" on the gauge 332 (C3wall),
  calendar numerals 446 / 454 (C3tiles), "EVERY 3–5 DAYS" 549 (C4crew), FOLLOW 595+ (C5follow), the "?" 208 (C3wall). No partial words on
  holds; no label cut by a frame edge (BLINK lesson: the FOLLOW board >= 6 % and never cropped).
- **Signs have poles** (FOLLOW; the stomach's hazard pictogram on a post); **a pole never slants across a head.** Wall plates hang on visible
  brackets.
- **Poof / pop circles are FILLED** (glyph drawPoof fills at 0.92: never ring outlines that read as holes).
- **No far bird "V" or speck lined up on a head or hair** (picnic sky).
- **Frame 0 is a scroll-stopper.** BEAN big, FULLY in frame, face below the hook, horror eyes, the burger mid-bite, the whoa palm, the thought
  bubble with the winking mini Tummy. Motion from frame 1 (the chew, the bubble bob, the push-in from 4, motes).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for picnic shots 1/5,
  `inWatermarkStomach` for 2/3/4). No sun, glint, label, lamp, gauge or prop there.
- **Lighting rules:** no hard light-shaft or laser lines; no floating box sets (the picnic reaches far hills + a town under the sky; THE
  STOMACH is a closed room); every set has a VISIBLE light source (the sun disc; THE BIG LAMP + the lime pool's glow + the plate bulbs).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, the pool's bubbles (acidBubble), motes, the chew bob, the lamp's gentle sway, plate bulbs,
  Tummy's blinks (TUMMY_BLINKS), the crew's walk cycle.
- **THE LOOP is seamless (686 -> 0).** 687 = 8 x 85.875 EXACTLY (CYC_P 85.875; BEAT_P 21.469 = 83.84 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 687. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/stomach/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `of2` 157, `of3` 269, `meat2` 142, `the2` 337, `it2` 379, `eat2` 391, `itself2` 395, `a2` 429, `so2` 491, `your2` 496,
  `stomach2` 501, `every2` 549, `weird2` 618. "facts." ends at frame 647.
- **Timeline + contracts: src/videos/stomach/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, THE BELLY RULE, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points,
  SM_PAL (RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS / RIDE / KICKS / dofAt.
- **world.ts / Stomach.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (the cloud wipe) switch
  overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawBubble`, `drawTicks`, `cloudPts` / `cloudPath`, `drawThought`,
  `drawQuestion`, `biteOut`, `drawBurger`, `drawCalPage`, `drawDial`, `drawChomper`, `drawSweat`, `drawSpeedLines`, `drawPoof`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no lids, no burger, no FOLLOW board yet); Tummy, the crew and monitor-BEAN are labelled placeholder beans; sets / body /
  props draw grey boxes + labels; fx draws rough glyphs; ov_cloud draws a rough working wipe. The first-pass cameras are rough: frame against
  the CONTRACT points.
- **References (READ-ONLY):** the rightear FINAL modules (src/videos/rightear: sets, lightfx_place (golden hour), body, props, cast +
  cast_re_*, fx) and the blink / chills / stare FINAL modules are the closest finished models. Copy what you reuse INTO your sandbox under
  your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PARK (golden hour) | (0,0,0) | 1, 5 | grass; **BEAN** BEAN_L (0,0,.1) yaw .12, head ~BEAN_HEAD (0,1.32,.12); **BLANKET** BLANKET_C (.95,0,-1.1) 1.7 x 1.3; **BASKET** BASKET_C (1.35,0,-1.35); **TREE** TREE_C (-2.6,0,-2.6); **THOUGHT BUBBLE** THOUGHT_C (.56,1.36,.25) r THOUGHT_R .24, on screen THOUGHT_SCR (.72,.47) (C1hook; the cloud wipe starts there); sun PARK_SUN 282 / 6 |
| STOMACH | (1000,0,0) | 2, 3, 4 | x SM_X0 -4.2..SM_X1 4.2, z SM_BACK_Z -3.4..SM_FRONT_Z 8, ceiling SM_CEIL 4.4; **POOL** POOL_C (0,0,-1.15) 4.6 x 2.1, RIM_H .5, RIM_T .22, ACID_Y .4, "STOMACH" RIM_PLATE_C (front rim) 2.0 x .36; **WALKWAY** WALK_Z0..WALK_Z1, characters at WALK_Z; **TILE BAND** 9 x 6 tiles of TILE_S .3 from TILE_X0 -1.35 / TILE_Y0 .9 at TILE_Z; **BIG PLATE** BIG_PLATE_C (-.05,3.08) 1.5 x .4; **"!" GAUGE** WARN_C (-1.15,3.1) r .24; **CALENDAR** CAL_C (1.72,2.62) .5 x .62; **ACID GAUGE** GAUGE_C (-1.1,1.45,.6) r .34 + "ACID" ACID_PLATE_C (-1.1,.95,.64) .84 x .36; **MONITOR** MON_CART / MON_C (1.9,1.62,.35) .8 x .56 yaw -.5; **LAMP** LAMP_C (.35,3.72,-1.3); **HATCH** HATCH_C (-.55,ceil,-1.35) d .62; **TUMMY** TUMMY_POOL (1.05,0,.55) (shot 2) / TUMMY_WALK (1.75,0,WALK_Z) (3, 4), TUMMY_SC 1; **CREW** CREW_SC .92; BURGER_SPLASH, SPLASH_FROM; key STOMACH_KEY 95 / 52 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-18 | park / golden | **C1hook STILL 0-4** -> the PUSH 4-18 (RIDE) -> C1in | THE HOOK: frame 0 = horror mid-chew, the burger (one bite) at chest height, the whoa palm, the thought bubble + winking mini Tummy; the push into the bubble; **THE CLOUD WIPE grows 9-16**, full cover 16-20, **HARD CUT 18 under it** |
| 2 | 18-187 | stomach / factory | **C2pool STILL 18-96** -> glide 96-114 -> **C2tummy STILL 114-187** | the cloud bursts open 20-27; Tummy presents the pool; **"acid" 30: needle settled in the red, "ACID" lit**; hatch opens 56-60, **the burger drops 60-68, SPLASH ON 68, fizzes 72-84 ("digest"), GONE ON 84 ("meat")**, Tummy cheers 86-104; Tummy turns to the monitor 116-138 (BEAN munching on screen); **"meat you're made of" 142-157: Tummy's slow suspicious look + lean; BEAN's gasp 142, hides his burger arm 147-157**, sweat drop -> HARD CUT |
| 3 | 187-491 | stomach / factory -> **warning 332-340** | **C3wall STILL 187-350** -> glide 350-372 -> **C3tiles STILL 372-491** | "so why doesn't it eat itself?": Tummy's shrug + **"?" settled ON 208-213**; the crew march in 230-248, **roll the slime 250-270, "SLIME SHIELD" settled ON 273**, gleam 270-284, ta-da; THE PAUSE 288-332: the splash arcs + **BOINGS off the coat ON 296**, the crew walk off 300-325; **"Now" 332: THE LAMP FLICKERS AMBER + the "!" gauge spins**, Tummy startled -> worried; **"does eat itself" 384-395: chomper bites ON 384, 391, 395**; **"a little every day" 434-454: tiles crack + crumble 434-452, calendar flips ON 446 + 454**, Tummy sad -> HARD CUT |
| 4 | 491-595 | stomach / warning -> **factory 540-548** -> **warning 577-583** | **C4crew STILL 491-574** -> the meme PUSH-IN 574-592 -> C4meme | the worn wall; **"rebuilds" 512: THE TIME-LAPSE 512-542** (crew zip, fresh tiles bounce in diagonally, calendar flips every 4 f); **"lining" 538: the gleam 536-546**, lamp back to white 540-548, cheer; **the plate flips 541-548, "EVERY 3–5 DAYS" settled ON 549**; calendar ON 549, 556, 562; the last tile in Tummy's hand 550, **pressed in ON 562** (clink 566), grin 566-577; **THE CHOMP ON 576 -> THE MEME 576-594** (lamp amber 577-583) -> HARD CUT |
| 5 | 595-687 | park / golden | **C5follow STILL 595-650** -> glide 650-672 -> **C1hook STILL 672-687** | the bubble pops 595-600; gulp + relief; **FOLLOW 595-601** (right fist, board screen-left), grin + nod 620-636, blink 624 / 646, eyes the burger 640-650; **POOF 650-658**; the burger rises 658-666, **THE BITE ON 666**; horror 676-684 + whoa palm 678-686; the bubble returns 676-684, the wink closes 681-686 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0, stomach 7, is 17, full 21, of 26, **acid 30**, strong 53, enough 63, to 69, **digest 72**, **meat 84**, like 116, the 138, **meat2 142**,
you're 147, **made 152**, **of2 157**, so 187, why 193, doesn't 198, it 205, **eat 208**, **itself 213**, a 248, thick 253, layer 261, of3 269,
**slime 273**, (pause 288-332), **now 332**, the2 337, weird 341, part 349, it2 379, **does 384**, **eat2 391**, **itself2 395**, a2 429,
**little 434**, **every 446**, **day 454**, so2 491, your2 496, stomach2 501, **rebuilds 512**, its 526, whole 530, **lining 538**,
**every2 549**, **few 558**, **days 564**, **follow 595**, for 605, more 611, weird2 618, body 626, facts 634 (ends 647).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-4, 672-687):** BEAN big + FULLY in frame, his face + the burger + the whoa palm + THE THOUGHT BUBBLE (with the mini Tummy's wink
  readable) BELOW .37 under a THREE-line hook; the bubble at THOUGHT_SCR.
- **C2pool (18-96):** the pool + bubbles, the gauge dial + "ACID" >= 6 % ON 30, Tummy full figure, the hatch + the whole burger drop / splash /
  fizz (60-84) in frame, "STOMACH" on the rim; faces + labels below .37 until 70.
- **C2tummy (114-187):** Tummy waist-up + THE MONITOR with monitor-BEAN's face + gasp + arm hide readable ON 142-157.
- **C3wall (187-350):** the tile band whole + the big plate ("SLIME SHIELD" >= 6 % ON 273) + Tummy's face + the "?" ON 208 + the crew's
  rollers on the wall + the splash boing ON 296 + **THE LAMP and the "!" gauge in frame ON 332 (cause + effect)**.
- **C3tiles (372-491):** the right half of the band (cols 5-8) big: the bites ON 384 / 391 / 395 readable, the crumbles 434-452, THE CALENDAR
  numerals >= 6 % ON 446 / 454, Tummy's face.
- **C4crew (491-574):** the band + the crew + Tummy + the big plate ("EVERY 3–5 DAYS" >= 6 % ON 549) + the calendar; the last tile ON 562.
- **C4meme (592-595):** Tummy's face to the lens big (the deflate + the askew hat), AGAIN_TILE's bite beside him.
- **C5follow (595-650):** BEAN waist-up, FOLLOW >= 6 % screen-left (never cropped), **THE SUN DISC in frame** (clear of faces, the board,
  the watermark corner).

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, XFADE, shotAt, shotStart, inPark / inStomach / inHook /
  inPlace (+ compat inProm / inRoof / inPlaza / inStop / inStreet), layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P /
  BPM, cyc / cycSin / beatPh / beatIdx / pair / keys / k1 / wob / spring / grow / popAt / popOut / slamAt / stampAt / settleAt / hash2 /
  along3 / polyLen3 / lidEnv.
  - **blinkAt(t)** (BLINKS [624, 646]); **tummyBlinkAt(t)** (TUMMY_BLINKS); **hookAt** {chew, horror, burger, raise, palm}; **thoughtAt**
    {on, grow, wink, bob, pop}; **cloudAt(f)** {on, grow, burst, cover, x, y} (THE CLOUD WIPE); **acidAt** {churn, glow, fizz, fizzPt, ph};
    **acidBubble(i, f)** {x, z, r, life, pop} (ACID_BUBBLES 30); **gaugeAt** {needle, lit}; **hatchAt** {open}; **burgerAt** {on, pos, scale,
    spin, splash, fizz, gone}; **tummyAt** {look, present, cheer, sus, lean, shrug, proud, nod, alarm, worry, flinch, sad, trowel, tile, place,
    grin}; **monAt** {chew, look, gasp, hide, sweat}; **tileAt(id, t, c, r)** {on, bites, biteK, crack, fall, fresh, held, slime} (= the
    `tilesAt` contract) + **rebuildF(c, r)**; **slimeAt** {front, gloss, wobble, hitPt}; **splashAt** {on, u, bounce, boing}; **crewAt(id, t,
    i)** {on, x, roll, roller, carry, walk, proud, zip, cheer, trowel} (CREW_N 3); **bigPlateAt** {on, flip, glow}; **warnAt** {lamp, spin,
    bang} (THE LAMP + "!" gauge); **calendarAt** {page, next, flip} (CAL_FLIPS); **chomperAt** [{c, r, f, k, dx, dy}]; **memeAt** {chomp, on,
    flat, look, deflate, hat, twitch}; **endAt** {gulp, relief, sign, grin, nod, eye, poof, raise, chomp, chew, horror, palm, burger}.
  - Tile events: **NIBBLES** [[7,3,384],[6,2,391],[8,4,395]], **CRUMBLES** [[7,3,434],[6,2,440],[8,4,446],[7,1,452]], **LAST_TILE** [8,0],
    **AGAIN_TILE** [8,1], **SPLASH_TILE** [3,3], **REBUILD** [512, 542].
  - Anchors: **beanSoles**, **thoughtPt()**, **tummySoles**, **crewSoles(id, t, i)**, **tilePt(c, r)**, **monPt()**.
  - Every BEAN_* / BLANKET_* / BASKET_C / TREE_C / THOUGHT_* / PARK_SUN_* / SM_* / POOL_* / RIM_* / RIM_PLATE_* / WALK_* / TILE_* /
    BIG_PLATE_* / WARN_* / CAL_* / GAUGE_* / ACID_PLATE_* / MON_* / LAMP_C / HATCH_* / TUMMY_* / CREW_SC / BURGER_SPLASH / SPLASH_FROM /
    STOMACH_KEY_* constant. The BEAN body consts, **SM_PAL**, camAt / dofAt / CAMS / RIDE / KICKS ([84, .0006], [273, .0006], [332, .0007],
    [434, .0005], [576, .0008]).
- **glyph.ts (lead):** see above. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets, PARKD, STOMACHD, worldSun, rigAt. **sets_layout.ts (a):** PARKD, STOMACHD, worldSun, duskAt, rigAt, inWatermarkOf,
  inWatermark (1/5), inWatermarkStomach (2/3/4). **sets_park.ts / sets_stomach.ts (a):** ParkShell, StomachShell.
- **looks.ts (a):** LOOKS (golden, factory, warning), LookDef, SunKey ("park" | "stomach"). **lightfx.ts (a):** LightFx, fkAt, FK {haze,
  halo, rim, motes, beams, practicals, lamp, amber, acid, pools}. **lightfx_place.ts (a):** ParkFx, StomachFx.
- **body.ts (b):** Body, **monBodyAt** {screen, w, h, yaw} (monitor-BEAN's screen plane), **gaugeBodyAt** {needle, lit, C, r, plate},
  **bigPlateBodyAt** {on, flip, glow, C, w, h}, **lampBodyAt** {lamp, spin, bang, bulb}, **acidSurfaceY()**.
- **props.ts (b):** Props (picnic + stomach dressing). **ov_cloud.tsx (b):** **CloudWipe** (wired by the lead in Stomach.tsx under the hook).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "tummy" | "w0" | "w1" | "w2" | "monBean"), safeTurn(A, dir, keepIndex), headAt(id,
  t, who), noseAt, eyesAt, mouthAt, handAt(id, t, side, who), **burgerPt** (BEAN's burger, shots 1 + 5), headScr, **signAt** (FOLLOW in 5,
  screen-left). **cast_sm_chars.ts (c):** smChars, smCharHead, smHandAt, SmWho.
- **fx.ts (c):** fxAt (the thought bubble + mini Tummy, the "?" pop, the chomper bubbles + crumbs, the crumble dust, the time-lapse speed
  lines + sparkles, monitor-BEAN's sweat drop, the poof, the bite crumbs).

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR / STOMACH / EATS ITSELF" (hook, lead), "STOMACH" (rim plate, b), "ACID" (gauge plate, b), "SLIME SHIELD" (big plate face A, b),
"EVERY 3–5 DAYS" (big plate face B, b; en dash; if the plate font lacks it, "EVERY 3-5 DAYS"), "!" (warning gauge, b), "?" (fx, c), calendar
NUMERALS only (b), "FOLLOW" (c), the captions (lead). No words on the hazard pictogram, the clock, the monitor or any picnic item.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 5 | the picnic at golden hour: low sun 282 / 6 from the back-right, warm rims, long shadows, blue shade, warm haze + motes; THE SUN DISC in at least one camera (C5follow); == the hook (THE LOOP) |
| factory | 2, 3 to 332, 4 from 540-548 | THE STOMACH: warm white key from THE BIG LAMP (95 / 52), lime pool glow from below, soft pink walls, warm plate bulbs; faces lit warm + readable |
| warning | 3 from 332-340, 4 to 540-548, 4 from 577-583 | THE LAMP AMBER: amber key, deeper pink-orange shade, the pool's lime glow a touch stronger, the "!" gauge glowing red; faces + labels still readable (never dark) |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/sm_<name>/videos/stomach/` (with videos/bridge and videos/common; entry
`src/sandboxes/sm_<name>/index.tsx`). The merge base is **/home/user/lookmatch/stomach_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_sm*` / `lightfx_sm*`, `body_sm*` / `props_sm*` / `ov_*`,
  `cast_sm*` / `fx_sm*`).
- Do NOT edit story.ts, world.ts, Stomach.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/stomach (the lead's), src/videos/rightear or any other short (copy what you reuse INTO your sandbox), any other
  sandbox (**never src/sandboxes/re_***), or src/Root.tsx. **Never pkill chrome.**
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.** Disk is tight (every bundle
  copies public/, ~1.3 GB): delete your stills + any `remotion-webpack-bundle-*` YOU created (point REMOTION_TMP at your own dir; never
  delete anything else in /home/user/remotion-tmp or /tmp/remotion*).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_stomach** (placeholders), sets_ph, sets_kit, ... + new sets_sm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_sm*) |
| b INTERIOR / PROPS + overlays | sm_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_sm* / props_sm*), `ov_*.tsx` (**ov_cloud.tsx**) |
| c CAST + FX | sm_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_sm_chars** (placeholder) + new cast_sm*), `fx.ts`, `fx_*.ts` (+ new fx_sm*) |
| lead | (src/videos/stomach) | `story.ts`, `world.ts`, `Stomach.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| park ground, grass, trees (TREE_C), far hills, town, sky, sun disc, clouds in the sky | a | sets_park |
| stomach room shell: walls, floor, ceiling, walkway, the pool BASIN + rim, rivets, hazard trims | a | sets_stomach (the basin; the acid SURFACE is b's) |
| all light: sun halo, haze, motes, rims, the lamp's BLOOM + light pool, the acid's glow on surroundings, amber flood | a | lightfx |
| picnic blanket, basket, plates, second burger on a plate, lemonade jug + cups, daisies, frisbee | b | props |
| stomach dressing: spare tile stack, slime bucket, cones, toolbox, hazard pictogram on a post, numberless wall clock | b | props |
| the acid SURFACE + round bubbles + sparkles | b | body (acidAt, acidBubble) |
| "STOMACH" rim plate | b | body |
| the ACID GAUGE (pedestal + dial + needle) + "ACID" plate | b | body (gaugeAt) |
| the ceiling HATCH | b | body (hatchAt) |
| the DROPPED burger (shot 2) + its splash crown + fizz + "gone" pop | b | body (burgerAt) |
| the TILE BAND (all tiles, bites, cracks, falling tiles, fresh tiles, the last tile once IN its slot from 562) | b | body (tileAt) |
| the SLIME COAT + its gleam + the boing wobble | b | body (slimeAt) |
| the acid SPLASH blob + droplets (shot 3) | b | body (splashAt) |
| the BIG PLATE (both faces + hinge + bulbs) | b | body (bigPlateAt) |
| the "!" WARNING GAUGE | b | body (warnAt.spin / bang) |
| THE BIG CEILING LAMP fixture + bulb (emissive colour) | b | body (warnAt.lamp); its bloom is a's |
| the tear-off CALENDAR + falling pages | b | body (calendarAt) |
| the MONITOR + cart + glass glare | b | body (monBodyAt) |
| THE CLOUD WIPE | b | ov_cloud.tsx (cloudAt) |
| BEAN (picnic) + his held BURGER + the FOLLOW sign + pole | c | cast (burgerPt, signAt) |
| TUMMY (+ hard hat, vest) + his trowel + the LAST TILE while held (550-562) | c | cast_sm_chars |
| THE CREW (+ hard hats) + their ROLLERS + trowels | c | cast_sm_chars (crewAt.roller) |
| BEAN ON THE MONITOR (incl. his on-screen burger) | c | cast_sm_chars (on monBodyAt.screen) |
| the THOUGHT BUBBLE + mini Tummy + mini acid pool | c | fx (thoughtAt) |
| the "?" pop, chomper bubbles, crumbs, crumble dust, speed lines, sparkles, sweat drops, the poof, the bite crumbs | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox sm_sets)
The sets_park / sets_stomach / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE PICNIC:** a warm cartoon park at golden hour: soft rolling grass, a big round tree screen-left behind BEAN, far hills + a little town
  under a warm sky, THE SUN DISC low at bearing 282 (framable in C5follow), a few soft clouds; only soft sky under the hook band in C1hook;
  the blanket spot clear (b's).
- **THE STOMACH:** a cosy pink factory room (rounded corners, soft pink plaster, rivets, hazard-stripe trims, a warm checked floor), the pool
  BASIN (a rounded cream-pink rim) with the walkway behind, THE LINING WALL behind the walkway (the tile band is b's: leave its rect plain),
  side walls with porthole windows showing a soft pink glow (no outside view needed), the ceiling with the lamp stem + the hatch ring.
  **NO pipes, hoses, tubes, cables or anything organ-like.** Closed room.
- **Lightfx:** the picnic sun halo + haze + motes + rims; THE LAMP's bloom + soft light pool, the lime pool's upward glow, plate bulbs, THE
  TURN's amber flood (332-340 / 540-548 / 577-583, matching warnAt.lamp). Never a veil over a face or a label. Check the watermark corner in
  every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox sm_interior)
The body.ts / props.ts / ov_cloud.tsx headers are the spec. The gag machines are yours: the acid pool, the gauge + "ACID", the hatch + the
dropped burger (splash ON 68, fizz 72-84, gone ON 84), the tile band (bites / crumbles / time-lapse / last tile), the slime coat + gleam +
boing, the splash, the big plate flip, the "!" gauge, the lamp, the calendar, the monitor; the picnic + stomach dressing; THE CLOUD WIPE.

### c. CAST + FX (sandbox sm_cast)
The cast.ts / cast_sm_chars.ts / fx.ts headers are the spec.
- **BEAN** (sky-blue hoodie, navy jeans, white sneakers) WITH CARTOON LIDS (blinkAt): horror mid-chew with the burger + the whoa palm, FOLLOW
  (right fist, board screen-left), the POOF, the BITE ON 666, back to frame 0 = THE LOOP. **The placeholder is a rough standing card:
  rebuild.**
- **TUMMY** (pink bean, yellow hard hat ALWAYS on, orange hi-vis vest, boots): present, cheer, suspicious look, shrug, proud, startled,
  worried, sad, the last tile, the grin, THE MEME (the dead-inside deflate). **THE CREW** (blue overalls, coloured long sleeves, white hard
  hats): rollers at chest height, ta-da, walk on / off, time-lapse zips, cheers. **BEAN ON THE MONITOR:** munching, the gasp, the arm hide.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-70 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame AND his face + the burger + the thought bubble below .37 under a THREE-line hook; the bubble's screen spot ==
  THOUGHT_SCR (the cloud wipe starts there).
- **C2pool in 9:16:** the gauge + "ACID", Tummy, the hatch and the whole burger drop in one narrow frame; the drop (56-84) happens while the
  hook is still up to 70: keep it below .37.
- **C3wall:** the wide tile band + the big plate + Tummy + the lamp + the "!" gauge in a narrow frame (the band is 2.7 m wide).
- **THE SUN DISC:** frame it in C5follow, clear of BEAN's face, FOLLOW, labels and the watermark corner.
- **The loop glide 650-672** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/stomach-short/audio/mix.wav, muxed by out/runstomach.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/rightear-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/stomach-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones /
  noise only), no OS / app notification sound, no recognisable melody of any real song, jingle, ad, cartoon or film score**. ORIGINAL melodies
  + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 687, DUR 22.9 s, N = 1099200 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1099200` and `abs(DUR - 687/30) < 1e-6`
  - **CUTS = [0, 18, 187, 491, 595, 687]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / thoughtAt / cloudAt / acidAt /
    gaugeAt / hatchAt / burgerAt / tummyAt / monAt / tileAt / NIBBLES / CRUMBLES / REBUILD / slimeAt / splashAt / crewAt / bigPlateAt / warnAt
    / CAL_FLIPS / chomperAt / memeAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (21.88 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in it
  ("slime." ends ~288, "Now" 332).

**Output and checks:**
- Write **mix.wav: exactly 1099200 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1099200).

**THE SCORE: a bouncy, cheeky "cartoon factory" original cue** at **83.84 BPM** (story BPM; BEAT_P 21.469 frames; **exactly 32 beats per
687-frame loop: beat b at b x 34350 samples**, so the loop is sample-exact; frame 0 = a downbeat). Instruments: plucky bass, marimba /
xylophone, pizzicato strings, a little toy-piano / celesta, light kit with woodblock + shaker, a warm pad, a tuba for the low end; an
ORIGINAL sing-song "busy factory" motif.
- **Shot 1 (0-18):** a sunny picnic version of the motif (acoustic-ish plucks + birds), cut short by the whoosh into the cloud.
- **Shots 2-3 to 332:** THE FACTORY: the motif full (marimba + pizz + tuba oompah, woodblock ticks like machinery), ducked under every word;
  a cheeky rising figure into the burger drop; a proud little fanfare (original) on "SLIME SHIELD" 273; THE PAUSE 288-332: the groove thins to
  a light machinery tick + the boing.
- **332-491 (THE TURN):** the warning version: minor mode, a low tuba + muted brass pulse, the lamp's flicker buzz, a nervous pizz ostinato;
  the nibble crunches + crumbles punctuate.
- **Shot 4 (491-595):** THE REBUILD: a fast, bright time-lapse version (double-time pizz + xylophone runs 512-542), a resolving major chord
  on "lining" 538, a bright "ta-da" on the last tile 562 ... then the chomp ON 576 and THE MEME: the music STOPS dead for the tuba "womp".
- **Shot 5 (595-687):** the sunny picnic motif back, fuller; 672-687 builds back into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight low thump +
a cartoon "GULP-shock" sting (a quick descending slide-whistle-like synth glide + a bright pizz stab). It is ALSO the loop landing: 672-686
builds into it.

**THE AMBIENCE (stem_amb):** THE PICNIC (1, 5): golden-hour park: a soft breeze, leaves rustling (filtered noise), far tone-based BIRD
chirps (synthesized, never a sample), loop-safe at 0 / 687. THE STOMACH (2-4): a warm small-factory room tone, a gentle constant ACID
bubbling bed (soft round "blup"s, density following acidAt.churn), a faint machinery hum.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- your stomach is full of acid, strong enough to digest meat, like the meat you're made of
- so why doesn't it eat itself, a thick layer of slime
- now the weird part, it does eat itself, a little every day, so your stomach rebuilds its whole lining every few days, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the score may continue across 187 / 491 with a timbre switch, on
the beat grid; 18 is covered by the whoosh; 595 is a hard stop after the womp). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no
hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-17** | **THE HIT on frame 0** + picnic birds + breeze + the picnic motif; **9-18: THE WHOOSH into the stomach** (a big airy rising whoosh with a soft "poomf" as the cloud covers, 9-16) |
| **18-56** | HARD CUT under the cloud: **the cloud bursts open 20-27 (a soft puffy "pff-pff-pff" + the whoosh tail)**; the factory room tone + **ACID BUBBLING / FIZZ bed** swells; **"acid" 30: the gauge needle swing 22-28 (a quick rising "zwip" + a needle "tick-tick" ON 28) + a bright fizz swell 24-40** |
| **56-104** | **the hatch 56-60 (a metal "clunk-creak", original)**; the burger falls 60-68 (a descending whistle); **SPLASH ON 68 (a juicy round "sploosh" + droplet plinks)**; **"digest" 72-84: THE BURGER FIZZ-DISSOLVE (a crackling, sizzling fizz with rising bubble pops, shrinking) + "GONE" ON 84 (a little "pop" + sparkle ding)**; Tummy's cheer 86-104 (a happy two-note toy-trumpet) |
| **96-141** | the glide 96-114 (soft whoosh); the monitor (a faint CRT hum + monitor-BEAN's munching: soft synth "nom" crunches 116-136) |
| **142-186** | **"meat you're made of" 142-157: THE "UH-OH" STING (a two-note descending tuba + muted brass "uh-oh", ORIGINAL)**; monitor-BEAN's gasp (a tiny rising synth squeak 142, NOT a voice); the arm hide (a quick "fwip" 150); the sweat drop (a tiny "plink" 155); 176-186 a short riser into the cut |
| **187-247** | HARD CUT: the lining wall; **the shrug + "?" 198-213 (a "boing?" question pluck rising, settled ON 208)**; the crew march in 230-248 (cartoon footstep ticks on the beat) |
| **248-287** | **SLIME-ROLLER SWISHES 250-270 (wet, glossy "shlup-swish" strokes on each roll, panned with the rollers)**; **"slime" 273: the plate pop (a bright "ding" + the proud little fanfare) + the gleam shimmer 270-284 (a glassy upward twinkle)** |
| **288-331** | THE PAUSE: the splash arc 288-296 (a rising "blup"); **296: THE BOING (a big springy "BOI-OI-OING" as the blob bounces off the coat)** + droplets back into the pool (plinks); the crew walk off 300-325 (footsteps); the groove thins |
| **332-383** | **"Now" 332: THE WARNING-LAMP FLICKER (an electrical "bzzt-bzt" with ONE dip at 335 + an amber "hum" settling 340) + the "!" gauge SPIN (a fast ratchety whirr 332-346 + a "clank" as it stops)**; Tummy startled (a tiny "eep" synth blip 334); the warning score |
| **384-433** | **"does eat itself" 384-395: NIBBLE CRUNCHES ON 384, 391, 395 (crisp little cartoon chomps, a tiny "nom" + a ceramic crunch each) + chomper giggle-blips (synth, NOT a voice)**; the glide 350-372 (soft whoosh) is before this |
| **434-490** | **"a little every day" 434-452: TILE CRACKS + CLINKS (a crack ~5 f before each, then a ceramic tumble + a bright "clink" as each tile bounces on the walkway: 434, 440, 446, 452)**; **CALENDAR FLIPS ON 446 + 454 (a papery "fwip-tear")**; Tummy's sad sigh (a soft descending synth 460-480) |
| **491-547** | HARD CUT: **"rebuilds" 512: THE CONSTRUCTION TIME-LAPSE 512-542 (a fast, fun montage: sped-up hammering ticks, trowel scrapes, ratchet whirs, rapid tile "tik-tik-tik" clinks following the diagonal ripple, zips for the crew, calendar flips every 4 f)**; **"lining" 538: the gleam (a bright glassy shimmer 536-546) + the lamp back to white 540-548 (a warm rising hum)** |
| **541-575** | **the plate flip 541-548 (a "whup" + a ding settled ON 549)**; **"every few days" 549-564: CALENDAR FLIPS ON 549, 556, 562**; the last tile 550 (a pop) + **pressed in ON 562, CLINK 566 (a satisfying click-clink)**; the grin (a happy toy-piano sparkle 566) |
| **576-594** | **THE CHOMP ON 576 (a loud crunchy nibble) -> THE MEME: the music stops dead; a TUBA "WOMP" (a low, slow descending "wommmp", ORIGINAL, 578-592)**; the lamp's amber flicker 577-583 (bzzt, quiet under the womp); the eye twitch 588 (a tiny "tink"); the hat slide (a soft slow creak) |
| **595-649** | HARD CUT: the picnic (birds + breeze); **the bubble pops 595-600 (a round "pop")**; **"follow" 595: the FOLLOW sign "bloop" + a bright proud sting**; the gulp (a cartoon "glunk" 600); grin + nod 620-636 (two woodblock taps); blinks silent |
| **650-686** | **the POOF 650-658 (two soft "pff" puffs)**; the glide back 650-672 (soft whoosh); **THE BITE ON 666 (a crunchy burger chomp)** + chewing; horror 676-684 (a tiny rising tremolo); **the bubble returns 676-684 (a soft "bloop") + BUILD INTO frame 0's HIT (672-686: a short riser) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (18 under the cloud, 187, 491,
  595).
- **No black frames:** THE STOMACH in "warning" is amber, never dark; the cloud wipe is white, never a dead frame (soft puffs drift in it).
- **THE PAUSE (288-332):** THE STOMACH keeps moving (the splash + boing, the crew walk off, bubbles, Tummy's nod); the lamp turns ON 332.
- **THE LOOP 686 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt / thoughtAt). Frame 686 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 85.875 frames; 32 beats of BEAT_P 21.469).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-70.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / sign /
  glyph / tile-band textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.sm.json 2>&1 | grep "sandboxes/sm_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && mkdir -p /home/user/remotion-tmp/sm_<name> && REMOTION_TMP=/home/user/remotion-tmp/sm_<name> BRIDGE_ENTRY=src/sandboxes/sm_<name>/index.tsx COMP=StomachShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/stomach/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-70 (`noHook` only to inspect what is under it); `noOverlays` hides the cloud wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dirs inside YOUR /home/user/remotion-tmp/sm_<name> (the disk is tight). Never
    delete anything else in /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + picnic: 0, 1, 4, 8, 9, 12, 16, 17
  - pool: 18, 20, 24, 27, 30, 40, 56, 60, 64, 68, 72, 78, 84, 90, 96, 105, 114, 130, 142, 147, 152, 157, 170, 186
  - lining wall: 187, 198, 204, 208, 213, 230, 240, 250, 260, 270, 273, 280, 288, 292, 296, 300, 325, 332, 334, 335, 340, 346, 350, 360, 372,
    384, 391, 395, 410, 434, 440, 446, 452, 454, 470, 490
  - rebuild: 491, 512, 520, 530, 538, 542, 546, 549, 556, 562, 566, 574, 576, 578, 580, 584, 588, 592, 594
  - follow + loop: 595, 598, 601, 610, 620, 628, 640, 650, 654, 658, 662, 666, 670, 676, 680, 684, 686 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
