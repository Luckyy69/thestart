# SPARE QA B: frames 480-983 (SpareShort, src/videos/spare)

Report only, no code edited. I rendered about 120 stills at scale 0.4 (432x768) and zoom-cropped the hands with PIL. Frame numbers are global.
Severity: **A** = must fix before render (safety, pop or key read broken), **B** = clearly visible flaw, **C** = polish.

## A (must fix)

1. **856 -> 857: the SPARE tag vanishes in 1 frame (pop).** At 856 the tag hangs big at his hip. At 857 it is gone, and his arm is still at his side in front of the body.
   *Cause:* `cast.ts` meme block, `const behind = f >= 857; if (behind) s.layerR = "back"`. A hard layer switch drops the arm and tag behind the body card mid-motion, before the arm is actually behind him.
   *Fix:* switch the layer only once the hand has reached `backR` (about 861) and is occluded by the torso. Shrink or fade the tag along the arm path, or keep the tag drawn by the hip (as the brief says) after the switch.

2. **742-774 (C4fix): the nurse's forearm is a long, rounded, skin-coloured cylinder at the seated patient's hip/thigh level, pointing into his lap.** It also stretches to about 2x her other arm. This breaks the channel-safety rule ("no long rounded skin-coloured shapes at hip level"), and it also hides the lacing.
   *Cause:* the nurse's IK reach to `ANKLE_L` / `cordAt.ends` is unclamped (`cast_crew.ts` / `cast_sp_chars.ts`, the nurse's lace pose). She stands too far screen-right of the tyre stack.
   *Fix:* move the nurse to stand or kneel right behind the tyre stack (`NURSE_PATH` at fix), clamp the forearm length to the design, and have her hands come from ABOVE the ankle (hands at the sock, elbows up). No arm may cross his thigh.

3. **742-796: the lacing and the bow do not read.** The criss-cross is a tiny gold squiggle under the nurse's arm. The bow (766-772) is about 3% of the frame height, and the cord's face is a dot. The payoff of the garage ("laced like a shoelace") is lost at phone size. This is a known risk, now confirmed.
   *Cause:* `C4fix` in `story.ts` (fov 60, pos z 3.75) frames three characters full-body, so the ankle is about 8% of the frame. `cordAt.laced/bow` in `body_sp_cord.ts` is drawn at real scale.
   *Fix:* push `C4fix` in (fov about 40, look at the ankle at about 0.6 m height, heads still whole), or add a short C4ankle insert 756-772. Thicken the cord (2x radius), make the bow loops about 3x bigger, and add a gold glow pulse on the "fwip" (766).

4. **610-620 glide C4door -> C4hammock: a whip that passes through the chief.** In about 10 frames the camera goes from the wide shot to a shelf close-up. At 614-616 it skims past the chief (at 616 he is cut in half by the frame edge, face cropped). At 618-620 the sign is cut ("SPARE PAR"). At 624 it is inside the shelf (a jar lid and a red ball fill the top-left, touching the watermark zone).
   *Cause:* `CAMS[4]`: `C4door(608, 52) -> C4hammock(628)` lerps straight through the chief's spot (he is at about x .7, z -2). No RIDE path.
   *Fix:* add a `RIDE` for 606-628 that rises and arcs screen-right over the chief's head (or have the chief step aside at 606). Ease over at least 22 frames, and keep the sign either fully in frame or fully out during the move.

5. **628-680 (C4hammock): the SPARE PARTS sign is missing for the whole hammock hold, including the yawn at 662.** The key read asks for the sign at 6% or more above the cord. The lower about 55% of the frame is empty purple wall plus boxes cropped behind the caption. The hammock vs sign question (never checked before) is answered: the sign is never in shot.
   *Cause:* the comment in `story.ts` `C4hammock` says "the sign fully ABOVE the frame", which contradicts the brief's key read. Its look-at y .96 and fov 38 crop the sign out.
   *Fix:* raise look-at to about 1.25 and pull back (z -0.9, fov 44) so the sign (about 1.8 m) sits whole in the top third and the hammock sits mid-frame. Check against the watermark (sign right of x 560).

