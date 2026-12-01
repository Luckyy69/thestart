# BLUSH QA A: frames 0-520 (report only)

Stills: the main source at 0.4 scale, about every 8 frames and every 1-2 frames around the squeak, the portals, RED ALERT, FIRE, the chase and the valves. All stills are deleted.
Severity: A = a visible glitch or a broken key beat; B = a rule break or a gag that doesn't read; C = polish.

## A

1. **337-376: the operator is cropped at the left edge for all of RED ALERT and FIRE (confirms the known 337 risk).** Her screen-left arm is off frame through the whole panic and flail, and half her body is cut. The EYES screen (the audience staring at us) shows as only a sliver at the left edge.
   - Cause: in `story.ts` L459, `C3hq` looks at x 0.38, which centres on the tube, while `OP_L` is at x -0.6 and her arms reach about 0.5 m further. The fov is 62.
   - Fix: move the look to about x -0.15 and the position to about x 0.0. Pull back (z 2.3 -> 2.9) or widen the fov to about 70 so the operator, both raised arms, the button, the EYES screen and the tube intake all fit. Keep HEADD clear.

2. **366-376: the FIRE slam doesn't read.** At 368, 370 and 372 her fist stays raised beside her head. The "POW!" floats in empty air, and the button never looks pressed. On "fires" (360) she isn't touching the button either.
   - Cause: in `cast.ts` L366-372, `hand = mix2(raised, fireOnPlane, Q.press)`. Either `fireOnPlane` resolves near `raised` (check the `onPlane` / `toUnits` mapping into the operator card), or the slam drawing in `cast_body.ts` ignores `hand` or clamps it.
   - Fix: debug-draw `fireOnPlane`. Make sure her palm lands ON the button cap at 369-373, depress the cap 2-3 cm, and anchor the POW at the button.

3. **404-418: the STOP lever's red ball and striped handle sit between the camera and the capsule (confirms the known 404-412 risk).** They hide JOLT at exactly the pop-out (410-418). The worker's head peeks in, cropped, at the bottom-right corner (406-412). JOLT is behind the lever handle again at 414-418.
   - Cause: in `story.ts` L489, `chaseAt` places the camera at TUBE_X + 1.1, TUBE_Z + 1.0. Its sight line to the tube crosses `LEVER_L` (1.25, 0, -0.75) and `WORKER_L` (1.75, 0, -0.6).
   - Fix: ride the chase on the -x side of the tube (X0 - 1.1). Or keep the lever and worker out of the HQ-to-valves frames until 560 by moving `LEVER_L` to x >= 2.0, behind the camera line. Or end the chase higher, so the cradle is seen from above the lever.

4. **36-48: the squeak pose looks like FOUR ARMS.** The elbows fling out horizontally at shoulder height while both hands stay on the recorder (a second pair of forearms crosses the chest). It snaps on in 2 frames (34 eyes shut, normal arms -> 36 full flare) and off in 1 frame (48 flared -> 49 normal).
   - Cause: `P0.squeak` mixed in at `cast.ts` L159. In `story.ts` L184 the `hookAt` squeak pulse has a `T(2)` attack, and the arm chain seems to switch drawings instead of blending.
   - Fix: redesign the take: hunched shoulders and the recorder jerking up, with the elbows staying at his sides. Attack >= 4 frames, release >= 6 frames, blended on every frame.

## B

5. **141-164 "Just US": the sheepish wave is never on screen, and the face reads SMUG.** `C1us`, 1.5 m from the cheek, crops both hands out. At 146-158 the hands are cut at the frame bottom, and the recorder end shows as a dark box at 158. The "sheepish" expression (heavy half-lids and a smirk) reads as cool or smug, which breaks one feeling per line.
   - Cause: `story.ts` L447 (`C1us`); `cast.ts` L165 (`exprTL` 135 "sheepish"); the drawing in `cast_bean.ts`.
   - Fix: raise the wave hand to cheek height inside the frame, or start `C1us` further back and let the portal push do the closing in. Change sheepish to brows raised and pinched, eyes glancing aside, and a small wobbly smile.

6. **337-339: the sign change garbles.** The CALM -> RED ALERT crossfade shows both words at once ("RECALMRT"). From 340 to 380, the warning triangle covers the "R" of ALERT ("ALE⚠T").
   - Cause: the sign canvas in `props_hq.ts` / `sets_head.ts`.
   - Fix: fade CALM out fully before RED ALERT comes in, or flip or roll the sign. Move the triangle beside the words.

7. **316-380: the "EMBARRASSMENT DEPT." plaque is cut off at the right edge ("EMB" / "EMBA").** The department's name never reads.
   - Fix: move the plaque into the `C3hq` frame (above the CALM sign) or reframe as in #1. File: `sets_head.ts`.

8. **338, 341, 361, 380: the operator's poses switch in one frame.** The switches are wait -> gasp -> flail -> slam -> phew. The clearest is 337 -> 338, neutral to arms flung up. During the flail (344-360) her screen-right arm ends in a flat-cut white stick: the hand is clipped by the card edge.
   - Cause: `cast.ts` L369-373 (`if/else` on f); the operator card padding in `cast_body.ts` ("flail").
   - Fix: crossfade or morph each pose over 4-6 frames. Pad the operator canvas at the top and sides for the raised hands.

