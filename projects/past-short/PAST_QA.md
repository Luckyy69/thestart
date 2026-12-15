# PAST QA: "Past" (PastShort), frames 0-687: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp PastShort (main entry, src/videos/past) with the hook,
captions and watermark ON.

What I checked:
- **156 stills at scale 0.4**: every 10th frame 0-680, every key-word frame on the brief's list, and every cut ±2 (196-203, 299-303,
  535-541), plus 686 and 687 (vs 0).
- **28 stills at scale 1**, zoom-cropped: 0, 104, 130, 150, 207, 212, 359, 395, 418, 476, 512, 520, 525, 532, 556, 569, 583, 592, 596,
  620, 652, 654, 657, 658, 660, 662, 666 and 668.
- I measured the luma at the seams and the loop.

My stills are deleted. Each run made its own bundle in /home/user/remotion-tmp, and I deleted only those, right after each run.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 10 B, 7 C.**

## Passes
- **THE LOOP 687 -> 0 is seamless.** The mean luma difference below the hook is 0.77/255. That is about the same as 0->1 (0.84) and 686->687
  (0.67). The pose, the "?" puff, the board, the camera and the sun all match.
- **The hook** is fully on at frame 0 (a punch-in), fades 62-75, and is gone by 76. BEAN's face sits below it.
- **The cuts are clean.**
  - 199 sits under a full gold reel cover (195-201), and the holes open 201-203.
  - 301 is a hard cut (diff 71.7, then 2.9). It is never black: the luma is 78.
  - 538 is a hard cut (65.1, then 1.2).
  - There are no black frames anywhere.
- **Rule 3 passes at 301.** The ON AIR lamp is lit, and the lamp, the editor and the DELAY clock are all in ONE frame. The sun disc is in
  every park shot, and the watermark corner is clear in every frame I checked.
- **Labels and spelling are correct:** "LIVE"/"REPLAY", "ALREADY HAPPENED", "ON AIR", "DELAY", "LIVE" cover, "EARS", "TOUCH", "EYES",
  "SYNCED", "-0.1 s" and FOLLOW. "ALREADY HAPPENED" is settled by 118 (before 123), "SYNCED" by 509 and "LIVE" by 367.
- **Other safety checks pass.**
  - BEAN's "oh!" (126-136) uses open palms at chest height.
  - The high five at 583 is two OPEN palms between them at shoulder height.
  - FOLLOW scales in as ONE piece (600-606).
  - Open mouths are plum, with no tongue.
  - The meme shows only at 538-599.
- **The script follows the 4-rule shape** (a strange fact -> one explanation -> a twist -> the peak -> follow).

## A: must fix

**A1. 512-532: the editor's TA-DA arms are two long upright orange tubes with knob tips.**
- *What:* This is the BONES A1 silhouette again. At 520 (scale 1), both arms rise beside her head as long orange sausages. Each ends in a
  round mitten with a thumb bump pointing up, so it reads as a thumbs-up and a phallic tube.
- *Cause:*
  - cast_ps_chars.ts:362-366 (the hands at 0.55·W2F, angles ±0.5).
  - mitten() cast_ps_chars.ts:67-72 always draws the thumb bump.
  - The reach clamp is Lr = CB_ARM·1.25 (cast_ps_chars.ts:320, 368), so the arms run long.
- *Fix:*
  - Make the ta-da chest-height open mittens facing the lens, with no thumb bump (ts 0) and an angle of about ±1.2, out to the sides.
  - Set the hand y to ≤ 0.38·W2F and clamp the reach to ≤ 0.8·CB_ARM.
  - Re-check 510-535 at scale 1.

**A2. 470-484 (PRESS) and 404-452 (STOPWATCH): the editor's arm crosses her face as an upright or horizontal tube with a knob.**
- *What:*
  - At 476 the right arm is a long orange tube lying across her lower face. Its mitten knob sits right under her glasses, where a nose
    would be.
  - At 418 the stopwatch arm is upright beside her eye, a tube plus knob, with the watch at her forehead (the brief says chest height).
  - Arms are never allowed to cross faces.
