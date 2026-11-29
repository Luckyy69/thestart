# "Tiny Bomb" (why onions make you cry): build brief (shared by all agents)

Bean Stories short #20. Vertical cartoon science short, 34.8 s (TOTAL **1044 frames @ 30 fps** = voice 33.62 s + ~1.2 s
white-flag button), final render 2K (1440x2560). The bar is "Secret Tunnel" (src/videos/ear, just finished: this skeleton
copies its architecture 1:1) and "Bubble Pop" (src/videos/knuckle). Make it insanely good AND FUNNY. House style: flat
bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly (the "monster" is horror-movie PARODY, the knife is a cartoon kitchen knife, nobody gets hurt: the
rabbit just cries and runs). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on
(common/Watermark.tsx, common/Captions.tsx, already wired in Onion.tsx; captions take a per-frame `y`, Onion.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Onions make you cry because every onion is a tiny chemical bomb."). It climbs to
   ONE twist: the onion isn't attacking you, it's DEFENDING itself from animals that try to eat it... "Which means, to the
   onion... you're the monster." Deadpan button: BEAN, sobbing, and the onion raises a tiny WHITE FLAG.
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous moves + portal
   transitions. Exactly ONE hard cut (the peak, shot 3, "boom.").
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns (golden kitchen -> the pale-gold
   onion cell that goes red on "cut" and chemical green-magenta on "mix" -> the pop-art PEAK -> the sickly gas haze -> the
   cool eye control room that goes alarm-red on "panic" and aqua on "flood" -> THE TURN "Now the weird part": a MOONLIT
   night garden -> the kitchen at NIGHT, horror under-light, for "monster" -> the lights snap back to a warm sunset).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak (shot 3, "boom.").

## Read first
- Script/facts: /home/user/onion-short/SCRIPT.md; words: /home/user/onion-short/voice/words.json (-> words.ts, generated:
  W = word starts (s), WF = word frames; repeats get suffixes: onion..onion4, you..you3, the..the8, as2, is2, make2, a2,
  they2, ingredients2, and..and3, it..it3, to..to3, eyes2, your2; "isn't" -> isnt, "it's" -> its, "you're" -> youre).
- Timeline + contracts: **src/videos/onion/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, cellAt, boomAt, eyeAt, fieldAt, endAt;
  ONION_L + LENS_DZ/LENS_D, BEAN_EYE_L + EYE_D, PLAQUE_L/PLAQUE_D, WINDOW_L/WINDOW_D, PUDDLE_L/PUDDLE_D, HERO_L, LAMP_L;
  CAMS / RIDE / PORTALS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Cell, EyeRoom, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`,
  then draws `castAt()` character cards + `fxAt()` effect cards. Composition = Onion.tsx (captions + watermark + peak flash
  + the POV eyelids overlay `PovLids` from fx_lids.tsx).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred at y ~1345 (band ~1270-1420; the peak
  418-459 moves them to y ~1536, shot 6 to ~1575). Keep faces, the plaque / nameplates / STATUS / cookbook / sign text and
  key gags out of both.
- Technique (READ-ONLY): **ear/*** (closest sibling: sets_cabin.ts / sets_bol.ts + sets_kit.ts + sets_tex.ts = rooms with
  their own light rig + painted textures; ear.ts + ear_kit.ts + ear_room.ts = a cutaway organic diorama dressed as a cosy
  room; cast_bean.ts (meme face) / cast_doc.ts / cast_folk.ts / cast_mol.ts / cast_kit.ts; fx.ts / fx_draw.ts = bursts, the
  x-ray portal card, the pus blob; props.ts / props_tex.ts = map, altimeter, flip sign, book + splat; lightfx.ts /
  lightfx_kit.ts / lightfx_candle.ts = window shafts, drum skylight, string lights, candles), knuckle/* (joint interior,
  magnifier lens), funny/* (a little town in an organic interior), freeze/* (peak = hard cut to the meme face). Quality
  bar: the ear final /home/user/ear-short/secret_tunnel_2k.mp4 and the knuckle stills in out/kn/.
- Smoke stills of this skeleton: /home/user/remotion-demo/out/onion/sk_60.jpg (hook push-in on the onion),
  sk_500.jpg (the gas at BEAN's face). Placeholders everywhere: grey boxes + labelled blobs at the contract positions.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| KITCHEN | (0,0,0) | a cosy kitchen at GOLDEN HOUR (shots 1, 3, 6). Floor y 0. Wooden island COUNTER x -1.3..+1.3, z -0.32..+0.32, top y 0.9. BEAN stands BEHIND it: soles (0,0,-0.6), card yaw FIXED 0 (faces +z), head centre ~1.32; his RIGHT eye (screen left) at BEAN_EYE_L (-0.075,1.36,-0.59). CAMERA SPACE = in front of the counter, z 0.45..3.5 (keep empty; the room's front is an open cutaway). Cutting BOARD top centre (0,0.915,0.06) 0.44x0.30; the hero ONION (bulb centre) ONION_L (0.02,0.99,0.08); wicker BASKET of little onions (0.62,0.9,-0.02). Back wall front face z -1.5, WINDOW behind-left of BEAN (centre (-1.0,1.55,-1.5), 1.0x0.9): the low sun pours in from BEHIND (a backlight): long shadows run TOWARD the camera across the board. Pendant LAMP LAMP_L (0.1,2.15,-0.1). |
| ONION | (1000,0,0) | INSIDE THE ONION: ONE cell as a cutaway two-room bunker / apartment. Floor y 0, x -2.4..+2.4, back wall z -1.2, open front (cut face) z +1.0, ceiling 2.4 (+ roof slab 0.25). DIVIDING WALL x -0.25..+0.25; the "DO NOT MIX" PLAQUE on its front face at PLAQUE_L (0,1.5,1.02) d 0.42. ENZYME's flat (left, home (-1.05,0,-0.2)), SULFUR's flat (right, home (1.05,0,-0.2)), crash point MIX_AT (0,0,0.15). Nameplates over each flat (±1.25,2.12,1.03), the roof STATUS board (0,3.0,0.7). The giant BLADE drops in the plane x = 0. Cameras at z 1.4..6.5. |
| EYE | (2000,0,0) | INSIDE BEAN's EYE: a retro control room. Floor y 0, x -2.2..+2.2, ceiling 2.7, the FRONT (window) wall's room face z -2.0 with the round WINDOW (cornea) WINDOW_L (0,1.5,-2.0) d 1.5 facing +z; outside it a painted blurry kitchen (z -2.8) + the GAS cloud (z ~-2.3). Sensor DESK top (0,0.72,-1.25) w 2.2; NERVE guys at (-0.6,0,-1.6) (0,0,-1.65) (0.6,0,-1.6). PANIC console (1.35,1.02,-0.7); TEAR DUCT valve (-2.15,1.25,-0.5) on the left wall; BELLS, BEACONS, SPRINKLERS, hose NOZZLES (props). Open back; cameras at z -0.8..3.0. |
| FIELD | (3000,0,0) | a vegetable GARDEN at NIGHT under a full moon (THE TURN). Lawn/path y 0. RAISED BED x -1.6..+1.6, z -0.6..+0.7, soil top y 0.6, FRONT BOARD CUT AWAY: the soil cut face at z +0.7 shows the onions underground (cards 2 cm in front of it: HERO_L (0,0.36,0.72) + 4 more, sets BULBS). The round PUDDLE PUDDLE_L (-0.7,0.005,1.4) d 0.8 reflects the moon (portal 3 landing). MOON (0.6,4.6,-16) r 1.1. Farmhouse window far off (-4.5,1.4,-11). Rabbit path from x -2.4 (left) to +2.8 (right). Cameras at z 0.9..4. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-118 | KITCHEN | kitchen | golden-hour kitchen, a low sun through the window behind BEAN, long shadows across the board. "Onions make you cry" (0-27): BEAN, knife raised high, squints at the onion with DEEP suspicion (wary: one feeling for the line); "because every onion is a tiny chemical bomb" (29-99) push in, lands 62: the onion starts TICKING on "tiny" (63; the tomato timer beside it ticks in sync), on "bomb" (85) its sprout curls into a FIZZING FUSE and a "BOMB" tag swings on it; BEAN freezes, one sweat drop (gulp); the round MAGNIFIER LENS swings in front of the onion (92) and we DIVE into it (portal 0, 92-140) |
| 2 CELL | 118-418 (dissolve 111-125) | ONION | cell -> cut (312-328) -> mix (384-400) | portal 0 lands on the round "DO NOT MIX" plaque (still for "Inside, two" 118-140); pull back (140-166): "ingredients are kept in separate rooms" (142-195): two flats, the ENZYME (left: a fussy little chemist in a lab coat + goggles, with SCISSOR hands: he cuts molecules) and SULFUR (right: a slouchy yellow guy in a hazmat-ish onesie, stink lines, a "SMELLY & PROUD" mug); the nameplates light on "separate" (170); rise to the roof (214-240): "As long as the onion is whole" STATUS board "WHOLE ✓" (246); down to the wall (248-266): "they never meet" (261-286): each leans on the wall from his side like a sad sitcom neighbour, a glass to the wall, knock-knock (275), sigh; pull wide (300-318): "But when you cut it" (312-337) a huge shadow sweeps the roof, the GIANT KNIFE BLADE slams down through the roof on "cut" (325, SHHNK, the light goes red), STATUS -> "CUT!"; "the walls break" (341-367) the dividing wall cracks + crumbles (KRAK, dust); push in (372-392): "the ingredients mix" (374-410) they look at each other through the gap, RUN, crash together on "mix" (396): a green-purple chemistry swirl, they spin like a dance; "and" (416) |
| 3 **PEAK** + GAS | 418-540 (**HARD CUT in**, flash 418) | KITCHEN | peak -> gas (436-462) | **"boom." (422)**: BEAN's MEME face (face fully on 421), a cartoon MUSHROOM CLOUD of onion gas off the two onion halves, a giant "BOOM!", his hair + eyebrows blown BACK; settles (440) into a stunned blink, soot-free; pull back (440-468): "They make a gas" (459-483): a sneaky little GAS CLOUD character (tear-gas, yellow-green, a cheeky grin) rises off the halves, rubbing its hands; "that floats straight up" (484-513) it tiptoes up BEAN's face like a cat burglar, camera lands on his face (506); "into your eyes" (514-532): it POKES him in both eyes (525, two-finger Three Stooges poke), his eyes squeeze + water; PORTAL 2: push INTO his eye (526-556) |
| 4 EYE | 540-712 (dissolve 532-548) | EYE | eye -> panic (590-604) -> flood (624-642) | portal 2 lands facing the round cornea WINDOW from inside: the gas cloud presses its face on the glass outside; "and stings the nerves" (533-565): wisps seep in through the window seal and ZAP the three NERVE guys at the sensor desk (550: hair on end, coffee flies), ALARM BELLS (556); pull wide (556-596): "So your eyes panic" (584-616): red beacons spin, everyone runs in circles, the chief nerve SMASHES the big red PANIC button (602); glide to the valve (616-624): "and flood themselves with tears" (623-663): a nerve spins the "TEAR DUCT" wheel, SPRINKLERS + FIREHOSES blast (629), the room floods (nerves bob in rubber rings, one in a snorkel, 655); centre on the window (650-664): "to wash it out" (664-689): the hoses blast the gas cloud off the glass, it gets washed away shaking its tiny fist (668-685), cheers; PORTAL 3: push INTO the water-filled round window (686-726) |
| 5 GARDEN (THE TURN) | 712-905 (dissolve 704-720) | FIELD | night | portal 3: round window of tears -> the round PUDDLE with the full moon in it (water into water); "Now the weird part" (719-747): still on the moon in the puddle on "weird" (728), a ripple; tilt + rise (732-756) to the moonlit garden; settle on the bed's soil cut face (762-778): "The onion isn't attacking you" (766-808): the hero onion, snug underground, raises its little root-hands "who, ME?" (innocent, a "?"); "It's defending itself" (816-846): it pulls on a tiny acorn-cap helmet + holds up a bottle-cap shield (defensive pout); pull wider (840-850): "from animals trying to eat it" (847-888): a cute fluffy RABBIT hops in (853), sniffs, digs down to it, CHOMP (875), the onion's little gas POOF (880), the rabbit's eyes GUSH twin tear fountains and it runs off bawling (884-905, "WAAAH"), the onion dusts off its hands; push into the onion's face (888-905): its eyes squeeze shut (the eyelid overlay closes 893-905) |
| 6 MONSTER + BUTTON | 905-1044 (dissolve 897-913) | KITCHEN (night) | monster -> button (1004-1016) | the onion's POV: its eyelids OPEN (906-918) on the KITCHEN at night: BEAN towers over us from below, knife raised, under-lit like a horror-movie poster (cold moon through the window, a sickly under-glow); "Which means" (907-928) a slow dolly up; "to the onion..." (933-956) the POV trembles, the little onions in the basket SCREAM "AAAH!" (941), one faints; "you're the monster." (975-1002): still; on "monster" (986) the knife GLINTS, a thunder flicker in the window, BEAN's silhouette at its scariest... BUTTON: the lights snap on (1004, click: look -> button, warm sunset), the eyelids are gone, camera rises to a two-shot (1004-1022): BEAN is SOBBING buckets (twin tear fountains, the knife drooping), the fresh onion on the board slowly raises a tiny WHITE FLAG on a toothpick (1018-1030); BEAN sniffles, sets the knife down, dabs his eyes with a tissue (1032); hold to 1044 (the cookbook behind: "FRENCH ONION SOUP, Step 1: chop the onion") |

Transitions: 1->2 PORTAL 0: push into the round magnifier LENS on the onion, 14-frame dissolve, out of the round "DO NOT
MIX" plaque inside one cell (round into round) | 2->3 THE ONE HARD CUT (inside the onion -> BEAN's meme face) | 3->4
PORTAL 2: push into BEAN's eye (fx's IRIS card), 16-frame dissolve, the eye control room's round WINDOW from inside (round
into round) | 4->5 PORTAL 3: push into the round window full of tears, 16-frame dissolve, the round PUDDLE with the moon
(face basis ABOVE: vertical window -> flat puddle) | 5->6 push into the hero onion's face, its eyes squeeze shut (DOM
lids 893-905) under a 16-frame dissolve, then OPEN as the onion's POV on the kitchen.

## Beat list (frame per key word; story.ts W / WF / BEAT)
onions 0, make 12, cry 22 | because 29, every 38, onion 49, tiny 63, chemical 72, bomb 85 | inside 118, two 136,
ingredients 142, kept 160, separate 170, rooms 180 | as 214, long 220, onion2 233, whole 246 | they 261, never 267,
meet 275 | but 312, when 317, cut 325, it 332 | walls 346, break 355 | ingredients2 379, mix 396 | and 416, **boom 422** |
they2 459, make2 466, gas 474 | that 484, floats 489, straight 499, up 511, into 514, eyes 525 | stings 537, nerves 550 |
so 584, eyes2 594, panic 602 | flood 629, themselves 637, tears 655 | wash 668, out 678 | now 719, weird 728, part 735 |
onion3 772, isnt 780, attacking 786, you3 800 | its 816, defending 823, itself 836 | from 847, animals 853, trying 864,
eat 875, it3 880 | which 907, means 915 | to3 933, onion4 941 | youre 975, monster 986 (voice ends 1002; wav ends 1009).

## THE PEAK: frame 421
Hard cut at **418** (BEAT.peak, one decaying warm-white flash); the meme face is FULLY on by **421** (BEAT.peakFace), one
frame before "boom." (422-433, the end of the build "the walls break, the ingredients mix, and BOOM"). Why here: (1) "boom"
is the hook's promise paid off (line one called the onion a BOMB; the fuse in shot 1 set it up), so cut + sound + word +
face land on one beat. (2) Cutting out of the small, chemical-green world inside one cell to BEAN's huge face in the
bright kitchen is the biggest scale + light jump in the film. (3) It sits at 40 %, leaving the twist to the garden and
the monster: BEAN's second big face (the horror monster) is a drawn POSE seen from the onion, not a reaction, and the
ending is the deadpan sob + white flag. (4) The meme reads in one glance: BEAN's eyes huge and round, mouth a wide "O",
hair + eyebrows blown straight BACK by the blast, a little mushroom cloud rising in front of his chin.

## Audio cue frames (sound designer; audio = /home/user/onion-short/audio/mix.wav, muxed by out/runonion.sh)
| frame | cue |
|---|---|
| 0-118 | warm kitchen ambience (a kettle simmering, birds outside), a light comedic pizzicato bed |
| 2-37 | BEAN's suspicious squint (a slow "hmm" woodblock) |
| **63** | the onion starts TICKING (a clock tick-tock, the tomato timer joins in sync) |
| **85** | the FUSE lights: a match strike + fizzing fuse hiss (to 118), a "BOMB" tag swings (little creak) |
| 88 | BEAN's gulp |
| 92 | the magnifier lens swings in (glass ding) |
| 92-140 | dive whoosh into the lens; muffled "inside a building" room tone from 125 (a fridge hum, a clock) |
| 170 | the nameplates light up (two doorbell dings, "ding-dong") |
| 246 | the STATUS board "WHOLE" (a smug green "bloop") |
| 267-286 | yearning: a sad violin sting; **knock-knock (275-281)** on the wall; a sigh |
| 312-325 | a huge shadow (low rumble + whoosh), **the BLADE: "SHHNK!" (325)** + a deep thud; red alarm tone |
| **346-367** | the wall cracks (KRAK!), rubble crumbles, dust |
| 374-394 | running feet (cartoon scramble) |
| **396** | the MIX: a fizzing chemical crash + a sparkly whoosh swirl |
| **418** | THE PEAK: hard cut, a HUGE cartoon "BOOM!" (big comic explosion, not scary) + a ringing ear whine (to 440) |
| 459-483 | the gas cloud appears: a sneaky "hehe" + bassoon tiptoe |
| 484-513 | tiptoe pizzicato up BEAN's face |
| **525** | the eye POKE (two "boink"s) + BEAN's "OW" squeal |
| 526-556 | portal whoosh into the eye; electronic control-room hum from 540 |
| **550** | ZAP (electric sting x3, nerve yelps) |
| 556-600 | ALARM BELLS ringing |
| **602** | PANIC: the big red button SLAM + a klaxon, scurrying feet |
| **625-629** | the valve wheel squeaks, then SPRINKLERS + FIREHOSES blast (water roar) |
| 655 | the room floods (sloshing, a rubber-duck squeak) |
| **668-685** | the gas is washed out (a big wave WHOOSH + the cloud's tiny angry "hey!") |
| 686-726 | portal whoosh into the water (underwater bubbles) |
| **719** | THE TURN: night: crickets, an owl, a soft mysterious celesta sting on "Now the weird part"; a water drip + ripple in the puddle (728) |
| 786 | the onion's innocent "who, me?" (tiny squeak) |
| 823 | helmet clank + shield "tink" |
| 853 | rabbit hops (soft boing boing), sniff sniff (864) |
| **875** | CHOMP! |
| **880** | the onion's gas POOF (a soft "pfff") |
| 884-905 | the rabbit bawls "WAAAH", running off (fading) |
| 893-905 | the onion's eyes squeeze shut (a nervous gulp) |
| **905-918** | the eyelids OPEN: a deep horror-movie organ / string sting; the kitchen at night (a clock ticking, rain on the window) |
| 933-956 | POV trembling (a heartbeat), **the basket onions SCREAM (941)** |
| **986** | "monster": a thunder crack + the knife glint "shing!" |
| **1004** | the light switch CLICK: the horror stops dead, warm kitchen ambience back |
| 1006-1044 | BEAN sobbing (comic wail + sniffles) |
| **1018-1030** | the white flag rises (a tiny wavering kazoo "surrender" toot) |
| 1032 | tissue pluck + a big honking nose-blow; button sting at 1036 |

## Looks (looks.ts; first pass in place)
kitchen (warm low golden sun through the back window behind BEAN, a honey backlight, long shadows toward us, blue shade)
-> cell (pale gold, light filtering down through the onion's translucent layers: paper-lantern cosy) -> cut (the blade's
shadow: tense dim red) -> mix (hot chemical acid-green key, magenta shade) -> **peak** (the kitchen under a hard pop-art
warm-white key, magenta-navy shade) -> gas (hazy sickly yellow-green) -> eye (cool clean cyan-white, lit by the window)
-> panic (red alarm) -> flood (aqua, caustics) -> **night** (THE TURN: silver moonlight, deep indigo shade, a warm far
farmhouse window) -> monster (the kitchen at night: cold blue moon key, near-black shade; the horror under-light is cast's
drawing + lightfx's glow) -> button (the lights back on: warm deep-orange sunset). SUN_FROM {3:1}: looks sharing a shot (or
a SUN_FROM pair) must keep equal sunAz/sunEl (kitchen = peak = gas; cell = cut = mix; eye = panic = flood; monster =
button; night alone).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/on_<name>/videos/onion/` (already created from the base;
merge base = /home/user/lookmatch/onion_base). Edit ONLY your owned files; you may ADD files with your own prefix. Do NOT
edit story.ts / world.ts / Onion.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally
from W/BEAT and tell the lead. Other modules' exports in your sandbox are PLACEHOLDERS with the final names and types:
code against the names; the lead merges.

| agent | sandbox | owned files |
|---|---|---|
| 1 SETS | on_sets | `sets.ts`, `sets_*.ts` |
| 2 INTERIOR | on_interior | `cell.ts`, `cell_*.ts`, `eyeroom.ts`, `eyeroom_*.ts` |
| 3 CAST | on_cast | `cast.ts`, `cast_*.ts` |
| 4 PROPS + FX | on_fx | `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts`, `fx_lids.tsx` |
| 5 LOOKS + LIGHT | on_looks | `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |

### 1. SETS: `sets.ts`, `sets_*.ts` (sandbox on_sets)
Contract (keep names/types): `KITCH {x0,x1,backZ,ceilY,frontZ}`, `COUNTER {x0,x1,z0,z1,top}`, `type Win` (place
"kitchen" | "field"), `WINDOWS: Win[]` ([0] = the kitchen window, [1] = the farmhouse window), `LAMP_AT` (== story LAMP_L,
exactly), `BASKET_AT`, `BED {x0,x1,z0,z1,soilY}`, `BULBS: V3[]` ([0] == FIELD + story HERO_L, exactly), `PUDDLE_AT` (==
FIELD + story PUDDLE_L, exactly), `PUDDLE_R`, `MOON_AT`, `MOON_R`, `class Sets { root; update(id,t,f,cam) }` (hide each
place by SHOTS place). Technique: ear/sets_cabin.ts + sets_bol.ts + sets_kit.ts + sets_tex.ts.
- THE KITCHEN (shots 1, 3, 6): a small, warm, lived-in kitchen people want to cook in: butter-yellow walls with a fine
  painted texture, sage-green cabinets with brass knobs, a checkerboard or terracotta floor, open shelves (jars of pasta,
  spice tins, a cookie jar shaped like a bean), a copper pan rack, a dish towel, a fridge with magnets + a child's drawing
  of an onion with angry eyebrows (gag), a wall calendar, a radio. The ISLAND COUNTER: butcher-block top with knife marks,
  painted front panels. The WINDOW behind-left of BEAN (a real hole in the wall so the low sun comes through): a sill with
  a potted herb + a garlic braid, gingham half-curtains, a painted golden-hour VIEW (garden, a fence, low sun in a peach
  sky). The pendant LAMP over the island (enamel shade). The wicker BASKET at BASKET_AT (its onion cards are cast's). The
  shot 1 camera is ~1 m in front of the onion looking -z: the back wall + window must read crisp behind BEAN. SHOT 6 is
  the SAME kitchen at night until 1004: the window view must swap to a NIGHT view (dark blue, the moon, rain streaks:
  crossfade by endAt.lights / SHOTS id) and the swap back to SUNSET at 1004-1016 (button). The shot 6 POV camera sits ON
  the board (y ~1.0) looking UP: the ceiling + lamp + the top of the cabinets are in frame: dress them (beams, a hanging
  plant).
- THE GARDEN at night (shot 5): a cosy moonlit vegetable patch: the RAISED BED (weathered planks, nail heads) with its
  front board cut away: the soil CUT FACE at z +0.7 = a lovely painted cross-section (dark crumbly soil, pebbles, an
  earthworm with a nightcap (gag), roots, little burrows) with soft pockets where the onion cards sit (BULBS), and green
  onion SPROUTS above the soil over each bulb (3D, ink-lined); neighbour beds (carrots, a cabbage), a picket fence, a
  watering can, a scarecrow far back (gag: it has its own tiny goggles), dewy grass, the far FARMHOUSE with one warm lit
  window (WINDOWS[1]), dark hills + trees in silhouette, stars, the MOON disc (MOON_AT, a crisp pale disc with soft craters).
  The PUDDLE (PUDDLE_AT, PUDDLE_R) on the path in front: a flat dark mirror showing the moon's reflection + a few stars
  (it is the portal 3 landing: seen almost top-down from ~0.3 m at fov 50: crisp, round, readable; a gentle ripple ring
  is fine, deterministic). Rabbit path: keep x -2.6..+3.0, z 0.7..1.3 (in front of the bed) clear of tall stuff.

### 2. INTERIOR: `cell.ts`, `cell_*.ts`, `eyeroom.ts`, `eyeroom_*.ts` (sandbox on_interior)
Contract: cell.ts `CELL {x0,x1,z0,z1,h,roof}`, `WALL {x0,x1}`, `ENZ_HOME`, `SUL_HOME`, `MIX_AT`, `BLADE_X`, `BLADE_Z`,
`bladeY(id,t)`, `wallBreak(id,t)`, `class Cell { root; update(id,t,f,cam) }`; eyeroom.ts `ROOM_E {x0,x1,z0,z1,h}`,
`WINDOW_AT` (== EYE + story WINDOW_L, exactly), `WINDOW_R`, `OUTSIDE_Z`, `DESK_AT`, `DESK_W`, `class EyeRoom { root;
update(id,t,f,cam) }`. You may move points slightly (tell the lead); keep the cameras' clearances (story.ts CAMS shot 2:
z 1.4..6.5 in front of the cut face, up to y 2.7 for the roof view; portal 0 lands ~0.8 m in front of the plaque; shot 4:
the cameras stand at z -0.15..3.0 inside the open-backed room; portal 3 pushes to ~0.3 m from the window glass).
Technique: ear/ear.ts + ear_kit.ts + ear_room.ts + ear_tex.ts, knuckle/joint*.ts, funny/arm_town.ts.
- THE ONION CELL (shot 2): it must read on a phone, in one glance, as BOTH "inside an onion" AND "two tiny flats with a
  wall between". The CUT FACE (front edges at z +1.0, the roof, the floor slab, the side walls): a sliced-onion section:
  glossy translucent cream-white flesh with fine parallel veins + a thin purple-skin edge on the outer layer, ink-lined.
  ABOVE the roof: the onion's curved translucent LAYERS arching overhead like a cathedral of paper lanterns (backlit by
  the kitchen sun = the cell look's sky), neighbour cells as rows of similar little buildings receding left + right
  (lit windows; sells "every onion is millions of these"). The LEFT flat = the ENZYME's: a tidy little LAB: a bench with
  flasks, a chalkboard of formulas, a framed diploma "ALLIINASE, PhD", a pot plant, a clock; the RIGHT flat = SULFUR's: a
  slobby bachelor pad: a saggy yellow sofa, pizza box, a lava lamp, a poster "EAU DE SULFUR", a little rubber duck, a fan
  blowing stink lines. The DIVIDING WALL (thick, brick or poured onion-flesh, a hairline gap where light leaks through:
  they press to it) with the props' plaque on its front face (leave the face clear: 0.5 x 0.6 around PLAQUE_L). THE
  BLADE (bladeY): a GIANT gleaming steel kitchen-knife blade (a crisp mirror-ish gradient, a bevelled edge, a riveted
  bolster + the wooden handle way up out of frame), coming down in the plane x = BLADE_X through the roof, the wall and
  into the floor: the roof splits along its line (the slab halves tilt apart a little), juice droplets. wallBreak: the
  dividing wall CRACKS (a zigzag), then CRUMBLES into chunky ink-lined blocks that tumble + settle (pure function of k;
  pieces never pop), leaving a jagged gap so the two can run through (gap clear by k 0.7, a 1.0 m wide floor lane round
  MIX_AT).
- THE EYE CONTROL ROOM (shot 4): mission control behind BEAN's eye: the FRONT wall curved like the inside of an eyeball
  (white plaster with pink "vein" pipes and rivets), the big round WINDOW = the cornea (a thick glass porthole in a chunky
  ring labelled "CORNEA - DO NOT TOUCH"; the glass a very faint blue sheen, crisp; outside: a painted blurry golden
  kitchen at OUTSIDE_Z + BEAN's giant eyelashes curving round the top edge (gag)); the SENSOR DESK (old CRT screens
  showing "AIR QUALITY: OK" -> a green squiggle on sting, rotary phones, a coffee mug "WORLD'S BEST NERVE"), wall
  screens, cables, a framed photo of BEAN, a "DAYS WITHOUT ONION INCIDENT: 0" counter board (gag; the digit can be
  static 0). Leave the left wall around VALVE_AT, the right console area round PANIC_AT and the ceiling sprinkler + bell +
  beacon spots for props. The floor must look good under the props' flood water (tiled with a drain).

### 3. CAST: `cast.ts`, `cast_*.ts` (sandbox on_cast)
Contract: `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)`, `handAt(id,t,who)`, `BEAN_SC`, `BEAN_K`, `BEAN_EYE_AT` (==
story BEAN_EYE_L: draw his right-eye pupil there in shots 1, 3, 6), `ONION_AT` (== story ONION_L), `ONION_SC`, `HALF_DX`,
`BASKET_ONIONS`, `FOLK_SC`, `enzAt(id,t)`, `sulAt(id,t)`, `GAS_SC`, `gasAt(id,t)`, `NERVES`, `NERVE_SC`, `nerveAt(id,t,i)`,
`FIELD_SC`, `RABBIT_SC`, `HERO_AT`, `RABBIT_FROM`, `RABBIT_AT`, `RABBIT_TO`, `rabbitAt(id,t)`. All drawings NEW (technique:
ear/cast_bean.ts + cast_folk.ts + cast_mol.ts + cast_kit.ts, bridge/toon.ts Pen). Expressions land 0-3 frames before their
word. One feeling per line.
- BEAN (shots 1, 3, 6; STANDING behind the counter, card yaw FIXED 0): apron over a striped tee (the apron reads "CHEF" in
  big friendly letters), messy hair, a chef's toque slightly too big (it
  flies off at the peak), the knife in his right hand (screen left; a friendly cartoon chef's knife). Shot 1 WARY
  (hookAt.wary: a squint, lips pursed, knife up), GULP (hookAt.gulp: eyes widen, a swallow). Shot 3 **THE MEME**
  (boomAt.pop): eyes HUGE + round, mouth a wide "O", hair + eyebrows blown straight BACK, the toque launched; alternate 2
  drawings on boomAt.buzz (jitter, not strobe); boomAt.settle: a stunned blink with frazzled hair; boomAt.poke: eyes
  squeezed shut, mouth "OW"; boomAt.sting: watering eyes, a wobbly lip (one feeling: the sting). The pupil of his right
  eye MUST sit at BEAN_EYE_AT when his eyes are open (516-526: fx's iris card overlays it for the portal; make his eye
  ~EYE_D wide so the card matches). Shot 6 THE MONSTER (endAt.loom, pov): seen from below: a tall, looming pose, knife
  HIGH, the face under-lit like a flashlight-under-the-chin story (light from BELOW: bright chin + nostrils + brow
  undersides, dark eye sockets with two tiny glinting pupils, a manic grin that is actually just concentration), the
  apron catching the glow; endAt.monster: the eye glints. THE BUTTON (endAt.sob, sniff): sobbing buckets (crumpled face,
  quivering lip, two tear streams arcing off his cheeks: fx draws the fountains, you draw the face), the knife lowered,
  then (sniff) knife set down, dabbing his eyes with a tissue.
- THE ONIONS: the hero kitchen onion (ONION_AT, ONION_SC): a round golden-brown onion with papery skin, a little sprout on
  top, a tiny face. Shot 1: calm -> tick (a 2 Hz wobble, one sweat drop) -> on hookAt.fuse its sprout becomes a curled
  FUSE (fx adds the sparks), its face goes "uh-oh". Shot 3: two HALVES (HALF_DX apart) showing the white rings inside,
  each half with half a face (dazed, X eyes) under the mushroom cloud. Shot 6: a FRESH whole onion, hidden while
  endAt.pov > 0.5 (the camera IS it), then (button) seen on the board trembling, slowly raising a tiny WHITE FLAG on a
  toothpick (endAt.flag 0..1; the flag waves gently). The BASKET onions (3, smaller): peek nervously over the rim in
  shots 1 + 3; SCREAM in shot 6 (endAt.scream: mouths wide, one faints backwards). The garden onions (BULBS, FIELD_SC):
  asleep in the soil (nightcaps on two), the HERO (BULBS[0]): fieldAt.innocent: root-hands up, wide innocent eyes "who,
  me?"; fieldAt.defend: an acorn-cap helmet + a bottle-cap shield, a brave pout; on the chomp: a bite mark on its top, it
  puffs (fx's poof) and looks smug as the rabbit flees; 888-905: eyes widen at us, then squeeze shut.
- ENZYME + SULFUR (shot 2, FOLK_SC): two chemicals in labelled suits, pantomime-hostile neighbours who secretly want to
  meet. ENZYME: lavender lab coat, goggles, scissor-hands, a name badge "ALLIINASE (enzyme)"; SULFUR: a yellow hazmat-ish
  onesie with a "S" chest badge, stink lines, a grumpy stubble. home: each in his flat doing his thing (enzyme pouring a
  flask, sulfur on the sofa); cellAt.plates: each points at his own nameplate; cellAt.yearn: each leans on the wall from
  his side, a glass to the wall, longing (yearning: ONE feeling); knock: knuckles up; cellAt.shadow/blade: they look UP
  in horror; run: they see each other through the gap, gasp, RUN; mix: crash + grab hands + spin (draw a combined "swirl"
  pose for mix > 0.5: two-drawing alternation, no strobe), they turn greenish (they're becoming tear gas).
- THE GAS CLOUD (shots 3 + 4, gasAt, GAS_SC): a sneaky little yellow-green tear-gas cloud with stubby arms, a cheeky grin,
  maybe a burglar's eye-mask (gag). Shot 3: rises rubbing its hands (459-483), tiptoes up BEAN's face (484-513), the
  two-finger eye POKE on boomAt.poke (525). Shot 4: OUTSIDE the window (drawn bigger: it is close to the glass), squishes
  its face on the glass, blows wisps through the seal; eyeAt.wash: knocked away by the water, shaking a tiny fist.
- THE NERVE GUYS (shot 4, NERVES / nerveAt, NERVE_SC): three wiry little yellow "nerve ending" technicians (frizzy
  dendrite hair, headsets, a clipboard). sting: ZAPPED: hair straight up, coffee flying; alarm: frozen; panic: running in
  circles, one hugging a pillar, the chief SLAMS the PANIC button (602: he must be at props PANIC_AT on 598-606: extend
  nerveAt for i = 0); flood: a nerve spins the TEAR DUCT valve (625); floating in RUBBER RINGS on the flood (one snorkel,
  one duck ring); cheer: arms up.
- THE RABBIT (shot 5, rabbitAt, RABBIT_SC): a cute fluffy grey-white bunny, big ears, a cotton tail. Hops in (853),
  sniffs (864), digs at the hero onion, CHOMP (875), then (cry) its eyes GUSH twin tear fountains (fx draws the water),
  mouth wide "WAAAH", and it runs off on its back legs (flee), never hurt.

### 4. PROPS + FX: `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts`, `fx_lids.tsx` (sandbox on_fx)
Contract: props.ts `BOARD_AT`, `BOARD_SIZE`, `TIMER_AT`, `timerTick(id,t)`, `RECIPE_AT`, `TISSUE_AT`, `GOGGLES_AT`,
`PLAQUE_AT` (== ONION + story PLAQUE_L, exactly), `PLAQUE_R`, `NAME_ENZ_AT`, `NAME_SUL_AT`, `plateGlow(id,t)`,
`STATUS_AT`, `STATUS_SIZE`, `statusFlip(id,t)`, `PANIC_AT`, `panicPress(id,t)`, `BELLS`, `bellRing(id,t)`, `BEACONS`,
`VALVE_AT`, `valveTurn(id,t)`, `SPRINKLERS`, `NOZZLES`, `floodY(id,t)`, `SIGN_F_AT`, `class Props { root;
update(id,t,f,cam) }`; fx.ts `LENS_AT` (== story ONION_L + LENS_DZ, exactly), `IRIS_AT` (== story BEAN_EYE_L + 0.02 z,
exactly), `CLOUD_AT`, `cloudH(id,t)`, `fxAt(id,t,cam): FxPlace[]`; fx_lids.tsx `PovLids({open, pov})`.
- props.ts (3D): the kitchen: a chunky wooden CUTTING BOARD (knife scars, a handle hole); a red TOMATO KITCHEN TIMER that
  wobbles on timerTick (it ticks WITH the onion: gag); the COOKBOOK on a little stand (open, readable in the button:
  "FRENCH ONION SOUP / Step 1: chop the onion" + a drawing of a crying chef); a TISSUE box (one tissue sticking up: BEAN
  pulls it at 1032); a pair of SWIM GOGGLES hanging on a hook on the back wall labelled "ONION GOGGLES" (never used: the
  gag is they were right there). The cell: the round "DO NOT MIX" hazard PLAQUE (yellow + black chevrons, a
  skull-and-crossbones made of an onion + two knives, "DO NOT MIX"; it is the portal 0 landing: crisp at fov 44 from
  ~0.8 m, centred EXACTLY on PLAQUE_AT), the two NAMEPLATES ("ENZYME" lab-style, "SULFUR" scrawled; they light on
  plateGlow), the roof STATUS board (a little stadium scoreboard: "ONION STATUS: WHOLE ✓" in green, flips on statusFlip to
  "CUT!" in flashing red; redraw only on change). The eye room: the PANIC console (a big domed red button under a
  flip-up guard labelled "PANIC (in case of onion)", pressed on panicPress), three brass ALARM BELLS (clappers swing on
  bellRing), two red rotating BEACONS (lightfx spins their light), the TEAR DUCT valve wheel (red, spokes, a brass plate
  "TEAR DUCT", turns on valveTurn), ceiling SPRINKLER heads, two FIREHOSE reels + brass NOZZLES (on stands, aimed at the
  window along NOZZLES.dir), the FLOOD water surface (a glossy aqua plane at floodY with soft ripples + a few floating
  props: a rubber duck, a mug, a clipboard; transparent, depthWrite false, never z-fights the floor: hide it at y < 0.01).
  The garden: a little hand-painted sign "BEWARE OF THE ONION" (gag) by the bed.
- fx.ts (cards): see the fx.ts header for the full list, in order: shot 1 "tick" letters, FUSE sparks + smoke curl, the
  "BOMB" tag (fx owns it; cast's onion just has the fuse sprout), BEAN's sweat drop, the MAGNIFIER LENS (a brass-rimmed
  round lens with a handle, opening on hookAt.lens; inside, a crisp cartoon of onion cells = little apartment blocks; it is
  the portal 0 out face: centred EXACTLY on LENS_AT, LENS_D across, crisp at 1024 px as the camera pushes to ~0.25 m);
  shot 2 "knock knock", the blade's GLINT + "SHHNK!" (325), crack lines + dust puffs + "KRAK!" (346-367), the MIX swirl
  ribbons + sparkles (396); shot 3 the MUSHROOM CLOUD (onion-shaped! a cartoon cloud with an onion-dome cap, rising on
  cloudH, two-drawing buzz), the giant "BOOM!" letters, blast lines, then gas wisps, "hehe", the POKE stars (525) + tear
  beads, and the IRIS close-up card (a detailed cartoon iris + pupil matching cast's eye, fades in 516-522, crisp at 1024
  px; it is the portal 2 out face, centred EXACTLY on IRIS_AT, EYE_D across); shot 4 seeping wisps at the window seal,
  ZAP stars (550), "RING RING" (556+), "PANIC!" (602), sprinkler SPRAY cones, firehose JETS from NOZZLES (arcs of water
  with foam), splashes, "WHOOSH" (668); shot 5 "?" (786), "sniff sniff" (864), "CHOMP!" (875), the onion's gas POOF
  (880), the rabbit's twin TEAR FOUNTAINS (884-905, arcs of drops) + "WAAAH"; shot 6 "AAAH!" screams (941), the KNIFE
  GLINT star (986), BEAN's twin tear fountains in the button (1006+), "*sniff*" (1032). Two-drawing alternations, never a
  per-frame strobe; scale/fade in, never pop.
- fx_lids.tsx (DOM overlay over the whole frame, drawn by Onion.tsx from 893): the onion's EYELIDS (papery onion-skin
  lids, purple-brown with fine veins, a cartoon lash line, slightly curved edges) closing 893-905 (`open` 1 -> 0) and
  opening 906-918 (`open` 0 -> 1) onto the POV; while `pov` > 0 keep a soft dark eye-shaped vignette at the edges, and a
  quick nervous half-blink around 950 (derive from the frame; keep it pure). It must never cover the frame centre once
  open; `pov` falls to 0 at 1004-1010 (the lights snap on).

### 5. LOOKS + LIGHT: `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox on_looks)
Contract: `LookDef`, `LOOKS: Record<Look, LookDef>` (all 12 looks), `class LightFx { root; update(id,t,f,cam,sunDir,
look) }`.
- looks.ts: tune ALL 12 looks per RULE 3 (the first pass + the colour arc are in the file header). Equal az/el inside
  each sun group (see Looks above). Check every look on stills, including the ramps (320, 392, 450, 597, 633, 1010), the
  PEAK (421) and THE TURN (712-760: the moonlit garden must feel like a DIFFERENT, mysterious world at once). The onion
  cell and the eye room have no real sky: their "sky" colours only show past the dioramas' edges / through gaps, so keep
  them as backdrops that frame the set (cell: warm glowing layers; eye: a soft dark vignette). "monster" must be DARK but
  readable: BEAN's silhouette + knife must read against the window; the horror under-light is cast's drawing + your glow.
