I checked YawnShort frames 0–560: 162 stills at 0.4 scale, every 8 frames, every 1–2 frames around the travel, portal, rides, cut and peak, and every frame at 176–182 and 330–338. I found 25 problems. All three known risk ranges have real problems, and the worst issues are in the bus and at the peak. No code was edited, and the stills and contact sheets are deleted.

**Severity A: visible glitches or gags that don't read**

1. **Frames 176–179: Mom passes right in front of the lens.** During the travel down the aisle her card fills the middle of the frame (176), then slides off the bottom-right cropped (177–179). The top of her hair is semi-transparent at 176 and her expression changes to eyes-closed at 177. The red cap at the bottom-left at 178–179 is also cut by the frame edge.
   - Cause: the `RIDE1a` waypoint `Bo(0.02,2.1,1.1)` (story.ts) passes about 0.6 m from Mom (x 0.5, z 0) while she is still in view. The near-cull in world.ts:175 only removes cards closer than 0.6 m, so she survives at the boundary.
   - Fix: raise the waypoint to y ≥ 2.4 and tilt the look down sooner so Mom is out of frame before z < 1.2, or fade her card at < 0.9 m.

2. **Frames 186–240: effects run over commuters' faces.**
   - A grey hatched band covers C's face (186, 188) and B's face (216, 224, 232, 240).
   - A sparkle glint sits on C's face, and a purple dotted circle sits on D's eye (200, 208).
   - Cause: in fx.ts, the eye-line from A to B crosses C, and the sound arcs (line ~166, placed at `lerp3(Bm, Ce, 0.55)`) and the yawn lines are drawn at the faces' depth.
   - Fix: route the eye-line above the heads, start the arcs beside B's mouth (outside the head silhouette), and skip yawn-line positions within about 0.12 m of any head returned by `headAt`.

3. **Frames 282–296: the "whole bus yawns at us" gag doesn't show.** The frame is only BEAN and Mom, with some extras' fists at the upper-left. A–D, the friend and the extras aren't visible.
   - Cause: `C1yours` (story.ts) is a close shot that also serves as the portal's rest pose.
   - Fix: hold a wide down-the-aisle shot for 276–284, then push into the portal rest pose. Alternatively, start the portal later and make `C1yours` wider so rows 1–3 are in frame.

4. **Frames 331–337: the camera flies backwards through the desk, and the operator pops in.** The red lever ball and desk edge fill the foreground (331–335). The operator's head appears all at once between 335 and 336.
   - Cause: the dolly from the gauge (portal end at 326) to `C2hq(344)` runs in a straight line through the lever and the operator. Her card is near-culled until the camera is 0.6 m away, then pops in.
   - Fix: arc the path above the desk (y around 9.6 or higher) or extend the pull-back to about 350. At minimum, fade the operator in instead of the hard cull.

5. **Frames 370–384 and 494–527: the lever ball covers the operator's face.** At 370 it is over her mouth and chin. At 384, 494 and 498 it is over her eye or glasses. Through the bliss (512–527) it sits on her cheek, so the bliss gag is spoiled.
   - Cause: `LEVER_L` (0.62, 8.4, -0.98) lies between the camera and the operator in both `C2hq` and especially `C2rad` (camera at x 1.0).
   - Fix: move the lever to x of about 0.95 or more (props.ts `LEVER_AT`, story.ts `LEVER_L`), or lower the ball, or shift `C2rad` to x of about 0.4 or less.

