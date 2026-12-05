# NOSTRIL ("Nose Shifts"): QA B, frames 470-974

Reviewer B, report only (no code edited). I rendered stills from the main source (`src/videos/nostril`) at scale 0.4. I sampled about every 8 frames, and every 1-2 frames in the requested hot zones: 470-482, 483-500, 503-525, 530-604, 604-660, 657-750, 756-848, 856-974. That is 155 stills. They have been deleted.
Pixel positions are given at 1080x1920 unless marked "@0.4". Text sizes are measured as **letter cap height / frame height**.

**Passes:**
- Cut-frame captions are correct: 477 "Now", 604 "And", 656 "the", 747 "So". The previous word never shows on a cut.
- The meme ends cleanly at 476 and does not appear after 477.
- The seam at 520/521 is invisible.
- The iris grows at ≤ ~6 % of the frame height per frame in radius, and its rim is rich (not flat).
- Tilted-room text is upright.
- The watermark corner is clear throughout.
- The FOLLOW badge is generic and stays clear of the watermark.
- The point UP lands on the badge (886+).
- The ending is clean: no pops after 890.

---

## A: must fix

**A1. 604-622: BEAN STANDS in front of the bed instead of sitting on its edge** (known risk, confirmed)
- **Problem:** In C9bed he is a full standing figure. His soles are on the rug, his hips are at standing height and his knees are straight. The bed is behind him, and the mattress top sits at his hip. The flop at 618-632 then reads as a standing man tipping over backwards.
- **Cause:** `story.ts` `SIT_L = (0.15, 0, -0.95)` is *in front of* the mattress front edge (BED_C z -1.6 + BED_D/2 = -1.1). `cast.ts` `beanRig` id 9 places the card's soles there, so `BED_HIP` (722 u) lands at standing hip height. The foreshortened thigh ellipses in `cast_nb.ts` `nbBed` (k < 0.5) are too small to read as seated.
- **Fix:** Anchor the sitting card by its hip, not its soles: hip = (0.15, BED_Y + 0.03, -1.12), on the mattress edge. Draw short foreshortened thighs and shins that hang down to the floor (feet at y 0, in front of the bed). Then the flop only has to roll about the hip onto the mattress. Re-check that `noseAt` still lands on NOSELIE_L at k=1.

**A2. 477-483: the cause of THE TURN is hidden, and the foreman floats, slides and snaps**
- **Problem:**
  - At 477-480 the foreman stands centred in front of the LAB LEVER. His body hides the lever completely; it is first visible at 481.
  - His crossed forearms sit across his chin and mouth.
  - His cap and head cover "ON SHIFT" (shows "ON S..T").
  - His soles are off the floor from 477 to 481 (he hangs in mid-air).
  - 480→483: the lever swings 2.45 rad in 3 frames, and the foreman translates with it about 0.6 m to screen-right (481 centre → 482 right).
  - From 482 his head overlaps the hanging right worker's hammock.
- **Effect:** At phone size the turn reads as "a policeman jumps sideways", not "a lever is thrown".
- **Cause:** `cast.ts` `foreRig` (f < 493): `x = Hd[0] - HQ[0] + 0.36` ties his position to the moving handle, and the `lift` term raises his soles while the handle is high. `story.ts` `hqAt` `lever` keys: [477,0] [480,-0.06] [483,1.03].
- **Fix:**
  - Plant the foreman at a FIXED x, screen-right of the pivot (≈ LABLEVER_L.x + 0.6), with feet on the floor.
  - Let only his arms reach up-left to the handle. Clamp the reach, or shorten LEVER_LEN at "up".
  - Spread the throw over ≥ 6-8 eased frames (e.g. 477-485, wind-up 477-480).
  - Keep the lever arm in front of his body in z. Keep his hands beside his face, never across it.
  - Move CLUNK + kick to the new landing frame.

**A3. 636-644: a hard horizontal shading seam cuts across BEAN's face in the nose close-up** (the iris source)
- **Problem:**
  - A straight, jagged-edged line crosses his face at the eye/nose level: the upper part is lighter, the lower part darker. It runs on into the blue arm on the left. Visible at 636 and 640, strongest at 642, which is the iris start frame and the hero close-up.
  - At 644 there are also dotted vertical speckle streaks on his cheek, left of the iris rim.
