# EIGEN QA A: frames 0-600 (EigengrauShort, main source, stills at 0.4)

Reviewer A, report only (no code edited). I rendered about 110 stills: roughly every 8 frames, plus every 1-2 frames around the hook, the cut at
48, "black", "Try it", the slate and pause, the stamp, the portal, the heat, the flip, POP and the ride. Pixel positions are given at 1440x2560
unless a note says "@0.4".

What works: frame 0 passes the brief. BEAN is about 64 % of the frame height, centred, and at least 200 px clear of every edge, with the palms,
the big grin and the fizz. The cuts at 48 and 86 are clean. The slate caps are about 6.5 % of the height. The hourglass sand only grows. The
peek gag at 176-190 reads well. The GREY stamp lands at 205. The iris dissolve keeps the pupil centred. The light-catcher crowd reads as little
characters in C4rows. The blip on the monitor at 590 reads.

Severity: **A** = must fix before render (a glitch or a broken key read), **B** = clearly visible quality problem, **C** = polish.

## A

1. **594-600+: the "LIGHT!" bubble is cut off at the right edge.** At 598 the bubble runs off the frame edge and the "!" touches the edge. The
   brief says every bubble must be fully inside the frame. *Cause:* fx.ts:191-195 places it with `atScr(... { clamp: false })` at the mouth
   plus an offset, so nothing keeps it inside the frame at C4hq. *Fix:* set `clamp: true` with a margin of at least 60 px, or put the bubble
   above or left of the brain bean (the tail can still reach mouthAt). Another option is to dolly C4hq about 10 % wider. Check 594-612.

2. **564-574 (THE RIDE): Brain HQ looks like a floating dollhouse box in a near-black void.** At 565-567 the camera tilts up from the stadium.
   HQ is an open-fronted box hanging in mid-air above a dark empty shaft. At 568, about 60 % of the frame is navy-black void (luma about 30)
   around the box, and you can see the box's underside and outer walls. This reads as an unfinished set or a hole in the world, and it breaks
   "dim, never black". *Cause:* sets_eye.ts builds HQ (HQ_Y 6 around HQ_L) with nothing around or below it. RIDE4b in story.ts frames it from
   outside. *Fix:* hide the outside of HQ. Either enclose the cable's rise in a lit tube or shaft (the camera stays inside it until it pops up
   through a floor hatch in HQ), or add HQ exterior walls plus a violet backdrop or haze so the frame is never empty. Keep the spark in frame.

3. **476-546: the neighbours next to the hero change colour (lilac to deep blue) during THE LOOK, then snap back at 546.** At 474 and 478 the
   neighbour on the right of the hero is lilac with a white belly. At 482-543 it is solid blue, darker than the hero. At 546 it is lilac again,
   which is a 1-frame pop. *Cause:* body_egcrowd.ts:198 mirrors the LOOK cell with `mirror = -1`, a negative `scale.x` on the instance. That
   flips the winding, so a DoubleSide, lit material shades the back face with an inverted normal. *Fix:* mirror in UV space instead (add a
   mirrored LOOK cell to the atlas, or flip `vMapUv.x` per instance through an aMirror attribute) and keep `scale.x` positive.

