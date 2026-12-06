# BLIND_QA_B: BlindShort frames 460-959 (reviewer B, report-only)

Stills: main source, scale 0.4, about 120 frames. Sampled every 8 to 12 frames, and every 1 to 3 frames around 530-545, 568-572, 597-604,
627-634, 668/669, 730-762, 772/773, 830-866, 866-868, 910-922 and 936-959, plus 0/1/2/4. The stills are deleted.
Severity: A = a visible glitch or a broken key read that must be fixed. B = weak or wrong but does not break the video. C = polish.

## A

1. **734-760: THE PAINT IS NOT CUMULATIVE. The hole re-opens between strokes, then pops shut at 760.**
   Frames: 735 (the lower part covered), 738 (FULLY BLACK again), 741 (mostly covered), 744 (partly), 747 (FULLY BLACK), 750 (mostly
   covered), 753 (FULLY BLACK), 756 (partly), 759 (almost fully black), then 760-762 (fully covered in one frame).
   - Cause: `body_screen.ts` `swathPath()`. For odd swaths (i = 1, 3), `xs = HC - 1.42R` and `xe` sweeps from `HC + 1.33R` (sm 0) to
     `HC - 1.43R` (sm 1). An odd swath therefore starts FULL WIDTH the moment it begins, then shrinks to zero width and is skipped by
     `continue` once complete. So the 2nd and 4th strokes pop in full, then vanish, and the black hole comes back. At 760 the PATCH takes
     over, so the remaining hole disappears in one frame.
   - Fix: anchor each swath at the side the brush STARTS from:
     `const dir = i % 2 ? -1 : 1; xs = HC[0] - dir * 1.42 * R; xe = HC[0] + dir * ((sm * 2 - 1) * 1.38 * R + 0.05 * R);`.
     Then re-render 734-762 every frame and check that coverage only grows.

2. **949: THE POV HAND POPS IN at full size, pointing sideways at the paint bucket, and the bucket draws OVER the hand.**
   - 948 shows no hand. 949 shows a big index finger entering from the bottom left, pointing horizontally right and overlapping the
     painter's bucket and brush on the ground. 950-953 it sinks, then it rises to the rim by 959.
   - Cause: `endAt.pov` and `reach` both ramp from 948 (`story.ts`), so the `beanPOV` card (`cast.ts`) switches on as soon as pov > 0.5,
     with `pokeTip` at reach ~0.1, which points the hand sideways. The bucket and brush props (or the shadow-less ground props) are not
     occluded by the near POV card, or they are at the same depth.
   - Fix:
     - Start `reach` from below the frame edge, so the hand enters from the bottom, and make it rise monotonically 950-960 (no dip at
       951-953).
     - Keep the hand's pointing direction at the frame-0 angle throughout.
     - Move the bucket and brush out of the POV frustum for 946-960, or render the POV card with depthTest off.

3. **942-953: THE LOOP ORBIT IS A WHIP, and BEAN's head slides off the left edge.**
   - From 946 to 953 the view yaws about 90 degrees (from the wall and window to straight down the street), roughly a quarter of the
     frame width per frame.
   - 946-948 BEAN's face is sliced by the left edge (948: only his nose and mouth, as a sliver). No in-head frame was seen; at 949 his
     card is hidden cleanly.
   - Cause: `story.ts` `LOOP_ORBIT` keys `C10follow(936,1) -> C1mid(946) -> C1out(954) -> C1pov(960)`. The 936-946 leg barely moves,
     and almost all of the rotation is packed into 946-954.
   - Fix: re-time the keys so the yaw is spread evenly over 936-960, for example `C1mid(944)` and `C1out(952)`, with a longer ease, or
     start the orbit at 932. Also keep BEAN's head either fully in frame or fully out; never cross the edge for 2 or more frames.

## B

4. **476-533: the NO SENSORS board covers the BLIND SPOT sign (two readable signs stacked), and NO SENSORS is below 6 %.**
   - At 492-533 the board sits right over the BLIND SPOT sign, which shows behind it as "BLIND SPOT" fragments.
   - Text heights in the frame: "SENSORS" is about 3.3 % and "NO" about 5 % (the brief requires at least 6 %).
   - Cause: the fixer's sign2 pose (`cast.ts` fixer / `cast_bsb`), raised straight above the hard hat, and the C5wall framing.
   - Fix: hold the sign to the side of the plug (screen-left, below the BLIND SPOT sign line) or at chest height, and scale the board's
     lettering up about 1.6x.

