# SIX QA: "Foot Six" (SixShort), frames 0-752: the glitch review

Reviewer, report only (no code edited). Live comp SixShort (src/videos/six), main entry, hook text and captions ON. I checked 155 stills at
scale 0.4 (432x768):
- every ~10 frames
- 1-2 frame steps at 0-10, 65-80, 130-140, 215-230, 285-300, the cuts 346 / 448 / 662, 355-365, 463-485, 515-560, 595-605 and 745-752
- frame 752 against frame 0

I zoom-cropped every hand and the foot with PIL. The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch or a gag that doesn't read.
- **C** = polish.

**Passes:**
- The hook text is clean: fully on at frame 0, "THIS" yellow, word gaps visible, eased out by 75.
- The watermark corner is clear on every frame.
- The three hard cuts are clean.
- The brain set, the "R" / "L" tags (about 8 %) and the strain / L wiggle read.
- The ring grip, the yank and the blind snapping up all work (460-473).
- The EASY beat (555-580) is funny, and the FOLLOW sign is whole and above his face.
- **The loop 752 -> 0 is seamless** (only the hook overlay differs).

## A: must fix

1. **330-346: during THE MEME, a lone upright finger rises from the bottom-left edge of the frame beside his torso.** At 340, 344 and 345
   the right hand sits at the frame edge, cut off at the wrist, with one finger straight up. At phone size it reads as a raised-finger
   gesture in the funniest close-up of the short. The thumb is only a small bar across the knuckles.
   *Cause:* cast.ts `beanPlan` id 1, `drawArm` (cast.ts:153-160). The arm stays on `sixAt.tip` with `haP = sd*(0.5+…)` (the index UP) for
   the whole of 300-346, and the C1meme push-in crops the hand at the frame edge. The gold 6 bowl is also cut at the left edge.
   *Fix:* from `memeAt.take` (293+), blend the right hand back to the seat GRIP through his side, or at least to a FIST, by 312. Never leave a
   single extended finger in a frame where the hand is cropped. Also fade the six trail out (`sixAt.trail`) before the push-in.

2. **521-551, 570, 655-661: the LEFT drawing hand reads as a lone middle finger.**
   - The extended finger stands STRAIGHT UP from the middle / inner side of the hand. Knuckles show on both sides and the thumb is a bar
     across the top (worst at 536, 539 and 542).
   - It points up while the lime stroke runs DOWN, so the finger never leads the trail.
   - At 536-542 the forearm is foreshortened into a short, bulbous club with that single finger on its end.
   *Cause:*
   - cast.ts:150 `pointH(1)` = `handP("point", 1, true)`: the left-side palm-view "point" puts the extended digit on the medial side (a
     mirroring error).
   - cast.ts:157 `haP = sd*(0.5 + …)` fixes the hand angle UP and ignores the stroke direction.
   - `armOnto` foreshortens the forearm at the low stem.

   *Fix:*
   - Mirror the left "point" so the thumb sits on the OUTER (screen-right) edge with the index right beside it.
   - Set the hand angle from the trail tangent (`sixAt(id, f+1).tip - sixAt(id, f).tip`), so the index always lies along the stroke.
   - Clamp the projected forearm to at least 0.7 x the upper arm.
   - Zoom-check 521-662 every 3 frames.

3. **THE TRAILS READ AS TUBES / HOSES** (the gold 6 240-345, the lime 6 527-662, the cyan comet everywhere). Every stroke is a SOLID
   ribbon with a dark ink edge on both sides and a white-hot core, which at phone size reads as a hollow glowing tube. The zooms at 280-296
   and 580-620 look like a bent gold or green hose. The brief demands DOTTED / DASHED light-painting.
   *Cause:* props_sxtrail.ts. The comet is drawn with `this.rib.strip(run, 0)` (:263, :266), the painted six with `this.rib.strip(pts, 0)`
   (:319) and the fresh six stroke with `ribHi.strip(fr, 0)` (:323). `per = 0` means solid. Only the ghost circle is dashed (:270).
   `uInkW 0.0042` + `hot` at 0.72 hw make the tube look.
   *Fix:*
   - Use `dash(0.03, 0.55)`-style dashes for the painted six and the comet body. Keep only the freshest ~6 frames solid.
   - Drop the double ink edge on ribbons (`uInkW` 0, or ink on one side only), so the stroke is a flat glowing band with sparkles, not a
     pipe.