- *Cause:*
  - The press: cast_ps_chars.ts:355-360. C3play (story.ts:855) frames the dome in front of her mouth, so playBodyAt.top projects at face
    height.
  - The stopwatch: `wt = T()(-0.2·W2F, 0.5·W2F)` at cast_ps_chars.ts:342 is face height on this all-head blob.
- *Fix:*
  - Move PLAY_C / the dome forward and lower, or raise C3play's camera and look down, so the dome top sits below her mouth line by at least
    one mitten. Bring the palm down from the side (outer arc), never across the face.
  - Hold the stopwatch at about 0.3·W2F, beside her body and below the chin, with the mitten angle near 0 and no thumb bump.

**A3. 656-664: BEAN's fists turn through edge-on and show an upright digit / thumbs-up.**
- *What:* At 660 (scale 1), his screen-left hand is a fist with one upright digit, and the screen-right hand is edge-on like a pointing
  fist. The cuffs draw as black lines across the sleeves.
- *Cause:* cast_ps_plan.ts:129-139. fistUpL / fistUp0 use `hand("grip", ±1, true)`, which rotates a GRIP fist palm-up through edge-on
  (656-664) before it opens (664-672).
- *Fix:*
  - Open the hand FIRST (grip -> flat by 658, per joint), then turn the open palm up with safeTurn.
  - Or go straight from the chest fist to shrugArm's open palm on one safeTurn.
  - Keep the cuff overlapping the heel of the hand.
  - Re-check 654-672 at scale 1.

**A4. 205-216: the crew's HELLO arms are upright sleeve tubes with knob mittens.**
- *What:* At 212 (scale 1), c0's outer arm and c1's outer arm stand straight up from the body as tubes topped by a thumb-bump mitten. This
  is the same thumbs-up/tube read as A1.
- *Cause:* cast_ps_chars.ts:269-273 (up = 0.56·W2F with the angle ~os·0.3) and mitten() :67-72.
- *Fix:*
  - Make the wave a flat OPEN mitten facing the lens, with no thumb bump, at ≤ 0.45·W2F and out to the side (angle ≥ 0.9 from vertical).
  - Keep the elbow bent (stubArm bend ≥ 0.6).
  - Also check the shot-3 c0 cheer (cast_ps_chars.ts:294-298, the same 0.56·W2F / ±0.3), although c0 is off-frame in C3belt.

## B: should fix

**B1. 538-599: THE MEME doesn't read at phone size.**
- *What:*
  - In C4duo the faces are about 10-13 % of frame height, and the spinner is about 5 %.
  - The "-0.1 s" text inside the watch badge is about 2 % tall, below the 6 % rule.
  - BEAN's "freeze" face (556) is his normal big smile, so nothing says "buffering".
  - All of the frame below the knees is empty lawn.
- *Cause:*
  - C4duo story.ts:841 (pos z 4.7, fov 46).
  - SPIN_R / WATCH_R story.ts:373-374.
  - The freeze face is in cast_ps_plan.ts (the fz branch).
- *Fix:*
  - Push C4duo to about waist-up (z ≈ 3.2, look y 1.35, fov 40) so the faces are ≥ 18 % tall. Frame FOLLOW_C at 606 with a slow drift
    or a second still key.
  - Double SPIN_R and WATCH_R so the badge text is ≥ 6 %.
  - Give the freeze face a stuck half-smile: one brow up, round level eyes, no blink.

**B2. 418 / 426: the cans arrive during a camera glide, and the editor is absent while "it waits".**
- *What:*
  - CAMS holds C3desk to 410 and glides 410-428, so EARS lands at 418 and TOUCH at 426 mid-glide. The brief says C3belt is still from 404.
  - C3belt (428-458) shows only the cans and an empty pink wall: no editor, no stopwatch and no foot tap.
