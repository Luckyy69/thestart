# FLOATERS (Jelly Ghosts) QA B: frames 520-1064 (report only)

I rendered stills from the main source (src/index.ts, FloatersShort, scale 0.4). I sampled about every 8 frames, every 1-2 frames
in the risk windows, and added 873-877 and 1032 afterwards. All stills are deleted. Severity: A = must fix (glitch or a broken
key beat), B = clearly visible or weakens a gag, C = polish.

## A

1. **838: a one-frame in-between face at the HARD CUT.**
   - Problem: frame 838 shows BEAN at normal size with a half-meme face (bloodshot ring eyes, the jaw only half open, the
     sandwich still in his hand, the pop-art ring already behind him). At 839 the full meme head snaps in much bigger. The
     viewer gets two cuts in two frames, which reads as a stutter.
   - Cause: story.ts `peakAt.meme = ramp(t, T(839) - 0.05, 0.05)`, so meme is about 0.25 at 838, and the cast_meme / cast.ts
     drawing and scale switch on it.
   - Fix: make meme a step that is 1 from BEAT.cut (838), or move the cut to 839. The first frame of shot 6 must already be the
     full meme.

2. **830-838: the hero white cell leaves the frame on "Those are your...".**
   - Problem: the camera stays still while the white cell travels +x. By 834-838 the cell is half out of the right edge and the
     red-cell jam is out of frame. The last image before the cut is a red cell, a sparkle and half a white cell.
   - Cause: story.ts `capAt.white` goes from -0.9 to +0.45 over 796-838, but C5cap looks at a fixed point (`Eo(0, 0.9, CAP_L z)`).
   - Fix: end the white cell near +0.1, or let C5cap's look track `capPoint(capAt.white - 0.1)` with a slow eased pan. Keep the
     cell in the middle third through 838.

3. **742-752: BEAN leaves the frame during the C4sky -> C4stare glide.**
   - Problem: on "zipping around" the camera swings through an empty valley and sky. BEAN is completely out of frame at 744 and
     only the top of his head shows at 748. This reads as a lurch, not a glide.
   - Cause: story.ts `camKey`. It blends the look point from the sky (y 2.7, z -1.6) to EYEP while it swings the direction from
     looking up to looking down, so in the middle it looks over his head at the valley.
   - Fix: add a mid key around 747 that looks at HEAD_L from a high, in-front position, or use a RIDE whose look point stays on
     his head. His face must stay in frame on every frame.

4. **617-650: the "family photo" on "collect" breaks.**
   - Floating hat: grandpa's straw hat floats about a head-height above his bald head, not in his hand (his screen-right hand is
     at chest height). A ghost sits on the floating hat.
   - Cropped by the right edge: the right side of the photo line-up (ghosts 5 and 6 plus a round disco/horn prop), grandpa's
     right shoulder and the chair.
   - This breaks the rule that grandpa's face and the party are fully in frame on "collect".
   - Cause: cast_gpa.ts "photo" pose (hat `lift` against the `gArm` grip target `ex`, `ey`) and the partyPts PH right-side
     positions (0.33..0.46). C3gpa looks at x 0.48, which is too far left.
   - Fix: tie the hat to the hand's grip point (or lower the lift by about 50 %). Pull C3gpa back, or set its look x to about
     0.6 and fov to 52. Bring the PH right-side x in to 0.38 or less.

## B

5. **672-690: the C4wide framing at THE TURN is too tight.**
   - Problem: BEAN's head is cut by the left edge and grandpa's face is cut by the right edge. Grandpa is NOT visibly asleep: his
     hat is on his head, not tipped over his face, and no "zzz" appears anywhere in 657-1064. The snooze gag is lost.
   - Cause: story.ts C4wide (fov 46, z 2.6); the cast_gpa "sleep" pose and its hat; the fx.ts Zs.
   - Fix: widen C4wide (fov about 54, or move it back 0.4). Make sure "sleep" tips the hat over his eyes, and emit "zzz" cards
     clear of the watermark.