6. **Frames 370–378: the operator's "yank" pose is cut by her card's edges.** The green body and sleeve end in straight vertical lines on both sides.
   - Cause: in cast_body.ts drawOp, the yank pose (arm raised) extends past the card's canvas.
   - Fix: pad the canvas or widen the card for this pose (dizzy QA A #4).

7. **Frames 482–490: "WHOOSH!" is hidden by scenery.** It is behind the uvula at 482 ("OSH!"), cut in half by the floor slab at 486, and behind the floor sign at 490.
   - Cause: fx.ts:196 places it as a depth-tested 3D card offset from `pipeAt`, so walls and props cover it.
   - Fix: draw it with depthTest off (as other screen-facing labels are), or anchor it in front of the camera's ride path.

8. **Frame 490: a large black area at the top-right**, about 25% of the width, and the same black panel at the right edge at 494. This is a hole in the set (the void beyond HQ's right wall or the pipe hole).
   - Cause: the `RIDE2b` landing into `C2rad` sees past the HQ shell's right wall (sets_hq.ts).
   - Fix: close or dress the wall beyond the hole in sets_hq.ts, or keep the ride's look direction inside the room.

9. **Frames 436 vs 440: the jaw crew turns into a different character.** When the hat blows off, his face goes from light peach to dark brown with dark hair.
   - Cause: in cast_body.ts drawWorker, the `hatOff` branch (lines 112–116) uses the "brr" face, which seems to recolour or shade the skin, and shows a different hair sprite.
   - Fix: keep the same skin colour and draw matching hair under the hat.

10. **Frames 529–548: steam and suction props cover faces at the peak.**
    - The white steam puffs from BEAN's left ear sit on Mom's glasses and eye (536–548).
    - The tiny "YAWN" newspaper is on Mom's chin (536) and BEAN's cheek (540, 544), and the red cap is on Mom's cheek (538, 540).
    - Cause: fx.ts:209 places the steam jets 0.13·k sideways from the ear with no check for faces, and the suck items fly straight through the faces.
    - Fix: aim the left jet up and back (rot about -1.2), and send the cap and paper over the heads, or behind them in z, to the mouth.

11. **Frames 529–544: BEAN's raised arm crosses the right edge of Mom's face.**
    - Cause: the meme pose's raised arm in cast_bean.ts.
    - Fix: raise the left arm more vertically, or put Mom's card in front of BEAN's arm layer for these frames.

12. **Frames 529–548: the meme face doesn't read as blissful at phone size.**
    - The squeezed eyes look like angry brows under the fringe.
    - The tonsil ovals inside the mouth read as a second pair of eyes (creepy).
    - The jaw stays inside the head shape. It doesn't drop to his belly as the brief asks.
    - Fix (cast_bean.ts "meme"): use happy upward-curved crescent eyes, drop the jaw past the collar on a bigger canvas, and shrink the tonsils and make them less like eyes.

**Severity B: readability, gags and continuity**

13. **Frames 8–56: "YAWN ZONE" is hidden.** Both hands are over the text ("YAWN Z_NE").
    - Fix: hold the sign by its bottom corners or its frame in cast_bean.ts "warn" (it only reads from 64).

14. **Frames 256–272: the "YAWN" headline doesn't read.** D's newspaper is beside or behind his head, so only "AWN" shows, and he isn't holding it as if reading.
    - At 272, a translucent brown hatched card covers half of A's face.
    - At 264, D's raised fist sits on the watermark.
    - Fix: in cast_folk.ts, hold the paper in front of his chest below his face. Check the A overlay and his fist position in fx.ts and cast_folk.ts.

15. **Frames 180–240: the chain shot is too small for a phone.** The faces are about 50 px wide on a 432 px frame, and empty seat backs fill the bottom 55%.
    - Fix: narrow the FOV of `C1chain` (58 → about 40) and lower or bring forward the camera.

16. **Frames 174–240: every commuter holds both palms up at their chest**, which reads as a "hands up" pose.
    - Cause: the default hands in cast_folk.ts.
    - Fix: rest the hands, or give each commuter a prop.

17. **Frames 436–472: the icy blast is weak.** The garage stays fully hot-red. There are only thin streaks and a few tiny snowflakes, with no wind toward the camera, no visible flying hard hat and no tongue ripple.
    - Fix: denser, larger streaks in lightfx_place.ts HeadFx, a cool rim on the garage, and a visible hat tumble (fx.ts).

18. **Frames 478–494: the fresh blood can't be seen during the ride up.** The "glass pipe" reads as a thin dull rod (also at 384–388). There is no bright front or glow, so the "chasing the blood" ride has nothing to chase.
    - Fix: in body_pipe.ts, use a thicker glass pipe with a bright front; in lightfx, add a bloom on `pipeAt(coolAt.blood)`.

19. **Frames 384–388: the skull band is bare.** It is a pale pink slab with one hole and one sign (dizzy QA A #9).
    - Fix: dress it in sets_mouth.ts with bone layers and sinus caves.

20. **The caption jumps while a word is on screen** (rule: switches only in gaps).
    - 280 → 282: "set" moves from 0.84 to 0.88.
    - 300 → 304: "off." moves from 0.88 to 0.93.
    - 386 → 390: "cooler." moves from 0.86 to 0.9.
    - "head." stays on screen and moves at 528–530, over the peak.
    - Cause: the boundaries in the `CAP_Y` table in Yawn.tsx.
    - Fix: move the switches into the gaps (about 274, 298, 388), and clear the caption at the cut.

21. **Frames 416–428: "CLANG!" sits on Mom's face in the outside view through the mouth.** At 417 the crew's crank arm also covers his own face.
    - Fix: move the CLANG anchor (fx.ts:185, `at(HEAD,1.45,3.1,-3.5)`) up onto the upper teeth, and fix the crank arm's layering in cast_body.ts.

22. **Frames 520–527: the bliss hearts sit on the operator's forehead and glasses.**
    - Fix: the anchor `at(op,-0.5,0.3,0.05)` (fx.ts:200) needs more height (+0.55) and an outward offset.

23. **Frames 316–324: the portal dissolve shows a ghost.** The x-ray picture and the prop gauge don't match: the hub is yellow in one and brown in the other, and the needle angle and the size of the "HOT!" badge differ.
    - Fix: share one drawing function between fx's x-ray and props' gauge.

24. **Frame 554: "CHOMP!" is partly hidden behind BEAN's head ("CH…MP!").**
    - Fix: in `sideWord` (fx.ts:222), raise the side offset or turn off depth testing.

**Severity C: minor**

25. These are grouped as one item:
    - **Watermark corner:** the sign corner and beacon at 96, the operator's beehive plus "CLUNK!" at 384, the gauge top at 490, the "BRAIN HQ" sign at 494, and the snowflakes at 436–452 and 529–544 all crowd the watermark zone.
    - **Peak flash:** at 529–530 it washes the frame milky, so the first meme frame looks hazy.
    - **BEAN's legs (0–88 and 548–560):** his shins are hidden behind the seat cushion and his sneakers show below it, which reads as his legs going through the seat. Move his leg card forward of the cushion front.
    - **Pose snaps:** the end of the demo yawn snaps from arms up (170) to arms down (172), and Mom goes from shocked (554) to a big grin (556) in two frames. Ease both.
    - **HQ rug:** the purple swirl rug is a dizzy leftover and fills the bottom third of the frame at 340–528.