I rendered 143 stills across frames 0–600: every 2 frames for 0–40, every 1–2 frames for 130–160, every 2 frames through all three ride windows (334–358, 450–478, 584–600), and about every 8 frames elsewhere. I also re-rendered 13, 37, 111, 113, 153, 253, 589 and 591 to check suspected pops. I did not edit any code, and the stills are deleted (`/home/user/lookmatch/dzqaA` is removed).

I found nothing black or empty, no holes in the sets, no camera inside geometry and no lighting strobe. The portal 0 match (130–152) is clean. Findings, most severe first (all paths are under `src/videos/dizzy/`):

1. **The ear guy's phone cord runs across his face (frames 524–600, clearest at 556–584).** The curly black cord goes from the base over his eye and mouth and ends at his forehead. The red handset is beside his head, so it reads as a cord in his mouth.
   - Cause: `body_amp.ts:133` aims the cord at `handAt(…,"earguy")`, and `cast.ts:80` places that point at the handset centre, 0.04 in front of his card.
   - Fix: end the cord at the handset's lower end, just behind the card, so it runs down the side of his head and body.

2. **You never see the fluid slosh or keep swirling (264–339 and 476–516).** The ampulla framing leaves loop A out, so "the fluid sloshes" and "the fluid keeps swirling" are shown only by the jelly leaning and some dust specks. The splash effects ride loop A, which is off frame.
   - Fix: re-frame the ampulla camera (`story.ts` C2amp) to include loop A's lower curve, or add streaks and bubbles rushing through the bulb in the direction of the flow.

3. **Things cover the watermark (top-left):**
   - "SCREECH!" at 38–48 (`fx.ts:60`; it also drifts left between 37 and 38).
   - "ta-da!" at 72–88 (`fx.ts:67`).
   - The "SPIN!" ring at 254–280 (`fx.ts:84`).
   - The "BALANCE DEPT." sign at 168–200, 344 and 598 (`sets_ear.ts`).
   - The "EYES DEPT." sign at 350 and 456 (`sets_hq.ts`).
   - Fix: push the room effects right or down, place "SPIN!" about 0.3 m further right, and move or shrink the signs.

4. **Hair tufts are cut off by a straight vertical edge (522–600).** It shows on the ear guy and the blue hair guy in the close-ups. When the tufts bend, they spill past the edge of their drawing canvas. Fix: widen the canvas or the pad in `cast_ear.ts`.

5. **Captions cover faces:**
   - 152–160: "ear" and "has" sit on the hair guys' heads.
   - 168–200: the caption sits on the hair guys inside the window in the wide shot.
   - Fix: in `Dizzy.tsx` CAP_Y, set about 0.9 for 152–212, or 0.3 for the wide shot.

6. **Captions jump position in the middle of a phrase.** Between 111 and 112, "ears" jumps from the bottom to the top. Between 151 and 152, "Each" jumps from the top to the bottom. Cause: the CAP_Y boundaries at 112 and 152 land inside words. Fix: move each switch into a pause between words (before 104, and around 141–144), or ease the y position.

7. **The grain of rice is a blank white oval (176–192).** It is huge, has no outline and covers the COCHLEA sign. Cause: `fx_dz.ts:108` (`dRice`) and the size and position in `fx.ts:79`. Fix: draw a small inked grain with a shadow, and move it away from the sign.

8. **The "3" loop tag never shows (168–192); only 1 and 2 are visible.** Cause: `fx.ts:74` places tag 3 at `loopAt(2,0)`, which is probably behind loop C or the "BALANCE DEPT." sign. Fix: place it at the front of loop C, with a positive z offset, below the sign.

9. **The rides pass a big, flat, murky floor slab (348–350 and 456–460).** It is the BRAIN HQ floor's front edge plus empty space, a dark purple-maroon band filling 30–45% of the frame. Fix: dress it in `sets_hq.ts` (trim, pipes, a "BRAIN HQ ↑" sign) and lift its value, or route the ride past it faster.

10. **The eye guy is cut in half by the right edge, and his eyeball covers the lower half of the SPIN-O-METER (352–450).** Cause: `EYEGUY_L` x 1.16 with the HQ camera C2hq at x 0.22. Fix: move him to about x 0.95, slightly forward, or shift the camera about +0.2 in x.

11. **"WE'RE TURNING!" covers the whirling EYES screen (380–404), which is the payoff of that line.** It also touches the operator's hair. Cause: `fx.ts:95`. Fix: move it left or down over the EAR CAM area, or shrink it.

12. **The HQ "SCREECH!" lands on the "EYES DEPT." sign (436–444), so text sits on text.** Cause: `fx.ts:99` uses `EYES_L` y + 0.82. Fix: put it on the screen's top-right corner instead.

13. **BEAN's hands vanish behind the near chair seat, and the armrest posts cut across his forearms (56–112).** The blurry red seat fills the bottom 15% of the frame. Cause: C1mid with the chair props. Fix: tilt the camera up a little, or pose his hands on his knees above the seat.

14. **BEAN's raised arms are cropped by the frame (72–96).** Fix: pull C1mid back (z about 1.7 or fov about 52) while he is smug.

15. **The spin's back-3/4 and side head drawing reads as a brown disc pasted over his face (0, 16, 22, 28, 30, …).** One eye and the nose peek out at the edge. Fix: draw a hair shape that follows the head outline in the `cast_bean.ts` spin views.

16. **The hair guys' heads go dark in the bend and dizzy poses (288–600).** The heads are much darker than the bodies, and the spiral eyes barely read at phone size. Fix: check the card tilt and shading in `cast_ear.ts`, or add a face fill light.

17. **The SPIN-O-METER needle blur is a dense fan of lines (396–450, worst at 433 and 444).** It looks like a hatched pie slice, not a needle. Fix: use 2–3 fading ghost copies in `props_hq.ts`.

18. **A stray blue blob sits at the left edge (334–336).** It looks like a floating blue paw: a slosh splash from `fx.ts:89` (`dSplash` on `loopAt(0,s)`) peeking into frame. Fix: drop the splashes when they are off-frame or before the ride, or end them at 330.

19. **The ear x-ray circle opens with a hard straight cut (104–111).** It is a half or wedge disc that reads as clipping rather than an iris opening. Fix: animate a circular iris or a scale-up in `dXray` (`fx_dz.ts`) / `fx.ts:51`.

20. **Big out-of-focus specks sit on the ear guy's face (556–572).** They are the dust motes nearest the camera in the close-up. Fix: drop motes within about 0.4 m of the camera, or keep them out of the face zone.

21. **On the ride up, the camera grazes the ampulla window rim (588–592).** At 592 the rim fills half the frame, so there is a near-plane clipping risk on the in-between frames. Fix: start RIDE2c with more clearance in x and z (`story.ts`).

22. **The tally counter starts at "03" and snaps in from tiny (13→14).** The brief says "...8, 9, 10!". Fix: start the envelope at 16 with the count starting around 7 (`fx.ts:55`).

23. **The top fifth of BRAIN HQ is a flat pink ceiling with a bright seam band across it (356–450).** It looks unfinished. Fix: tilt C2hq down slightly, or dress the ceiling (beams, cables) in `sets_hq.ts`.

24. **The ear guy's phone on its stool sits in front of him and hides his lower body (141–516).** Fix: move it about 0.15 m to the side (`EARPHONE_L` x).

25. **The room "SCREECH!" letters show a doubled ghost (36–48).** With its overlap of the watermark (item 3), it looks messy. Fix: tighten the alternation offset in `fxShake`.