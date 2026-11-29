# "Off and On Again" (why your foot falls asleep): build brief (shared by all agents)

Bean Stories short #21. Vertical cartoon science short, 36.2 s (TOTAL **1086 frames @ 30 fps** = voice 35.02 s + ~1.2 s
reboot-chime button), final render 2K (1440x2560). The bar is "Tiny Bomb" (src/videos/onion, just finished: this
skeleton copies its architecture 1:1) and "Secret Tunnel" (src/videos/ear). Make it insanely good AND FUNNY. House style:
flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black
ink lines. Family-friendly (the giant butt is cartoony + tasteful: a big round pair of denim jeans with a back pocket, no
anatomy; the IT guy is a GENERIC cartoon, no real-person likeness; nobody gets hurt). ZERO glitches (renders unattended).
**Backgrounds SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, already wired in
Asleep.tsx; captions take a per-frame `y`, Asleep.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("When your foot falls asleep, it's not really asleep. You squished a cable."). It
   climbs to ONE twist: the tingling isn't damage, it's your nerve REBOOTING. Deadpan IT-support button: "Have you tried
   turning it off and on again?" (the lights click off on "off" and on on "on", and the foot boots up with a startup chime).
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous moves, RIDEs
   (flights along the nerve) + portal transitions. Exactly ONE hard cut (the peak, shot 3, "Pins and needles!").
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns (golden living room with
   blind-striped sun -> the sunny peach meadow inside the leg -> the butt's cold SHADOW on "sit" -> the stale office of
   BRAIN HQ getting "nothing" -> the sun floods back when you stand up -> magenta/cyan CHAOS for "static" -> the pop-art
   PEAK -> THE TURN "Now the weird part": the sun drops, cool evening BLUE -> the IT help desk (deep blue, monitor glow) ->
   the dusk living room -> lights OFF on "off" -> back on WARM on "on").
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak (shot 3, "Pins and needles!").

## Read first
- Script/facts: /home/user/asleep-short/SCRIPT.md; words: /home/user/asleep-short/voice/words.json (-> words.ts,
  generated: W = word starts (s), WF = word frames; repeats get suffixes: your..your8, foot..foot3, asleep2, you..you5,
  a2, the..the5, and..and4, it..it3, its2 ("It's your nerve"), on2 ("and on again"), up2 ("stand up"), brain..brain3,
  gets2, messages2, nerve2, have2, as2; "it's" -> its, "don't" -> dont, "pressure's" -> pressures, "isn't" -> isnt).