6. **719-730: tangled crew arms during the lift.** The chief's arm loops across his belly in a big U (719, 724, 730). The nurse's arm is stretched to about 2x its length to reach the cord end (719). At 704 the nurse's arm bends backward with a fist dangling, and the chief's fist sits at his lower belly/crotch line.
   *Cause:* the crew IK to `cordAt.ends` / `CREW_HOLD` (`cast_crew.ts`). The two ends sit on the wrong sides of the bodies (the chief grabs the end on his far side), and the arm length is not clamped.
   *Fix:* swap which crew member takes which end (the chief holds the screen-left end, the nurse the screen-right end), hold the cord at chest height between them, and clamp the reach. Use the arm nearest the end.

## B (visible)

7. **696-704 (C4shelf, "surgeons" 696): crew faces cropped by the frame edges.** At 696 the chief's head is half off the left edge and the nurse's cap is clipped at the right. At 704 the chief's head is still clipped. The key read asks for both crew faces whole from 696 to 719.
   *Cause:* the zip-in targets in `CHIEF_PATH` / `NURSE_PATH` are wider than `C4shelf` (fov 46).
   *Fix:* land both crew 0.25 m further in, or widen C4shelf to fov 52.

8. **682 and 730 glides: the sign is cut ("PARE PARTS" / "SPARE PAR") (known risk, confirmed).** At 682 the cut sign sits under the BEAN STORIES watermark, which breaks the rule that the watermark corner stays clear.
   *Cause:* the lerps `C4hammock(672) -> C4shelf(692)` and `C4shelf(720) -> C4fix(740)` in `story.ts`.
   *Fix:* use a RIDE path that keeps the sign whole or fully out of frame, and keep it right of x 560 throughout.

9. **480 (C3jungle): the ape is cropped at the left frame edge at the swing extreme** (his body and leg are off-frame). From 496 to 555 his feet touch or drag on the ground at the bottom of the swing, so he reads as standing, not swinging (the vine is nearly vertical with no arc).
   *Cause:* the `C3jungle` framing vs the vine amplitude. The vine length 2.6 from `VINE_PIVOT` y 4.2 puts the grip at about 1.6, so the ape's feet reach the ground.
   *Fix:* shorten the vine or raise the pivot so his feet clear the ground by 0.5 m or more, add a contact shadow, and widen or shift C3jungle so both extremes stay inside the frame.

10. **496 ("ancestors"): only one hand is visible on the vine grip** (the brief asks for both hands on the grip). **The wrist "tendon glow" reads as a yellow capsule or bracelet on the forearm, not a thin cord** (496-555).
    *Cause:* the ape arm pose in `cast_sp_chars.ts` (apeAt.oneArm too early), and the `tendonOver` glow drawn as a wide blob on the ape.
    *Fix:* both hands on `vineAt.grip` from 486 to 505. Draw the glow as a thin bright line plus a soft halo along the inner wrist.

11. **530-555: the speed-line fx keeps firing in the pause while the ape is nearly still** (white streaks at hip height at 530, 554 and 555). The pause should be calm chewing.
    *Cause:* the swing-line emitter in `fx.ts` is keyed to the pendulum phase, not to its actual speed.
    *Fix:* gate on |angular velocity| above a threshold, and switch the lines off after 541.

12. **530: the mango bite gag is too small to read** (the mango is about 2% of the frame height, held at the mouth by a hand that is hidden).
    *Fix:* scale the mango about 2x, add the planned orange juice crumbs or spray at 530, and squash the cheeks on the bite (`apeAt.bite`).

13. **828 ("spare"): the horror lands late.** At 828 he only frowns, and the jaw drop and huge eyes arrive at about 832.
    *Cause:* `story.ts` memeAt `horror: ramp(T(f), T(828), T(3))` starts at 828.
    *Fix:* start the ramp at 824 so the peak sits on 828. The shock lines are already there.

14. **855 -> 856: the tagged arm snaps from overhead to the hip in 1 frame**, and at 856 the tag swings in front of his crotch.
    *Cause:* `via(readA, sideR, backR, sm((f - 853) / 8), 0.45)`. The smoothstep over 8 frames is too fast for this distance, and the tag hangs at hip level in front of the body.
    *Fix:* stretch the hide to about 853-864, carry it through `sideR` with the tag held out to the side, and never pass in front of the pelvis.

