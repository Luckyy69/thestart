# "The Door Did It" (the doorway effect: why you forget what you came into a room for): build brief (shared by all agents)

Bean Stories short #22. Vertical cartoon science short, 36.2 s (TOTAL **1086 frames @ 30 fps** = voice 35.02 s + ~1.2 s
button), final render 2K (1440x2560). SAVING MODE: this skeleton is a copy of "Off and On Again" (src/videos/asleep,
brief /home/user/lookmatch/ASLEEP_BRIEF.md): same post chain, look/light system, captions, watermark, portals, BEAN
(cast_bean.ts) and the finished golden-hour LIVING ROOM (sets_room.ts). REUSE its kits (sets_kit / sets_tex /
lightfx_kit / cast_kit / fx_draw / edit_kit (= asleep line_kit) / props_tex); change only what the story needs. Make it
insanely good AND FUNNY. House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty,
painted three.js 3D world with black ink lines. Family-friendly; every character GENERIC (no real-person likeness; the
smug door's face is our own design); nobody gets hurt. ZERO glitches (renders unattended). **Backgrounds SHARP, not
blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Door.tsx; captions take a
per-frame `y`, Door.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Walking through a door makes you forget things. It's not you. It's the door.").
   It climbs to ONE twist: it even works in VIDEO GAMES: a door on a SCREEN still makes your brain forget. Button: BEAN's
   own "GET SPOON" bubble pops when his pixel hero walks through a pixel door; he stares at the controller; the pixel
   door on the TV grows a smug face and WINKS (callback to the hook); BEAN slowly side-eyes the TV.
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous glides + portal
   transitions. Exactly ONE hard cut (545, into the kitchen; the peak "What was I doing?!" follows on the still camera).
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns: golden hallway -> the warm
   amber projector light of the brain's editing room -> it drains cool + dim on "closes the old tab" -> HARD CUT golden
   kitchen -> pop-art MEME light -> golden kitchen -> the bright lab under a low sun -> THE TURN "Now the weird part"
   (877): the cool evening-BLUE living room lit by the TV.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak ("What was I doing?!", fully on 637).

## Read first
- Script/facts: /home/user/door-short/SCRIPT.md; words: /home/user/door-short/voice/words.json (-> words.ts, generated:
  W = word starts (s), WF = word frames; repeats get suffixes: door..door6, a..a6, you..you3, the..the5, its/its2, it..it4,
  your..your4, brain..brain3, save2, new2, scene2, and..and3, in..in3, forget2 ("they forget"), through2; "doesn't" ->
  doesnt, "that's" -> thats, "you're" -> youre; "forgets" is its own key).
- Timeline + contracts: **src/videos/door/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, editAt, peakAt, labAt, turnAt (+ laneAz /
  laneBz, ED_STOPS); contract points BEAN_WALK_Z, DOORWAY_L, DOOR_HINGE_L, DOOR_W/H, DOOR_FACE_L, EMPTY_L/EMPTY_D, BEAN_K_L,
  CUP_L/CUP_W/CUP_H, REEL_L/REEL_D, CUT_L, ARCH_L, CLAP_L, SAVE_L, TAB_L, LANE_X/LANE_Z0/LANE_Z1/LANE_W, LAB_DOOR_L/W/H,
  BOARD_L/BOARD_W, SCI_L, BEAN_SIT_L, BOWL_L, TV_L/TV_N/TV_R, GDOOR_UV/GDOOR_L/GDOOR_W; CAMS / PORTALS). Key everything
  off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Edit, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then
  draws `castAt()` character cards + `fxAt()` effect cards. Composition = Door.tsx (captions + watermark + the meme
  flash at 637). Card near-cull: cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean".
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred per Door.tsx CAP_Y (first pass:
  hook y ~0.8, editing room ~0.78, cupboard POV ~0.86, lab ~0.66, turn ~0.86 of the height; the cam pass re-checks).
  Keep faces, the bubble text, the slate / tab / SAVE / board text and the TV game out of the caption band.