- **Cause:** Probably a lightfx volume or a scene plane intersecting the zoomed head card (`HEAD_DZ` nearer, `hz` 2) while he lies down. `lightfx_place.ts` `BedFx`: the moon shaft's guard cylinder is `cylOf(sole, head)`, where `sole = beanAt()` is always SIT_L, so it does not follow the LYING body; `moon.front(0.8)`. An alternative is the mattress top (BED_Y) cutting the 2x head card. To find out, render 640 with the BedFx root hidden.
- **Fix:** Guard along the lying body (hip → head) and use `guardOf(head, ≥0.45)` while `lie > 0`. Or fade the moon shaft to 0 inside C9nose (624-656). If it turns out to be geometry, push the head card / HEAD_DZ further in front of the mattress.

**A4. 656-704: the top ("hanging") worker is skewered by the catwalk**
- **Problem:**
  - From the iris (648) to 702 the orange worker's head and shoulders sit ABOVE the catwalk deck, and his legs and the striped hammock hang BELOW it. The deck's blue edge runs straight through his chest, so he reads as standing in a hole in the catwalk, not dangling from a tipped hammock.
  - At 704 he rises straight up THROUGH the deck. The ladder (screen-right) is never used.
  - At 706 his legs are still inside the deck.
- **Cause:** `story.ts` `HANG_T (0.15, 3.2)` sits just under `CATWALK_Y 3.95`, so a card of his height crosses it. The `climb` interpolation in `cast.ts` (workerAt, tilt) goes straight from HANG_T to TOPW_T.
- **Fix:**
  - Hang him fully below the deck (head ≤ CATWALK_Y - 0.15), or move the hammock in front of the catwalk in z so he is clearly in front of it.
  - Route the climb via LADDER_T (hands on the rungs 702-708, step onto the deck at 710).
  - Push the catwalk deck's z behind his card for the whole shot.

---

## B: should fix

**B1. Text below 6 % (letter cap height)**
- **Problem:** Measured sizes:
  - "LEMON!" / "...PINE?" ≈ 5.2 % (the lab paddles: known risk, confirmed; the board is ~8 %, the letters ~5 %). "LEMON!" also reads as "LEMONI" because the "!" is fat and dark-inked.
  - "SMELL LAB" ≈ 4 % (C7turn/C8lab).
  - Tilted room: "OUT" ≈ 5.2 %, "IN" ≈ 4 %, "LEFT" / "RIGHT" ≈ 4 %.
  - "2 SHIFTS" ≈ 5.5 %. "FOLLOW" ≈ 5.2 %.
- **Cause:** fx_cards/fx_draw card text sizes, sets_hq neon, body_tilt clock signs.
- **Fix:** Scale the letters (not just the boards) by about 1.2-1.5x. Shorten "...PINE?" to "PINE?!" if width is tight. Use a thinner outline on "LEMON!" so the "!" reads.

**B2. 650-654: the caption "side..." sits on the tilted room's bottom worker's face inside the opening iris**
- **Problem:** The caption band is still at 0.86 (the bedroom band) while the iris reveals the teal worker standing right on that line.
- **Cause:** `Nostril.tsx` `CAP_Y` [604, 656, 0.86].
- **Fix:** Switch to 0.5 at 646 ("side..." ends 646; "the" starts 655, so 646-655 is a word gap), or at the iris start 642.

**B3. 657-700: the mid-frame caption touches the hanging worker** (known "overlap at 660", confirmed)
- **Problem:** "bottom" (660-668) and "clocks" (674-690) at y 0.5 end on, or touch, his left leg and the hammock.
- **Cause:** `Nostril.tsx` CAP_Y 0.5 is centred at x 540, and the worker hangs at about x 470-520.
- **Fix:** Use CAP_Y ≈ 0.62 (between the LEFT board and the OUT sign, clear of both workers). Or, once A4 is fixed, check that the worker sits clear of the band.

