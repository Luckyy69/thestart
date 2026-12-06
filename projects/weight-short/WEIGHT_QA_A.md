# WeightShort QA A: frames 0-510 (report only)

What I checked: 166 stills from the main source at scale 0.4. Every 8 frames, plus every 1-2 frames in all the dense windows, plus 10-22, 146 and 153. Coordinates are given at the 432x768 still size. Ranked by severity, with A first.

## A

1. **10-17, the arm glitch after "YOU"** (on "lighter"). While the point retracts, his right upper arm turns into a red-orange capsule with a skin-coloured oval in it, which looks like a red balloon. The fist floats under it. At 17/18 the whole arm snaps to the hang-down pose.
   - Cause: `cast_nb.ts` drawArms, the `A0.hand === "you"` branch, colours the sleeve with `TEE` and `STRIPE` (the gym tee) instead of `PJ`. `cast.ts:120` keeps `hand: "you"` until `Bd.you < 0.02` and then switches to `nArm`, which is a hard swap.
   - Fix: use `PJ` / `PJ_PIPE` when `s.pj`. Move from the "you" drawing to the normal arm with an alpha cross-fade of at least 8 frames, for example both drawn with `alpha(you)` over 10-18, or keep "you" only for `you > 0.5` and blend.
2. **148-152, 69.5 lands 4 frames early.** The countdown goes 136 69.9, 139 69.8, 142 69.7, 145 69.6, 148 69.5. The landing flash, the "sleepy" ramp and the audio "BOING-dink" (cue sheet) are all on 152, and the brief says "69.5 only from 152", so the hero number isn't synced to its hit.
   - Cause: `story.ts:260` scaleAt, `k = floor((f-136)/3)+1` puts the 5th tick on 148.
   - Fix: `k = f < 140 ? 0 : min(5, floor((f-140)/3)+1)`, which gives ticks at 140/143/146/149/152. Or make the ticks 4 frames apart from 136.
3. **166-170, the runner crosses the display face just after "Gone."** At 168 the "-0.5" chip and its dust puffs and speed lines sit right on the "69.5" digits and the "kg", wiping the hero read. It is also off-frame by about 171, so the dash is readable for only about 4 frames, although the spec says "gone by 186".
   - Cause: `story.ts:437` RUN_PATH. Leg 1 drops from the display top to `[DISPLAY_L.x+0.35, 0.35, z+0.2]`, which is in front of the display. The dust is in `fx.ts` (runner dust), and `run` covers the whole path to x 3.2 in 20 frames.
   - Fix: hop off the top-right corner and drop beside or behind the column, keeping z behind the display face, with no dust over the panel. End the path near the frame edge (about x 0.3-0.5) so the 20-frame run stays on screen, and exit the frame at about 184.
4. **392-464, "adds up" happens off screen.** C6night has the jar at the left frame edge (400: jar at x 0-115, half its rim cropped). The ladder and the whole 3.2x conga stream are out of frame for the entire time-lapse, so only the fill reads.
   - Cause: `story.ts:541` C6night `Bd(0.64, …)` aims too far right, at the clock and nightstand.
   - Fix: move the camera and target x to about 0.25-0.35 (keep the clock if possible) or widen the fov. The jar, the ladder and the drape should all be inside the frame from 392 to 464.
5. **190-212, the flashlight search doesn't read** ("Where did it go?"). BEAN squats facing the lens, and the flashlight points at the rug in front of him. There is no beam cone, no lifted duvet hem and no peering under the bed. At phone size it reads as "squatting with a red stick". There is also no dawn light source.
   - Cause: `cast.ts` (search/peek pose) and `cast_nb` torch, plus the missing beam in `fx.ts` / `lightfx_place.ts`.
   - Fix: stage him side-on, bent to the bed's foot, one hand lifting the hem. Add a bright additive cone that sweeps under the bed (sweep), kept low and off his face.

## B

6. **119-125, no number on the match cut** (known). The display goes dark at 119, shows a faint ghost "70.0" at 122, and is full only at 126. The match cut is meant to say "same scale, next morning", but the cut frame shows a blank panel.
   - Cause: `story.ts:260`, `lit = ramp(121, 5)`.
   - Fix: keep it lit with 70.0 from 119, maybe with a brief re-wake flicker no lower than 0.6.
7. **259-281, the "0.5 kg" tag** (known). It slides in from the bottom edge with only its top showing (266). From 270 to 280 it is cropped at the right edge ("kg" touches the edge). It is also bigger than BEAN's head and dominates the conga frame.
   - Cause: `body_bed.ts` around line 121 (the tag on the jar neck) together with the C4mouth to C5conga glide.
   - Fix: fade or flip the tag in only once the camera lands (281 or later). Scale it about 0.7x and anchor it toward screen-centre, off the frame edge.
8. **284-392, the droplets are too small.** Each water drop is about 25-30 px of 768, roughly 3.5-4 %, against a spec of at least 5 %. Their faces don't read at phone size, and the sweat drops (356-372) are even smaller.
   - Cause: `cast.ts:331` `DROP_H = 0.15` with the C5conga distance.
   - Fix: `DROP_H` about 0.2, or bring C5conga about 0.3 m closer.