9. **340-380: RED ALERT reads only as a red wash.** The alarm beacon's glass dome looks unlit or white in most frames, and the sweeping beams are hard to see.
   - Cause: the beacon bulb and beams in `lightfx_place.ts` L154.
   - Fix: a red emissive bulb with a visible rotating hot spot, stronger beam cones, and a sweep on the wall behind the operator.

10. **344-416: JOLT is too small and hidden.** He is about 3-4 % of the frame height. On "jolt" (375) he is a speck in the capsule. During the ride (388-396) only a yellow glow shows through the capsule cage. He doesn't read at phone size.
    - Fix: raise `JOLT_SC` about 1.5x, make the capsule window clear and bigger, have him wave through the glass on 375, and bring the chase camera closer. Files: `cast_jolt.ts`, `body_tube.ts`, `story.ts` `chaseAt`.

11. **416-428: "Tiny (417) VEINS (427)" are said on a moving camera.** The chase blend (`wo = smooth((f-396)/32)`) only lands at 428. JOLT pops out at the cradle off the right edge and is cropped at 420-428.
    - Fix: land the chase by about 414 (start `wo` at about 390, still >= 20 frames). Have JOLT pop out on the left side of the cradle, toward the frame centre. File: `story.ts` L491.

12. **436-528: `C3valves` shows only 3 of the 7 valves and crops the window's rim on both sides.** "The valves swing open one by one, left to right" can't read, and the rule is that the valves AND the window are in frame on open / floods / face.
    - Fix: in `story.ts` L460, pull back (z 2.6 -> about 3.6) or widen the fov 58 -> 68. Check that the tube cradle and the lever base at the right edge don't take over the frame.

13. **212-252: the writing hand and pencil cover the end of "HUMAN!".** The "N!" and the double underline are hidden through "human" (218), "expression" and "there is" (244-252). The full label is first readable at 262.
    - Fix: after the write (228), move the hand down and to the right off the word, and tap the sketch or the page corner instead. Make the underlines thicker. Files: `cast_nat.ts` / `props_draw.ts` (natAt write/tap).

14. **76-104: the dog's "hind-leg ear scratch" reads as a raised front paw or a wave.** A paw rises from the shoulder to the ear, the haunch doesn't move, and the dust puff is tiny. The gag doesn't read. The yawn at 96 is good.
    - Fix: drive the scratch from the hind haunch (leg up behind the ear, a fast thump), add a bigger dust or fur puff, and tip the head into it. File: `cast_dog.ts`.

15. **300-316, portal 2: the push into the lens dissolves straight into the HQ interior.** No brass PORTHOLE rim matching the lens rim is ever seen, so the portal match ("the same round rim as the lens") is lost.
    - Fix: frame the inn side of `PORTAL2` from outside the porthole with the rim at the lens's screen size, then ride through. Files: `story.ts` L458 `mkPortal` inn pose; `sets_head.ts` PORT rim.

## C

16. **0-64: the "school hall" never reads in shot 1.** Only the stage and a painted landscape backdrop (hills, a house, trees) are in shot, which looks like outdoors. There are no hall walls, tall windows or audience; the low-sun stripes on the deck are the only hint. Fix: show a window edge or the proscenium and a hall wall in `C1stage` or the dog glide.

17. **118-130: in the chimp's shrug, the arms read as detached.** The hands float at bench-back height with no visible upper arms. File: `cast_chimp.ts`.

18. **200-262: the birdcage hangs directly over the pith helmet.** Its hook and stem line up with the helmet top and read as an antenna growing out of the hat. Fix: move the cage about 0.5 m aside (`sets_study.ts`).

19. **270: the tucked pencil pokes out of his beard or cheek at face height.** Fix: hide the pencil or tuck it behind his ear (`cast_nat.ts`).

20. **316-320: the caption "works." sits over the desk's "FIRE!" plate.** Fixed by #1, or nudge the plate.

21. **154-162: during the portal-1 push the face drifts left and is cropped.** The left cheek is a pale painted disc while the right is the glossy CHEEKPORT disc, so the cheeks don't match. Fix: give the left cheek the same red as the CHEEKPORT disc (`fx_port` / `cast_bean`).

22. **170-182: the portal-1 dissolve looks murky.** A large dark-grey ghost of BEAN's eye lingers over the cream page. Fix: fade the eye faster than the disc, or warm the ghost.

23. **344-372: a translucent orange rectangle floats behind the FIRE button** (a raised safety cover?). It reads as a floating block. Fix: hinge it visibly to the button base or drop it (`props_hq.ts`).

24. **452-474: an open valve shows as a BLACK hole, which reads as "off".** Fix: show the gate visibly lifting with red showing behind it (`body_cheek.ts` valves).

25. **490-528: the flooded window is red on a pink-red room, so the contrast is low.** The "goes red" moment is softer than it should be. Fix: cool or desaturate the cheek-room walls before 490, or add the warm bloom and floor pool on the flush (`lightfx_place.ts`).

## Good

The SQUEAK burst stays clear of the face. The flush fills from the chin up (46-50). The dog's yawn reads. The naturalist is generic (pith helmet, round specs, no name). The lens blink (284-292) is funny. The CALM -> RED ALERT wash is strong. The blood flood fills bottom-up (500-516) and reads well.
