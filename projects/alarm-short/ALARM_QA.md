# ALARM QA: "Body Alarm" (AlarmShort), frames 0-648: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp AlarmShort (src/videos/alarm, main entry) with the hook
text, captions and watermark ON.

What I checked:
- **136 stills at scale 0.4**: every 8 frames 0-648, plus every key word (44, 45, 54, 93, 145, 156, 160, 165, 227, 269, 292, 311, 319,
  336-381, 445, 454, 490-541, 561, 600-648) and the cut and loop pairs 113/114, 489/490, 533/534, 560/561 and 648/0.
- **88 stills at scale 1**, zoom-cropped:
  - BEAN: the tap 46-66; the jolt and meme 502-533; FOLLOW, POOF and settle 561-624; the loop 628-648/0.
  - The worker: doze, pat and crank 114-194; trot and wheel 230-294; dazzle 374-394; status lowering 410-418; clipboard and slap
    418-489; asleep 534-560.
  - The roommate: pot and lid 490-510.
- I also read cast_al_bean.ts (beanBedState, the rest, tap, meme and FOLLOW arms), cast_al_chars.ts (worker and roommate arms),
  cast_al_arm.ts (safeTurn), the fx.ts bubble, ding and cough code, and the story.ts state functions.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 3 A, 15 B, 9 C.**

## Passes
- **No obscene hand pose found.** I checked every in-between at scale 1:
  - The tap 46-66: a flat, fingers-together hand from above.
  - The worker's pat, crank, trot fists, wheel and proud fists.
  - The dazzle palms, the clipboard grip and the slap. The slap is an open palm with all four fingers up together.
  - The roommate's pot and lid grips.
  - The meme palms (all fingers up, spread).
  - The FOLLOW fist and its opening. 612-616 is the closest call: 2-3 fingertips peek over the bell (see B14).
- **THE BED LAW holds.**
  - The quilt is a flat patchwork panel: no bumps, lumps or tenting, and it never takes the shape of what is under it.
  - BEAN's hands never go under or below the quilt edge.
  - Sitting up (504-533), the pyjama torso ends behind a flat quilt and the bedside clock covers the lap.
  - Nothing phallic on BEAN or the bed itself (but see A1 for the footboard post).
- **No tongue. No tube or worm fx.** The bubbles are round dots, the puffs are round, and the pipes are straight glass with brass
  brackets.
- **The clock times are right on every beat:**
  - Shot 1: 5:59, then 6:00 on 44.
  - Shot 2: the wall clock 4:59, then 5:00 on 269, then 6:00. The dial window shows 6:00 on the 227 CLUNK.
  - Shots 3 and 4: 6:00.
  - Shot 5: 5:58, then 5:59 on 640.
- **Text is spelled right:** YOU WOKE UP / BEFORE YOUR / ALARM, 5:59, 6:00, 5:58, 4:59, 5:00, SECRET ALARM, WAKE, WAKE-UP HORMONE,
  1 HOUR BEFORE, SCHEDULE, NO HORMONE, WHERE AM I?, Zzz, FOLLOW and the captions. There are no brands.
- **The hook** is fully on at frame 0, has three lines, and is gone by 75. BEAN's face and the clock sit below it. The captions are off
  0-60.
- **Frame 0 is a strong scroll-stopper:**
  - A big wide-eyed BEAN in pre-dawn blue.
  - A huge red twin-bell clock with a readable "5:59" (about 6 % of the frame height).
- **The hard cuts are clean** (113/114, 489/490, 533/534, 560/561): no black frames and no 1-frame pops.
- **The loop 648 -> 0 is seamless.** The pose, the stare, the 5:59 face, the camera and the light all match. Only the hook overlay
  differs.
- **THE TURN 373 has a visible cause.** The blinds start rising at 374, the sun disc is in the right eye window from 375, and the room
  warms 377-386. The beams are feathered.
- **No hard light shafts and no box sets.** Both rooms are closed.

## A: must fix

**A1. 490-510 (C3surprise): the roommate stands BEHIND the foot of the bed, and the footboard post with its round finial rises right
in front of his crotch.**
- *What:*
  - The bed rail and the post hide his joggers from the hoodie hem down.
  - The round knob of the post sits exactly between his legs at hip height, so at phone size it reads as a phallic shape on him.
  - This also breaks the brief: "never behind / overlapping the bed".
  - At 494-503 his pot and lid are at chest height, which is fine.
- *Files:* story.ts ROOMMATE_L / C3surprise (lead); sets_bedroom.ts footboard posts and finials (a).
- *Fix:*
  - Move ROOMMATE_L about 0.35 m further screen-right and back into the door frame, e.g. (2.1, 0, -1.25), so there is a clear floor gap
    of at least 5 % of the frame width between the footboard and his legs. His slippers should show on the floor.
  - Or cut the footboard post at rail height (no finial) and keep it below his hoodie hem.
  - Re-check 494, 497, 503 and 507 at scale 1.

