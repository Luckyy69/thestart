# BRAINFUEL QA: "Brainfuel" (BrainfuelShort), frames 0-786: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BrainfuelShort (main entry, src/videos/brainfuel) with the
hook, captions and watermark ON. I waited for out/chunks_hotel/status before rendering anything.

What I checked:
- **About 175 frames at scale 0.4.** That is every ~10th frame, every key-word frame, every cut ±2 (341/342/343, 543/544/545, 350-353),
  and the loop (785, 786, 0, 1).
- **About 45 frames at scale 1**, zoom-cropped:
  - BEAN: the bite 0/4, the lowering 74/80, the plate + tap + phone 286-320, the swipes 546-564, FOLLOW 692-700, the poof 745-750
  - Brainy: the grab 102-108, the tag 223, the dial palm 352-390, the shrug 412/418, the rest arm 450/500, the juice sips 640/700/710
- **The tiles were made with PIL.** My stills, my scripts and my one bundle (remotion-webpack-bundle-4fcDKw) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 5 A, 11 B, 10 C.**

## Passes
- **THE LOOP 786 -> 0 is seamless.**
  - The mean luma difference below the hook band is 0.58/255. For comparison, 0->1 is 0.70 and 785->786 is 0.65.
  - The sun disc, MON, the sandwich at the mouth and Brainy leaning in all match.
- **The cuts are clean.**
  - 342 is under full lilac cover (336-346; diff 0.8). The iris opens at 346-351.
  - 544 is a hard cut (diff 80, then 0.5).
  - There are no full-black frames. The darkest is 440 (luma 73).
- **The hook** is fully on at frame 0 and fades 62-75. No face sits under it. Captions start at 50.
- **SOFA RULES mostly pass.**
  - BEAN sits upright with the cushion + blanket and long sleeves.
  - The sandwich is at mouth / chest height and the phone is at chest height in both mittens.
  - The tap and FOLLOW grip are at chest height or above.
  - There are no thumbs or fingers: mittens only.
- **Other safety checks pass.**
  - There are no cables or wires. The battery is a floating icon.
  - There is no tongue: open mouths are plum.
  - Brainy is a round lilac-grey blob with lazy squiggles, never pink or anatomical.
  - There are no hard light shafts and no brands or logos (the phone has generic tiles).
- **Spelling is correct everywhere.** "$$$$" is about 6.2 %. "2%", "20%", "+1%", "NEVER UNPLUGS" and FOLLOW are large and settled.
- **The 4-rule script shape passes** (strange fact -> "Now the weird part" -> twist -> charger -> follow). **The meme shows only at the
  peak** (597-692).
- **The watermark corner** is clear in every frame I checked.

## A: must fix

**A1. 342-357 and 392-543 (the whole control room except the palm): Brainy's RIGHT arm is an UPRIGHT lilac tube with a round knob end,
standing on the dial in front of its belly. This is the banned silhouette.**
- *What:*
  - At scale 1 (352, 450, 500), the mitten sits on the dial and the sleeve rises straight up to a rounded cap.
  - That cap is the shoulder end, and it is detached from the body.
  - It also shows during the palm (358-391), less badly.
- *Cause:* cast_en_brainy.ts:237-238 + :325.
  - The whole right arm, shoulder included, is drawn on the NEARER card `KR` (pushed about 0.8 m toward the lens).
  - Its shoulder therefore projects away from the body.
  - stubArm's round lineCap (:64) turns that free end into a knob.
  - The rest target `[-0.44, 0.22]` (:215) puts the mitten on the dial even when it is not palming.
- *Fix:*
  - Draw only the MITTEN on `KR`, and only while `palm > 0`. Keep the sleeve on the body card. Or project the shoulder from K into KR space.
  - Rest the right mitten on the console top beside the dial, not on it, at about `[-0.5, 0.3]` with aR 1.4.
  - Re-check 352, 450 and 500.