**B4. 540-556: the scent wisps cross the tasters' glasses and eyes**
- **Problem:** The lemon swirl runs across the teal taster's goggles. The pine swirl crosses the orange taster's goggles and cheek.
- **Cause:** `fx.ts` shots 7-8 `span(scent…)` ends at `nz = headAt - 0.05` (± 40 px), which is eye level on these heads.
- **Fix:** End the wisps at the nostril point (≈ head - 0.12), arriving from below and outside, and start them from the bloom's lower edge. Keep the `sniff` lines off the goggles too.

**B5. 496-602: the foreman's exit and his "scratches his head" beat are lost**
- **Problem:**
  - At 496-503 the orange worker rolling out of his hammock lands on top of the foreman. Hands, hammock and cap overlap; the two bodies merge.
  - From 507 to 602 the foreman stands hidden directly behind the right taster. Only a pale-blue sleeve blob and his cap brim peek out beside the taster's head (see 517-602), so the head-scratch beat never reads. The blob also looks like a glitch.
- **Cause:** `cast.ts` `foreRig` `WATCH_X` sits behind TASTE_R in C8lab, and the 497-519 walk crosses the RIGHT worker's roll-out path.
- **Fix:** Exit him right, clear of the hammock, before the worker drops (or delay the roll-out to 503). Park him at a visible spot (e.g. screen-right edge, shoulder-up, in front of the right gate column), or remove him from 8 entirely.

**B6. 578-600: the "stare at each other, baffled" beat does not read**
- **Problem:** Both tasters keep facing the lens with the cards up. Only their mouths and eyes change.
- **Cause:** `cast.ts` tasters (`H.stare`): no head or body yaw.
- **Fix:** Turn heads and bodies toward each other (card yaw / mirrored profile heads, ~0.5 of a turn) with pupils aimed at each other, eased over 8 frames.

**B7. 802-834: the nose legs hang across BEAN's mouth for the whole jog, and the dust puff floats in mid-air under his chin**
- **Problem:** The mouth is invisible from 804 to 830. The puff sits on his collar with nothing to land on, so it reads as a drip.
- **Cause:** `cast_nb` nose legs (length and anchor); `fx.ts` id 11 dust at `nc + 74·ppu`.
- **Fix:** Shorten the legs (~60 %) and keep the jog on top of the upper lip. Or let the nose hop sideways onto his cheek. Or draw the mouth lower or over the legs. Drop the dust puff, or put it at the shoe soles on the lip.

**B8. 836-840: an arm snap and a crop on the "Two" V**
- **Problem:** At 838 the right arm swings out horizontally to screen-left and the hand leaves the frame (cut by the left edge). At 840 it is up in the V.
- **Cause:** `cast.ts` street arm mix (rest → "two") interpolates through an outward elbow solve.
- **Fix:** Route the hand up the chest (wrist path rest → sternum → cheek) with a fixed elbow side over ≥ 8 frames, padded inside the frame.

**B9. 484-492: "CLUNK!" covers the "NOSE SHIFT" board**
- **Problem:** "NOSE SHIFT" shows as "NOS… SH…".
- **Cause:** `fx.ts` CLUNK placement `[cp0 + cr + 150, cp1 - 160]` lands on the board.
- **Fix:** Put it on the dark machine panel right of the lever contact (about x 560-780, y 1150-1300), smaller (≈ 0.8x). That keeps it near its cause.

**B10. 716-726: a black vertical post is drawn over "CHUNK!"**
- **Problem:** A vertical line runs through the "U".
- **Cause:** The IN clock's post / catwalk stanchion is nearer the camera than `depth(punchInSlot) - 0.3`.
- **Fix:** Use a nearer depth (e.g. -0.8), or draw the word card with no depth test.

**B11. 717-747: the top worker's takeover pump does not read, and his sleep mask stays down**
- **Problem:**
  - The bellows handle moves only a few px. The accordion does not visibly squash.
  - No puffs are visible in the top tunnel.
  - The purple sleep mask stays over his eyes from 704 to 747, so the "now awake, working" face never shows.
- **Cause:** `body_tilt` (tipped bellows stroke amplitude), the `fx.ts` id 10 top-bellows puffs (from 725; probably behind the tunnel geometry or too faint), and the cast mask state after `wake`.
- **Fix:**
  - Use a stroke of ≥ 8 % of the frame in the picture plane (sideways), with a visible squash.
  - Make the puffs opaque enough to see and place them in front of the tunnel mouth.
  - Push the mask up onto the hat at 696-704.