**A2. 504-512: the C3surprise push-in crops the roommate's face at the right frame edge, and the 503 clash star covers his face.**
- *What:*
  - At 504-505 the yellow shock star sits over his face.
  - At 506-507 half his face is in frame.
  - At 510-512 only his lid, hand and a sliver of his head remain.
  - This repeats name A4: no face cropped in a glide, and the roommate must be whole or fully out.
- *Files:* story.ts C3surprise push keys (lead); fx.ts / glyph drawShock centre (c).
- *Fix:*
  - Start the push only once he is out of frame: pan screen-left first (503-505), then push in.
  - Or keep him whole by ending the push at a wider size.
  - Centre the shock star on potAt but clamp it below his chin (at least 0.12 m under the head centre), and scale it at most 0.7x.

**A3. 266-373 (C2tap / C2window): the WAKE-UP HORMONE bubbles are invisible at phone size, so the "pumping" key read fails.**
- *What:*
  - The pipe bubbles render about 5-8 px across at 1080 (r = PIPE_R x 0.55-0.75 x 2.6). That makes them faint orange specks along a
    thin vertical pipe beside the gauge.
  - Nothing visibly flows from the tank or valve on "pumping" 269 or "hormone" 292. The tank label alone carries it.
  - The worker spinning the wheel is also too small to read (see B5).
- *Files:* story.ts pipeBubblesAt radius and N (lead); fx.ts bubble card size (c); body.ts HORMONE_PIPE glass width (b).
- *Fix:*
  - Make PIPE_R about 0.11 and draw the bubbles at about 0.8 PIPE_R (each at least 1.5 % of the frame width at 1080), with a
    hormoneHi glow.
  - Use fewer, bigger bubbles: N about 12, with gaps kept.
  - Route the visible run of the pipe ACROSS the back wall at chest height between the valve and the status pole before it climbs,
    so the flow reads in C2tap.
  - Add a short tank-level drop on 269-292 that you can see.

## B: should fix

**B1. 45-54: the RING doesn't read, and the ring ticks land on BEAN's face.**
- *What:*
  - The drawRingLines ticks are short black bars that fall across his cheek and chin (46-53). They read as face marks or stubble,
    not as sound.
  - The bells barely shake.
- *Files:* fx.ts ring ticks (c, `at(K.C, 0, 0.12, 0.12)`); body.ts bell shake (b).
- *Fix:*
  - Centre the ticks on the bells (above the clock) and fan them up and screen-right, away from his face.
  - Make them yellow with an ink outline, like the frame-0 ding.
  - Raise clockAt.shake to a visible 2-3° rattle plus a 0.01 m hop.

**B2. 0-44 and 638-648 (frame 0 included): both fists at the quilt edge are hidden behind the clock.**
- *What:*
  - Only a sliver of knuckle shows between the bell and his cheek, so "the quilt gripped at his chin" never reads.
  - During the tap (49-60) the arm rises as an upright blue sleeve from behind the clock, with the hand dangling from its top. The
    anatomy reads oddly, though not lewd.
- *Files:* cast_al_bean.ts REST_R / REST_L (c); story.ts C1hook (lead).
- *Fix:*
  - Move REST_R / REST_L about 0.08 m toward the head (x -0.68 / -0.62), so the fists show between his chin and the clock.
  - Or nudge C1hook a touch screen-right.
  - For the tap, start the shoulder lower and nearer the lens (S at U(-0.56, 0.62), z + 0.16) so the forearm leans in diagonally from
    under his chin, not straight up.

**B3. 72-113 (C1smug): the clock is out of frame on "That's not luck", and a fist is cut by the right frame edge.**
- *What:* the brief asks for the clock (6:00) in frame.
- *File:* story.ts C1smug (lead).
- *Fix:* frame slightly wider and further right so the clock's top half (6:00 face) shows at the lower right. Keep the face as big as
  possible, and keep the fist fully in or fully out.

**B4. 236-246 and 412-420: watermark clutter.**
- *What:*
  - At 240 the WAKE gauge and the left eye-window rim sit right under "BEAN STORIES".
  - At 416 the bright sunlit left eye window fills the watermark corner.
- *Files:* story.ts glide paths C2dial -> C2tap and C2window -> C2clip (lead); sets_layout inWatermarkBrain (a).
- *Fix:*
  - Lower the camera's look-at during both glides by about 0.3 m, or keep the glide below the eye-window band.
  - Verify inWatermarkBrain at 236-248 and 410-428.