15. **858-860: the mouth blend from scream to suck makes a long dark-red tube or tongue hanging from the mouth.** It looks odd and fleshy.
    *Cause:* `mouth2(h, "scream", "suck", q)` interpolates outline points between incompatible shapes.
    *Fix:* close the jaw first (scream to meh in 2 frames), then go meh to suck, or crossfade through a closed mouth.

16. **860-888: the hidden arm reads as a MISSING arm.** Only a shoulder stub is visible, there is no elbow silhouette behind his back, and the tag does not show by his hip (the brief asks for "the tag hanging out by his hip").
    *Fix:* draw the elbow poking out behind his side (`backR` with ex about 0.3), and let a corner of the tag plus its red string peek out by the hip.

17. **870-888 crew peek: the chief's face is fully blocked by the basket he holds up**, and the tape measure is a tiny yellow dot under the nurse's chin. **The dark lamp post is cut off at the top-right from 870 to 888 (known risk, confirmed).**
    *Fix:* the chief holds the basket to the side at chest height, and the nurse raises a big yellow reel with a tape strip pulled out. Move the lamp post out of C5peek or frame its whole head.

18. **860-870: the music-note fx sits over BEAN's eye and cheek** (an fx over a face).
    *Fix:* spawn the notes from the mouth outward to screen-right, clear of the head card (`fx.ts` whistle notes).

19. **556-584: the "dark" garage is not dark.** It is a well-lit mid-blue with a bright bulb, so the turn (586-606) reads only as a warm colour shift. No sun disc or rays are visible through the doorway, and outside is a flat pale card with two trees (594-610).
    *Cause:* the `looks.ts` garage exposure, and the `lightfx.ts` flood/sky behind the door (`sets_garage.ts` forecourt).
    *Fix:* drop the garage look by about 1 stop, keep the warm slit plus the bulb as the only pools of light, and put the low sun disc and a feathered beam in the doorway from 590.

20. **584 -> 585: the slap has no anticipation.** The chief's palm already rests on the button at 584 and 585 is the same pose, so the "SLAP" has no wind-up or impact.
    *Fix:* hover at 578-583 with the hand raised high above `buttonAt.C`, then whack down on 585 with a squash and the star.

## C (polish)

21. **690-730: an unreadable red-and-white striped J-tube on the top shelf** (at 682 it is big, next to the sign). It reads as a random candy cane or hose.
    *Fix:* replace it with a recognisable spring or a wrench (`props.ts` / `body_art.ts` shelf clutter).

22. **814-860: the sun disc sits right behind BEAN's hair tuft, a glowing halo crown** ("no halo round heads").
    *Fix:* shift the `C5read` look-at or the sun bearing so the disc sits beside his head.

23. **797-820 and 864-870: captions sit over his shoes.**
    *Fix:* use a slightly higher `CAP_Y` for 797-888, or frame BEAN about 4% higher.

24. **730: the nurse at the right edge looks washed out or soft, and is half-cropped mid-glide.** This is minor because it happens in motion.

25. **The loop and the cut.** 983 -> 0 matches in pose, camera and sun (a good loop). Only the pump impact lines and the caption "You" appear at frame 0. Consider fading the pump lines in from about 980. 888 -> 889 is a near-identical framing (same park, same BEAN size), so it reads as a jump cut. Consider pushing `C6follow` in or out by about 15%.

## Checked OK
- The chief's hand is ON the button at 585.
- The door rolls 586-604 and the light change is visible.
- The cord's yawn reads at 662 (the sunglasses are nice).
- The chief's wave at 778/782 is an open hand with all fingers spread.
- No lone middle finger anywhere in the range.
- No gore, no red drops; the mango juice is orange.
- The SPARE tag reads big at 826-854.
- FOLLOW is whole and 6% or more, held high and clear of his face, from 889 to 940.
- The POOF at 946-956 shrinks the sign and the tag inside puffs.
- The flex rise 960-983 goes through the sides, elbows out, with no tangles.
- The watermark is clear except at 682 (and the 624 edge).