**A2. 406-426 (THE SHRUG) and 216-262 (the tag hold): Brainy's arm is a long horizontal lilac tube with a cream ring near a round knob
tip.**
- *What:*
  - At scale 1 (412, 418), only ONE arm shows, pointing screen-left. The other is hidden behind the ENERGY meter.
  - The shrug therefore reads as a ringed tube "pointing", not a palms-up shrug.
  - On the tag (223) it is the same tube-and-ring with the mitten.
- *Cause:*
  - cast_en_brainy.ts:231: the shrug targets `[±0.74, 0.54]`, 0.42 m from the shoulder: a straight, stretched tube.
  - :68-71: the cream cuff ring is drawn at 78 % of the length, so it lands right behind the knob.
  - :279: the tag target `[0.7, 0.56]`.
- *Fix:*
  - Make the shrug a SHORT bent arm: target about `[±0.6, 0.62]` with bend 1.0, and draw the mitten as a flat palm-up ellipse (aR/aL ±1.4).
  - Drop the cuff ring, or put it at 0.35 near the shoulder.
  - Both palms must be visible, which needs A3's meter move.

**A3. 342-543 (every control-room frame): the ENERGY meter + the dark navy readout slab cover Brainy's right eye, cheek and mouth
corner.**
- *What:*
  - This is the reported "dark navy slab under Brainy's face ~370-410", and it is real.
  - The slab is in every frame: C2room 350-418 and C2wide 440-543.
  - Brainy's face is half-cropped for the whole shot.
- *Cause:* story.ts:419. `METER_C [0.45, CONSOLE_TOP+0.48, -0.55]` (R 0.3) sits between the lens and Brainy (BRAINY_SEAT x 0, z -1). The
  readout (body.ts readoutAt) hangs under the meter's face, at Brainy's mouth height.