9. **119-235, the dawn look matches night.** The room is the same exposure and grey wall as 118. There is no blue gloom and no warm sliver in the curtain gap (192-234: the gap is a grey seam), so the light change at the cut has no visible cause.
   - Cause: `looks.ts` dawn, and the sliver in `lightfx_place.ts` BedFx.
   - Fix: darker, bluer ambient, plus a bright warm vertical sliver from the gap that crosses the floor or rug in frame.
10. **464-486, THE TURN light is weak.** No golden shafts reach toward the camera and there is almost no haze. The walls warm only a little, and BEAN, the floor and the bed look much as they did at 464. Faint bright patches are already on the mattress at 464-466, before the curtains move, so the effect comes before its cause.
   - Cause: `lightfx_place.ts` BedFx shafts (not driven by `curtainOpen`), and `looks.ts` morning.
   - Fix: gate the shafts' opacity on `curtainOpen`. Make the shafts the brightest thing by 486: long golden bars across the bed, down onto the floor, toward the lens. Add warm haze while keeping the guard round BEAN.
11. **464-469, the hands aren't on the curtains.** At 464-466 his hands are clasped at his chest. At 468 the curtains are already parting while his arms are crossed over his chest, and the hands reach the edges only at 470. Cause and effect come apart.
   - Cause: `cast.ts` turn pose (grab is not riding `props.curtainEdge`).
   - Fix: from 464, put the hands on `curtainEdge(id, t, ±1)`, meeting just behind his shoulders, and fling from there.
12. **36-52, the thumb at the bed is hidden.** The hand making the gesture is behind the display panel (40, 48: only the knuckles peek over at x about 195), so the gag is lost.
   - Cause: `cast_nb.ts` POSES.thumb `L` target, or DISPLAY_L in C1hook.
   - Fix: raise the thumb above the panel, near the shoulder, at about y 300 or higher. Or slide the dark panel right in shot 1.
13. **235-270, the sleeping close-up reads as broken.** The face features are rotated 90°, but a pyjama collar or neck sits below the head as if the body were upright. A flat pale-blue box (the pillow) fills the bottom 35 % of the frame, and a cut patchwork slab plus a grey board sit at the left. It looks like a placeholder.
   - Cause: `cast_nb.ts` nbBed (neck placement), `props_bed.ts` pillow geometry, and the C4mouth framing.
   - Fix: put the neck on the chin side (screen-left, under the duvet), give the pillow soft rounded shading, and tilt the camera so the pillow takes 20 % of the frame or less.
14. **437-448, the "DING!" burst covers BEAN's chin and mouth** (440).
   - Cause: `fx.ts:154`, an offset of `lp + [250, -200]` from the jar line lands on his face in C6night.
   - Fix: put it above or beside the jar (screen-left or up), clear of `headAt`.
15. **0-8, the "YOU" point.** Impact speed lines are drawn across his chin and cheek (black dashes inside the face outline), and the fist covers the lower-left of his chin (the chin part is known).
   - Cause: `cast_nb.ts` pointAtYou burst lines.
   - Fix: draw the lines only outside the face circle, and drop the fist target about 30 units.

## C

16. **271, the caption jumps.** On the seamless boundary, "mouth." jumps from y .20 to y .12 mid-glide (the word doesn't change until "Every" at about 274). Cause: `Weight.tsx` CAP_Y. Fix: interpolate y over 268-276, or start the .12 range at the next word.
17. **490-503, the tummy push crops his head.** His eyes are on the top edge at 495-499, which cuts his sly look during the pat. Cause: C7tummy is too tight too early. Fix: hold the head in frame until about 497, then push.
18. **176-186, the display's digits are cut off** during the glide wider: hidden by BEAN at 178 ("9.5") and cropped at the left edge at 184 ("69"), while "Gone." is still captioned. Fix: route C2scale to C3search so the panel stays clear.
19. **95, the caption lags a frame.** It still reads "yourself" on the landing frame, and "tonight..." starts at 96. Fix: snap "tonight" to 95, the same CAP_WORDS treatment as the cut words.
20. **256-264, 416, 456, the breath puff sits on his face.** It is drawn over his cheek and mouth instead of leaving to the side. Cause: `fx.ts` breath puff origin and direction. Fix: start it at `mouthAt` plus a sideways offset of about 0.06 m toward screen-left.
21. **416-462, a smear in the window.** A flat dark-blue horizontal streak sits in the left window pane (y about 265) and stays after the lapse ends at 440. Cause: the moon trail or cloud card in `sets_bed.ts`. Fix: fade it out with `lapse`, or soften it.
22. **464-490, the display panel at the frame edge.** A white sliver of it is cropped at the left edge (x 0-30, y 375-480) and distracts. Fix: hide the display group in shot 7, or reframe.
23. **271-392, the caption sits on the curtain rail.** At y .12 it lands on the curtain-rail line and close to the watermark row (caption y 80-105, watermark y 62-84; no horizontal overlap). Fix: about .135, or move the rail.
24. **503-509, the blob seems to drool.** It has a white teardrop at its left mouth corner, which reads as drool next to the family-friendly blob. Fix: remove it or turn it into a cheek sparkle (cast blob, lab).

Clean: watermark corner clear in 0-510; captions never on BEAN's face; the 75/76 and 391/392 seams continuous; the iris rim is rich (pyjama hem, stars, button) and grows at about 5 % of the frame height per frame, under the 12 % limit; no black or empty quads; the display digits are about 9 % of frame height in C2scale (70.0 lands on 95).