6. **806-808 (the known risk is confirmed): the "loop" ghost covers the watermark at 808** (and sits right beside it at 806)
   during the dive.
   - Cause: the GHOSTS homes in shot 5 and the RIDE5 path. The loop ghost is about 1 m off the axis, high and on the left.
   - Fix: in id 5, move the ghosts to the screen-right and down, or fade them out (scale to 0) over 800-810. Keep them out of
     x < 420, y 150-215 (1080 space).

7. **790-806: the cornea glint is a hard-edged, opaque flat-white blob** in the upper left. It overlaps the pupil rim and is cut
   by the left frame edge at 794-804, so it reads as a hole in the image.
   - Cause: the sets_eye.ts cornea glint card on the iris face, magnified by the portal-3 push.
   - Fix: give it a feathered alpha of 0.5 or less, fade it out by 790, or clamp its screen size.

8. **820-838: the capillary composition is weak.**
   - Problem: the fovea bullseye (big concentric rings) fills the lower 45 % and is the strongest shape in the frame. The
     caption sits on its pale cream centre (poor contrast), the top third is empty blue, and the gag (the cells) is a thin
     strip.
   - Cause: story.ts C5cap (look y 0.9, about 1.9 m away, fov 48) and Floaters.tsx CAP_Y 0.88 for 817-838.
   - Fix: come closer (about 1.1 m) with the tube at about 45 % height, so the fovea only peeks in at the bottom. Mute the
     fovea's rings in the eyenoon look, or move the caption to about 0.7 over the plain blue.

9. **822-838: the white cell does not SQUEEZE.**
   - Problem: it is drawn taller than the tube and pokes through the tube walls top and bottom (clearest at 834), with no visible
     squash. The red cells have their arms raised, so they read as cheering, not as grumpy commuters with folded arms.
   - Cause: cast_cells.ts WBC draw (WBC_SC 0.4 against CAP_R 0.13); `capAt.squeeze` is not visible.
   - Fix: clamp the WBC height to 2 x CAP_R and stretch x by 1 + 0.3 x squeeze. Use the folded-arm pose for the red cells.

10. **840-866: the sandwich drop does not read.**
    - Problem: the sandwich falls down the very left edge, half cropped (842-850). Both raised hands also leave the top of the
      frame for the whole meme.
    - Cause: cast_meme.ts drop path and arm reach.
    - Fix: drop the sandwich in front of his chest or into his lap, in the centre. Keep the hands inside the frame (shorter arms
      or a hands-on-cheeks pose).

11. **873-875: the meme switches off with a pop, and one frame may read as a rude gesture.**
    - Problem: the pop-art ring, rays and face vanish in one frame (874 -> 875). At 873-874 the hand next to his face is caught
      mid-fold with one digit raised alone, which can read as a rude gesture at a glance.
    - Cause: the cast_meme.ts / cast.ts switch at meme < 0.5, and the hand-pose blend.
    - Fix: fade the ring and rays out over 868-876 (alpha, not a switch). Use only fist or open-hand drawings during the
      transition.

12. **1021-1056: the BUDDY is too small and too high, so the button gag does not READ at phone size.**
    - Problem: the buddy is about 7 % of the frame width and never comes down to just above his head. It stays in the upper
      20 % of the frame, and its waving hand is about 1 % of the frame width.
    - Cause: cast.ts BUDDY_SC 0.18 and the `buddyW` end point (story BUDDY_L y 1.42) against the C6end framing.
    - Fix: raise BUDDY_SC to about 0.3. Land it about 0.25 m above his hair, near the screen-right side of his head. Exaggerate
      the wave.

13. **960-1064 (worst at 1040-1064): a hard vertical shading split runs down the middle of BEAN's face and hair**, with the right
    half darker.
    - Also: a red and light-blue sliver shows between his hair and his screen-right ear.
    - Cause: probably the edge of a lightfx_place.ts rim or haze glow, or a gap in the cast_bean / cast_sit head-hair card layers
      (it is not a sun shadow: world.ts excludes "bean*" from receiving shadows).
    - Fix: check the noon rim glow mask; close the gap in the hair card.