- lightfx.ts (all NOINK, transparent, depthWrite false): see the lightfx.ts header: kitchen window SHAFTS + motes
  (shots 1, 3, 6; through sets WINDOWS[0], aligned with the frozen sunDir, toward the camera across the counter), the
  pendant lamp glow; the gas haze (a soft yellow-green veil round the cloud, shot 3 after 450); the monster under-glow
  rising from the board (swells on endAt.monster) + a cold moon shaft + two soft thunder pulses in the window at 986-994
  (no strobe; the frame flash is NOT used); the warm sunset shafts after 1004; the onion cell's filtered layer glow + god
  rays, the blade's glint (cut), the MIX glow at MIX_AT; the eye window glow + its pool on the desk, the BEACON sweeps
  (props BEACONS, rotating on eyeAt.alarm), water CAUSTICS on the walls in "flood"; the moon glow + moonbeams, the
  farmhouse window glow (WINDOWS[1]), a few FIREFLIES, low ground mist (keep the soil cut face crisp). Keep backgrounds
  SHARP: glow, don't fog out detail.

### cam (lead, second wave): story.ts CAMS / RIDE / PORTALS only, after the merge.

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives are the
  lead's exception; world.ts exempts BEAN's card from the near-cull for portal 2: the IRIS card covers his eye).
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (bulbs, jars, neighbour cells, rubble), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/on_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/on_<name>/index.tsx COMP=OnionShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/onion/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use a temporary DEBUG camera in your own module if they don't show your work, but
  turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 10, 62, 88, 100 | cell 136, 175, 246, 275, 325, 350, 396, 410 | peak 421, 432 | gas 474, 511, 525 |
  eye 550, 570, 602, 630, 660, 675 | garden 728, 760, 786, 823, 860, 875, 892 | monster 920, 945, 986 | button 1010, 1025,
  1040.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