4. **86-145 and 212-229 against 0-47 and 146-211: BEAN's arms switch between two designs inside the same shot.** One design is the "hang" arms:
   short glossy red capsule shoulders and thin unsleeved peach tubes with mannequin hands. The other is the clamp arms: long thick
   striped-sleeve 2D arms. The visible swaps happen at 145→146 and 211→212. On top of that, the screen-right forearm is missing at 86-87 and
   at 110-111 (the hand floats at the hip under the sleeve), then pops in at 112. *Cause:* the hang pose comes from the cast_nb body arms
   (cast.ts HANG_R, HANG_POSE at cast.ts:381) while the palms, cover and pat come from the clamp kit (cast_hmb / cast_swb). ARM3 (cast.ts
   ~352-410) suppresses the 2D arm but does not draw the other forearm. *Fix:* use ONE arm design for BEAN everywhere (restyle the nb hang arms
   to match the hook's sleeves and thickness, or the reverse). Keep the other forearm drawn during ARM3 86-112.

## B

5. **48-86: the eyelid fuzz is too dark to read as "grey".** The fuzz luma is about 36/255 and the BLACK chip about 10. At phone size,
   especially in dark mode, the field reads as near black, which weakens the thesis line "you don't see black". The same problem shows at 212:
   the GREY swatch luma is about 41 and the BLACK chip about 15. *Cause:* the fuzz shader base in sets_lids.ts, the `lids` look in looks.ts,
   and the swatch art in props.ts. *Fix:* raise the fuzz to a soft mid charcoal (luma about 70-90) with visible drifting blobs, and lift the
   GREY swatch to match it, so that BLACK clearly pops against both.

6. **230-238 (the portal dissolve): red vein squiggles cross BEAN's hair and face.** You can see them on the forehead and hair at 231 and on
   the cheek at 234. They read as cracks or bloodshot veins ("nothing gross"). *Cause:* sets_egtex.ts:135-140 `sclTex` paints 18 red vein
   strokes on the gate's sclera ring (SCL_R 2.6, sets_eye.ts:94-96). That ring is much larger than BEAN's drawn sclera, so during the dissolve
   it lies over his skin and hair. *Fix:* drop the veins, or limit them to the area of BEAN's sclera, and keep the gate sclera's radius and
   tint matching the drawn eye.

7. **234-240: the two portal faces show as a double ring.** The gate's dark limbal ring sits outside and offset from BEAN's drawn iris and
   eye-white ring. At 236-238 it shows as a second dark crescent, mostly on the right, so this misses the ±3 % size and position match.
   *Cause:* GATE_D/2 and SCL_R (sets_eye.ts) against the drawEyeFace / portal-eye R and sclera in cast_eg.ts:135-137, and the PORTAL inn
   camera in story.ts. *Fix:* solve the gate size from the projected drawn iris at 230 (or the drawn eye from the gate), then check 230, 236
   and 242.

8. **88-104: the "Try it." point reads as a fist, not a point.** The 3D hand is a bunch of knuckles with the index finger up and to the left.
   The other hanging arm runs behind the fist and down to a hand at the hip, so the silhouette looks like a fist on a pole. The hand is
   slightly left of centre (the known screen-right angle risk is minor next to this). *Cause:* the POINT_POSE and aim in cast.ts armPlan
   (~368-372) and cast_p3.ts. *Fix:* extend the index finger clearly at the lens with the other fingers curled under, turn the palm a little
   down so the fingertip is the closest point, and hide or move the other arm so the point is a clean silhouette.

9. **268-562 (C4field / C4rows / C4hero): the stadium's upper back is a big flat empty grey wall.** In C4hero 424-548 it fills the top 25-40 %
   of the frame (rgb about 81,67,84) with only the thin cable line across it. It looks unfinished and murky. *Cause:* the back wall or ceiling
   behind the stands in sets_eye.ts, with no haze, gradient or detail. *Fix:* replace it with a soft violet haze gradient plus faint "night
   sky" twinkles or banners, or tilt C4hero down so the crowd fills the frame.

10. **The watermark corner is busy on many frames** (the brief bans a rail, a slate, stands or an HQ poster in the area x < 560, y 200-290):
    - 36-47: the curtain rail crosses it at y about 250.
    - 102-199: the slate's top-left corner sits in it at about (150-560, 230-290).
    - 229: hair spikes and the rail sit under the watermark.
    - 242-262: busy orange iris fibres sit behind it.
    - 268-562: the stadium stands' tiers and edge sit behind it.
    - 564-568: the HQ box and arch sit behind it.

    *Fix:* drop the slate's top by about 80 px (ov_prompt.tsx) or shift it right. Keep the rail out of the C1hands push (sets_home.ts rail
    height, or the camera). Darken or soften the stands and gate where they fall in that region (sets_eye.ts), or frame the shots so it lands
    on plain wall.

11. **440-480: the body heat doesn't read.** All that shows are thin orange squiggles at the far-left edge and a blush on the hero. There is no
    visible heat source, so at phone size the cause of the flip is missing. *Cause:* the heat fx in fx.ts (eyeAt.heat) at the frame edge.
    *Fix:* show warm heat shimmer rising around the hero and the floor under him glowing warm, with "heat" waves centred on him, growing
    447-464.

