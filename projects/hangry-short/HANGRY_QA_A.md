# HANGRY QA A: frames 0-460 (stills at 0.4 scale from the main source)

Sampled 118 stills: every ~8 frames, plus 1-2 frame steps through the hook, the portal 54-95, the panic, the joins 150-156 and
212-218, the lever 245-256, the pour 286-310, the meme cut 320-330, the cut out 358-364, the "no bear" beat 377-395, the sloth
400-432 and the wipe 434-460. Files are under `src/videos/hangry/`. Severity: A = it breaks the gag or reads as a bug, B = visible
and worth fixing, C = polish. Ranked by severity.

## A

1. **361-434: the sloth stands in the "empty" spot through the whole "no bear" beat.** On the hard cut at 361 the sloth (with its
   plate) is already standing screen-left, right where the bear should be. So "Except there's NO bear" shows a big brown animal
   where the gap should be, and it gives away "Just a slow waiter" 50 frames early. The camera glide at 396-412 barely moves
   (C6empty looks at x -0.85, C6sloth at -0.82), so the "empty spot" shot and the "sloth" shot are the same picture.
   *Cause:* `story.ts` slothAt id 6 returns `on: true` from 361; the SLOTH_L0 (-1.9,0,-1.9) mark sits behind BEARSPOT_L in the
   same lens; the CAMS 6 keys (story.ts:461-462, 476) are almost identical. *Fix:* keep the sloth off (or behind the closed café
   door) until about 400. Aim C6empty at BEARSPOT_L with the door out of frame, then glide (396-412) to a real C6sloth that frames
   the door and the sloth. Also start the inch at 400 as the brief says, not 380.

2. **402→403: BEAN's arms snap to a different pose in one frame.** At 402 both arms are crossed in front of his chest with fists.
   At 403 they are spread low with open palms, and the screen-left elbow is ABOVE the shoulder (a broken "chicken wing" that stays
   through 432). *Cause:* `cast.ts` beanStand line 307-308: `up = lower < 0.5` flips the elbow side (`up ? -1 : 1`) and the hand
   kind (fist → rest) on the frame where `lower` crosses 0.5 (403). *Fix:* keep one elbow side throughout and cross-fade the target
   along a path of 8 or more frames. Swap fist → rest only once the hand is low. Re-check the elbow solve so it stays below the
   shoulder.

3. **66-78: the portal dissolve double-exposes "HANGRY" over "SUGAR" (known risk, confirmed).** At 68-74 the two big words
   overlap ("HANGRY/SUGAR" garble). So do the face icon and the "½", and the cube icon and "PECKISH". The zone colours also
   cross-fade green↔red at both ends, because the meter runs green→red and the tank runs red→green. *Cause:* `fx_port.ts` drawDial:
   the two kinds put different text in the same place, and the zone order is reversed (line 256). *Fix:* the dials should share
   the same layout and the same colours where they overlap: the same zone order (E red on the side where HANGRY red sits). Fade
   the word layer out over 60-66 before the dissolve, or put a word only on the inn face, then bring "SUGAR" in after 78.
   Alternatively, put the word at the same spot on both faces but cut the word on the hard frame of the dissolve.

4. **286-312: the STRESS pour doesn't read.** The bottles tip to horizontal, but the streams are thin (about 1 % of the frame
   width), orange on a red alarm wall, and the whole shelf is only about 8 % of the frame. The bottle that tips first, on the
   left, pushes its neck INTO the alarm lamp housing (288-292). The pipes' "orange glow flowing toward BEAN" (288-324) can't be
   seen at all. 306-323 is a dead, static wide frame. *Cause:* HQCAMS holds C4lever from 221 to 324 (`story.ts:470`), framed on the
   officer and the lever, not the shelf. In `body_stress.ts` the stream width and emissive are too low against the alarm look. The
   leftmost bottle's tip arc overlaps the SIREN_L position (`props_hq.ts`). *Fix:* add a glide (262-280) up onto the shelf and
   funnel so "STRESS" plus the pour fill more than 30 % of the frame. Make the streams 3-4x thicker with a bright yellow core and
   a dark ink outline. Move the siren or the bottle row apart. Make the pipe flow visibly travel with a bright front and bubbles,
   and pan along it to screen-left for 306-323.