4. **The raised right leg is a stump, and the sock swings into the gap between his knees at crotch height** (0-10 = THE HOOK FRAME, 40, 50,
   132-140, 225-230, 285-300, 533-545, 640, 700-752). From the front camera:
   - the thigh points at the lens, the shin is hidden, and the yellow sock disc sits right on the knee (40 and 136 are the worst);
   - on the inner half of each circle the sock sits in front of the seat between his thighs (8, 50, 138-140, 230, 296).

   The brief: "the raised foot … never between his legs".
   *Cause:*
   - cast_sx_legs.ts:52 `legR3` aims the foot straight at the lens (`d` toward `[-0.14, -0.5, 1]`), so the shin foreshortens to nothing
     behind the sock capsule.
   - story.ts FOOT_C (-.17, .38, .6) with r .13 puts the circle's inner edge at x ≈ -.04, his centre line.

   *Fix:*
   - The lead moves FOOT_C out to x ≈ -0.30 and a touch lower, so the whole circle clears his right knee on screen.
   - Turn the foot outward / sideways (`d` x ≈ -0.6, z ≈ 0.6), so heel, toe AND the shin read.
   - Re-check the IK clamp after the move.

5. **THE SIX doesn't read at phone size (the KEY gag, 221-300).**
   - The gold 6 is small (about 9 % of the frame height) and thin, drawn in gold over the tan forearm and the busy bookshelf.
   - The wall GLOBE (blue disc, black ring) sits exactly in the top of the 6, so at 270-296 the figure reads as a "g", an "8" or a
     magnifying glass.
   - C1six is the same framing as C1foot, with no push onto the hand.

   *Cause:*
   - story.ts SIX_C R (-.38, .9, .34) with SIX_R .11.
   - sets_room.ts:143 puts the globe on the bookcase right behind that point.
   - props_sxtrail.ts:316 sets the six `hw` to .0115.

   *Fix:*
   - SIX_R 0.15-0.17, stroke hw ~0.018.
   - Move the globe to the far end of the bookcase, or move SIX_C R up / out onto clean wall.
   - Give the 6 a dark outer halo for contrast.
   - Frame C1six so that the 6 + the foot circle fill the lower half (6 >= 18 % of the frame height).

## B: visible glitch / the gag doesn't read

6. **240-296: the right hand never shows an index on the 6.**
   - 250 is a spread-knuckle fist seen from the back.
   - 260 is an edge-on blob.
   - 285-296 is a closed fist under the arrowhead, with no index or fingertip visible.

   The pose changes shape from frame to frame (240 point, 250 fist, 260 blob, 270 point). The same happens on the left at 590-620.
   *Cause:* cast.ts:155-159 `drawArm`. `tnTip(H,1)` plus `safeTurn(…, true)` rolls the hand edge-on, so the index foreshortens behind the
   palm.
   *Fix:* keep the palm facing the lens (clamp the roll) and drive the angle from the trail tangent (see A2). The index tip must sit ON
   `sixAt.tip` in every frame.

7. **215-221 (and 524-527): an upright lone finger is held before the stem starts.** The index points straight up beside his head with the
   palm to the lens. Zoomed in, the thumb is readable; at phone size it is a single upright finger for about 7 frames.
   *Cause:* cast.ts:157, the `haP` up-angle while `stem` is still 0.
   *Fix:* hold the index angled along the stem's first tangent (down-left), never vertical.

8. **The foot arrowhead reads as a curved blade, and the flip is small** (0-30, 137, 288-300). The head is a crescent claw bent along the
   circle. After the flip, the red head (about 4 % of the frame height) sits on the sock and the flip is easy to miss at phone size.
   *Cause:* props_sxtrail.ts:274-281. The head follows the circle arc (`onCircle` from thB to thT), with `len .115` and `Hb .052`, and
   `gap .05` is too close to the toe.
   *Fix:*
   - Draw a straight triangular head on the tangent, base >= 2.5 x the stroke width, `gap` 0.08 so it clears the sock.
   - Scale the flipped head 1.4x for 297-320.
   - Add a short motion "swoosh" mark on the far side of the circle.

9. **THE MEME is under-built (300-345).**
   - The side-eye and the sweat bead read.
   - There is no sky-high brow: only one heavy lid, and the other brow is unchanged.
   - There is no cold blue rim on the foot side.
   - There is no foot hint at the frame edge: the edge shows the cropped gold 6 + hand instead (see A1).
   - The pink pucker reads as kissy lips more than as a crushed-into-the-cheek pucker.

   *Cause:* the meme head in cast_sx_chars.ts / cast_tn_head; the lightfx rim; the C1meme camera.
   *Fix:*
   - Raise one brow +40 % and crush the other, shove the pucker into the cheek (off-centre, smaller, not pink-glossy).
   - Add a blue rim light on screen-left.
   - Frame a slice of the CCW red arrow in the bottom-left corner instead of the hand.