**B12. 615→617: the yawn-stretch arms snap down**
- **Problem:** The fists go from above his head (615) to the hands at his hips (617) in 2 frames, about 35 % of the frame height.
- **Cause:** `story.ts` `bedAt.yawn` pulse release T(4) amplified by `sm01(yawn·1.6)` in `cast_nb` `nbBed`.
- **Fix:** Make the release ≥ 8-10 frames (e.g. pulse 605,5,3,10), or ease `yk` separately.

---

## C: polish

**C1. 503-604: the floor-hatch doors stand open at the bottom of the frame like a cardboard box under the caption**
- **Problem:** Two dark brown flaps sit around the stand's base (most visible 515-604).
- **Cause:** `props_place.ts` HQ flower-stand hatch doors (open 496-500, never closed).
- **Fix:** Lay the doors flat (open 180°), or close them under the base after the stand is up (514).

**C2. 580-596: the "?" marks sit over the boards**
- **Problem:** They cover the "T" of "LEFT" and the "R" of "RIGHT".
- **Cause:** `fx.ts` `q${side}` placed at `hand + 0.33`.
- **Fix:** Place them beside the heads (outer sides), below the board line.

**C3. 606: a ghost yawn mouth**
- **Problem:** A pale ink-less oval fades in over the closed mouth for 1-2 frames before the yawn opens.
- **Cause:** The mouth cross-fade in the cast_nb / cast face for the yawn.
- **Fix:** Grow the open mouth from a small inked shape instead of alpha-fading.

**C4. 604-640: the bedroom back wall's right half is a flat, soft-edged dark-blue rectangle**
- **Problem:** It has no detail and reads as an unfinished placeholder or blur. The brief asks for sharp backgrounds.
- **Cause:** `sets_bed.ts` back-wall panel or wardrobe.
- **Fix:** Give it ink lines and a detail (a wardrobe, a poster with no text, or a shelf).

**C5. 628-640: small fx overlaps in the bedroom close-up**
- **Problem:** The flop puff overlaps BEAN's chin and cheek (628-636), and the "Z" is cropped by the right frame edge at 640.
- **Cause:** `fx.ts` id 9 `flop` puffs, and `bz` placed at `head + 0.12` x.
- **Fix:** Put the puffs under the body (mattress line). Clamp the Z inside the frame, or place it above the head toward the frame centre.

**C6. 686-726: the bottom worker's exit is late and slow**
- **Problem:** He barely moves until ~706 and leaves the frame at ~726 (planned 714). He is cropped at the left edge on 716-724, during "takes over".
- **Cause:** The `cast.ts` tilt walk distance and speed vs `tiltAt.leave`.
- **Fix:** Start the walk on 690 at a constant pace so he is out by 714.

**C7. 674-684: the OUT punch does not read side-on**
- **Problem:** The worker stands in front of the punch clock's post, holding the card up beside the clock face. The card never visibly enters the slot. KA-CHUNK carries the beat on its own.
- **Cause:** The `cast.ts` card hand target vs `punchOutSlot`.
- **Fix:** Stand him to the side of the clock and press the card down into the slot (the hand at the slot on 680-684).

**C8. 477-497: the warm-to-cool light change is modest**
- **Problem:** The HQ already reads magenta-purple at 477, and gold shows only in the LEFT tunnel. The swollen right tunnel is occluded by the hanging worker, so the turn mainly reads through the neon. The brief wants "hq" to read warm gold.
- **Cause:** `looks.ts` "hq" vs "lab", and `lightfx` HqFx shafts in shot 7.
- **Fix:** Warm the "hq" look and the gate shafts at 477-480 so the cool drop is obvious.

**C9. 517-604: the tasters are cropped at the frame sides**
- **Problem:** Hands are cut by the edges (e.g. 517, 521) and the feet are below the frame.
- **Cause:** `story.ts` C8lab framing.
- **Fix:** Fov 67 → ~72, or move the camera back about 0.15 m, keeping the cards above the caption.