- *Cause:* story.ts:859 (`C3desk(410…), C3belt(428)`) and C3belt :852.
- *Fix:*
  - Glide 386-404, as in the brief.
  - Widen C3belt (or yaw it toward the desk) so the editor and her stopwatch share the frame with the cans' slots.

**B3. 207-300: crew faces are hidden by the table or picture, and the bay reads small.**
- *What:*
  - c2 shows only its eyes over the picture.
  - c1's face is half behind the picture edge (212, 245).
  - The picture and the pieces are about 8 % of the frame, while the bottom 40 % is rug and floor.
- *Cause:* PIC_TILT / PIC_C story.ts:396, CREW_L :400 and C2bay :845.
- *Fix:*
  - Raise c2 (stand it on a step) or lower the table's front lip.
  - Move c0/c1 outward by 0.15.
  - Lower and tighten C2bay (pos y 2.0, fov 48) so the table fills about 35 % of the width.

**B4. 359-367: no hand is on the "LIVE" cover's edge.**
- *What:* The cover slides with no mitten on its blue edge. Her left hand is hidden behind the clock, and a bare blue rod stands upright
  beside her.
- *Cause:* cast_ps_chars.ts:327-331 (the hand is drawn behind the clock body). The blue upright edge is in body.ts clockBodyAt.
- *Fix:*
  - Draw her mitten in front of the clock, ON coverEdge.
  - Make the cover's leading edge a rounded tab, not a tall rod.

**B5. 140-176: THE LIGHT TRAIL reads as a soft beam or shaft, not sparkles, and it is barely visible in C1eye.**
- *What:*
  - At 150 it is a feathered yellow column rising off the flower.
  - At 166-180 it is only a glow blob on his eye, which also veils the eye.
- *Cause:* lightfx_place.ts:108-140 (the glow blobs dominate the sparkles).
- *Fix:*
  - Halve the glow alpha and make the sparkles 2x bigger and brighter, so 12+ separate dots are visible.
  - Keep the flare off the pupil.

**B6. 476-492: the caption sits on the PLAY dome on "plays".**
- *Cause:* Past.tsx:117 (CAP_Y 0.93).
- *Fix:* Use 0.97 for 458-538, or move the dome up (see A2).

**B7. 0-75 and 680-687: "REPLAY" is cropped at the left frame edge on the hook hold.**
- *What:* The letters are cut ("REPLA|Y" at 20). The "LIVE" dot is also cut.
- *Cause:* C1hook story.ts:828 or LIVE_POST_C.
- *Fix:* Move the board 0.12 m screen-right, or pan C1hook x -0.06.

**B8. 86-123: THE BUTTERFLY is about 2 % of the frame, so "see" and the rewind don't read.**
- *Cause:* fx.ts butterfly scale and C1flower story.ts:830.
- *Fix:* 2-2.5x the butterfly scale, and make the reverse speed lines thicker.

**B9. 395 (sly, 325-392) and 596 (BEAN): half-lidded, heavy-lid eyes.**
- *What:* The brief says never half-lidded.
- *Cause:* cast_ps_chars.ts:326 (the sly look) and the shape of BEAN's grin2 eyes.
- *Fix:* For "sly", do a side-glance with round eyes and a raised brow, and cap the top lid at 0.2.

**B10. 212: the crew's headset mic is an orange stub at the mouth and reads like a cigarette.**
- *Cause:* cast_ps_chars.ts:208-211.
- *Fix:* Draw the mic as a dark round bud only, placed at the cheek with no visible stub (or with a dark stub).

## C: polish
- **C1. 0-58: the hook's "PAST" overlaps the top of BEAN's hair.** His face is clear, but give him 0.02 of headroom in C1hook.
- **C2. 301-386: the PLAY dome is cropped at the left edge of C3desk.** Also, the edit monitor already shows the movie, paused, from
  303, which steals the 480 "plays" reveal. Show static or a blank screen until 479.
- **C3. 301-458: the clock overlaps the editor's headset and cheek.** Move CLOCK_C 0.1 screen-right.
- **C4. 440: a partial "S" (EYES) at the left edge on the C3belt hold.** Fade the can's label in after it enters the frame.
- **C5. 118-144: the "ALREADY HAPPENED" stamp's top-left sits close to the watermark band** (about 13 % from the top). Shift it 20 px
  right and down.