**B5. 250-276: the valve spin doesn't read.**
- *What:*
  - The wheel is BEHIND the worker, about 0.5 m.
  - His right hand rides up beside his own cheek and ear (252, 262), so he looks like he is saluting or scratching his head.
  - The hand is never on valveAt.grips, and the arm passes his face.
- *Files:* cast_al_chars.ts the wheel block / onPt (c); story.ts WK_VALVE_L (lead).
- *Fix:*
  - Stand him BESIDE the wheel (screen-right of it, facing it in 3/4) at WK_VALVE_L about (-0.6, 0, -1.0).
  - Put both hands on the near rim at chest height, with the grips ON valveAt.grips.
  - Clamp the hand to at least 0.12 m below his chin and outside his head silhouette.

**B6. 340-370: the wall-clock RACE happens off screen.**
- *What:* the wall clock leaves the frame at 344 (half cropped, with a blurred "5:0") and is out of C2window from 352. The pause has no
  visible clock gag.
- *File:* story.ts C2tap -> C2window glide / WALL_CLOCK_C (lead).
- *Fix:*
  - Move the wall clock up between the eye windows (beside the WAKE gauge).
  - Or hold C2tap until 350 and glide 350-368, so the race plays in frame.

**B7. 356-410 (C2window): the worker is tiny, so "dazzled" doesn't read. A brass pipe elbow pokes into his nightcap, and in shot 4 the
horizontal pipe runs straight through his head line.**
- *What:*
  - His face is about 3 % of the frame width.
  - The valve-spout pipe elbow touches his cap at 352-410.
  - At 534-560 the valve pipe passes behind his head at ear height on both sides.
- *Files:* story.ts C2window / C4dry (lead); body.ts pipe route (b).
- *Fix:*
  - Push C2window in about 15 % (both windows still in), or move the worker toward the camera to about z -0.2.
  - Route the spout pipe 0.15 m lower, or put the worker 0.3 m screen-left of it.
  - In shot 4, keep the pipe at least 0.1 m above the nightcap tip or below his shoulders.

**B8. 404-418: the status sign turns into a black floating slab.**
- *What:* lowering "1 HOUR BEFORE", the board tilts edge-on and shows a dark back (410). At 414 it is a black rectangle behind the
  worker's head on its pole.
- *File:* body.ts statusSignAt lowering (b).
- *Fix:*
  - Lower it straight down with no tilt, keeping the lit face toward the lens.
  - Or scale it to 0 uniformly 404-412 (like the POOF).
  - Never show the unlit back.

**B9. 454-489: the green ✓ is drawn OVER the last "0" of "6:00", and the left grip fist covers its top right, so the payoff reads
"6:0✓".**
- *Files:* cast_al_chars.ts clipboard check position / holdL grip (c).
- *Fix:*
  - Put the ✓ in its own space to the right of "6:00", or under it on the line below.
  - Make the sheet about 15 % wider.
  - Move the left grip to the board's outer edge (x + 0.02 m) so the fingers stay outside the text.

**B10. 439-451: the slap lands on the clipboard's LOWER-left corner, which is at the worker's belt / lower-belly height.**
- *What:* not lewd, but it breaks "hands never in front of the lower belly".
- *File:* cast_al_chars.ts slapP (c).
- *Fix:* slap the board's upper-left area beside "SCHEDULE": `slapP = [cc[0] - CLIP_W * 0.42, cc[1] - CLIP_H * 0.2]`. That is at chest
  height.

**B11. 505-533: the meme's small eye is a closed "^" arc, which reads as a WINK, and spirals float round his head like an orbit.**
- *What:* the brief says NOT a wink and NOT orbiting birds or stars.
- *Files:* cast_al_bean.ts memeOver / `shutE [0, 1]` (c); fx.ts dizzy spirals (c).
- *Fix:*
  - Draw the small eye as a tiny open eye: a white disc about 9 px with a 3 px pupil and a squinting upper lid.
  - Drop the floating spirals (the spiral eye is enough), or keep one static wisp, not circling.

**B12. 510-534: "WHERE AM I?" pops late and is too small.**
- *What:*
  - memeAt.bubble pops at 519 (brief: 510).
  - The text is about 3 % of the frame height (brief: at least 6 %). The bubble is mostly empty cloud.
- *Files:* story.ts memeAt.bubble (lead); fx.ts "where" card size 0.76 (c).
- *Fix:*
  - Pop it on 510-513.
  - Scale the card about 1.6x, or draw the text bigger inside drawThought (two lines "WHERE / AM I?").
  - Keep it clear of the watermark.

**B13. 534-561 (C4dry, only 27 frames): the shot doesn't read at once.**
- *What:*
  - The worker is about 5 % of the frame height.
  - "NO HORMONE" is two lines of about 3.5 % each.
  - The dry-spout dust cough (538) is a few grey dots.
  - The look is the same blue room, not "flat glary daylight".