5. **218-262: the caption sits on the EMERGENCY plate.** At CAP_Y 0.845 the captions "pulls / the / emergency / lever..." touch or
   overlap the top border of the red "EMERGENCY" plate. "emergency" lands right on top of "EMERGENCY". *Cause:* `Hangry.tsx` CAP_Y
   [215, 324, 0.845]. *Fix:* move the band above the box (about 0.70, over the dark wall between the console and the hazard
   stripe), or reframe C4lever so the plate sits lower than 0.90.

## B

6. **0-48: BEAN's forearms cross into an X over the plate.** His screen-left hand lies flat INSIDE the plate. His screen-right
   fist holds the fork from the left side of the plate, so the arms tangle at chest height. The "clutching his growling stomach"
   pose (23-53) never appears (the hand stays near the plate). *Cause:* `cast.ts` beanSeat id 1 (line 271-274): the fork target is
   `pu[0]+4` (plate centre) for the screen-RIGHT arm, while R_REST for the screen-LEFT arm is also on the plate. The tummy point
   [286,770] is hidden behind the cloth or the cross-fade never wins. *Fix:* put the fork hand on the plate's right half and the
   rest hand off the plate to the left. Raise the tummy target so it shows above the table edge.

7. **0-40: the fork-tap ticks are at the wrong spot.** The "tap" tick marks pop to the right of the plate, next to the knife, not
   where the fork hits. *Cause:* `fx.ts:159` anchors on `handAt(...)` + 0.16 m x. *Fix:* anchor on the fork tip (the plate rim
   under the fork).

8. **10-54: "HANGRY" on the meter is only about 3 % of the frame height (known risk, confirmed: about 23 px of 768 at 20).** The
   brief floor is 6 %. The needle also crosses the "Y" from 20 on. *Cause:* C1hook framing plus `fx_port.ts:294` word size Rf*0.31.
   *Fix:* push C1hook closer (meter dial ≥ 45 % of the frame width) or enlarge the word to about 0.45 Rf and shorten the needle so
   its tip stops above the word.

9. **176-212: there are two pie slices.** The slice slides out of the "20 %" sign and stays there on the wall, while the brain
   also holds a pink slice in its fist (194-210). *Cause:* `props_hq.ts` PieSign.update keeps the slice mesh visible.
   `cast_brain.ts:75` draws its own slice. *Fix:* hide the sign's slice when the brain grabs (about 188) and leave an empty
   wedge, or have the brain's hand reach the sign's slice position at the hand-off.