- **C6. 150: BEAN's face is clipped at the right edge mid-RIDE** (it is moving, but avoid it). Aim C1trail 0.1 further right.
- **C7. The purple tall cone sconces either side of the wall monitor read as odd pointed capsules at phone size.** Use round sconces
  instead.

## FIXED (fixer pass, sandbox src/sandboxes/ps_qa/videos/past only; tsc clean)

**A (all 4)**
- **A1 ta-da 510-535:** the editor's shoulders now sit at her body's sides, below the mouth (ED_SH_X/Y 0.31). Her arms are clamped short
  (ED_ARM 0.17, was CB_ARM×1.25). The ta-da is two OPEN palms (a new fan mitten: four stubby fingers, no thumb) at shoulder height, splayed
  out ±1.15 rad in a jazz-hands V. I checked 508-520 at scale 0.6.
- **Mittens:** mitten() no longer draws a thumb bump, anywhere.
- **A2 stopwatch / press:**
  - The stopwatch is held out at her side at chest height ((-0.41, 0.34)·W2F), never in front of her face.
  - The editor sits 0.13 m higher (ED_LIFT), and C3play is higher and looks down. The dome is now below her chin, and the press arm runs
    across her lower body. I checked 468-489.
- **A3 656-678:** there is no fist turn anymore.
  - His left goes from the open rest -> the flat hand out at the shrug spot (fingers sideways) -> a palm-up turn.
  - His right grip opens flat (660-665) -> moves out -> turns.
  - safeT only cups after 656 and no longer swings the hand upright. Every edge-on frame is a horizontal open hand. I checked 658-677 at
    scale 0.8-1.
- **A4 crew hello and c0 cheer:** a short bent arm, an open fan palm at (±0.46, 0.42)·W2F, angled ≥1.05 rad.

**B**
- **B1 (the meme):**
  - New C4meme (538-588): faces are about 20 % of the frame, and the board is out (only its rim shows). It glides 588-606 to C4duo for
    FOLLOW.
  - SPIN_R is 0.15, and the WATCH badge (R 0.24) sits between the heads, so "-0.1 s" is over 6 %.
  - The freeze face has a lopsided "stuck" mid-word mouth, glassy eyes (a new EyeO.glassy) and one brow up.
- **B2:**
  - C3desk now glides 386-404, and C3belt is still from 404 to 458.
  - C3belt is a diagonal view from the hatch side: the cans are big in the foreground, below her chin, and the editor and her stopwatch
    are behind them.
  - EDITOR_L x is -2.56, so her card no longer dips into the wall, and CREW3_L is out of shot.
- **B3:**
  - c2 stands on a step (+0.2 m) and c0/c1 are at ±0.9. C2bay is lower and tighter.
  - tossPt is now at chest height (pieces no longer cover mouths).
- **B4 (partial):** the pocket is a wide rounded tab, not a rod. There is still no mitten on the cover, because her card is behind the
  clock.
- **B5:** the glow is halved and the sparkles are bigger and more scattered.
- **B6:** the caption sits at 0.965 for 458-538.
- **B7 / C1:** C1hook is panned (x -0.23, look y 1.09). "REPLAY" is whole, and there is headroom under the hook.
- **B8:** the butterfly is 2.2× bigger, with bigger rewind lines.
- **B9:**
  - The sly look and BEAN's grins have their lower lid capped (0.08-0.12).
  - BEAN's blink moved from 594 to 613. The 395/596 stills were mid-blink.
- **B10:** the mic is a thin dark boom with a dark bud at the cheek.

**C**
- **C3:** CLOCK_C z is now 0.68.
- **C4:** EYES now settles whole in C3belt.
- **Not done:** C2, C5, C6, C7.

**Loop:** 687 vs 0 has a luma diff of 0.71 below the hook. All my stills and bundles are deleted.
