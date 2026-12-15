# HOTEL QA: "Hotel" (HotelShort), frames 0-675: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp HotelShort (main entry, src/videos/hotel) with the hook,
captions and watermark ON.

What I checked:
- **All 676 frames at scale 0.4.** I measured the luma and the frame-to-frame difference on every frame, and checked the loop (675 vs 0).
- **About 190 frames at scale 1**, zoom-cropped. I looked at every frame of these ranges:
  - 244-262: Lefty's press + the click
  - 328-348: the wave
  - 396-424: the sip
  - 440-471: the drip, the needle and the slam
  - 472-492: the jolt + FASTER
  - 541-580: the insert salute, the turn and the nod
  - 582-592: FOLLOW
  - 636-662: the poof, the flop and the loop glide
  - every 14th frame from 0 to 210: the one-eye face, the deadpan, the clock and the droop

My stills, scripts and the one bundle I made (remotion-webpack-bundle-LtKD5i) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 3 A, 10 B, 7 C.**

## Passes
- **THE LOOP 675 -> 0 is seamless.** The mean luma difference below the hook band is 0.48/255, about the same as 0->1 (0.43). The
  dusk look, the sun disc, the camera, the pose and the hanger all match.
- **The hook** is fully on at frame 0, fades 62-75, and is gone by 76. BEAN's face, the sun disc and the hanger sit below it. Captions
  start at 52.
- **The cuts are clean.**
  - 244 is under the full night-blue wipe with stars (238-248, never black). The iris opens at 248-250.
  - 472 is a hard cut (diff 68, then about 3).
  - There are no full-black frames. The darkest frame is 259 (luma 57).
- **BED RULES pass.** BEAN wears long sleeves with cuffs. Both fists stay ON TOP of the quilt in shot 1, through the jolt (the fists
  clutch the quilt edge at chest height), the meme, FOLLOW (the grip at chest height, beside the torso) and the flop (one fist goes up by
  the cheek, which is allowed). Nothing goes under the hem.
- **Other safety checks pass.**
  - No upright digit and no thumbs: the hands are fists or mittens only.
  - No tongue (the grin is dark plum), no scary content. The crew are wide blobs.
  - There are no hard light shafts. The headlamp is a soft dot, and the desk lamp is a wall glow.
  - FOLLOW rises as ONE piece about the grip (584-590), and its pole never crosses the face.
- **The labels pass.**
  - Spelling is correct everywhere.
  - "LEFT" is very large on the still C2left (322-346).
  - "WAKE UP" is about 7 % tall on C2desk.
  - FASTER is settled on 491, clear of the face and just below the watermark.
  - "1st NIGHT" reads big in C1clock.
- **Rule 3 passes.** The sun disc is in the window 0-108 and 654-675, and the moon is up 112-646. In the brain house the headlamp clicks
  on at 254-256.
- **The meme shows only at the peak.** The insert is on 526-584 and the nod is 568-580.
- **The script follows the 4-rule shape:** a strange fact -> "Seriously" -> the twist (LEFT) -> the payoff -> follow.

## A: must fix

**A1. 336-346 (the WAVE): Lefty's waving arm is an UPRIGHT tube with a round knob mitten on top. This is the banned silhouette.**
- *What:* At scale 1, 338-344, his screen-right arm rises nearly vertically from his side. A round mitten caps it at cap-brim height.
- *Cause:* cast_ht_chars.ts:210. The target is `T()(0.56 + wv, 0.7)`: y 0.7 is far above SH_Y 0.5, so the stub arm runs straight up. The
  stubArm bend (:150, `bd` about 0.5) is too small.
- *Fix:*
  - Wave at shoulder height, splayed OUT: target about `T()(0.78, 0.56)`, with the arm angle at least ±1.1 rad from vertical.
  - Raise the bend to 0.8 or more for the wave.
  - Make it a side-to-side wiggle of the flat mitten, not an up/down rise.

**A2. 402-418 (the SIP): the mug and both mittens cover Lefty's mouth and the lower half of his eyes. Arms and a prop cross his face.**
- *What:* 404-416: the mug is lifted to `MOUTH_Y`, and both stub arms run horizontally across his cheeks to it, so his face is half
  hidden for about half a second.