- Timeline + contracts: **src/videos/asleep/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, lineAt, brainAt, peakAt, itAt, endAt;
  contract points BEAN_SIT_L, BEAN_UP_L, FOOT_L, FOOT_UP_L, XRAY_L/XRAY_D, XRAY2_L/XRAY2_D, MASK_L/MASK_D, TV_L/TV_N,
  SIGN_L/SIGN_D, SQUEEZE_L, BRAIN_O, FOOT_LAMP_B, SPIN_L/SPIN_D, POWER_L/POWER_D; CAMS / RIDE / PORTALS). Key everything
  off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Line, BrainHQ, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`,
  then draws `castAt()` character cards + `fxAt()` effect cards. Composition = Asleep.tsx (captions + watermark + the
  peak flash). Card near-cull: cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean" or "foot"
  (the portals push close to them).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred at y ~1345 (band ~1270-1420); the
  hook 0-86 moves them to y ~1630, the x-ray push 86-128 to ~1690, the peak 786-862 to ~1650, the button 992-end to
  ~1650. Keep faces, the sign / lamp labels / chalkboard / progress bar / TV text and key gags out of both.
- Technique (READ-ONLY): **onion/*** (closest sibling: sets_kitchen.ts + sets_kit.ts + sets_tex.ts = a cosy room with its
  window light; cell*.ts = a cutaway dollhouse diorama; eyeroom*.ts = a retro control room; cast_bean.ts (meme face) /
  cast_folk.ts / cast_critters.ts / cast_kit.ts; fx.ts / fx_draw.ts = bursts, the magnifier LENS portal card, mushroom
  cloud; props.ts / props_tex.ts = plaque, nameplates, STATUS board, panic console, flood; lightfx.ts / lightfx_kit.ts =
  window shafts, beacons, caustics, fireflies), ear/* (cabin + organic tunnel), knuckle/*, funny/* (a little town in an
  organic interior). Quality bar: /home/user/onion-short/tiny_bomb_2k.mp4 and /home/user/ear-short/secret_tunnel_2k.mp4.
- Smoke stills of this skeleton: /home/user/remotion-demo/out/asleep/sk_60.jpg (the hook: BEAN + the masked foot),
  sk_500.jpg (the flight out of BRAIN HQ). Placeholders everywhere: grey boxes + labelled blobs at the contract positions.

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| ROOM | (0,0,0) | a cosy LIVING ROOM at GOLDEN HOUR (shots 1, 3, 5). Floor y 0. Back wall front face z -2.0 with the WINDOW + venetian BLINDS behind-left of BEAN (centre (-0.55,1.35,-2.0), 1.4x1.2): the low sun comes through the slats from BEHIND (a backlight): long STRIPED shadows run toward the camera across the rug. SOFA against the back wall x -1..+1, z -1.95..-1.15, seat 0.42. RUG x -1.3..1.3, z -1.15..0.6. Shot 1: BEAN SITS on the rug on his tucked leg, leaning on the sofa: seat BEAN_SIT_L (-0.25,0,-0.75), head ~0.82, card yaw FIXED 0; his sleepy FOOT card at FOOT_L (0.12,0.09,-0.52). The X-RAY circle over his tucked leg XRAY_L (-0.12,0.2,-0.48) d 0.3 (portal 0 out face). Shots 3 + 5: he STANDS on his right leg, soles BEAN_UP_L (-0.18,0,-0.62), head ~1.3, holding the sleepy foot up at FOOT_UP_L (0.1,0.45,-0.44); x-ray 2 XRAY2_L (0.1,0.45,-0.36) d 0.2 (portal 1 out face); the POWER logo on the foot's sleep mask MASK_L (0.1,0.49,-0.42) d 0.06 (portal 2 in face). TV on a low stand front-right, screen centre TV_L (0.6,0.62,-0.32), normal TV_N (-0.38,0,0.925) (cheated toward the camera). Floor LAMP (-1.4,1.45,-1.7). CAMERA SPACE = z 0.3..3.5 (keep empty; the room's front is an open cutaway). |
| LINE | (1000,0,0) | INSIDE THE LEG, one continuous landscape (shot 2). Peach-pink MUSCLE meadow, ground y 0 round the squeeze, rising up a long hill to the BRAIN HQ plateau (y 2.9) behind-right (line.ts groundY). FOOT HQ (a red-brick sorting office) x -4.2..-2.6, z -1.5..-0.3, h 1.9; its round sign SIGN_L (-3.4,1.5,-0.27) d 0.44 (portal 0 in face); its door (-3.0,0,-0.25). The NERVE CABLE (r 0.13, centre y 0.32 on trestles) line.ts CABLE_PTS: from FOOT HQ (-2.9) through the SQUEEZE SQUEEZE_L (0,0.32,0.1) and up the hill into BRAIN HQ, ending at the FOOT lamp socket. The giant BUTT comes down over the squeeze (BUTT_AT, 2.6 m wide). BRAIN HQ: origin BRAIN_O (7.0,2.9,-8.5); B-local room x -2..2, floor 0, back wall face z -1.5, open (cut-away) front z +1.5, ceiling 3.0, a pink brain-dome shell above; back wall: CHALKBOARD (-1.25,1.45), LAMP BOARD (0.35,1.45; FOOT lamp FOOT_LAMP_B (-0.4,1.1,-1.46)), brain TV (0.35,2.45). Cameras: in front of FOOT HQ + the squeeze at z 0.8..4.5; at HQ at B z 1.8..4.5 (the plateau). |
| IT | (3000,0,0) | THE IT HELP DESK inside the nerve (shot 4; THE TURN light). Floor y 0, x -2..+2, back wall face z -1.6, ceiling 2.6, open front. The nerve CABLE across the back wall (y 2.05, z -1.42). The big WALL SCREEN (centre (0.05,1.45,-1.58), 1.6x0.95): the LOADING SPINNER SPIN_L (0,1.62,-1.57) d 0.28 (portal 1 in face) and the "REBOOTING..." bar under it; the round FOOT POWER button POWER_L (0.95,1.35,-1.57) d 0.18 (portal 2 out face). Help DESK right (top centre (1.45,0.74,-0.95)) with the DIAGNOSTIC monitor (1.4,1.0,-0.95); the IT guy's soles (0.5,0,-0.55); server racks left (-1.55 / -0.95). Cameras at z 0.4..3.2. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-114 | ROOM | room | golden-hour living room, a low sun through the blinds behind BEAN, long striped shadows across the rug. Wide (0-6): BEAN on the floor, sitting on his leg, gaming HARD (tongue out, thumbs mashing, the TV flashing "pew pew"); "When your foot falls asleep" (0-35) push in, lands 25 on the FOOT: it wears a SLEEP MASK, a "Z" floats up (asleep 27); "it's not really asleep" (39-75): it SNORES, a snot bubble swells and pops on "asleep" (59); a beat: BEAN glances down, puzzled (70-84); push to his tucked leg (70-86): "You squished a cable" (81-110): a round X-RAY circle opens (85-92) over his thigh: inside, the glowing nerve cable flattened like a stepped-on garden hose ("squished" 87, "cable" 100); PORTAL 0: push INTO the x-ray circle (102-124) |
| 2 LINE | 114-786 (dissolve 108-120) | LINE | line -> crush (242-262) -> brain (386-404) -> crush (496-512) -> line (524-548) -> static (712-734) | portal 0 lands on the round FOOT HQ sign (124; "Your nerves" 124-138); pull back (128-141): FOOT HQ + the glowing cable snaking off across the meadow: "are wires" (142); "carrying messages" (156-178): the MESSENGERS (little envelope guys on roller skates, each with its message: "TOES: COLD!", "ITCHY!", "SOCK SLIPPING!") pop out of FOOT HQ's door and hop onto the cable (167); RIDE 1 (176-208) with the lead messenger zooming along the cable: "from your foot up to your brain" (179-236), lands looking up the line at BRAIN HQ on the hilltop (208): its sign + one lamp light up, ding ("brain" 212); "Sit on your leg too long" (244-282): a GIANT shadow falls (light -> crush), low camera looking up: a gigantic denim BUTT descends from the sky (the messengers freeze, look up, gulp) ("long" 269); "and you crush the wire" (283-320): it SITS: SQUISH (293), dust ring, the trestles wobble, the cable flattened, downstream goes DARK ("wire" 304); glide left (320-338): "The messages stop" (326-360): the JAM behind the butt: messengers piled up, honking (HONK), one reads a newspaper, one taps his watch, the cable BULGES behind the pinch like a kinked hose ("stop" 344); RIDE 2 (362-402) up the dark cable to BRAIN HQ (light -> brain): "Your brain gets..." (370-400) "...nothing" (417): the switchboard room, the FOOT lamp DARK, the two operators wait on a dead line ("hello? hello?"), a TUMBLEWEED rolls across the floor (gag beat, a cricket); glide to the chalkboard (440-462): "As far as it knows, you don't have a foot" (447-500): an operator squints at the body-map chalkboard, then ERASES the foot with a sponge ("foot" 485); a "MISSING: FOOT" poster on the wall; RIDE 3 (494-520) back down the hill into the butt's shadow: "Then you stand up" (504-530): the butt LIFTS off into the sky ("up" 523; light -> line, the sun floods back); "The pressure's gone" (541-570): the cable springs back round: BOING (557), the glow rushes back down the line; "and the nerve freaks out" (571-615): the cable THRASHES like a garden hose turned on full, sparks spray, trestles rattle ("freaks" 588); "It fires random signals" (625-675): the jammed messengers are flung every which way, wrong notes fly ("TOES ON FIRE?", "FOOT IS A BANANA?", "BEES??") ("random" 643, "signals" 656); "all at once" (678-700): a STAMPEDE: every messenger rides up the line at once; RIDE 4 (680-728) with them up the hill into BRAIN HQ (light -> static): "Your brain gets pure static" (722-760): every lamp flashing at random, notes raining, operators buried in paper with smoking headsets, the brain TV = pure STATIC ("static" 749); hold to 786 |
| 3 **PEAK** + THE TURN | 786-876 (**HARD CUT in**, flash 786) | ROOM | peak -> dusk (844-858) | **"Pins and needles!" (790-830)**: BEAN standing on one leg, MEME face (fully on 789), his foot a cartoon PINCUSHION bristling with pins + crackling sparks, hair on end; he HOPS on the other leg (801-840, "needles" 805), settles into an "ow ow ow" wobble (826); "Now the weird part" (848-875): the light DROPS to cool evening blue (844-858), BEAN freezes mid-wobble, eyes sliding to camera; still on the foot ("weird" 857); x-ray circle 2 opens on the foot (858-866); PORTAL 1: push INTO it (862-890) |
| 4 IT DESK | 876-992 (dissolve 869-883) | IT | it | portal 1 lands on the round LOADING SPINNER on the wall screen (890); "That tingling" (898-915) pull back (893-912): the IT HELP DESK inside the nerve: a cosy dark-blue server room, the big nerve cable across the back wall fizzing with tidy little tingles; the IT guy (hoodie, lanyard, headset, tired eyes, a mug) in a swivel chair; "isn't damage" (917-940): the diagnostic monitor flips to "DAMAGE: NONE ✓", a stamp pop, he thumbs-up without looking ("damage" 924); glide to the bar (940-955): "It's your nerve rebooting" (945-995): the big bar "REBOOTING... 37%" ("rebooting" 963), he sips his coffee; turn onto the round FOOT POWER button as his hand drifts toward it (966-980); PORTAL 2: push INTO the button (980-1004) |
| 5 BUTTON | 992-1086 (dissolve 985-999) | ROOM (dusk) | dusk -> off (1023-1026) -> home (1031-1035) | portal 2 lands on the round power logo on the foot's sleep mask (1004); pull back (1006-1020): BEAN standing on one leg, cradling his sleepy foot like a broken gadget; the TV shows a VIDEO CALL: the IT guy, deadpan, mug in hand: "Have you tried turning it off" (998-1027): on "off" (1023) CLICK: the room lights, the TV glow and the foot's little LED go OFF (silhouettes against the blue blinds) ... "and on" (1031) CLICK: back ON, WARM; "again?" (1035-1045): the foot BOOTS: a cheerful startup CHIME (1038), the sleep mask flips up, its eyes pop open, it stretches + wiggles its toes (1046-1075), "✓ READY"; BEAN stares at it, deadpan (1035-1058) ... then a slow thumbs-up to the TV (1060), the IT guy raises his mug; the TV pops back to the game: "CONTINUE? > YES" (1068); hold to 1086 |

Transitions: 1->2 PORTAL 0: push into the round X-RAY circle over BEAN's tucked leg, 12-frame dissolve, out of the round
FOOT HQ sign (round into round) | 2 is ONE continuous place: RIDEs along the cable between FOOT HQ, the squeeze and BRAIN
HQ (no dissolves) | 2->3 THE ONE HARD CUT (BRAIN HQ static -> BEAN's meme face in the living room) | 3->4 PORTAL 1: push
into x-ray circle 2 on his foot, 14-frame dissolve, the round LOADING SPINNER (round into round) | 4->5 PORTAL 2: push
into the round FOOT POWER button, 14-frame dissolve, the round POWER logo on the foot's sleep mask (power into power).

## Beat list (frame per key word; story.ts W / WF / BEAT)
when 0, foot 12, falls 19, asleep 27 | its 39, not 45, really 51, asleep2 59 | you 81, squished 87, cable 100 | your2 124,
nerves 130, wires 142 | carrying 156, messages 167 | from 179, foot2 189, up 199, brain 212 | sit 244, leg 257, long 269 |
and 283, crush 293, wire 304 | messages2 331, stop 344 | brain2 376, gets 385, nothing 417 | as 447, knows 464, dont 474,
foot3 485 | then 504, stand 514, up2 523 | pressures 545, gone 557 | nerve 580, freaks 588, out 597 | it2 625, fires 630,
random 643, signals 656 | all 678, at 685, once 688 | brain3 727, gets2 735, pure 741, static 749 | **pins 790**, and3
801, needles 805 | now 848, weird 857, part 864 | that 898, tingling 905, isnt 917, damage 924 | its2 945, nerve2 955,
rebooting 963 | have2 998, tried 1005, turning 1013, it3 1020, off 1023, and4 1028, on2 1031, again 1035 (voice ends
1045; wav ends 1051; TOTAL 1086).

## THE PEAK: frame 789
Hard cut at **786** (BEAT.peak, one decaying warm-white flash); the meme face is FULLY on by **789** (BEAT.peakFace), one
frame before "Pins and needles!" (790-830). Why here: (1) it is the payoff of the whole build "stand up -> the nerve
freaks out -> random signals -> pure static", and the one moment the viewer FEELS it themselves; (2) cutting out of the
tiny, flickering, magenta-static BRAIN HQ to BEAN's huge face in the golden living room is the biggest scale + light jump
in the film; (3) it sits at 73 %, right before THE TURN ("Now the weird part"), so the twist lands while the audience
still has the pins-and-needles image in their head; (4) the meme reads in one glance: eyes HUGE and round, mouth a wide
gritted-teeth grimace ("EEEE"), hair standing straight up with static, standing on ONE leg, the sleepy foot a cartoon
PINCUSHION crackling with little sparks.

## Audio cue frames (sound designer; audio = /home/user/asleep-short/audio/mix.wav, muxed by out/runasleep.sh with -shortest: make mix.wav >= 36.2 s)
| frame | cue |
|---|---|
| 0-114 | warm living-room ambience (a clock, birds outside), the TV game's chiptune bleeps + button mashing (0-70) |
| 27 | a soft "Zzz" / sleep-mask snore begins (the foot snoring, gentle, to 75) |
| **59** | the big SNORE + the snot bubble POP (tiny "plip") |
| 70-84 | the game music ducks; BEAN's puzzled "hm?" |
| **87** | the X-RAY circle opens (an x-ray "vwoom" + a squeaky rubber-hose squish) |
| 100 | the "cable" label ping |
| 102-124 | dive whoosh into the x-ray; a bright outdoor meadow ambience from 118 (breeze, a cartoon lark) + a warm electric hum of the cable |
| 142 | the cable powers up (a rising electric "zhoom") |
| **156-178** | FOOT HQ's door bell, the messengers pop out (tiny "hup hup"), roller-skate rattle + a zipline "zing" (167) |
| 176-208 | the ride whoosh with the messenger (a doppler zing) |
| **212** | BRAIN HQ: a cheerful "ding" (the lamp lights) |
| **244-282** | a huge shadow: a deep rumble + a descending slide-whistle (low), the messengers' "gulp" (262) |
| **293** | SQUISH (a giant rubbery thump + a squeaky hose kink + dust) |
| 304 | the electric hum CUTS out downstream (a power-down "wuuu") |
| **331-362** | the JAM: tiny car horns HONK HONK, grumbling |
| 362-402 | whoosh up the hill |
| 386-445 | silence in BRAIN HQ: an office hum, a dial tone, an operator's "hello? hello?" (395) |
| **417** | "nothing": a tumbleweed rolls through (western wind + a lone cricket) |
| **474-490** | chalk squeak + a sponge wipe on the chalkboard |
| 494-520 | whoosh back down the hill |
| **514-530** | the butt lifts off (a big suction "SHLOOP" + an elevator "going up" ding as BRAIN HQ lurches) |
| **557** | BOING (the cable springs back) + the hum surges back |
| **580-615** | the nerve freaks out: a flailing garden-hose WHIP-WHIP, crackling electric sparks, rattling |
| **625-675** | random signals: zaps, kazoo squeaks, cartoon boings in random pitches, a "?" honk |
| **678-728** | the stampede: a rushing crowd of tiny skates + a rising whoosh up the hill |
| 722-786 | BRAIN HQ chaos: switchboard buzzers + ringing phones all at once, then **TV STATIC (741-786)** loud white-noise hiss |
| **786** | THE PEAK: hard cut, a big electric "BZZZZT!" + a cartoon pain yelp "EEEE!" (the flash) |
| 800-840 | hop hop hop (boing boing) with a crackling-sizzle loop on the foot |
| **848** | THE TURN: a record scratch, the music drops; a cool, mysterious synth pad (evening) |
| 858-890 | the x-ray "vwoom" + a dive whoosh; a server-room hum + soft keyboard clicks from 883 |
| 898-915 | gentle, tidy fizzing tingles (a soft sparkler) |
| **924** | the diagnostic "bloop" + a stamp "THUNK" (✓) |
| **963** | a retro boot-up loading tone (rising arpeggio), a coffee slurp (970) |
| 980-1004 | whoosh into the power button; the room's evening ambience from 999 |
| **998** | the video-call ringtone (two short rings) + a call-connect blip |
| **1023** | light switch CLICK: everything drops to near-silence (the hum stops) |
| **1031** | CLICK: lights back on (a warm room tone) |
| **1038** | the foot's cheerful STARTUP CHIME (a bright 4-note computer boot jingle) |
| 1046-1075 | toe-wiggle squeaks (little rubber "nyik nyik"), a contented foot yawn (1048) |
| 1060 | the thumbs-up "ding!"; the IT guy's mug clink |
| **1068** | the game music resumes: "CONTINUE?" jingle; button sting 1074, out by 1086 |

## Looks (looks.ts; first pass in place)
room (a warm low golden sun through the blinds behind BEAN, a honey backlight, long STRIPED shadows toward us, blue
shade, the TV's cool glow on his face) -> line (a sunny peach-and-gold afternoon over the pink meadow, the cable glowing)
-> crush (the butt's SHADOW: dim, cool blue) -> brain (BRAIN HQ on a dead line: a stale grey-green office) -> crush ->
line (the sun floods back on "stand up") -> static (chaos: magenta key, electric cyan shade; the flicker is lightfx's)
-> **peak** (the room under a hard pop-art warm-white key, magenta-navy shade) -> **dusk** (THE TURN: the sun gone, cool
evening blue) -> it (deep navy, cyan-white monitor key, warm cable glow) -> dusk (the button room) -> off (near-black
blue: silhouettes must still read against the blinds) -> home (the lights back on WARM: a cosy lamp + a last ember of
sunset). SUN_FROM {3:1, 5:1}: looks sharing a shot or a SUN_FROM pair keep equal sunAz/sunEl (room = peak = dusk = off =
home; line = crush = brain = static; it alone).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/as_<name>/videos/asleep/` (already created from the base;
merge base = /home/user/lookmatch/asleep_base). Edit ONLY your owned files; you may ADD files with your own prefix. Do NOT
edit story.ts / world.ts / Asleep.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it
locally from W/BEAT and tell the lead. Other modules' exports in your sandbox are PLACEHOLDERS with the final names and
types: code against the names; the lead merges. Do NOT touch src/videos/asleep (the lead's base), any other short, or
any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| 1 SETS | as_sets | `sets.ts`, `sets_*.ts` |
| 2 INTERIOR | as_interior | `line.ts`, `line_*.ts`, `brain.ts`, `brain_*.ts` |
| 3 CAST | as_cast | `cast.ts`, `cast_*.ts` |
| 4 PROPS + FX | as_fx | `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` |
| 5 LOOKS + LIGHT | as_looks | `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |

### 1. SETS: `sets.ts`, `sets_*.ts` (sandbox as_sets)
Contract (keep names/types): `ROOMD {x0,x1,backZ,ceilY,frontZ}`, `SOFA {x0,x1,z0,z1,seat,back}`, `RUG {x0,x1,z0,z1}`,
`type Win` (place "room" | "it"), `WINDOWS: Win[]` ([0] = the blinds window), `BLINDS {n,tilt}`, `LAMP_AT`,
`TV_STAND_AT` (top centre under story TV_L), `ITD {x0,x1,backZ,ceilY,frontZ}`, `IT_CABLE {y,z,r,x0,x1}`, `DESK_IT {c,w,d}`,
`RACKS: V3[]`, `WALL_CLEAR {x0,x1,y0,y1}`, `class Sets { root; update(id,t,f,cam) }` (hide each place by SHOTS place).
Technique: onion/sets_kitchen.ts + sets_kit.ts + sets_tex.ts + sets_layout.ts, ear/sets_cabin.ts.
- THE LIVING ROOM (shots 1, 3, 5): a small, warm, lived-in family living room a kid would game in: dusty-sage or
  mustard walls with a fine painted texture, a chunky squashy SOFA (corduroy, mismatched cushions, a crocheted throw), a
  patterned RUG (the stripes must read across it), a wooden floor with a painted grain, a bookshelf (board games, a
  goldfish bowl with a fish wearing a tiny headset (gag)), framed family photos (one of BEAN's foot as a baby (gag)), a
  potted monstera, a side table with a stack of comics, a beanbag, a game-controller charging dock, cables. THE WINDOW
  with venetian BLINDS behind-left of BEAN: REAL slat meshes (BLINDS.n, tilted) in a real hole in the wall so the low sun
  casts crisp STRIPED shadows across the sofa, the rug and BEAN; behind it a painted golden-hour view (rooftops, a tree,
  a low peach sun) that swaps to a deep-blue DUSK view (first stars, a lit window across the street) for "dusk"/"off"
  and a warm last-light view for "home" (crossfade by the look ramps: lookAt via SHOTS id + frame, or LOOK_RAMPS frames).
  The floor LAMP (LAMP_AT: a tall retro lamp with a fabric shade; lightfx draws its glow). The TV STAND (low, wooden, a
  game console shelf; props puts the TV on it). The shot 1 camera is ~1.5 m in front of BEAN at y 0.4..1.0 looking -z,
  slightly down: the sofa, the blinds and the back wall must read crisp behind him; the shot 3/5 cameras stand at y ~1.0,
  z 1.3..2.1. Keep the camera space z 0.3..3.5 empty and the TV corner (x 0.25..1.0, z -0.6..0) clear for props.
- THE IT HELP DESK (shot 4): a cosy, slightly nerdy little server room INSIDE THE NERVE: dark navy walls with cable
  trays, a ceiling with a fluorescent strip (off) and a warm desk lamp, two server RACKS on the left (RACKS: rows of
  little blinking LED dots: make them emissive texture dots lightfx/you can blink cheaply; bundled patch cables), the
  big glowing nerve CABLE across the back wall (IT_CABLE, the same yellow cable as inside the leg, with a clamp-on
  "DIAGNOSTIC" probe box and a few brass brackets), the HELP DESK (DESK_IT: a cluttered desk: keyboard, a stack of
  "TURN IT OFF AND ON" manuals, a rubber duck (debugging gag), sticky notes, an "I ♥ NERVES" mug coaster), a swivel chair
  (the IT guy is cast's card in front of it), posters ("HAVE YOU TRIED...?", "DAYS SINCE LAST REBOOT: 0"), a mini
  fridge, a coat hook with a hoodie. Keep the back wall flat + clear in WALL_CLEAR for props' wall screen + power button.

### 2. INTERIOR: `line.ts`, `line_*.ts`, `brain.ts`, `brain_*.ts` (sandbox as_interior)
Contract: line.ts `FOOTHQ {x0,x1,z0,z1,h}`, `FOOT_SIGN_AT` (== LINE + story SIGN_L, exactly), `FOOT_SIGN_R`,
`FOOT_DOOR_AT`, `CABLE_R`, `CABLE_PTS` ([2] == LINE + story SQUEEZE_L exactly; last point at the FOOT lamp), `CABLE_LEN`,
`SQUEEZE_S`, `HQ_S`, `BUTT_AT`, `BUTT_W`, `buttY(id,t)`, `squish(id,t)`, `writhe(id,t,s)`, `cableAt(s,id,t)` (MUST stay
consistent with what you DRAW: the cast's messengers ride on it), `groundY(x,z)`, `class Line { root; update(id,t,f,cam) }`;
brain.ts `BRAIN_AT` (== LINE + story BRAIN_O, exactly), `HQ {x0,x1,z0,z1,h}`, `CONSOLE {c,w,d}`, `HQ_SIGN_AT`, `class
BrainHQ { root; update(id,t,f,cam) }`. You may move the cable's middle points a little (tell the lead); keep the cameras'
clearances (story.ts CAMS / RIDE1-4: z 0.8..4.5 in front of FOOT HQ and the squeeze; the RIDE 2/4 flight line up the
hill in front of + above the cable (keep trees/props out of a 1 m tube round it); at HQ the plateau B z 1.5..5).
Technique: onion/cell*.ts (a cutaway dollhouse), ear/ear*.ts (an organic world dressed cosy), funny/arm_town.ts.
- THE LINE (shot 2): it must read on a phone, in one glance, as BOTH "inside a leg" AND "a telephone line from the foot
  to the brain". THE MEADOW: soft peach-pink rolling muscle "fields" with parallel fibre furrows (like ploughed rows)
  running along the leg, little round yellow fat-cell shrubs, a red capillary creek with a tiny bridge, a white BONE
  ridge in the distance (the femur as a long chalk-white cliff), a few cute trestle-poles with insulator caps, a
  signpost "BRAIN HQ 1 m ↑ / FOOT HQ ←" (gag), a painted far sky band (lookable both ways). FOOT HQ: a cute red-brick
  postal sorting office: "FOOT HQ" over the door, a round enamel sign with a foot logo (FOOT_SIGN_AT: the portal 0
  landing: crisp at fov 50 from ~0.6 m, centred EXACTLY there), pigeonholes visible through a window, a sock drying on a
  line (gag), a doormat "WIPE YOUR TOES". THE CABLE (CABLE_PTS / CABLE_R): a thick, glossy, glowing yellow-orange
  insulated cable with copper bands every ~0.5 m and a lighter flowing stripe (emissive) moving TOWARD BRAIN HQ (speed
  ~1.5 m/s; it stops downstream of the squeeze while squish > 0 and resumes on spring), resting on little wooden
  trestles. squish: under the butt it FLATTENS to ~25 % height over ~1.2 m (a squashed hose); upstream it BULGES (a
  kinked-hose bulge growing with lineAt.jam); spring: it pops back round with an overshoot wobble (BOING); writhe: it
  THRASHES like a released hose (draw the tube from cableAt's offsets: rebuild the tube vertices per frame from the
  centreline + writhe, cheap). THE BUTT (buttY, BUTT_W): a gigantic cartoon pair of blue JEANS seen from below/behind
  (two big rounded denim cheeks, a back pocket with BEAN's bean-logo stitching, a belt loop line, a bit of striped tee
  at the top), ink-lined, casting a real shadow; it comes down out of the sky, lands with a squash (a 5 % squash-stretch
  on contact), lifts off on lift (the top never shown: it rises out of frame). BRAIN HQ (brain.ts): a big pink
  BRAIN-shaped dome building on the hilltop (wrinkly gyri as raised ink-lined ridges, a little antenna with a blinking
  red light, a "BRAIN HQ" sign over the front, little round windows) whose FRONT is CUT AWAY (dollhouse) to show the
  switchboard room: wood panelling, the long operators' CONSOLE (CONSOLE: patch cords, headsets hanging, rotary
  phones), filing cabinets labelled "MEMORIES (MISC.)", a water cooler, a coffee machine, a clock, an "EMPLOYEE OF THE
  MONTH: THE NOSE" frame, a dusty floor (the tumbleweed rolls along z ~0.2). Leave the back wall clear for props: the
  chalkboard (x -1.75..-0.75, y 0.8..2.1), the lamp board (x -0.6..1.3, y 0.9..2.0), the brain TV (x -0.25..0.95, y
  2.1..2.8). The cable enters at the front-left and climbs the back wall to the FOOT lamp socket. From the squeeze
  (13 m away) BRAIN HQ must read as a crisp, charming landmark on the hill (sharp, lit windows).

### 3. CAST: `cast.ts`, `cast_*.ts` (sandbox as_cast)
Contract: `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)`, `handAt(id,t,who)`, `BEAN_SC`, `BEAN_SIT`, `BEAN_UP`,
`FOOT_SC`, `FOOT_AT`, `FOOT_UP_AT`, `MASK_AT` (== story MASK_L: draw the mask's round POWER logo there in shot 5),
`footAt(id,t)`, `MSG_N`, `MSG_SC`, `MSG_TEXT`, `msgAt(id,t,i)`, `OPS`, `OP_SC`, `opAt(id,t,i)`, `IT_SC`, `IT_GUY_AT`,
`TV_FEED_AT`, `talkAt(t)`. Card keys: BEAN's start "bean", the foot's start "foot" (world.ts near-cull exemption). All
drawings NEW (technique: onion/cast_bean.ts + cast_folk.ts + cast_kit.ts, bridge/toon.ts Pen). Expressions land 0-3
frames before their word. One feeling per line.
- BEAN (shots 1, 3, 5; card yaw FIXED 0): striped tee, comfy shorts/joggers, messy hair, a big over-ear gaming headset
  round his neck. Shot 1 SITTING on the rug on his tucked leg (his right leg folded under him; draw the seated pose:
  the tucked knee forward-left, his butt on the leg), leaning back on the sofa, a game controller in both hands
  (hookAt.game: tongue out, eyes locked on the TV (screen right), thumbs mashing: alternate 2 drawings); hookAt.glance:
  he glances down at his foot, puzzled (one feeling). Shot 3 **THE MEME** (peakAt.pop): standing on his right leg (left
  of screen), eyes HUGE + round, a gritted-teeth "EEEE" grimace, hair standing straight up with static, arms flung out
  for balance; alternate 2 drawings on peakAt.buzz (jitter, not strobe); peakAt.hop: hopping (a bent-knee hop drawing vs
  an airborne drawing, keyed to |hop| > 0.5); peakAt.settle: "ow ow ow" wobble face; peakAt.turn: FREEZES mid-wobble,
  eyes slide to the camera (deadpan "huh?"). Shot 5: standing on one leg cradling his sleepy foot in both hands like a
  broken gadget (endAt default: listening to the TV, flat mouth); endAt.stare: staring down at the booting foot, deadpan,
  one eyebrow up; endAt.thumbs: a slow thumbs-up to the TV with a tiny relieved smile. In endAt.off he is a silhouette
  (the look does it; no special drawing).
- THE FOOT (its own card, FOOT_SC, keys "foot|..."): a cute chubby cartoon foot with five round toes and a face on the
  top of the foot (eyes under the sleep mask). Shot 1 (FOOT_AT, sticking out from under him): a pastel SLEEP MASK with a
  round POWER-symbol logo printed on it, slow breathing bob (hookAt.zzz), hookAt.snore: mouth open snoring (the snot
  bubble is fx's). Shot 3 (footAt: held up, bobbing with the hop): the PINCUSHION: pins + sewing needles sticking out all
  over, toes splayed in shock, the mask askew (fx adds sparks). Shot 5: mask on, limp and "offline" (eyes closed, a tiny
  red LED dot on the ankle: fx) -> endAt.boot: the mask FLIPS UP onto its forehead, eyes pop open, a big yawn; endAt.
  wiggle: toes wiggle (alternate 2 drawings at ~4 Hz) and a little happy stretch. The mask's POWER logo MUST sit at
  MASK_AT in shot 5 (portal 2 lands on it; ~MASK_D wide).
- THE MESSENGERS (shot 2, msgAt, MSG_SC, MSG_TEXT): little envelope guys on ROLLER SKATES with stubby arms + legs, each
  with its message written on its envelope belly ("TOES: COLD!", "ITCHY!", "SOCK SLIPPING!", ...), a postman's cap on
  the lead one. msgs: they pop out of FOOT HQ's door (FOOT_DOOR_AT) and hop onto the cable (draw them riding ON TOP of
  it at cableAt); ride: the lead one zooms ahead, cap flying; lineAt.shadow: they look UP, gulp; jam: piled up behind
  the butt (stacked, squashed, one reading a newspaper, one tapping his watch, one honking a little bicycle horn on
  lineAt.honk); random: FLUNG about (tumbling, upside down, envelopes flapping open, the messages now nonsense: the
  notes are fx's); stampede: all riding up the line at once, wind-swept, determined. Extend msgAt as you like (keep the
  signature); keep them ON the cable when riding.
- THE OPERATORS (BRAIN HQ, OPS / opAt, OP_SC): two cheery switchboard operators (a beehive-hair lady with cat-eye glasses
  + a bald guy with a moustache), headsets on. brainAt.wait: leaning toward the dark FOOT lamp, tapping their headsets,
  "hello? hello?" (one feeling: waiting); squint: operator 0 squints at the chalkboard; erase: she wipes the foot off
  with a sponge, shrugs (opAt moves her there; keep her inside the room); lurch: both grab the console; chaos: buried in
  paper notes, headsets smoking, hair frazzled, both answering four phones at once.
- THE IT GUY (shot 4 IT_GUY_AT, IT_SC; shot 5 on the room TV as a flat card at TV_FEED_AT, yaw TV_YAW, smaller): a
  GENERIC cartoon IT support guy (round glasses, a hoodie with a little lightning-bolt nerve logo, lanyard + ID badge, a
  headset, stubble, tired half-lidded eyes), a mug ("HAVE YOU TRIED...?"). Shot 4: slouched in the swivel chair, itAt.
  diag: a thumbs-up without looking away from his screen; sip: sips coffee; reach: hand drifting toward the power button
  (screen right of him). Shot 5 (endAt.call): on the TV, deadpan, looking straight into the camera; his mouth flaps on
  talkAt(t) (open/closed only); endAt.thumbs: raises his mug. Never a real-person likeness.

### 4. PROPS + FX: `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` (sandbox as_fx)
Contract: props.ts `TV_AT` (== ROOM + story TV_L, exactly), `TV_YAW`, `TV_SIZE`, `type TvMode`, `tvMode(id,t)`,
`CONSOLE_AT`, `SNACK_AT`, `LAMP_BOARD {c,w,h}`, `LAMPS` ([0] = the FOOT lamp == BRAIN_AT + story FOOT_LAMP_B, exactly),
`lampOn(id,t,i)`, `CHART_AT`, `CHART_SIZE`, `chartErase(id,t)`, `POSTER_AT`, `BSCREEN_AT`, `BSCREEN_SIZE`, `staticK(id,t)`,
`WALL_AT`, `WALL_SIZE`, `SPIN_AT` (== IT + story SPIN_L, exactly), `SPIN_R`, `barPct(id,t)`, `DIAG_AT`, `diagOk(id,t)`,
`POWER_AT` (== IT + story POWER_L, exactly), `POWER_R`, `class Props { root; update(id,t,f,cam) }`; fx.ts `XRAY_AT` (==
ROOM + story XRAY_L, exactly), `XRAY2_AT` (== ROOM + story XRAY2_L, exactly), `fxAt(id,t,cam): FxPlace[]`.
- props.ts (3D + screens; redraw canvases only when their content changes): THE ROOM: a chunky retro TV on the stand (a
  rounded case, little antenna, its SCREEN at TV_AT facing TV_YAW): tvMode "game": a bright pixel-art platformer ("SOCK
  QUEST" title, a little sock hero jumping; 2-3 drawings cycling at ~4 Hz, never per frame), "call": a VIDEO-CALL frame
  (a blue UI bar "IT SUPPORT · LIVE", a red record dot; cast's IT guy card sits on it), "dark": off (a faint reflection),
  "cont": "CONTINUE? > YES" blinking; the game console with a glowing ring + a cable to BEAN's controller, a bowl of
  cheese puffs (SNACK_AT), a "DO NOT DISTURB: GAMING" door hanger on the sofa arm (gag). BRAIN HQ: the switchboard LAMP
  BOARD (LAMP_BOARD; brass-rimmed round lamps with little engraved labels: "L FOOT" (LAMPS[0], the cable's socket under
  it), "R FOOT", "KNEES", "TUMMY", "NOSE", "ITCH DEPT.", "BUM", ...; lampOn drives them: a calm twinkle, the FOOT lamp
  dark from the crush, ALL flashing at random in the static: 3-frame holds minimum), patch-cord jacks under each lamp;
  the body-map CHALKBOARD (CHART_AT: a chalk outline of BEAN with labelled arrows "FOOT ✓", "KNEE ✓"...; chartErase
  wipes the foot + its arrow off with a smudge, leaving a chalked "???"), the "MISSING: FOOT - HAVE YOU SEEN THIS FOOT?"
  poster with a drawing of the foot (POSTER_AT), the brain TV (BSCREEN_AT: a calm test card "BRAIN TV" -> staticK: pure
  animated static (2-3 noise drawings cycling, never per frame) with "NO SIGNAL"). THE IT ROOM: the WALL SCREEN
  (WALL_AT, WALL_SIZE: a big dark-blue monitor with a thin bezel): the LOADING SPINNER (SPIN_AT, SPIN_R: a crisp round
  spinner of 8 dots, rotating; it is the portal 1 landing: crisp at fov 52 from ~0.4 m, centred EXACTLY on SPIN_AT) and
  under it the progress bar "REBOOTING... 37%" (barPct: the number must read 37 % at 963 and creep after; segmented
  retro bar); the DIAGNOSTIC monitor on the desk (DIAG_AT: a chunky CRT, "NERVE DIAGNOSTIC... scanning" -> diagOk:
  "DAMAGE: NONE ✓" in big green); the round FOOT POWER button (POWER_AT, POWER_R: a big chunky red-ring button with the
  ⏻ symbol and a little label plate "FOOT"; it is the portal 2 out face, centred EXACTLY on POWER_AT; it lights green
  on itAt.reach).
- fx.ts (cards): see the fx.ts header for the full list: shot 1 floating "Z"s off the foot, the SNORE snot bubble (swells
  to 59, pops), game "pew pew" letters, THE X-RAY CIRCLE (an x-ray-blue round window with a chrome rim + a little
  radiation-free "X-RAY" tab: inside, a crisp cartoon cutaway of his thigh pressing the glowing cable FLAT like a
  stepped-on garden hose, a label "NERVE" with an arrow; opening on hookAt.xray, the squash animating on hookAt.flat;
  centred EXACTLY on XRAY_AT, XRAY_D across, crisp at 1024 px as the camera pushes to ~0.4 m); shot 2 the lead
  messenger's arrival "ding" (212), the butt's dust ring + "SQUISH!" (293), "HONK HONK" over the jam, a "?" bubble, the
  TUMBLEWEED (a scribbly ink ball rolling across BRAIN HQ on brainAt.tumble), chalk dust (485), "BOING!" (557), sparks
  spraying off the thrashing cable (588+), the RANDOM nonsense notes flying about ("TOES ON FIRE?", "FOOT IS A BANANA?",
  "BEES??", "HOT COLD HOT", "IS THIS A SOCK?") (643+), speed lines on the stampede, notes raining in HQ (749); shot 3 THE
  PEAK: "PINS & NEEDLES!" burst letters (two-drawing buzz), crackling sparks + little flying needles round the foot, hop
  dust puffs, a "?!" on the turn (848), THE X-RAY CIRCLE 2 on the foot (inside: the cable fizzing with neat sparkles +
  a tiny "IT" sticker; centred EXACTLY on XRAY2_AT, XRAY2_D across: the portal 1 out face); shot 4 tidy little tingles
  marching along the IT cable (orderly sparkle beads), a "✓" stamp pop (924), coffee steam curl; shot 5 "RING RING"
  (998), "click" letters on "off" (1023) and "on" (1031), the foot's little LED (red while off -> green on boot), the
  startup CHIME notes (♪ 1038), "✓ READY", toe-wiggle motion lines, a sparkle on the thumbs-up (1060). Two-drawing
  alternations, never a per-frame strobe; scale/fade in, never pop.

### 5. LOOKS + LIGHT: `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox as_looks)
Contract: `LookDef`, `LOOKS: Record<Look, LookDef>` (all 10 looks), `class LightFx { root; update(id,t,f,cam,sunDir,look) }`.
- looks.ts: tune ALL 10 looks per RULE 3 (the first pass + the colour arc are in the file header). Equal az/el inside
  each sun group (see Looks above). Check every look on stills, including the ramps (252, 395, 504, 536, 723, 851, 1024,
  1033), the PEAK (789) and THE TURN (848-880: the room must turn into a cool blue evening at once, and the IT room must
  feel like a DIFFERENT, calm, nerdy world). "crush" must still read (the butt's shadow is dim, not black); "off" must be
  DARK but BEAN's silhouette, the foot and the TV must read against the blue blinds.
- lightfx.ts (all NOINK, transparent, depthWrite false): see the lightfx.ts header: blind-striped window SHAFTS + motes
  (shots 1, 3, 5; through sets WINDOWS[0] + BLINDS, aligned with the frozen sunDir, toward the camera across the rug), the
  TV's glow on BEAN (game colours / call blue / none when dark), the floor LAMP glow in dusk + home; the meadow haze +
  ground mist in the dips, the CABLE's soft additive halo (dark downstream of the squeeze while squished, flaring on
  spring + freak), a cool shadow pool under the butt, the switchboard lamp glows (props LAMPS + lampOn), the static
  FLICKER on the HQ walls (3-frame holds, no strobe), spark light pops; the IT room's wall-screen glow on the IT guy +
  desk, the diagnostic monitor's green glow, blinking server LEDs, the warm cable glow, a desk-lamp pool. The lights-off
  (1023-1031) is the look's job; keep only the moon-blue slat light + the foot's tiny LED. Keep backgrounds SHARP: glow,
  don't fog out detail.

### cam (lead, second wave): story.ts CAMS / RIDE / PORTALS only, after the merge.

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives are the
  lead's exception; world.ts exempts BEAN's and the foot's cards).
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (trestles, shrubs, lamps, rack LEDs, messengers' parts), textures
  <= 2048, CPU-friendly frames; canvases redraw only when their content changes; the cable re-tessellation only while
  squish / spring / writhe are active.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/as_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/as_<name>/index.tsx COMP=AsleepShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/asleep/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use a temporary DEBUG camera in your own module if they don't show your work, but
  turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 10, 27, 59, 90, 110 | line 130, 145, 170, 195, 212, 269, 296, 344 | brain HQ 417, 485 | line 523,
  557, 590, 645, 700 | static 749 | peak 789, 805, 830 | turn 852, 875 | IT 900, 924, 963, 990 | button 1010, 1024, 1033,
  1040, 1060, 1080.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
