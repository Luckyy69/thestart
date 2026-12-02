# TALL QA A: frames 0-560 (report only)

These are stills from the main source at 0.4 scale. Frames 0-130 were sampled every 2-8 frames, with dense samples around the leap, the mark, the zoom and the timelapse start. The renderer hit a full disk at 132-146, so frames 136-560 were re-rendered on a reduced list. That list was every 2-4 frames around the timelapse, the portal, the plop, the peak cut and the flop, and every 4-16 frames elsewhere. Frames 134, 138, 142, 318-319, 322 and 515 were not seen.

All stills are deleted.

Severity: A = a broken key beat or a visible glitch; B = a rule break, or a gag that doesn't read at phone size; C = polish.

## A

1. **536-560 (likely to 630): the X-RAY INSET is sliced flat across its top by the ceiling, and "SLURP!" never appears.** At 548 and 560 the top ~25 % of the inset circle is cut by a straight horizontal line where the ceiling starts. The droplets at its top are cut in half. The "SLURP!" word (557-578, `dv -0.14` above the inset) is not visible at 560, so it is probably hidden above the ceiling too.
   - Cause: in `fx.ts` L222-233, `avoid()` pushes the inset card up to screen v 0.19-0.37, which puts its world top above `ROOM_CEIL` 2.7. The card is depth-tested, so the ceiling slab, seen from below at `C4bed`, hides it. The `word()` cards have the same problem.
   - Fix: give the inset card and its word cards `depthTest: false` plus a high `renderOrder` (screen-facing, NOINK), as the brief asks. Or move the candidates lower (v >= 0.33), or raise `zPull` so the card sits in front of the ceiling's front edge. Re-check 560, 590 and 618 (BOING).

2. **182-260: the whole SPINE TOWER is a thin stick (about 7 % of the frame width), so none of its gags read at phone size.** The 23 cushion faces are 2-3 px dots. The bottom-to-top wave (222-252), the "squishy" jiggle (238-256) and its wobble lines (tiny ticks at 244) are invisible. Only the "23" counter reads. "spine / twenty-three / squishy / cushions" are all key words that must read.
   - Cause: in `story.ts` L441-443, `C2TOWER_POS` (z 19.5) frames the full 12.4 m tower, and the portal-1 pull-back lands there.
   - Fix: don't hold on the whole tower. Land the pull-back on about 8-10 cushions (about 4 m of tower filling 60 % of the frame height), then glide up the tower 222-268 with the wave so each cushion waves while it is big. Show the full height only in passing. Scale `CUSH_FACE_SC` up for this shot.

3. **176-186: the portal-1 dissolve double-exposes two different drawings.** The x-ray disc has a thin cushion with small, close-set eyes and cream bones. The 3D hero section it dissolves into has a fat cushion with huge googly eyes spaced wider and mauve bones. At 178-182 you see four eyes and two spines that don't line up. This breaks "the SAME drawing as the disc's inside".
   - Cause: `fx_port.ts` `drawXrayFace` differs from the `body.ts` hero section, the `cast_cush.ts` face card (`CUSH_FACE_SC` 0.6, eye size and spacing) and the bone colour.
   - Fix: make the disc picture match the hero section at the dissolve size: the same cushion thickness at fill 1, the same eye spacing and size, and the same bone tint. Or build the disc's inside from `drawCushFace` with the same parameters. Check the registration of the eyes and lips frame by frame from 176 to 188.

4. **72-150: the two marks are hidden behind BEAN's head on "centimetre", "taller" and "gone".** He steps back to the chart at 71, so only 1-2 px stubs of the wall runs show beside his hair (72, 78, 150). The ZOOM BUBBLE's tail points at his shoulder (78-120), not at the marks. The "1 cm" TAG (116-148) flags about 178 cm on the ruler, above his hair spike, also not the marks. Brief: "BEAN + both marks on bed / centimetre / gone".
   - Cause: in `story.ts` L168, `wakeAt.look` releases at 66-71. In `props_room.ts` L141, `MARK_WALL` 0.2 m is shorter than half his head width. In `fx.ts` L141-148, the tail aims at the casing centre behind his head, and the tag uses `du 0.2 / dv -0.06`.
   - Fix: keep him stepped aside through 150 (hold `look` and deflate beside the chart, with his head top against the ruler). Or run the marks 0.45 m onto the wall, 4 cm thick, with the new mark in a bright colour. Then aim the bubble tail and the tag at the visible mark ends, at `MARK_HI_Y`.

5. **445-474: at THE PEAK, GRAVITY's dangling legs and shoes stand on BEAN's bulging eyes.** His soles sit across the top of both eyeballs, so the meme face (the gag of the film) is partly covered.
   - Cause: in `story.ts`, `gravAt` id 3 seats him at `PEAK_TOP_Y` while the meme's hair top is lower or flatter. `cast_grav.ts` draws the legs dangling (`ft y +102`), and his card sits 4 cm in front (`cast.ts` L255).
   - Fix: give shot 3 a "hat" sit pose (legs tucked or splayed sideways on the hair, feet never below the hairline). Or raise his seat about 8 cm and put his card behind BEAN's card in z, so his legs tuck behind the hair.