- *Cause:* cast_ht_chars.ts:212 (`mugUp = T()(0.02, MOUTH_Y - 0.02)`) and :218-221. The mittens go to the mug sides at mouth height.
- *Fix:*
  - Lift the mug only to the chin (`MOUTH_Y - 0.12`), offset to screen-right (x +0.12), with a tilt.
  - Keep both mitten targets below the mouth line.
  - Show the sip with a closed-eye happy face plus a small steam curl, not by covering the mouth.

**A3. 0-150 (the frame-0 one-eye face): the "ONE EYE WIDE OPEN" reads as a tiny monocle ring with a pinprick pupil, right beside the red
nose.**
- *What:* At scale 1 (0, 14, 28, 56, 126), the open eye is smaller than the closed one, with a thin ring and a small dark pupil. The nose
  is the brightest red dot on the face. At phone size it reads as a "red eye", not one wide-open eye. This breaks the binding rule "round
  + glossy, a normal pupil, no pinprick", and it is the scroll-stopper.
- *Cause:* cast_ht_bean.ts:127. eyes.R `wide: 0.35 + 0.55·pop` means only 0.35 at rest. The gloss (:384-385) is too faint at that size.
- *Fix:*
  - Rest the open eye at wide 0.8-0.9, with a big iris and two gloss dots, clearly larger than the closed lid.
  - Keep the dart inside the iris.
  - Re-check 0, 56 and 126 at 0.4.

## B: should fix

**B1. 640-645: the FOLLOW sign detaches and floats away.**
- *What:*
  - At 640-641 the pole's foot hangs above the now-empty fist.
  - At 642-645, after the poof cloud fades, the sign reappears, shrinking and drifting up and right. Its pole touches BEAN's hair at
    642, and it is a tiny free-floating board near the clock at 643-644.
  - At 641 the cloud is semi-transparent, so its ink circles show through. The rule is FILLED puffs.
- *Cause:*
  - cast_ht_bean.ts:222. The arm drops (`up` 638->647) while the sign still draws at `(1-poof)` scale.
  - cast_ht_bean.ts:404-405 (`o = c` in the poof): the sign shrinks about the board centre, so the pole leaves the grip.
  - fx.ts:130-134: the cloud fades out (`ck`) from poof 0.3, before the sign is gone.
- *Fix:*
  - Hold `up` at 1 until 646.
  - Set the sign to 0 once the cloud is opaque (poof ≥ 0.3).
  - Keep the cloud at full alpha (no `globalAlpha`) until the sign is 0, then burst it into filled puffs.

**B2. 249-262 (the CLICK): the light change is inverted, and it pops in one frame.**
- *What:*
  - Before the click (250-254) the house front, the gables and both plates are bright cream.
  - At 255->256 the whole house steps darker in ONE frame (house luma 115 -> 98), and "LEFT" / "RIGHT" go dull mauve.
  - The left room barely warms. The lamp shade stays dark teal.
  - Net result: "Lefty presses -> it gets darker", which breaks rule 3's visible cause.
- *Cause:*
  - looks.ts:80-83. "dark" keys from bearing 70 (the front, lit 0.9-1.4), and "watch" from bearing 200 (behind the cut-away front).
  - The LOOK_RAMPS blend (story.ts:237, world.ts:80-83) swings the key through the facade plane, which flips the front faces from lit
    to shade.
  - body.ts:166: the shade's lit cream inside faces away from both cameras.
- *Fix:*
  - Make "dark" genuinely dim: lit about [0.45, 0.5, 0.75], with no front key.
  - Keep the "watch" key in FRONT (bearing about 120-150), so the ramp only adds light.
  - Tip the desk-lamp shade toward the camera, with a lit cream inner face and a warm bulb glow.

**B3. 248-470 (C2house + C2desk): the star picture z-fights.**
- *What:* A diagonal dark triangle or stripes flicker on the framed star picture on many frames: 249, 252, 260, 261, 330, 332, 339, 400,
  416, 418, 450, 456-470.
- *Cause:* sets_brain.ts:168-170. The picture plane sits at `BZ + 0.025`, exactly on the front face of its frame box (rbox depth 0.03 at
  `BZ + 0.01`).
- *Fix:* Put the picture at `BZ + 0.04`, or thin the frame box, and add `polygonOffset`.

**B4. 463-470 (the SLAM): the slamming mitten floats with no arm.**
- *What:* The mitten sits on the dome while his body ends well short of it. No sleeve connects them.
- *Cause:* cast_ht_chars.ts:225-228 with :258-261. The mittens are drawn on the NEARER card (`Kn`) at the body card's 2D coordinates, so
  they project away from the arm's end on the body card. The arm is clamped by `reach` (:233-234).