10. **202-214: the "20%" badge visibly shrinks and folds away while the pie stays (known risk, confirmed).** At 202 the badge is
    big; at 210 it is a 2 % pink dot floating beside the pie. *Cause:* `props_hq.ts:224` `fo` fades the scale over 204-214, during
    the glide. *Fix:* keep the badge at full scale and get it out of the watermark corner with framing instead (see #11), or let
    it leave the frame with the camera rather than shrink on screen.

11. **120 and 153-170: the pie sign sits in the watermark corner.** The brass pie, with its cube and pictogram icons, is right
    under "BEAN STORIES" (x < 39 %, y 7.8-11.2 %) during the 112-128 glide and the 146-162 glide-in to the brain. *Cause:*
    HQCAMS C2tank → C2panic and C2panic → C3brain paths pass with PIE_L top-left. *Fix:* lower PIE_L (about 2.8) or move it right
    of the brain, or tilt the glide down so the pie stays under y 12 %.

12. **112-128: the brain appears during the tank→officer glide (at 120: tongue out, bib, at the table).** That spoils the 153
    reveal, "It's the hungriest organ". *Cause:* the C2tank → C2panic glide sweeps past BRAIN_L. *Fix:* route the glide higher
    (along the pipes) or have the brain duck or be hidden by a curtain until 150.

13. **128-150: the officer's panic is small.** The officer is about 25-30 % of the frame height; the brief floor is 45 %. His legs
    are hidden by the box. "STRESS" (top-right) and "EMERGENCY" (bottom-right) are cropped by the frame edges ("STRES", "EMERGEN"),
    so there are half-words on screen. *Cause:* C2panic framing in `story.ts`. *Fix:* frame tighter on the officer with no cut
    signs at the edges: hide the sign edges or exclude them from the frame.

14. **234-247: the hand is not on the knob during the grab.** At 234 the fist grips the shaft BELOW the red knob; it only reaches
    the knob at about 248. The "heave with his whole body" (240-250) reads as a slight lean: the officer's body barely moves, and
    the lever just shortens as it swings toward the camera. *Cause:* `cast.ts` officerState grab/heave targets plus the LEVER_SWING
    toward the lens, which foreshortens it. *Fix:* put the palm on LEVER_KNOB from 230, add a body lean and squash of 30-40 px on
    the heave, and swing the lever sideways (screen-left) so the arc reads.

15. **366-400: the leaf is too small (about 2 % of the frame height; the brief floor is 6 %).** It passes in front of the sloth, so
    the "lone leaf on an empty spot" doesn't read. *Cause:* `fx.ts:228` card size 0.2 m on a wide C6empty. *Fix:* use a 0.5-0.6 m
    card, or frame tighter (see #1).

16. **405-432: "Just a slow waiter" doesn't sell.** The sloth is about 20 % of the frame height, at the far-left edge, and barely
    moves. Its plate (a sandwich, about 1.5 %) overlaps the window frame. BEAN is in the right foreground and dominates. *Cause:*
    C6sloth (see #1). The inch is only 0.5 m over 66 frames. *Fix:* frame the sloth at 30 % or more, centred, with its plate against
    a plain wall. Make the stride exaggerated: one foot lifting over 20 frames.

17. **436-442 and 449-454: the napkin moves faster than the brief's limit.** Close: nothing is visible at 436, about 30 % covered
    at 438, about 77 % at 440 (about 15-23 % of the width per frame). Whip-off: cubic ease-out (1-u)^3 makes the first frames jump
    27 % then about 20 %/frame (450 → 452). The brief limit is about 12 %. *Cause:* `story.ts` napkinAt: `smooth()` ease-in over 9
    frames concentrates the travel, and `Math.pow(1-u,3)` front-loads the whip. *Fix:* start the close at 432 with a linear-ish
    ease (`smooth` on 0.15-1), and use a quadratic ease-out over 12 frames (449-461) for the whip.

18. **95-118: the tank's dial needle swing to E isn't readable.** The tank dial is about 9 % of the frame width once landed, and
    "SUGAR" is about 1.5 % tall. The "golden syrup glow" is missing: the tank reads beige-grey, cubes only. *Cause:* C2tank framing.
    `body_tank.ts` has no syrup layer or emissive. *Fix:* either keep the dial big, or let "E" flash red large. Add an amber syrup
    layer with a soft emissive under the cubes.

## C

19. **324-360: the meme roars at the camera, not at screen-left.** The eyes and mouth face front, so "roaring at NOTHING to
    screen-left" doesn't set up the empty spot at 361. The pop-art background is hazy and pastel; the brief wants SHARP
    backgrounds. *File:* `cast.ts` beanStand / meme head (RAGE_HEAD) yaw; the meme look in `looks.ts`. *Fix:* turn the head and
    the pupils about 25° screen-left, and cut the background haze in the meme look.

20. **28-46: BEAN's growl face is wide-eyed and scared (sweat drop), not the brief's glare.** At 54 his eyes are closed for the
    push into the portal (the camera pushes past a blinking face). *File:* `cast.ts:263` faceTrack keys 31-44. *Fix:* keep the brows
    down and add only the sweat; push the blink before 48.

21. **290-310: the alarm lamp dome turns pale and see-through.** Next to the tipped bottles it is a washed pink outline instead of
    saturated red glass. *File:* `props_hq.ts` Sirens (dome opacity/emissive under the alarm look). *Fix:* make it opaque, emissive
    ≤ 1.1, and saturated.

22. **361: BEAN's hair snaps from spiky to flat on the hard cut while his face is still red.** That's acceptable because it's a
    cut, but it reads as a continuity pop. *Fix:* keep a few spikes and let them settle over 362-372 with the deflate.

23. **361-395: wasted frame space.** The top 30 % of the frame is plain wall and awning, and the subject sits in the lower half.
    *Fix:* lower the C6empty aim (y about 0.8) and tilt down.

24. **82-112: the tank lid is cropped by the frame top.** Fine at phone size, but the brass top finial is cut. *Fix:* pull C2 land
    back 0.2 m.

No black or empty quads, no near-plane clipping, no holes in the sets, and nothing readable inside the watermark corner besides
#11. The joins at 153 and 215 are seamless (no pops). The hard cuts at 324 and 361 are clean, with no double exposure, and the
meme never fades.