6. **485-506: BEAN is cropped at the right frame edge on "night" (485).** At 486 half his head is off frame. At 496 (the yawn) his raised fist touches the edge, and at 506 he still hugs it.
   - Cause: in `story.ts` L452, `C4bed` looks at x -0.3 while `BED_STAND_L` x is 0.75 (fov 58).
   - Fix: move `BED_STAND_L` to x of about 0.45 (he's still clear of the footboard), or look at x of about -0.1. Keep the moon at its push spot (`PORTAL2` rest), so re-check 626 after the change.

## B

7. **18-22: the leap crops BEAN.** At 20 his raised fist is cut by the top edge and his other hand by the right edge. At 22 the right hand is cut by the right edge. The brief says he stays in frame on every frame of the glide.
   - Cause: in `story.ts` L439, the `RIDE1` mid key `K(22, …, 54)` frames him too tight and too low as he peaks 0.7 m up.
   - Fix: raise the mid key's look (y 1.62 -> 1.85), pull back (z 2.9 -> 3.3) or widen (fov 54 -> 60). Check 18-24 every frame.

8. **20-68: the thrown duvet is clipped by its canvas edges, and the rumpled duvet hangs through the toy box.** At 22-26 its bottom is cut in a straight line at the mattress. At 26 it has a vertical straight right edge. At 28-68 a straight vertical cut runs down the left of the toy box, and the duvet floats in front of or through the box.
   - Cause: in `cast.ts` L98-104, `throwAt` moves the duvet by dx 330 / dy -170 inside the fixed 600 x 1000 rolled bed card (`cast_tbean.ts` `drawBedT`). It also lands where the toy box is.
   - Fix: draw the flying and rumpled duvet on its own padded card ("linen*", 2x canvas). Land it on the floor or over the footboard, clear of the toy box (`props_room` L77-79).

9. **28-68 + 445-474: the wall clock is half-hidden behind the right curtain, and it is never seen in the timelapse.** `CLOCK_L` x 0.55 ±0.15 overlaps the right curtain (x 0.28-0.67, `sets_room.ts` L188-189). In shot 3 the clock sits in the top-left watermark corner, cut by the frame edge. During 126-150 it is out of frame (`C1marks`), so "the clock hands whizz" never plays.
   - Fix: move the clock to x of about 0.95-1.05, y 2.25 (between the curtain and the door head casing). Check that `C1marks` then has it in the top of frame for the timelapse, clear of the watermark.

10. **182-444: the "chunky ivory vertebrae" read mauve or grey-purple, and the cavern is murky.** The bones look like dull purple discs next to the aqua cushions (186, 212, 292-444).
    - Cause: `body_spine.ts` `boneMat` sits in the spine rig's violet shade (`sets_spine.ts` imat rig) with too little warm key or bounce on the tower front.
    - Fix: lift the bone's lit tone or add a warm fill from the camera side. Target cream ivory (`TALL_PAL.bone`) in the frame.

11. **186-444: captions sit on cushion faces.** At 186 "Between" covers the lowest cushion's eyes and mouth. At 292-330 "All", "day," and "gravity" cross a cushion's face mid-tower.
    - Cause: `Tall.tsx` L122-123 (`CAP_Y` 0.9 / 0.86) with the tower centred in frame.
    - Fix: put the captions in the gap between cushions, or move the tower framing (`C2top` look) so a vertebra rather than a face sits at the caption height. Or set `CAP_Y` to 0.93 for 176-445.

12. **317-352: "THUD!" and "SQUISH!" cover the top two cushions' faces**, which are the faces that should be straining.
    - Cause: in `fx.ts`, the shot-2 word placement (to the right of the tower top, on the cushion band).
    - Fix: anchor the words beside GRAVITY's handle or at the left of the tower, above the cushion band, clear of every face card.

13. **317-330: GRAVITY's poses snap, and his smug folded arms never read.** The drawing switches from "fall" (317, glare, no arms) to "plop" (320-324, arms flung up like horns, squint) to "sit" (328, arms gone) on thresholds. From 328 to 444 no arms show at all, so he reads as a ball with legs.
    - Cause: `cast.ts` L222 (`gravState` pose thresholds); the "sit" arms in `cast_grav.ts`.
    - Fix: blend fall, plop and sit over 4-6 frames (arm angle numeric). Draw the folded arms across his belly, below the face, as a big readable shape.

14. **328-444: the squeeze and the drain barely read.** The cushions get only slightly thinner and wider, and the straining faces are 3-4 px.
    - Cause: in `story.ts` `spineStack`, `squash` 0.35 and `bulge` +0.18; `CUSH_FACE_SC` 0.6 at `C2top`.
    - Fix: double the squash and bulge. Make the top 3-4 faces bigger (or move the camera closer for 328-352). Add a visible water level that drops.

15. **336-444: the ruler and the arrow are cluttered and cropped, and the sink doesn't read.** The 3D staff is half off the right edge throughout. A second yellow fx ruler slides in half off-frame at 402. Two red arrows (one 3D, one fx) overlap at 408-444. A white dashed line crosses GRAVITY's handle at 408. Because the camera rides down with the top (`C2top d`), the tower top stays at the same screen height, so "the whole tower top sinks" isn't felt.
    - Cause: `story.ts` L447 (`C2top`); the `body.ts` or `sets_spine.ts` staff and the `fx.ts` ruler + arrow.
    - Fix: keep one ruler, fully inside the frame, and one arrow. Let the camera follow only about 50 % of the sink, so the top visibly drops past the ruler's start line.

16. **150-176: the X-RAY disc's top rim touches BEAN's chin and mouth.** At 156-174 the rim overlaps the bottom of his mouth, so an fx sits on his face through the portal push.
    - Cause: `XRAY_L` y 1.02 against his deflated (`MARK_LO_Y`) head; `XRAY_D` 0.34.
    - Fix: lower `XRAY_L` to y of about 0.94, or shrink it to `XRAY_D` 0.30. This is a portal contract, so move the body hero section and `PORTAL1` with it.

17. **72-122: the ZOOM BUBBLE covers his hip hand and lower arm** (78-120). The 120 overshoot covers more.
    - Cause: `fx.ts` L143 (`avoid` candidates `[0.3, -0.12]` first).
    - Fix: try the upper-right candidate first, beside his head over the door, with the tail to the marks (see #4).

18. **136-146: the timelapse window patches are drawn ACROSS BEAN as hard-edged bright rectangles.** At 140 a bright band crosses his trousers and arm, and his body looks semi-transparent.
    - Cause: the room rig's window-patch light (`sets_room.ts` imat / `lightfx.ts` timelapse patches) lands on or in front of the character cards.
    - Fix: keep the patches off the character cards (patch cards behind BEAN in z / render order, or exclude "bean*" from the aperture light).

19. **510-512: BEAN's body goes pale and washed out mid-flop.** He looks desaturated and ghostly compared with 506 and 514.
    - Cause: probably the rolled plank card's light (`cast.ts` `lightOf`, or the card shading with `roll`), or the moonbeam glow card in front of him.
    - Fix: hold `lt` constant during the flop, and keep any moon or lightfx glow behind his cards.

20. **514-516: the flop's hand-off snaps.** At 514 he lies ON TOP of the duvet (legs and shirt showing). At 516 he is UNDER it with an arm raised over it, a change in 1-2 frames that the puff only half hides.
    - Cause: `cast.ts` L144-160 (`FLOP_IN` 515: plank card to bed card).
    - Fix: share the drawing at the switch (the plank lands with the duvet flap already lifting over him). Or start the duvet puff at 512 and make it cover the whole torso through 518.

21. **445-474: the meme's splayed hands touch or cut the frame edges.** At 445 and 460 the left fingers are at x of about 0. At 446 the right fingers are cut.
    - Cause: `story.ts` L449 (`C3peak` z 0.32, fov 56) and the `drawMeme` arm span (±236 units).
    - Fix: pull back to z of about 0.45, or narrow the arm flare to about ±200.

22. **0-16: the SUNRISE barely shows.** There are no window-shaped gold pools across the bed or floor and no long shadows toward the camera. The mattress is flat blue, and only a faint diagonal shows at 20-22. Rule 3's backlit dawn doesn't land at the open.
    - Cause: the `sets_room.ts` dawn rig (sun 5.0/3.2/1.55 through the aperture) against the `C1wake` angle.
    - Fix: aim the sun so its pools land on the duvet and the rug in `C1wake`, and add dust in the shafts.

## C

23. **0-560: the headboard's round grey ring sits right behind BEAN's head and reads as a third ear** (0-12 asleep, 516-560 back in bed).
    - Cause: the `props_room.ts` bed headboard decoration in line with `BEAN_BED_HEAD_L`.
    - Fix: move it 15 cm off the head line, or drop it.

24. **Shot-1 small stuff:**
    - Captions sit on the red toy ball (0-24) and on his shoes and the landing dust (30-40).
    - The speed lines (24-26) float far from BEAN by the curtain rod.
    - The "pfff" puff (140-152) comes out beside his ear, not his mouth.
    - At 78 (on "centimetre") a lash-y half-lid blink makes an odd face.
    - 88-122 is a 35-frame static hold; only the brow wiggles, and the chest puff of the smug pose is invisible.
    - Fix: move the ball and the slippers off the caption line; anchor the speed lines and the pfff to `headAt` with the mouth offset; drop the blink on key words; push `chest` harder.

25. **445: the cut frame still shows the caption "literally".** "shrink." first appears at 446, one frame after the meme lands.
    - Cause: the `Captions` word start rounding against `BEAT.peakFace`.
    - Fix: switch the caption at 445 exactly (floor the start frame for "shrink").