10. **The LINK BEADS (601-620) don't read as the lock callback.** They are tiny orange dots and a padlock icon about 2-3 % of the frame
    height, jammed at the left frame edge beside the foot circle.
    *Cause:* props_sxtrail.ts:358 (bead scale .058) and :362 (lock .12). The arc bows -0.2 m outward (:346) to the frame edge.
    *Fix:*
    - Beads x2, padlock x2.5 (>= 6 %).
    - Bow the arc forward instead of outward, so it stays inside the frame between his right fist and the foot.

11. **The fish gag is invisible.** In C1six the goldfish is a ~10 px orange fleck behind his left shoulder. In C3twist / the flood the bowl
    is a murky grey blob behind his left arm (521-530), and the fish is never readable. Its double-take at the switch can't be seen.
    *Cause:* props.ts FISH_L on SIDE_L (.3, 0, -.95), right behind BEAN from the front cameras; the small fish scale.
    *Fix:*
    - The lead moves SIDE_L out to x ≈ 0.5, clear of his silhouette in C1six / C3twist.
    - Double the fish size, and light the bowl so it does not go grey in the flood.

12. **The FLOOD (469-660) is milky and murky.** The whole frame turns a flat cream haze: the walls, BEAN and the floor lose contrast, the
    blue shade corners disappear, and there is no sun disc or visible warm direction. It reads as overexposure, not "sun floods in".
    *Cause:* the looks.ts flood look plus the lightfx haze / flood strength.
    *Fix:*
    - Cut the haze about 50 %.
    - Keep the faces and the shirt saturated.
    - Keep the blue shade in the far corners and long shadows toward the lens.
    - Show a sun glow at the window.

13. **Noodle arms.**
    - 60-69: the right arm going from "your turn" to the seat grip bends into one long C-curve with no elbow (67).
    - 460-467: the left arm reaching the ring is a long curved hose from the shoulder to the ring.

    Both read as stretched rubber limbs.
    *Cause:*
    - cast.ts:204, `mixArmS(turnArm, seatArm)` blends far-apart solutions.
    - cast.ts:217-219, the `viaSide(…, 0.34)` reach to `blindAt.ring` is beyond a natural reach, so the drawn arm curves.

    *Fix:*
    - Re-solve the 62-74 move with real IK targets along a side waypoint.
    - For the ring, lean him more toward the window or lower RING_DROP, so the elbow shows a clear bend.

14. **Captions sit on the trail and the feet.**
    - 40: "this." pops right after the hook, which already said it, and sits on the foot circle.
    - 50: "Try" covers the circle.
    - 60-110: "it." / "Lift" / "foot…" cover the socks.

    *Cause:* Six.tsx CAP_Y for shot 1, and story.ts CAP_OFF [0, 40] ends mid-word.
    *Fix:*
    - CAP_OFF -> [0, 44] (skip "this.").
    - Move CAP_Y for 40-120 to clear the foot circle (about 0.6 of the frame height, over the wall), or nudge C1hook up.

15. **The brain's marionette is too small for its gag** (346-447). The marionette's head is about 3 % of the frame height, and the right
    foot and its string are near invisible at the stage floor. "Hand and foot circling TOGETHER" does not read; only the padlock + bars
    read.
    *Cause:* MARI_SC .42 and the wide C2brain framing.
    *Fix:* MARI_SC ~.6, or push C2brain 15 % in toward the stage. Glow the foot string as well as the hand string.

## C: polish

16. **67-73: the hook text and BEAN's hair overlap.** The C1hook -> C1foot glide starts at 58, so BEAN's hair top climbs to about 0.31 of
    the frame height while "THIS" is still 60-80 % opaque. At 0 the "T" of "FOOT" sits on the blind's dark left edge.
    *Fix:* hold C1hook to about 70 or ease the hook out by 66, and shift the hook text about 20 px left at frame 0.

17. **720-730: the FOLLOW poof erases the sign from one side.** At 720 it reads "OLLOW" (a misspelled-looking word for 2-3 frames), and the
    puffs at 730 overlap the edge of his face.
    *Cause:* the fx.ts poof plus `endAt.poof`.
    *Fix:* scale the whole sign uniformly to 0 inside the puffs, and keep the puffs above the hair line.

18. **Small pose and edge issues.**
    - 471-475: the open left hand after the release has stubby, toe-like fingers (it reads as a paw).
    - 71-77: the glide crops his socks at the bottom edge.
    - 297-300: the hair spikes pop on in one frame (294).

    *Fix:* use the regular "open" hand, keep the feet 4 % inside the frame during glides, and grow the spikes in over 3 frames.