- *Files:* story.ts C4dry (lead); body.ts status sign size (b); looks.ts "dry" (a); fx.ts cough size (c).
- *Fix:*
  - Push C4dry in about 30 % on the tank, sign and chair.
  - Make the board 1.3x bigger.
  - Make the cough puffs 2x bigger, light grey with an ink outline.
  - Brighten "dry" (exposure +0.25, desaturated cool white).

**B14. 561-618: FOLLOW and POOF glitches.**
- *What:*
  - The fist holding the pole is hidden behind the clock bell, so the sign seems to grow out of the clock.
  - At 608-612 the puffs stay at the board while the sign shrinks down toward the fist, so you see two separate things.
  - At 614-616 the puffs turn into flat grey clover blobs that hang over the window.
  - At 612-616 the opening hand pokes 2-3 upright fingertips above the bell. This is not a lone finger, but it is a risk zone.
- *Files:* cast_al_bean.ts gripT / drawSignAt scale origin / the open pose (c); fx.ts poof (c); body.ts clock draw order (b).
- *Fix:*
  - Move gripT about 0.1 m toward the head and 0.05 m higher, so the fist shows between his cheek and the clock.
  - Scale the sign about the BOARD centre, not the grip, and drop the pole with it.
  - Fade the puffs out (alpha) 612-616 instead of greying them.
  - Open the hand with the fingers horizontal (ha toward the bed), or keep it closed until it is below the bell line.

**B15. 114-232 and 412-420: the worker is cut by the frame edges.**
- *What:*
  - In C2dial his left shoulder and hand are cropped at the right edge.
  - In the 412-420 glide he and the clipboard enter at the left edge, half cropped.
- *Files:* story.ts C2dial and the C2window -> C2clip glide (lead).
- *Fix:*
  - Frame C2dial about 0.2 m further screen-right.
  - Raise the clipboard only after the C2clip landing (428).
  - Or glide so he enters from frame centre.

## C: nice to have

**C1. 0-20 and 640-648: the yellow "ding" dashes beside his head on frame 0 read as the clock ringing at 5:59.**
- *File:* fx.ts ding (c).
- *Fix:* curve them as eye-snap "pop" marks right beside his eye, smaller.

**C2. 114-143: the "SECRET ALARM" plaque is already fully lit (brief: it lights 143-148), and the dial's window is an empty black box
until 225.**
- *File:* body.ts plaque glow / dial window (b).
- *Fix:* keep the plaque dim cream until 143. Give the window a dull "- : --" placeholder.

**C3. 156-166: the proud PAT reads as a wave, and the palm doesn't land on the rim.**
- *File:* cast_al_chars.ts pat rim point (c).
- *Fix:* put the rim point 0.08 m lower and nearer, so the palm sits flat ON the brass rim at shoulder height.

**C4. Partial words in the glides:**
- 240 "SE.. AL.M" (behind the trotting worker).
- 344 "AKE-UP / ORMONE" and "SEC / AL".
- 416 "SECRE / ALAR".
- *File:* story.ts glides (lead).
- *Fix:* the glides are fast enough to forgive this, but consider fading the plaques at the frame edges or re-pathing the glides.

**C5. 534-560: the sleeping worker floats above the armchair seat with no legs or knees.**
- *File:* cast_al_chars.ts seated pose (c).
- *Fix:* draw the thighs on the seat and the shins down the front, with slippers on the rug.

**C6. 490-534: the "sunrise" bedroom still reads as night.**
- *What:* the walls keep their starry-night texture, the crescent-moon picture is on the wall, and the sun disc in the window is faint.
- *Files:* looks.ts "sunrise" (a); sets_bedroom.ts wall texture / picture (a).
- *Fix:*
  - Hide the stars in "sunrise" and warm the walls.
  - Make the sun disc brighter and 1.3x bigger.
  - Swap the moon picture for a neutral one.

**C7. 504-533: the meme pose doesn't match the brief.**
- *What:* he does jazz hands beside his head instead of clutching the quilt at his chin. At 505 the rising hand brushes his cheek.
- *Files:* cast_al_bean.ts up() (c).
- *Fix:* acceptable as is if the lead prefers it. Otherwise keep the hands 0.05 m further out from his head during 504-506.

**C8. 520-533: the "wake-up?" caption sits over the clock face.**
- *File:* Alarm.tsx CAP_Y for 490-534 (lead).
- *Fix:* raise the caption to about 0.72 for this range, or lower it under the nightstand.

**C9. 66-75: the hook fades during the first glide frames.**
- *File:* Alarm.tsx / story.ts (lead).
- *Fix:* none needed, unless the lead wants HOOK_OUT at 62 so it is gone before the camera moves.