5. **490-521: the "sensor beans peek into the patch" gag does not read.**
   - Hero sensors 0 and 1 (x 0.23 and 2.95, `body.ts` `HERO_SENSORS`) are outside the C5wall frustum (visible x is about 0.3-2.5 at the
     wall).
   - Hero 2 is at the top-right edge, FLOATING in mid-air over the bare patch, with no tier under it (zoom of 500/512), and its dish is
     tilted.
   - The "?" cards (`fx.ts` 495-521, at `S[1] + 0.62`) are off the top of the frame.
   - Fix: move the hero slots to the patch rim inside the C5wall frame (x of about 0.55 and 2.25, on a real tier y), or widen C5wall a
     touch. Bring the "?" lower so it sits inside the frame.

6. **470-485: the fixer's shrug does not read.**
   - 470 shows an eyes-closed grin. 480 shows him hugging himself (the sign hidden behind his body). At 484 the sign rises from behind
     him with "SE..RS" sliced by his torso.
   - Cause: the shrug pose in `cast.ts` (fixer) and the sign2 start overlapping the shrug.
   - Fix: give him a clear palms-up shoulder shrug with flat brows on "not" (475-482). Start the sign from the side (out of frame or from
     his toolbox), not through his body.

7. **534-569 THE TURN: the cause is too small and the effect is not in the frame.**
   - The switch handle is about 3 % of the frame height inside the booth window, and the projectionist is a green sliver.
   - The projector lens is a small white dot. The beam reads as a pale wedge washing over the top of the frame, not as a beam.
   - The screen (the effect) is not in frame.
   - Cause: `story.ts` C6turn (camera at the front row looking back at the booth), and `lightfx_place.ts` CinemaFx beam.
   - Fix:
     - Move C6turn closer and higher toward the booth, or open the booth window wider and put the projectionist and switch at the sill,
       scaled up about 2x.
     - Make the beam a crisp-edged volumetric cone with dust motes, and let its far end read (or bounce glow onto the crew's faces).
     - Optionally show the screen's glow on the side walls.

8. **546-569: the upper half goes murky and washed out** (the ceiling and booth wall turn milky lilac and contrast collapses; see 550,
   562, 568).
   - Cause: the beam haze additive in CinemaFx plus the `looks.ts` proj fill.
   - Fix: clamp the beam haze opacity, keep the ceiling deep blue, and limit the haze to the cone volume.

9. **534-569: the crew are cropped by the frame edges** (the left crew's shoulder and arm on the left edge, the right crew's elbow and
   hand on the right edge).
   - Fix: pull C6turn back about 10 %, or seat the crew at CREW_X of about ±0.45.

10. **570-662: the crew are only tops of hair behind the seat backs.** The popcorn munching and the nod on "never seen it" (644-660) are
    invisible (a known risk, still unresolved).
    - Cause: the C7screen camera height of 2.2 against the seat and head height.
    - Fix: lower the camera to about 1.6-1.8 and tilt it up, or raise the crew on booster cushions so heads, ears and the popcorn
      tubs show. Let one crew bean lift popcorn into frame on the nod.

11. **597-603 and 627-631: the life-slide hole blink and the patch slap are tiny and too short.**
    - The hole is about 15 % of the screen width near the horizon. On slide 3 it is visible about 1 frame (628 only; 627 is the shutter
      dip, and 629 is already patched).
    - The painter's "hand" reads as a beige stick (no hand shape).
    - A square seam box stays visible on 601-604 and 629-634.
    - Cause: `body_screen.ts` (`slap` 600 / 629, holeK), and cast's painter hand on the life slides.
    - Fix: show the hole for at least 3-4 frames after the shutter blink. Draw a real gloved hand with a brush, and add a SLAP impact
      (a squash on the patch plus a tick fx).

12. **712-724: the caption sits over the eyedropper and hand during the mix** ("around", "it..."). At 724 the dropper's tip exits the
    bottom edge.
    - Cause: CAP_Y for 664-768 versus the painter's mix pose (`cast.ts` near line 360, `hd` / onPal).
    - Fix: raise the palette and mix pose about 12 % of the frame height, or move CAP_Y up for 668-728 (inside the gap rules).

13. **846-858: THE CAUGHT PAINTER.**
    - At 846 his hand covers his eyes, so the "freeze, caught" face does not read.
    - At 850 his arm card is drawn across his own face.
    - At 854-858 the arm is rubber-stretched to about 1.5x his body length, reaching up to the patch.
    - Cause: the painter lean and smooth arm in `cast.ts` (painterAt lean / caught / smooth), with the soles fixed off-right.
    - Fix: lean his whole card further into the frame (or let him step onto a ladder edge) so the arm stays at its normal length. Draw
      the arm behind the head layer. Keep the eyes clear at 846-850 (the wide-eyed freeze is the gag).

14. **866-868 (the hard-cut frame): the FOLLOW sign is at his waist with BEAN's arm hanging through it.** The forearm lies over the "+",
    and the pole points down past his hand, so it reads as the arm and the sign intersecting.
    - Cause: the BEAN follow-sign dip pose (`cast.ts` / `cast_bean`, endAt.sign 866-878).
    - Fix: start the dip with the hand gripping the POLE below the board (board beside his hip, not behind the arm), then lift.

15. **934-938: the tuck cheats.** At 934 the pole floats free of his hand. At 938 the sign has shrunk to a tiny FOLLOW sign floating
    against his hip.
    - Cause: the endAt.tuck scale and attachment in `cast.ts`.
    - Fix: keep the hand locked on the pole and swing the sign down and out of the frame (or behind his back) at constant scale.

16. **866-935: the floating patch does not read as a patch over the hole.** It looks like a painted picture hung on the wall, and the
    right edge of the frame crops about 30 % of it.
    - Cause: C10follow framing (`story.ts`) and `props.ts` `patchSt` position.
    - Fix: frame it fully (pan C10follow about 0.25 m right or shift the patch left). Give it a visible curling sticker corner and a
      faint black edge peeking out, so the viewer can see what it covers before it falls.

17. **866-935: the background wall is murky and soft.** It is a flat, blurred mauve-brown that loses the golden-sun look of the hook.
    The brief asks for SHARP backgrounds.
    - Cause: dofAt / haze on C10follow, with the wall in shade.
    - Fix: drop the DOF blur for C10follow, warm the key light on the wall, and add the long shadows.

18. **959 -> 0: the loop seam.** Camera, hole, finger, street, pigeon and the cloud line up well. BUT frame 0 adds the two white jelly
    wobble RINGS around the hole (`fx.ts` 0-6), which 959 lacks, so a full-size ring set pops on the loop.
    - Fix: start the rings at near-zero radius and alpha on frame 0 (growing 0-6), so the touch reads as an impact, not a pop.

## C

19. **878-934: "FOLLOW" lettering is about 5.5 % of the frame height** (the brief asks for at least 6 %). Scale the pill about 1.15x.
20. **570-594: the baby mobile's top wire runs straight through the watermark.** From 676 to 865, the bunting triangles sit behind the
    watermark (busy, though not readable).
    - Fix: shorten or lower the mobile wire in `body_slides.ts` slide 1, and drop the slide-4 bunting below y of about 0.1.
21. **735-747: pale "wet-streak" ghost bands float beside the hole over the street** (white streak lines spanning ±1.42R, while the hole
    is 0.85R). They read as a translucent rectangle glitch.
    - Fix (`body_screen.ts`): clip the streaks to the hole's area, or fade them in only where the swath overlaps the hole.
22. **762-772 -> 773: the patch seam box (a 1 px rectangle) shows, then vanishes on the seamless change at 773.** Fade `seam` out over
    766-773 instead of a hard `f < 773` cut.
23. **668/669: slide 3 -> slide 4 swaps mid-glide (the seamless change) with no visible shutter blink.** Make slideK's dip visible on
    668-669, the same as at 597 and 627.
24. **570-668: life slides 1-3 are basic clip art** (circle-and-oval babies, a flat desk). Next to the painted 3D world they feel cheap.
    Add ink texture and a vignette, and put BEAN's hands in the POV (baby hands on the crib, a hand on the bike grips, a hand on the mug).
25. **862: the "heh" fx overlaps the painter's beret.** Offset it about 0.1 to the left.

## Checked OK
- The cuts at 534 and 570 are clean: no previous word on the cut frame, and no camera pop at 535/536.
- CLACK! (540-546) and CHUNK! are clear of the watermark.
- The sconces die about 543-546 and the projector lights at 540.
- The peel (836-850) lifts its corner about 12 % of the width and reads. It is smoothed flat by 854.
- The wink (914-922) reads.
- 946-951 show no flash of BEAN's card from inside his head, and no near-plane clipping.
- 959 -> 0 matches in camera and set, apart from item 18.