- *Fix:* Draw the slamming arm's sleeve on the near card too, or project the mitten into body-card space. Seat Lefty closer to the dome,
  with the dome inside ARM_L.

**B5. 463-471: the red alarm ring lines cross Lefty's right eye and cheek.**
- *Cause:* fx.ts:112. The full ±0.95π fan sits at the dome, right beside his face in C2desk.
- *Fix:* Limit the fan to the screen-right half (−0.45π..−0.05π), or shrink the radius so it stays clear of `headAt("lefty")`.

**B6. 320-366: the captions sit ON the "WAKE UP" plate.**
- *What:* "studies," / "it's" / "left" / "half." are drawn over the plate in C2left and the glide, so both are hard to read.
- *Cause:* Hotel.tsx:117. CAP_Y is `[244, 472, 0.9]`, and C2left frames the desk plate at about 0.86-0.95.
- *Fix:* Add a range `[306, 366, 0.8]`, or reframe C2left (story.ts:872) higher so the desk front leaves the frame. Re-check 330.

**B7. 545-576: THE SALUTE barely reads at phone size.**
- *What:* The porthole is about 20 % of the frame width. The flat mitten lands at the brim's far-left end, half clipped by the porthole
  rim. At 547-548 it passes right beside his eye.
- *Cause:* ov_insert.tsx:28-48 (the arm path and the salute point) and INSERT_SCR r.
- *Fix:* Make the porthole about 30 % wide. Land the mitten fully inside the rim at the brim's left-centre, and route it outside the eye
  line.

**B8. 649-652 (the LEFT eye drifting shut): one eye shows a half-lid under a sloped brow while the other is wide.**
- *What:* It reads as a sinister squint or a wink (the rule says never half-lidded).
- *Cause:* cast_ht_bean.ts:197 (`lid: 1 - O.other` swept through 0.3-0.9) with :376 (the U-lid only from 0.92).
- *Fix:*
  - Close the eye in 2 frames (or under a blink) straight to the U-lid.
  - Keep the brows level through the flop.

**B9. 597/600, 621-623 (FOLLOW blinks) and Lefty 418: the blink in-betweens show a ghost.**
- *What:* The lid sits half down with the eye outline faintly visible through it, so for 1-2 frames the grin face reads as a smug
  half-lid.
- *Cause:* the cuteEye lid at mid values (cast_dm_eye.ts:27-32) with the gloss alpha (cast_ht_bean.ts:384-385).
- *Fix:* Snap the blink (open -> shut -> open in 1+1 frames), or draw the lid fully opaque over the iris.

**B10. 475-477 (the JOLT): BEAN's pyjama torso and sleeve fade in semi-transparent, a ghost body behind his head.**
- *What:* Speed lines also cut across his arms and fists at 478-484.
- *Cause:*
  - cast_ht_bean.ts:359: `alpha(... (s.sit-0.12)/0.38 ...)` on pjTorso.
  - ov_faster.tsx:25-26: the ring radius `q0 = r·1.5` reaches the torso.
- *Fix:*
  - Draw the torso fully opaque from sit > 0 (hide it with the duvet instead of alpha).
  - Clip the speed lines to the upper half (angles −π..0) round the head.

## C: polish
- **C1.** 346-366 and 300-322: the brain glides are very fast (diff about 50/255 per frame). Ease the moves out, or lengthen the glides by
  4-6 frames. 653-657 (the loop glide) is similar.
- **C2.** 182: the clock's 3:00 -> 3:01 tick is barely visible. Make the minute hand step clearly, by a full tick mark with an overshoot.
- **C3.** 552-566: the turn to the lens is too subtle. The head is only slightly off-axis before it, so the gag reads as a static stare.
- **C4.** 250: Lefty's waking eyes read grumpy (slanted half-lids). Use droopy happy-closed lids instead.
- **C5.** 452-468: the yellow "creak" zigzag reads as a generic scribble. Make it a wobbly curl with a door-hinge hint.
- **C6.** Partial words on glides: "1st NIGHT" -> "st / GHT" at 228-232 and 510-512, and "RIGH" at 308-320. These are moving, but tidy
  them if cheap.
- **C7.** The known items: the hanger is 2-4 %, and the LEFT plate crosses the watermark corner 346-366. Both are still present.