14. **758-784: BEAN's eyes do not match on "stare at a blue sky".**
    - Problem: his screen-right eye is the crisp EYEPORT card (finely rayed orange iris, thicker ring, a bigger eye) and the
      left eye is the plain drawing. He looks odd-eyed for about 1 s.
    - Cause: fx.ts EYEPORT card (`eyeportK` is on early) against the cast_bean eye drawing.
    - Fix: draw both eyes with the drawIrisFace palette and fibres, or ramp the EYEPORT detail in only from about 776.

15. **528-540: the dizzy stars collide with the watermark and his hair.**
    - Problem: the stars orbit through the watermark (536: a star on "BEAN STORIES"), and one passes behind or through his hair
      tuft (536).
    - Cause: the fx.ts dizzy stars orbit centre and radius, and the depth or renderOrder against the bean hair card.
    - Fix: lower and shrink the orbit around his crown, and put the stars on a high renderOrder in front of the hair.

16. **552, 737, 898: key words are spoken while the camera moves (rule 2).**
    - "older" 552 falls in the middle of the 540-566 glide (grandpa is only half in frame at 552).
    - "zipping" 737 falls on the start of the C4sky -> C4stare glide.
    - "watching" 898 comes before C6sky lands at 900.
    - Cause: story.ts CAMS and RIDE3a timings.
    - Fix: land C3gpa by about 548 (start the ride at 528, as the dizzy ends). Start the C4 glide at 740, after "zipping". Land
      C6sky by 892.

17. **583-612: the PARTY reads as a cloud above his hat, not round his head.**
    - Problem: the conga ring sits in the sky above the brim, and the party ghosts overlap each other. The horn and streamers are
      hard to see. At 604 ("ghosts") the rightmost ghost is cut by the frame edge.
    - Cause: cast.ts partyPts conga `cy` 0.36 + 0.035 and radius 0.44, and the C3gpa framing.
    - Fix: lower the ring (cy about 0.2, round the brim and shoulders), spread the ghosts on z, and fix the framing (see #4).

## C

18. **617-620:** the 50 % full-frame photo flash washes out the actual "photo" frame on "collect".
    - Cause: fx.ts flash `[0.5, 0.26, 0.12, 0.04]`.
    - Fix: start at about 0.3, or flash only around grandpa.

19. **1031-1033:** the buddy's heart pops in at 60 % size.
    - Cause: fx.ts heart size `0.08 * (0.6 + 0.4 * hk)`.
    - Fix: scale it from 0.

20. **896-1064:** a sliver of grandpa's hat brim sits on the right frame edge in C6sky and C6end (a cropped prop at the edge),
    and grandpa "snores on" never reads in shot 6.
    - Fix: either frame him in (small, asleep, with Zs) or keep him fully out.

21. **839-872:** the watermark sits on the yellow and red sunburst rays, so its contrast is low.
    - Cause: the fx.ts meme ring size.
    - Fix: shrink the rays near the top-left, or add a dark backing behind the watermark for the meme.

22. **520-640:** the far white mountain is a soft blob with no ink outline and a stair-stepped edge, which is off-style. The
    church spire also grows straight out of the back of BEAN's head (604, 680).
    - Cause: the sets_hill.ts far range and the spire position.
    - Fix: ink and anti-alias the mountain silhouette, and move the spire about 0.5 m to the screen-left.

23. **546-562:** BEAN's screen-right arm stretches long and thin down to the blanket during the glide (a rubber arm).
    - Cause: the cast_sit / cast_bean rest-arm target.
    - Fix: rest the hand closer, on his knee.

24. **664-1064, noon:** there are no visible short, sharp shadows under the cast or props, and the grass is a flat neon green, so
    the noon look reads as flat rather than "crisp".
    - Cause: the looks.ts noon rig and the sets_hill.ts grass shading.
    - Fix: add contact shadows under the blanket, chair and radio, and add a little value variation to the grass.

25. **1045-1051:** after the wave, the arm drops through a long, awkward pose across the radio.
    - Cause: the cast.ts wave blend.
    - Fix: ease the arm down to his knee within 6 frames.