12. **533-546: POP is weak for a key word.** The "POP!" burst is small (about 6 % of the height), sits off to the side over the crowd and
    covers a rod's head. There is no distinct spark object, only a soft glow that washes out the neighbours. *Cause:* the POP card and spark
    glow in fx.ts / fx_pop.ts. *Fix:* put a bright spark ball in the hero's mitt, make the burst at least 10 % of the height next to the mitt
    (clear of faces), add a short squash on the hero, and keep the glow off the neighbours' faces.

13. **Captions over hands or faces:** 46-47 "eyes..." over BEAN's chin and lower lip; 86-111 "Try" / "it." over his hanging screen-right
    hand; 120-128 "Close" against the screen-right hand; 550-556 "Pop!" over the face of the rod right in front of the lens. *Cause:* CAP_Y
    (Eigengrau.tsx) at those ranges. *Fix:* raise or lower CAP_Y within the allowed gaps (38-48, 76-86, 549-558), or move the hands or reframe.

14. **576-580: the ride camera grazes the HQ floor's front lip.** The bottom 15 % of the frame shows the floor edge with a dark void under it
    and the cyan cable. This is a near-plane / camera-at-geometry look. *Cause:* RIDE4b in story.ts arrives at floor height. *Fix:* raise
    the path by about 0.3 m as it enters, or extend the HQ floor or front wall below the frame.

15. **252-548: the hero doesn't look like one of the light catchers.** He is a plain blue capsule with no belly patch, no pom beanie and a tiny
    mitt, among lilac penguin-shaped catchers with big orange mitts. It reads as a different species, not "one of them flipped". *Cause:* the
    hero card in cast.ts / cast_hmini against the crowd art in body_egcrowd.ts drawCatcher. *Fix:* draw the hero with the drawCatcher design
    (the same body, beanie and big mitt), set apart by a hero tint, a slightly bigger scale or a number on the beanie.

## C

16. **158-196: the hourglass hugs the left edge,** about 28 px from the edge at 1440, over the window's light strip. Move it about 60 px right,
    closer to his head (fx.ts hourglass).
17. **203-204: the GREY swatch flies in over the BLACK chip.** The two labels show stacked, "GREY / BLACK", and the swatch covers the fan sign.
    Bring it in from the right or from below the BLACK chip (props.ts standAt / the stamp path).
18. **234-470: the optic cable reads as a scratch.** Its vertical rise is a thin black line with cyan that cuts through the pupil view
    (234-262) and the hero background. Make it thicker with a softer glow, or keep the rise out of these cameras (CABLE_PATH, body.ts).
19. **48-86: the top lid lashes only cover the right half.** The left half shows a bare lid line, probably to keep the watermark corner clear,
    but it looks unfinished. Add short, sparse lashes on the left below y 290 (sets_lids.ts).
20. **0 (and the loop): props cropped at the edges.** The black tee and stand are cut by the right edge and the mobile is cut at the top
    right. A gold slit streak on the floor runs through the caption area. Nudge C1hook or move the stand about 0.1 m left; soften the floor
    streak (sets_home / lightfx).
21. **455-517: the thermometer is huge and covers the neighbour rod's mitt and arm.** Scale it down about 20 % or move it 0.1 m right
    (body.ts thermoAt).
22. **584-600: the siren is cut off at the left edge** (known risk). Move SIREN_L about 0.2 m right or widen C4hq.
23. **576-588: the monitor screen is a pure black quad.** Given the thesis ("never see true black"), a very dark eigengrau grey with a faint
    grain would land the idea better and avoids a black quad (body_eghq.ts monitor).
24. **199: a stray speck near the left edge** (at x 28, y 410 @0.4), probably an hourglass exit particle. Cull it (fx.ts).
25. **86: BEAN is slightly left of centre** (head centre at about 43 % of the width) and the 87 "cock" hand is a limp open claw at the hip.
    Centre C3try about 0.05 m and give the cock frame a tighter fist.