- Technique (READ-ONLY): **asleep/*** (the template: sets_room.ts + sets_kit.ts + sets_tex.ts = a cosy room lit through
  its window; sets_it.ts = a small themed room with screens; line.ts / brain.ts = a dollhouse cutaway building + a long
  prop path; props.ts = TV + screens with canvas content that redraws only on change; cast_bean.ts / cast_folk.ts;
  fx_draw.ts; lightfx.ts), onion/*, ear/*. Quality bar: /home/user/asleep-short/off_and_on_2k.mp4 (if rendered) and
  /home/user/onion-short/tiny_bomb_2k.mp4.
- Smoke stills of this skeleton: /home/user/remotion-demo/out/door/sk_60.jpg (the hook: placeholder hall + the blob
  BEAN), sk_400.jpg (the editing room), sk_650.jpg (the meme from inside the cupboard). Placeholders everywhere (grey
  boxes + labelled blobs) EXCEPT the living room (asleep's finished set) and the shot 5 BEAN (asleep's "game" drawing).

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| HOUSE | (500,0,0) | the HALLWAY + KITCHEN, one dollhouse cutaway at GOLDEN HOUR (shots 1, 3). Floor y 0, back wall face z -1.0, ceiling 2.5, open front (camera space z 0.6..4.5 in shot 1). HALL x -4.2..-0.06 (runner rug, hall window WINDOWS[1] at x -2.6). PARTITION x -0.06..0.06, z -1.0..+0.4, with the DOORWAY z -0.9..-0.05, 2.05 high + a LINTEL (BEAN's bubble BONKS it). The smug DOOR (props) hinged at DOOR_HINGE_L (-0.08,0,-0.93), standing open flat against the hall back wall (x -0.93..-0.08), its face at DOOR_FACE_L (-0.5,1.35,-0.9). BEAN marches along z -0.45 (soles x = hookAt.x: -1.92 at 0, the doorway at 36, stops at 0.56 by ~57). KITCHEN x 0.06..4.0 (fridge x 0.95..1.6, counter + sink x 1.65..2.85 under WINDOWS[2] at x 2.25; KEEP x 2.6..3.5, z -0.8..+0.1 clear: the cupboard POV's line of sight to BEAN), right wall x 4.0 with the deep wall CUPBOARD (opening CUP_L (3.5,1.42,-0.35), 0.62 w (along z) x 0.52 h, interior x 3.5..4.0, two doors that swing SHUT on peakAt.shut); shot 3: BEAN at BEAN_K_L (2.5,0,-0.35), card yaw +PI/2; the camera sits INSIDE the cupboard at x ~3.92 looking -x; the kitchen FRONT wall (z +0.55, shot 3 only) closes the view. EMPTY_L (0.56,1.84,-0.45) d 0.22: the empty bubble (portal 0 out face). |
| EDIT | (2000,0,0) | INSIDE BEAN'S BRAIN: the film EDITING ROOM (shot 2, one continuous place). Floor y 0, x -5..6, back wall face z -2.2, ceiling 3.4 (a brain-fold vault), open front (cameras z 0.8..2.8). Stations left -> right: flatbed DESK + giant upright REEL (REEL_L (-3.3,1.75,-1.35) d 0.9: portal 0 in face) -> the FILM STRIP along a roller table (y 0.95, z -1.0) -> giant SCISSORS (CUT_L (-1.2,0.95,-1.0)) -> the strip turns into the ARCH (ARCH_L (0,0.95,-2.2), opening 1.2 x 1.6) and runs off into FOREVER (to z -40) -> the DOOR CLAPPERBOARD (CLAP_L (1.5,1.35,-1.2), 0.8 x 1.5) -> the SAVE button (SAVE_L (3.0,1.05,-0.8)) -> the MONITOR + browser TAB (TAB_L (4.3,1.95,-2.15)). The SCENES rail across the back wall over the desk side (y 2.45). The EDITOR scoots between ED_STOPS on a rolling chair. |
| LAB | (3000,0,0) | THE LAB (shot 4). Floor y 0, x -2.2..2.2, back wall z -2.6 (BOARD_L (0,2.15,-2.58) w 1.4: portal 1 in face; high windows WINDOWS[3] above it), ceiling 3.0. Two TEST LANES running AWAY from the camera: lane A x -0.5 (no door), lane B x +0.5; each 0.8 wide, START z +0.9, SPOON pedestal z -2.1 (SPOON_PADS, top y 0.55). Lane B's DOOR FRAME (props) drops in at LAB_DOOR_L (0.5,0,-0.6), opening 0.55 x 1.1 (portal 2 out face). Scientists at SCI_L (+-1.35,0,-2.15). Cameras z 1.7..3.7, y 1..2. |
| ROOM | (0,0,0) | the asleep LIVING ROOM (sets_room.ts) at DUSK (shot 5, THE TURN). BEAN sits on the rug gaming at BEAN_SIT_L (-0.25,0,-0.75) (asleep's "game" drawing), a cereal BOWL with NO spoon at BOWL_L (0.14,0,-0.5). The TV: screen centre TV_L (0.6,0.62,-0.32), normal TV_N, right TV_R; the pixel DOOR on the game screen at GDOOR_L (TV_L + 0.17 TV_R - 0.035 up), GDOOR_W 0.06 wide (portal 2 in face). Cameras z 0.4..2.2. |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-140 (out to 146) | HOUSE (hall) | hall | golden-hour hallway, long window-light stripes across the runner. The camera TRACKS BEAN marching left -> right (0-26), arms swinging, a determined face, his thought bubble "GET SPOON" (with a spoon drawing) bobbing over him; LANDS on the doorway (26) ("door" 20); "makes you forget things" (27-60): the bubble BONKS the lintel (35) and POPS (37: shards + "pop!", the little spoon falls out and blinks away); BEAN skids to a stop in the kitchen (57), BLANK; "It's not you" (71-90): push in (62-78): he pats his pockets, a tiny "?"; "It's the door" (102-125): glide to the two-shot (98-110): the open DOOR (left) wakes up: its two upper panels are eyes, a smug grin; WINK (112, "ting!"); an EMPTY bubble "..." puffs up over BEAN (116); PORTAL 0: push INTO it (122-152) |
| 2 EDIT ROOM | 140-545 (dissolve 134-146) | EDIT | edit -> poof (440-462) | portal 0 lands on the giant spinning REEL (152; "Your brain" 142-148); pull back (156-176): the brain's cosy film editing room, the little EDITOR at the flatbed; "doesn't save your day" (156-180): he shakes his head "nope"; glide (182-194) to "as one long movie" (187-215): the strip runs off the reel, along the table and through the ARCH into FOREVER (speed lines, the reel spinning fast, frames of BEAN's day flicking past) ("movie" 200); glide (214-224) to the SCISSORS: "It cuts" (228) SNIP! the giant scissors cut the strip; "into scenes" (245): the pieces flutter up onto the SCENES rail as labelled scenes ("SC.1 BED", "SC.2 TOAST", "SC.3 HALLWAY"); glide (264-282) to the DOOR CLAPPERBOARD: "And a door" (288) it swings round to camera (a door-shaped slate, clapper sticks on top, chalk "SCENE 1: HALLWAY"); "is a scene change" (301-320) CLAP! (310); "New room" (331) the chalk flips to "SCENE 2: KITCHEN"; "new scene" (350-360) CLAP! (356); glide (366-390) to SAVE: "So your brain hits save..." (388-430): the editor slams the giant floppy-disk SAVE button (405), it squishes, "SAVED ✓" (411); glide (426-440) up to the MONITOR: "and closes the old tab" (438-480): a browser window with tabs "HALLWAY" + "GET SPOON" (active: a big spoon picture); the giant cursor glides to its X (444 click), the tab shrinks and goes POOF (467; light edit -> poof); "Including the thing you came in for" (489-535): the spoon's little GHOST floats up out of the poof and waves bye-bye; the editor waves back; hold to 545 |
| 3 **PEAK** | 545-686 (**HARD CUT in**) | HOUSE (kitchen) | kitchen -> peak (633-638) -> kitchen (672-682) | from INSIDE the open cupboard (a can of BEANS + a mug in the foreground frame edges, the shelf lip at the bottom): BEAN in the golden kitchen staring IN at us, the doorway + hall behind him; "That's why you're standing in the kitchen" (545-590): he stares, blinking; "holding nothing" (592-625): slow push (fov 58 -> 54) as he looks down at his empty hands, palms up; the snap-in (628-637, fov 44) and **"What was I doing?!" (638-672): THE MEME (fully on 637, a flash)**: eyes huge + mismatched, mouth a wobbly zig-zag, hands clutching his head, "?" marks orbiting, a pop-art burst over his head; the cupboard doors swing SHUT on us (670-678); PORTAL 1 (676-706) |
| 4 LAB | 686-870 (dissolve 679-693) | LAB | lab | portal 1: the closed cupboard doors match the lab's BOARD ("DOORWAY EFFECT · TEST 1"; 706); pull back (708-722) over the two lanes: "Scientists tested it" (677-715): the two scientists click stopwatches (693); "Same distance" (719-740): two tape measures zip out along both lanes ("3 m" = "3 m") (726); "no door" (743-760): lane A's test bean (a "SPOON" bubble over it) walks down the lane; "people remember" (771-805): it grabs the spoon and holds it up: big green ✓ (780), a scientist nods; "Add a door" (812-830): a DOOR FRAME drops into lane B from above: THUNK (823), dust; "they forget" (833-865): lane B's bean walks through it, its bubble POPS (840): it stops, blank: big red ✗; the scientists gasp + scribble; PORTAL 2: push INTO lane B's doorway (852-886) |
| 5 THE TURN | 870-1086 (dissolve 863-877) | ROOM (dusk) | dusk | portal 2 lands on the PIXEL DOOR on the TV game screen (886, chunky pixels); "Now the weird part" (877-910): hold on the 8-bit screen: the little pixel BEAN hero walking right; pull back (898-920): the evening-BLUE living room, BEAN on the rug gaming hard (tongue out), a cereal bowl beside him with NO spoon, his bubble "GET SPOON" ("after this level"); "It even works in video games" (915-960) ("video games" 937); push to the TV (956-970): "Walk through a door on a screen" (968-1000): the pixel hero walks through the pixel door (984); glide back to BEAN (996-1008): "and your brain still forgets" (1004-1050): his bubble POPS (1028); he stares down at the controller in his hands, suspicious (1038); pull back to the wide (1034-1048): the pixel door on the TV grows a smug pixel face and WINKS (1056, "ting!"); BEAN slowly side-eyes the TV (1066); hold to 1086 |

Transitions: 1->2 PORTAL 0: push into the round EMPTY thought bubble over BEAN, 12-frame dissolve, out of the round
REEL (round into round: his empty mind -> the brain's film reel) | 2 is ONE continuous place: glides between stations
(no dissolves) | 2->3 THE ONE HARD CUT (the poofed tab -> the kitchen, BEAN staring into the cupboard) | 3->4 PORTAL 1:
the cupboard doors close on the lens, 14-frame dissolve, out of the lab's BOARD (rect into rect: doors -> board) | 4->5
PORTAL 2: push into lane B's doorway, 14-frame dissolve, out of the pixel door on the TV (door into door).

## Beat list (frame per key word; story.ts W / WF / BEAT)
walking 0, through 12, door 20 | makes 27, forget 37 (BONK 35, POP 37), things 46 | its 71, not 78, you2 84 | its2 102,
door2 112 (WINK) | your 142, brain 148, doesnt 156, save 165, day 176 | one 187, long 193, movie 200 | cuts 228 (SNIP),
scenes 245 | and 280, door3 288, scene 301, change 310 (CLAP) | new 331, room 338, new2 350, scene2 356 (CLAP 2) | so
388, brain2 397, hits 405, save2 411 | and2 438, closes 444, old 460, tab 467 (POOF) | including 489, thing 506, came
516, for 526 | **thats 545 (HARD CUT)**, standing 563, kitchen 580 | holding 592, nothing 602 | **what 638, was 644, i
649, doing 652 (PEAK, face on 637)** | scientists 677, tested 693 | same 719, distance 726, no 743, door4 748 | people
771, remember 780 (✓) | add 812, door5 820 (THUNK 823) | they 833, forget2 840 (POP, ✗) | now 877, weird 887, part 895
| it4 915, even 920, works 925, video 937, games 945 | walk 968, door6 984, screen 994 | and3 1004, brain3 1012, still
1021, forgets 1028 (POP) | stare 1038, wink 1056, side-eye 1066 (voice ends 1045; wav ends 1050; TOTAL 1086).

## THE PEAK: frame 637
The hard cut is at **545** (BEAT.cut: "That's why you're standing in the kitchen") and the MEME face is FULLY on by
**637** (BEAT.peakFace, one warm-white flash + a camera kick), one frame before "What was I doing?!" (638-672). Why here:
(1) it is the payoff of the whole build "door = scene change -> save -> close the old tab -> the thing you came in for";
the viewer has done this exact thing themselves; (2) the jump from the dim, poofed browser tab inside the brain to the
golden kitchen seen from INSIDE the cupboard is the biggest scale + light + point-of-view jump in the film; (3) it sits
at 59 %, right before the science (lab) proves it and the twist (video games) turns it; (4) the meme reads in one
glance: eyes huge + mismatched, mouth a wobbly zig-zag, both hands on his head, "?"s orbiting, framed by the cupboard.

## Audio cue frames (sound designer; audio = /home/user/door-short/audio/mix.wav, muxed by out/rundoor.sh with -shortest: make mix.wav >= 36.2 s)
| frame | cue |
|---|---|
| 0-36 | a jaunty marching tuba/bassoon "doo-doo-doo" loop + brisk footsteps on floorboards; warm house ambience (a clock, birds outside) |
| 20 | a tiny "ding" as he reaches the doorway |
| **35** | BONK (a rubbery "boink" as the bubble hits the lintel) |
| **37** | POP (a big bubble pop + glassy shard tinkle), the music cuts dead; the little spoon's "plink" as it drops (40) |
| 44-57 | a sneaker skid squeak to a stop; then silence + a clock tick |
| 71-90 | a tiny confused "hm?" + pocket pats (fabric pats) |
| **102-112** | a sly creak (the door "wakes"), a sneaky clarinet sting; **112** the WINK: a bright "ting!" |
| 116-152 | a soft bubble "bloop" (the empty bubble), then a whoosh INTO it; a projector whirr fades up from 140 |
| 146-215 | the editing room: film projector clatter loop, a reel spinning; 187-215 the strip racing off (a rising "zzzip" + flicker) |
| **228** | SNIP! (giant scissors "shhk-CHK") |
| 245 | paper flutter (the scene pieces flying up onto the rail), a clothes-peg "click click click" |
| 288 | a whoosh as the door clapperboard swings round |
| **310** | CLAP! (a sharp clapperboard crack) + a director's "and... scene!" murmur |
| 331 | chalk scribble (the slate's text rewrites) |
| **356** | CLAP! again |
| **405** | a big cartoon button slam (thump) |
| **411** | a floppy-disk drive "grrr-chk" + a cheerful "saved" chime |
| **444** | a mouse CLICK (giant, echoing) |
| **467** | POOF (a soft smoke puff) + a sad descending slide-whistle; the projector hum drops (the light drains) |
| 489-535 | a tiny ghostly "wooo" + a wee wave "bye!" (a kazoo-ish squeak), a music-box note |
| **545** | THE HARD CUT: silence -> kitchen room tone (a fridge hum, a tap drip) |
| 563-625 | blinking (soft "blink" clicks), a cupboard-hinge creak |
| **637** | THE PEAK: a big orchestral "BWAAAMP" confusion sting + a record scratch, a cartoon "huh?!" warble (637-672) |
| **670-678** | the cupboard doors SHUT on us (two wooden clunks) |
| 676-706 | a whoosh; the lab ambience from 690 (fluorescent buzz, a centrifuge whirr, a beaker clink) |
| **693** | two stopwatch clicks |
| **726** | two tape measures zip out ("zzzip-zzzip") |
| 743-775 | little test-bean footsteps (pitter-patter) |
| **780** | a bright "correct!" quiz ding (✓), a scientist's approving "mm!" |
| **812-823** | a falling whistle, then THUNK (the door frame lands) + dust |
| 833-840 | pitter-patter through the door; **840** POP (the bubble) + a "wrong!" buzzer (✗, 846); a scientist's gasp |
| 852-886 | a whoosh into the doorway, a retro 8-bit "warp" arpeggio |
| **877** | THE TURN: the music drops to a cool, mysterious synth pad; a chiptune game loop (soft, from the TV) |
| 886-1000 | chiptune game music + 8-bit footstep blips; controller button clacks |
| **984** | an 8-bit "door" jingle (the pixel hero enters the door) |
| **1028** | POP (BEAN's bubble), the chiptune glitches + pauses |
| 1038-1055 | silence; a suspicious clarinet "hmm" (he stares at the controller) |
| **1056** | the pixel door WINKS: an 8-bit "ting!" |
| 1066-1086 | a slow side-eye "zwip" (a tiny slide whistle), button sting ~1075, out by 1086 |

## Looks (looks.ts; first pass in place)
hall (a warm low golden sun through the hall window + the kitchen light spilling through the doorway, long shadows toward
us, blue hallway shade) -> edit (inside the brain: a warm amber PROJECTOR key in a plum-navy cutting room, a hazy beam) ->
poof (on "closes the old tab": the warmth drains to a cool, dim, forgetful grey-blue; it must still READ) -> HARD CUT
kitchen (golden, a touch brighter, the same sun as the hall) -> peak (the pop-art MEME light: hot warm-white key,
magenta-navy shade) -> kitchen -> lab (clean bright mint/white, a low warm sun through the high windows, cool blue
shade) -> **dusk** (THE TURN: the sun gone, cool evening blue, the TV's flickering game glow). SUN GROUPS (equal az/el
inside each, pinned to world bearings in looks.ts SUN_BEARING / SUN_EL): house = hall = kitchen = peak (SUN_FROM 3:1);
edit = poof; lab; room = dusk.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/dr_<name>/videos/door/` (already created from the base;
merge base = /home/user/lookmatch/door_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do
NOT edit story.ts / world.ts / Door.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it
locally from W / BEAT and tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and
types: code against the names; the lead merges. Do NOT touch src/videos/door (the lead's base), src/videos/asleep or any
other short, or any other sandbox.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | dr_sets | `sets.ts`, `sets_*.ts` (incl. sets_room.ts, sets_layout.ts, sets_kit.ts, sets_tex.ts), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |
| b INTERIOR | dr_interior | `edit.ts`, `edit_*.ts` (incl. edit_kit.ts), `props.ts`, `props_*.ts` (incl. props_tex.ts) |
| c CAST + FX | dr_cast | `cast.ts`, `cast_*.ts` (incl. cast_bean.ts, cast_kit.ts), `fx.ts`, `fx_*.ts` (incl. fx_draw.ts) |

### a. SETS + LOOKS: `sets.ts`, `sets_*.ts`, `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox dr_sets)
Contract (keep names/types; sets_layout.ts, re-exported by sets.ts): `ROOMD`, `SOFA`, `RUG`, `type Win` (place: Place),
`WINDOWS: Win[]` ([0] living-room blinds window, [1] hall window, [2] kitchen window, [3] lab high windows), `BLINDS`,
`LAMP_AT`, `TV_STAND_AT`, `BOWL_AT`, `HALLD {x0,x1,backZ,ceilY}`, `PARTITION {x0,x1,z0,z1,door}`, `KITD
{x0,x1,backZ,ceilY,frontZ}`, `CUPBOARD {c,w,h,x0,x1}`, `EDITD {x0,x1,backZ,ceilY,arch:{w,h}}`, `LABD`, `LANES`,
`SPOON_PADS`, `worldSun`, `rigAt`, `class Sets { root; update(id,t,f,cam) }` (hide each place by SHOTS place); looks.ts
`LookDef`, `LOOKS: Record<Look, LookDef>` (all 7), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; `class LightFx {
root; update(id,t,f,cam,sunDir,look) }`. Technique: asleep/sets_room.ts + sets_kit.ts (imat window-aperture sun rig) +
sets_tex.ts, asleep/sets_it.ts, asleep/lightfx.ts + lightfx_kit.ts, onion/sets_kitchen.ts (a kitchen!).
- THE HALLWAY (shot 1; camera ~2.7 m in front at y ~1.3, tracking from x -1.35 to land on the doorway at x 0): a lived-in
  family hallway: warm honey floorboards with a painted grain, a long striped RUNNER, wallpaper with a faint pattern
  (mustard / sage), a picture rail, framed photos (BEAN's school photo with a missing tooth; a "WORLD'S OKAYEST KID"
  certificate), a coat rack with too many coats + a skateboard, a shoe pile, a radiator, a little table with a bowl of
  keys + a sticky note "DON'T FORGET!" (gag), the hall WINDOW (WINDOWS[1]: a real hole, net curtain) letting the low sun
  cut a long bright patch across the runner. THE PARTITION + DOORWAY: a real door-shaped opening (DOORWAY_L) with a
  chunky painted door CASING (architrave) on the hall face, a LINTEL the bubble can BONK (y 2.05: make it read: a thick
  moulded header), the threshold strip, a cut-section "poché" (dark ink fill) on the partition's cut front edge so the
  dollhouse wall reads (NOTE: seen straight on, the front stub z -0.05..+0.4 hides the opening, see sk_60.jpg: the cam
  pass will swing the shot-1 cameras ~20 deg round to the HALL side so the casing + opening read: dress the partition's
  hall face well); keep the hall back wall x -0.93..-0.08 FLAT + clear (the smug door stands open against it) and
  leave a door STOP on the floor there. THE KITCHEN (shots 1 + 3): sunny tiles (a checker), a mint/sage tiled back wall,
  base cupboards + a worktop + the SINK under the kitchen WINDOW (WINDOWS[2]: low sun through it, a potted herb on the
  sill), a toaster, a kettle, a fruit bowl, a magnet-covered FRIDGE (a drawing of a spoon on it, gag), a cutlery DRAWER
  left OPEN and EMPTY (gag: the spoons are... somewhere), a calendar, a wall clock. THE CUPBOARD (shot 3, CUPBOARD): a
  deep wall cupboard in the right wall with two painted doors (hinged at the opening's z edges, open ~100 deg into the
  kitchen; they swing SHUT on story peakAt.shut and must meet cleanly, no z-fight, filling the lens: the portal 1 out
  face), inside: a shelf lip at the bottom of frame, a can of "BEANS" (bean gag), a mug, a cereal box, a jar of jam at
  the frame edges (the camera is at x ~3.92, y 1.45, fov 44-58 looking -x: dress what that frustum sees at its edges);
  the kitchen FRONT wall (KITD.frontZ, shot 3 ONLY: a window, a towel hook) so the cupboard POV sees a closed room;
  through the doorway behind BEAN the hall must read (sharp!). Light: the hall + kitchen share ONE sun (looks SUN_BEARING
  house) through WINDOWS[1] + [2] (the asleep imat aperture rig: setAperture for each window).
- THE EDITING ROOM SHELL (shot 2; one long room, cameras glide along it at z 0.8..2.8): a cosy retro cutting room INSIDE
  A BRAIN: walls of soft pink brain-folds with plum wood panelling to dado height, a vaulted ceiling of gyri with a few
  warm hanging lamps, a parquet floor with film offcuts, shelves of FILM CANS labelled "MONDAY", "TUESDAY", "THAT
  EMBARRASSING THING (2019)" (gag), a "QUIET: EDITING" sign with an on-air lamp, a cork board of storyboards, a coat
  stand with a beret; the ARCH in the back wall (EDITD.arch at story ARCH_L: a rounded film-gate arch with a sign "TO:
  FOREVER →") opening onto a long dark receding void/tunnel (edit.ts runs the strip down it; give it a soft glow at the
  far end). Keep the floor + the zone x -4..5, z -2.1..0 clear for edit.ts's props (desk at x -3.85..-1.95, roller table
  -2.5..-0.3, clapper 1.1..1.9, SAVE 2.7..3.3, monitor 3.4..5.2 on the back wall).
- THE LAB (shot 4): a bright, slightly silly lab: mint walls with white tiles, the two TEST LANES (LANES: coloured floor
  runways with lane numbers "A" / "B", START lines, distance tick marks every 0.5 m, a low glass DIVIDER between them),
  the SPOON pedestals at the far end (SPOON_PADS: a velvet cushion each; props/cast put the spoons), the BOARD on the
  back wall (BOARD_L: a whiteboard "DOORWAY EFFECT · TEST 1" with a hand-drawn diagram of a door + a brain; portal 1
  lands on it: crisp at fov 50 from ~0.95 m), the high windows (WINDOWS[3]) with long sun shafts falling down the lanes
  toward the camera, a lab bench at each side with beakers, a coffee machine labelled "BRAIN FUEL", a clock. Keep lane
  B around z -0.9..-0.3 clear (the door frame drops in there) and the lanes themselves clear for the walking beans.
- THE LIVING ROOM (shot 5): asleep's set as is (dusk rig only, sets_room.ts); add the cereal BOWL at BOWL_AT (milk +
  cereal, NO spoon: make that read, maybe a sad empty spot on the napkin where a spoon should be), a game-case on the rug,
  a "LEVEL 3" sticky note on the TV stand. Remove the placeholder bowl in sets.ts.
- LOOKS (looks.ts): tune all 7 per RULE 3 (first pass in the file). Check every look on stills including the ramps (445,
  455, 636, 676) and THE TURN (870-890: the lab -> the cool blue living room must feel like a different, quieter world at
  once). "poof" must be dim but READ; "dusk" must keep BEAN + the TV readable (the TV glow does the heavy lifting).
- LIGHTFX (lightfx.ts, all NOINK, transparent, depthWrite false): the hall/kitchen window SHAFTS + motes (aligned with the
  frozen sun), the kitchen glow spilling through the doorway, the cupboard's dim warm interior bounce; the editing room's
  PROJECTOR BEAM (a hazy cone from the flatbed lamp house toward the back wall, motes), the monitor's cool glow, the arch's
  far glow, a soft flash on POOF (467); the lab's sun shafts down the lanes + a green glow pulse on ✓ (780) / red on ✗
  (846); the living room's TV game glow on BEAN + the rug (colour holds >= 4 frames, never a strobe), the floor lamp low,
  a moon-blue through the blinds. Backgrounds SHARP: glow, don't fog out detail.

### b. INTERIOR: `edit.ts`, `edit_*.ts`, `props.ts`, `props_*.ts` (sandbox dr_interior)
Contract: edit.ts `REEL_AT` (== EDIT + story REEL_L, exactly), `REEL_R`, `DESK {c,w,d}`, `STRIP_W`, `stripAt(s)` (the
strip centreline, MUST match what you draw), `CUT_AT` (== EDIT + CUT_L), `RAIL {y,z,x0,x1}`, `SCENE_TEXT`, `CLAP_AT` (==
EDIT + CLAP_L), `CLAP_SIZE`, `SAVE_AT` (== EDIT + SAVE_L), `SAVE_R`, `MONITOR {c,w,h}`, `TAB_AT` (== EDIT + TAB_L),
`TAB_X_AT`, `class Edit { root; update(id,t,f,cam) }`; props.ts `DOOR_HINGE_AT` (== HOUSE + DOOR_HINGE_L), `DOOR_SIZE`,
`DOOR_FACE_AT` (== HOUSE + DOOR_FACE_L), `doorAng(id,t)`, `type DoorFace`, `doorFace(id,t)`, `LAB_DOOR_AT` (== LAB +
LAB_DOOR_L), `LAB_DOOR_SIZE`, `labDoorY(id,t)`, `TV_AT` (== ROOM + TV_L), `TV_YAW`, `TV_SIZE`, `type TvMode`,
`tvMode(id,t)` (sets_room.ts reads it), `GDOOR_AT` (== ROOM + GDOOR_L, exactly), `heroUV(id,t)`, `class Props { root;
update(id,t,f,cam) }`. Story state: editAt, hookAt (smirk / wink / huh), labAt (drop), turnAt (hero / thru / gface /
gwink). Technique: asleep/props.ts + props_tex.ts (the TV + screens: canvases redraw only when content changes),
asleep/brain.ts + line.ts + edit_kit.ts (rich prop modelling), onion/eyeroom*.ts (a retro control room).
- THE REEL + DESK (portal 0 lands on the reel at 152 from ~0.25 m: crisp at fov 50, centred EXACTLY on REEL_AT): a big
  chrome-and-black upright film REEL with 3 spoke holes and a red hub, film wound on it, spinning (editAt.spin; fast on
  "one long movie"); the flatbed editing DESK (a Steenbeck-like table: a little viewing screen showing BEAN's day, knobs,
  a lamp house with a projector lens (lightfx beam source), take-up reel, a grease pencil, a mug "WORLD'S BEST EDITOR").
- THE FILM STRIP (stripAt): a REAL 35 mm strip (black with sprocket holes, each frame a tiny painted scene of BEAN's day:
  wake up, toast, teeth, the HALLWAY, the KITCHEN; texture scrolls along the strip by editAt.unroll), off the reel down
  onto the desk, along a ROLLER TABLE (little brass rollers), through the scissors station, then into the ARCH and away
  down the void to z -40 on rollers/posts, shrinking into the haze ("FOREVER"), a little "→ ∞" sign. Instance rollers.
- THE SCISSORS (CUT_AT): giant chrome tailor's scissors (~1.4 m) on a pivot stand, blades open over the strip, closing on
  editAt.snip (228); after the snip the strip has a clean gap; the cut pieces = cards? NO: the pieces are yours: 3-4
  short strip segments that lift off and flutter up (editAt.scenes) to hang from the SCENES RAIL (RAIL: a clothesline
  with wooden pegs across the back wall) each with a little label tag (SCENE_TEXT: "SC.1 BED", "SC.2 TOAST", "SC.3
  HALLWAY", "SC.4 KITCHEN").
- THE DOOR CLAPPERBOARD (CLAP_AT, CLAP_SIZE): a door-shaped slate (a panelled door with a knob, painted black slate
  inside the panels with chalk: "SCENE 1: HALLWAY / TAKE 1", flipping to "SCENE 2: KITCHEN" on editAt.newroom) on a
  stand, with striped black/white CLAPPER sticks across its top hinged on the left (editAt.sticks: open angle; CLAP shut
  on 310 + 356, a 1-frame squash). It swings round from edge-on to face the camera on editAt.slate (288).
- THE SAVE BUTTON (SAVE_AT, SAVE_R): a giant arcade-style button on a pedestal whose cap is a FLOPPY DISK (blue, metal
  shutter, label "SAVE"), pressed down on editAt.press (405) with a squash, its label lights green "SAVED ✓" on
  editAt.saved (fx adds the burst).
- THE MONITOR + TAB (MONITOR, TAB_AT, TAB_X_AT): a chunky retro CRT monitor wall (~1.8 x 1.1 m screen) showing a cartoon
  BROWSER window: tabs "HALLWAY", "LEVEL 3 MAP", "GET SPOON" (active; its page = a big spoon picture + "GET SPOON" in
  bold); a GIANT mouse CURSOR arrow glides to the tab's X (editAt.cursor; click at 444), the X goes red, then the window
  shrinks into the tab and the tab collapses (editAt.close) until it is gone at 467 (fx draws the POOF + the spoon ghost).
  Screen canvases: redraw on content change only (quantize the shrink to ~10 states, or scale a mesh).
- THE SMUG DOOR (props.ts, shot 1; DOOR_HINGE_AT, DOOR_SIZE, standing open flat against the hall back wall, face +z): a
  chunky panelled cartoon door (painted teal or red, brass knob + hinges, a letterbox, a little "MIND THE STEP" plaque),
  ink-lined. Its FACE (DOOR_FACE_AT): the two upper panels are its EYELIDS/eyes, the letterbox its MOUTH (a canvas or mesh
  overlay on the door, NOT a separate character card): doorFace "asleep" (lids shut: just a door) -> "awake" (on "It's not
  you": eyes open, a glance at BEAN) -> "smirk" ("It's the door": half-lidded smug eyes, one brow up, a crooked letterbox
  grin) -> "wink" (112: one eye shut, a glint). It must read as a plain door until it wakes. Generic + original.
- THE LAB DOOR (props.ts, shot 4; LAB_DOOR_AT, LAB_DOOR_SIZE): a free-standing door FRAME with an OPEN door leaf (lab
  white, a "TEST DOOR" sign, a little red light on top), facing +z across lane B; it falls from above (labDoorY: out of
  frame before 812, lands 823 with a 5 % squash + a wobble); the opening is the portal 2 out face (crisp from ~0.5 m).
  Also the two SPOONS on the pedestals (lane A's spoon is grabbed at 780: hide it then; cast draws it in the bean's hand).
- THE TV + GAME (props.ts, shot 5; TV_AT, TV_YAW, TV_SIZE; reuse asleep's chunky retro TV case from asleep/props.ts +
  props_tex.ts): the screen = a PIXEL-ART side-scroller (NearestFilter, ~160 x 92 pixel grid, a sunset-blue level with
  bricks + coins): a little pixel BEAN hero (striped tee, 2-frame walk) walks right (heroUV from turnAt.hero) to a pixel
  DOOR (centred EXACTLY on GDOOR_AT, GDOOR_W wide, ~2x as tall: the portal 2 in face; the camera lands at ~0.03 m from
  the screen, so the pixel grid must look GOOD huge), steps into it on "door" 984 (turnAt.thru); a tiny pixel bubble
  over the hero pops too (986); then the pixel door grows a tiny smug pixel face (turnAt.gface) and WINKS (turnAt.gwink,
  1056). A "LEVEL 3" HUD + a score. Redraw the screen only when its pixel content changes (hero frames at ~6 Hz).

### c. CAST + FX: `cast.ts`, `cast_*.ts`, `fx.ts`, `fx_*.ts` (sandbox dr_cast)
Contract: cast.ts `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "editor" | "sci0" | "sci1" | "lab0" |
"lab1"), `handAt(id,t,who)`, `BEAN_SC`, `BEAN_K`, `BEAN_SIT`, `BEAN_YAW(id)`, `beanAt(id,t)` (soles; shot 1 MUST follow
story hookAt.x on BEAN_WALK_Z), `EDITOR_SC`, `editorAt(id,t)` (via story ED_STOPS), `SCI_SC`, `SCI_AT`, `LBEAN_SC`,
`labBeanAt(id,t,i)` (MUST follow story laneAz / laneBz); fx.ts `EMPTY_AT` (== HOUSE + story EMPTY_L, exactly),
`bubbleAt(head)`, `fxAt(id,t,cam): FxPlace[]`. Card keys: BEAN's start "bean" (world.ts near-cull exemption). All new
drawings in asleep's style (technique: asleep/cast_bean.ts + cast_folk.ts + cast_kit.ts, fx_draw.ts, bridge/toon.ts
Pen). Expressions land 0-3 frames before their word. One feeling per line.
- BEAN (cast_bean.ts: extend asleep's drawing: striped tee, joggers, the green headset round his neck): shot 1 "march"
  (a side-on MARCHING profile facing screen right, card yaw 0: chin up, arms swinging high, knees up, 2-3 drawings on
  hookAt.step; determined face: one feeling: on a mission) -> the skid (hookAt.moving 0.3..0: leaning back, heels
  sliding) -> "blank" (turned to camera, eyes two dots, mouth a flat line, arms hanging) -> "huh" (patting his pockets,
  one brow up) -> back to blank for the door's wink. Shot 3 (yaw +PI/2, i.e. drawn facing the camera inside the
  cupboard): "stare" (blank, blinking, a slight lean in toward us), "hands" (peakAt.hands: looks down at his empty
  hands held up palms-up in front of his chest: "holding nothing"), **"meme"** (peakAt.meme, THE PEAK: eyes HUGE and
  mismatched (one tiny, one huge), mouth a wobbly zig-zag, both hands clutching his head, hair frazzled, a sweat drop;
  2 drawings jitter on peakAt.buzz, no strobe). Shot 5: asleep's "game" (sitting on the rug, controller, tongue out:
  already wired) -> "stare" (turnAt.stare: staring DOWN at the controller in his hands, suspicious, one eye squinted)
  -> "side" (turnAt.side: a slow side-eye toward the TV (screen right), eyes narrowed, mouth a tight line).
- THE EDITOR (editorAt, EDITOR_SC; shot 2): a little GENERIC film editor (round glasses, a cardigan with rolled sleeves,
  headphones round the neck, a grease pencil behind the ear, a tiny mustache or a beanie: our own design) on a ROLLING
  OFFICE CHAIR, scooting between ED_STOPS (zoom pose with speed lines: legs up, while moving): "nope" headshake on
  "doesn't save" (156-180), proud arms-wide on "one long movie", snipping with both hands on the scissors handles (228),
  holding the clapper rope / pointing at the slate on "scene change", SLAMMING the SAVE button with both fists (405),
  steering the giant mouse with both arms (438-467), waving bye-bye to the spoon ghost (505-530).
- THE SCIENTISTS (SCI_AT, SCI_SC; shot 4): two GENERIC cartoon scientists (white lab coats, goggles on foreheads, one
  tall with a clipboard + pencil, one short + round with a stopwatch + a coffee): click stopwatches (labAt.stop, 693),
  lean in, nod at ✓ (780), GASP + scribble furiously at ✗ (846).
- THE LAB BEANS (labBeanAt, LBEAN_SC; shot 4): two little test-subject beans in numbered lab vests ("#1", "#2"), small (~0.9
  m), walking AWAY from the camera down their lanes (back view, 2-frame walk), each with a "SPOON" thought bubble (fx);
  lane A's reaches the pedestal, grabs the SPOON and holds it up, beaming (labAt.gotA, 780: turned to camera, proud);
  lane B's walks through the door, its bubble pops (840), it stops, turns round to camera, BLANK (two dot eyes), a "?".
- FX (fx.ts; drawings in fx_draw.ts + new fx_*.ts): shot 1 the "GET SPOON" bubble (a big round thought bubble with a
  shiny spoon drawing + "GET SPOON", trailing puffs down to his head, bobbing with the march), the BONK squash on the
  lintel (hookAt.bonk), the POP (hookAt.pop: shards + "pop!" + the little spoon falling, blinking out), "?" (huh), "ting!"
  on the door's wink (near DOOR_FACE_AT, upper right of its eye), the EMPTY bubble "..." (EMPTY_AT, EMPTY_D: the portal 0
  out face: crisp at 2048 as the camera pushes to ~0.07 m; draw it with a thick ink rim, a tumbleweed-free blank
  inside with three sad dots); shot 2 speed lines on "forever" (187-215), "SNIP!" (228), "CLAP!" x2 (310, 356), "SAVED ✓"
  burst + ring (411), the giant cursor CLICK ring (444), the POOF cloud (467) at TAB_AT, the SPOON GHOST (a little
  translucent white spoon with a ghost tail + tiny face, floating up out of the poof, waving bye on editAt.ghost); shot 3
  the meme "?" marks orbiting his head + "WHAT WAS I DOING?!" burst ABOVE his head (never on the face; clear of the
  caption band); shot 4 the lab beans' "SPOON" bubbles, the tape-measure "3 m" tags (labAt.tape; flat cards along each
  lane or floating labels), the big green ✓ (780), the landing dust ring + "THUNK" (823), lane B's bubble POP (840) +
  the big red ✗; shot 5 BEAN's "GET SPOON" bubble (turnAt.bub), its POP (1028), a "?" while he stares (1040), the
  "ting!" by the pixel door on the wink (1056, small, by the TV). Two-drawing alternations on frame pairs, never a
  per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal push (except the portal face).

### cam (lead, second wave): story.ts CAMS / PORTALS / RIDE + Door.tsx CAP_Y, after the merge.

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (the portal dives + BEAN's
  cards are the lead's exceptions).
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (rollers, film cans, tiles, lane ticks), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/dr_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/dr_<name>/index.tsx COMP=DoorShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/door/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use a temporary DEBUG camera in your own module if they don't show your work (asleep
  sets.ts has a DEBUG_CAM pattern), but turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 10, 30, 37, 60, 85, 112, 130 | edit 160, 200, 230, 250, 300, 312, 340, 410, 450, 470, 510 | peak
  560, 610, 640, 660, 676 | lab 712, 730, 760, 785, 825, 842, 860 | turn 890, 930, 975, 990, 1030, 1045, 1060, 1080.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