- *Fix:*
  - Move the meter to x about 0.8 (screen-right of Brainy's body edge), or lower it to `CONSOLE_TOP + 0.3` with its readout beside it.
  - Re-frame C2room / C2wide so the meter sits clear of `headScr("brainy")` with a margin of at least 0.2 r.

**A4. 745-750 (the FOLLOW exit): the sign detaches, and a bare pole floats.**
- *What:*
  - At 745-747, the cloud covers only the middle of the board: "FO" and "W" stick out.
  - The pole hangs below the cloud while BEAN's fist has already left it. At 747 the pole's foot is above an empty raised fist.
  - At 748 the cloud is semi-transparent, so its ink circles show through. At 749-751 the puffs read as hollow rings.
- *Cause:*
  - cast_en_bean.ts:270 + :276-277. `gripPalm` is frozen before the arm blends to the tap (`toTap` 748-753), so the sign stays put while
    the hand leaves.
  - :469 + :477 (`o = c` when pf > 0): the poof shrinks the sign about the BOARD centre, so the pole leaves the grip.
  - fx.ts:140-147: the cloud R is about 0.24 m against a 0.8 m board, and `globalAlpha = ck` from poof 0.3.
- *Fix:*
  - Start `toTap` at 753.
  - Scale the sign about the GRIP during the poof (`o = grip`), and zero it by poof 0.3.
  - Make the cloud at least FOLLOW_W × 0.65 in radius, fully opaque until the sign is 0, and burst it into filled puffs after.

**A5. 284-320 (THE TURN): rule 3's visible cause is out of frame.**
- *What:*
  - In C1turn only a sliver of the window shows behind the curtain at the right edge (zoom 286-312), and no sun disc is visible while it
    "sinks".
  - The lamp shade is half cut by the left edge and does not visibly switch on at 314. The change reads only as a warmer wall wash.
  - The phone's blue face-glow is not readable.
- *Cause:* story.ts:922. C1turn targets x -0.62 at fov 55, while the window is at x 0.75 (WINDOW_C story.ts:371, not the brief's 0.45).
- *Fix:*
  - Widen or re-aim C1turn (target x about -0.25, fov about 60), or move WINDOW_C x to 0.45, so the window + sun disc + the whole lamp
    shade + the puck are all in one still frame.
  - Give the shade an emissive inner face that pops on at 314.
  - Re-check 286, 300, 312, 314 and 318.

## B: should fix

**B1. 0-8 and 776-786 (the scroll-stopper): Brainy's face is hidden behind the sandwich.**
- *What:* Only one eye peeks over the bread (zoom 0). At phone size it reads as a one-eyed lilac blob, not "Brainy biting".
- *Cause:* cast_en_brainy.ts:247-249 slides it down behind the bread. Brainy's card is behind BEAN's HANDS layer (`HAND_DZ`).
- *Fix:* Bite from ABOVE: mouth on the top crust, both eyes clear above it. Or draw Brainy nearer than the hands layer during `lean`.

**B2. 20-56: the BODY gauge card (about 37 % of the frame tall) covers Brainy's face, so Brainy's second chomp on "two" 27 is hidden.**
- *Cause:* story.ts:390 (`GAUGE_SCR [0.78, 0.66]`) + the card size in ov_labels.tsx:93.
- *Fix:* Make a compact card about 300 px tall, placed lower right (about `[0.82, 0.8]`), clear of `headScr("brainy")`.

**B3. FX over faces.**
- *What:*
  - 3-13: the crunch crumbs fly up across Brainy's eyes (zoom 4).
  - 220-232: the ka-ching ticks cross BEAN's eye and Brainy's mouth (zoom 223).
- *Cause:* fx.ts:89 (crumb arc -1.1π..0.1π, upward) and fx.ts:104 (a full 2π tick ring with r 190 on a 0.6 m card).
- *Fix:* Point the crumbs down (0.1π..0.9π). Limit the ticks to the tag's outer side (-0.7π..0.2π) or shrink r to 120.

**B4. 99-106 (the GRAB on "eats"): Brainy and the grabbed slice are behind the pie plate.**
- *What:* The slice is invisible until 107. "20%" (100-106) sits over Brainy's face (zoom 102/104).
- *Cause:* The pie (PIE_C z -0.32) is nearer than Brainy's card. PCT_SCR is `[0.84, 0.47]` (story.ts:391).
- *Fix:* Put Brainy's card in front of the pie during `pre` / `grab`, or push the pie back (z -0.6). Move PCT_SCR to about y 0.36.

**B5. 296-330 and 686-760 (BEAN's REST mitten on the cushion): it reads as a POINTING FINGER with an upright cream stub.**
- *What:* The mitten is long and points sideways. The cuff is a separate vertical white bar beside it (zoom 306, 720). There is no point in
  the brief.
- *Cause:* cast_en_bean.ts:186. The rest is `a = ±1.25` with `flat 1` (a long paddle). sleeve() :393-395 draws the cuff along the forearm,
  which is 90° off the mitten.
- *Fix:* Set the rest angle to the forearm direction with flat 0 (a plump round mitten), and draw the cuff along the same axis.

**B6. 597-692 (THE MEME): THE SCROLL FREEZE does not read at phone size.**
- *What:*
  - C3meme is a medium-wide shot with the knees in frame, and BEAN's face is about 13 % of the width.
  - Brainy sits directly behind his head: its face is cut by his ear 600-745.
  - The juice box and battery are tiny.
  - "The turn to the lens" is invisible, because he already faces the lens while scrolling.
- *Cause:* story.ts:929 (C3meme) and story.ts:378 (`BRAINY_BACK_PERCH x -0.24`, the same x as his head). cast_en_bean.ts:148 only moves
  the eyes.
- *Fix:*
  - Make C3meme a real chest-up framing (z about 1.7, fov 40).
  - Move the perch to x about +0.1 (screen-right of his head).
  - Scroll with the head tipped down + yawed 3/4 toward the phone, so the turn to the lens is a real move.

**B7. 342-543: a brass band crosses the middle of the "THINK" letters.**
- *Cause:* props.ts:168. The front band at y 0.45 is in front of the plate (plate z +0.0135, band +0.022).
- *Fix:* Cut the band behind the plate (move it to y 0.2), or put the plate at z +0.04.

**B8. The label sizes.**
- *What:*
  - "ON" is about 5.2 % at 494-516 (C2wide).
  - "MAX" is about 2 % on "hard" 383. The brief wants "THINK" + "MAX" ≥ 6 %.
  - The readout is borderline (about 5.9 %).
- *Cause:*
  - story.ts:937 (C2wide is wide, with the top ~30 % empty ceiling).
  - body.ts:188 (`h*0.7`).
  - body.ts:151 (the "MAX" tab).
- *Fix:*
  - Tighten C2wide (z about 3.0, look y 1.9).
  - Fit "ON" at `h*0.85`.
  - Make "MAX" a tab of at least 0.12 m, or add a "MAX" pop chip on 383.

**B9. The blink in-betweens read as a glare or a smug half-lid.**
- *Frames:* BEAN 140-142 (horror) and 588-590 (angry squint at the hop). Brainy 372-374 (heavy sly lids).
- *Cause:* story.ts:457 `lidEnv` (2 frames closing, 2 opening) through the half-lid range.
- *Fix:* Snap the blinks: open -> shut -> open in 1+1+1 frames.

**B10. 686-697: a translucent pink/blue blob floats on BEAN's chest.**
- *What:* The phone's glow sits at the midpoint of his two hands, which are now apart (zoom 692/694).
- *Cause:* lightfx_place.ts:109-111.
- *Fix:* Anchor the glow on the phone centre (cast phone.c / handAt R while `toGrip`), and fade `scr` from 686.

**B11. 546-602 ("scroll"): the swipes are barely visible.**
- *What:* Each swipe is 4 frames and 0.095 m long, under a mitten that covers the screen. The tiles shift about 2 px at 0.4.
- *Cause:* cast_en_bean.ts:253-255 and drawPhone :455.
- *Fix:*
  - Make each swipe 6 frames with a 0.14 m travel.
  - Hold the phone tilted toward the lens with the free mitten clear of the screen.
  - Scroll the tiles by h × 0.3 per swipe.

## C: polish
- **C1.** 345-356: the caption "part." hangs across cut 342 (the console warns `CAP_ISSUES part.@331`). See Brainfuel.tsx:130.
- **C2.** The calendar day in C1pie is about 5 % (under 6 %). Enlarge the day text or the calendar (CAL_W 0.6 -> 0.75).
- **C3.** 698-745: the FOLLOW board's left rim is flush with the frame edge (0 px margin). Shift FOLLOW_C x to -0.9.
- **C4.** 400-418: the "+1%" chip overlaps the THINK plate's right rim. Shift PLUS_SCR x to 0.8.
- **C5.** 217-262: Brainy's mitten covers the first "$". Present the tag from its lower edge.
- **C6.** 90-296: BEAN's screen-left elbow droops to hip height (a long red loop beside the cushion). Use pole PR y 0.6 (cast_en_bean.ts:184).
- **C7.** 636-680: the juice box stays at Brainy's bib, and the straw barely reaches its mouth (cast_en_brainy.ts:288, y 0.2-0.27). Raise
  it to about 0.4.
- **C8.** 599-690: the battery icon is about 5 % wide, which is small for the "phone charger" beat. Use a 0.42 m card (fx.ts:126).
- **C9.** 420-544: C2wide's top ~30 % is empty dark ceiling, and Brainy is small (part of B8).
- **C10.** 749-751: the poof puffs read as hollow rings, because the white fill is too light against the cream wall. Add a soft lilac
  shade (see A4).
