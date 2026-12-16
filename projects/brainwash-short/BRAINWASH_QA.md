# BRAINWASH QA: "Brainwash" (BrainwashShort), frames 0-806: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BrainwashShort (main entry, src/videos/brainwash) with the
hook, captions and watermark ON, one still process at a time, in batches of 8 or fewer.

What I checked:
- **About 145 frames at scale 0.4.** That is every 10th frame, every key-word frame, every cut ±2 (113-117, 289-293, 513-517, 596-600),
  and the loop (804-806, 0-2).
- **About 205 frames at scale 1**, zoom-cropped:
  - Brainy: the scrub 4-32, the dunk 33-37 + 50, the wave 92-104, the bath sponge 120-136, the junk wave 170-196, THE PRESS 224-256, the ride
    462-498, every frame of the throws 540-575, the bucket + tip 660-706, the cheer 716-752, the duck-in + pop-up 774-800
  - BEAN: every frame of the jolt 515-524, the mug 598-704 (every frame of the set-down 699-704), every frame of FOLLOW 706-723 and the poof
    756-772, the lie-down 772-790
- **The tiles were made with PIL.** My stills, my scripts and my one bundle (remotion-webpack-bundle-8riJqP) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 4 A, 7 B, 6 C.**

## Passes
- **THE LOOP 806 -> 0 is seamless.**
  - The mean luma difference below the hook band is 1.41/255. For comparison, 0->1 is 1.36 and 805->806 is 1.32.
  - The dusk sun disc, BEAN asleep, the open door, Brainy with its cap and the bubbles all match.
- **The cuts are clean.**
  - 115 is under the full blue bubble cover (104-116). The iris opens at 117-121.
  - 291 and 515 are hard cuts.
  - 598 is under the full fog cover (596-600).
  - There are no full-black frames. The darkest is 420 (luma 63).
- **The hook** is fully on at frame 0, ITSELF pulses at 39, and it fades 68-75. No face sits under it.
- **BED RULES pass.** I found no hand under the quilt and no hand moving under it.
  - Lying (0-115, 784-806), BEAN's fists are on top of the quilt.
  - Sitting (517-598, 598-772), his fists are at chest height, round the mug, or on the FOLLOW pole.
  - The lie-down (772-786) keeps both fists above the quilt.
- **Other safety checks pass.**
  - There are no digits or thumbs anywhere: BEAN has fists and Brainy has round mittens.
  - There is no tongue: every open mouth is plum with white teeth.
  - Brainy is the round lilac blob and is never pink.
  - The cells are round pastel blobs.
  - The mouse is cute, in a sleeping bag, with only a tiny tail curl.
  - The bath shows no nudity cues.
  - There are no hoses, pipes, logos or hard light shafts.
- **FOLLOW board + pole are ONE piece.**
  - It grows about the fist (707-712) and is settled at 713.
  - The board and the pole vanish together on 760 under the poof cloud.
- **Rule 3, the TURN, reads.** The lamp button press (236-244) is a flat horizontal arm, not a tube. The wall lamps go cyan and the room goes
  cool 244-252, with Brainy, the button and the lamps all in one still frame.
- **Labels pass.**
  - JUNK is settled 165-196, about 7 % of the frame.
  - MOUSE STUDIES is settled from 296.
  - +60% is settled from 375.
  - PILES UP is settled from 562.
  - FOLLOW is settled from 713.
  - All are spelled right, none is over a face, and captions sit below the stamp, not on it.
- **The watermark corner** is clear in every frame I checked.
- **The meme shows only at the peak** (598-690).

## A: must fix

**A1. 116-230 (the whole C2tub hold) + 170-196 (the junk "goodbye" wave): Brainy's arms are LONG UPRIGHT LILAC TUBES with round knob
tips. This is the banned silhouette.**
- *What:*
  - The sponge arm (screen-left) rises from the foam straight up the side of its body to head height. It bends at a bulbous elbow under the
    sponge (zoom 120-136).
  - The wave arm (screen-right) at 172-194 is a tall vertical tube capped by an edge-on mitten. At scale 1 (176, 178) it reads phallic.
- *Cause:*
  - cast_bw_brainy.ts:325: the sponge target `[-0.56, 0.86]` sits 0.47 m straight above the shoulder `[-0.47, 0.4]`, which is ARM_MAX, so
    the arm draws as a straight tube.
  - :331: the wave target `[0.74, 0.74]` + aL -1.25 makes an upright forearm with the mitten edge-on.
  - In the bath (:340-341), nothing shortens either.
- *Fix:*
  - Hold the sponge at CHEEK height beside its face: target about `[-0.7, 0.62]`, a bent elbow out, the sponge resting on its cap edge.
  - Make the wave a short splayed arm at SHOULDER height: about `[0.85, 0.5]`, palm to the lens (aL about -0.3), so the mitten shows as a
    round flat palm.
  - Re-check 120, 136, 176, 178 and 194 at scale 1.

**A2. 466-498 (the "wheee") + 716-752 (the cheer) + 96-100 (the shot-1 wave): the same upright arm with a knob tip.**
- *What:*
  - Both arms go straight UP above Brainy's head with the round mitten on top (zoom 480, 488).
  - In the cheer (720, 740), the screen-left arm beside the door is a vertical lilac stalk with a knob (zoom 720/740: very clear).
  - In the shot-1 wave (96-100), it is a lollipop-like stick at the rim.
- *Cause:* cast_bw_brainy.ts:358-360 (wheee `[±0.74, 0.76]`, a ±1.25) and :416-419 (cheer `[±0.76, 0.74]`, a ±1.25). Targets at y 0.74-0.76
  from a shoulder at 0.4 are vertical forearms, and a ±1.25 turns the mitten edge-on.
- *Fix:*
  - The brief's "ta-da": open mittens at SHOULDER height splayed OUTWARD. Use targets about `[±0.86, 0.5]` with a about ±0.3 (palms to the
    lens).
  - In the door, also keep the mittens above the rim so they aren't clipped into stalks.

**A3. 549-570 (each throw's follow-through): Brainy's arm crosses its own face.**
- *What:* After each release, its right (screen-left) mitten sweeps over its eyes like a salute: 550-551, 555-558, 561-564 and 567-570
  (zoom 552 / 562 / 563).
- *Cause:* cast_bw_brainy.ts:398 `holdOver(s, [0.35, 1.05], 0.3, 1 - sm(th.fly))` sends R to x 0.05, which is the face centre line (eyes at
  ±0.1, y 0.62). The lerp back from there to REST_R passes over the face. holdOver's reach 0.82 (:297) also makes the wind-up arms long
  upright tubes (545-547).
- *Fix:*
  - In the follow-through, keep each mitten OUTSIDE the face width: R `[-0.6, 0.95]`, L `[0.65, 0.9]`. For example, call
    `holdOver(s, [0.05, 0.95], 0.62, …)`.
  - Cap the holdOver reach at about 0.6 so the wind-up arms stay bent.

**A4. 694-698 and 766-769: the fading clouds turn into dark sooty smoke balls, and one sits at BEAN's lap.**
- *What:*
  - The fog clearing becomes a ring of dark grey translucent balls round his head at 694-697.
  - The FOLLOW poof shrinks into a small dark storm cloud at 766-767.
  - The bed-table poof ends as a dark grey puff in front of his lower belly / hips at 768-769.
  - This reads as smoke (a no-smoking channel) and as a dark blob at hip height.
- *Cause:* fx.ts:68-72 `cloud()`. Every ink rim (rim `INK` / `FOG_RIM`) is filled first, then the fill, both under the same
  `globalAlpha`. Once a < 1 (fog `k*1.6`, poof `shrink*1.4`), the dark rim discs show through the translucent fill, so the cloud goes grey.
- *Fix:*
  - Draw the cloud at full opacity to an offscreen canvas, then `drawImage` it with the alpha.
  - Or keep alpha at 1 and only shrink, then pop the remaining puffs.
  - End the table poof above table-top height (BEDTABLE_C y + 0.15), never at his lap.

## B: should fix

**B1. 364-420: THE TWIST doesn't show. The gaps barely grow.**
- *What:* Side by side, 360 and 400 look the same. The cells keep their centres and their radius drops only 12 %, from 0.46 to 0.406.
  On screen the gap goes from about 16 % to 26 % of a cell diameter, at a distance of 5.4 m. The gaps are also not "tight" at 330.
- *Cause:* story.ts:387 `cellR` + body.ts:343 (radius only).
- *Fix:*
  - Start TIGHT: GAP0 about 0.04, so the cells nearly touch and squash a bit.
  - Spread the CENTRES too: scale cellC spacing by `1 + 0.35*gap`.
  - Add soft glowing blue "channel" ribbons that open in the gaps as gap grows.
  - Re-check 360 / 380 / 397.

**B2. 134-190: "fluid washes out the junk" doesn't read at phone size.**
- *What:*
  - The wave is invisible. The foam just turns slightly bluer from about 148.
  - The junk is 6-8 crumbs about 2 % of the frame on the tub rim. The flight to the arch (166) is a speck.
  - The day reel (174-198) is a coin-sized disc next to Brainy's mitten.
- *Cause:* body.ts:149-165 (junk radius 0.07 m at about 3.5 m), :292-334 (wave + route).
- *Fix:*
  - Make the junk about 2x (0.14 m), fewer and bolder (4 items).
  - Make the wave a visible bubbly blue crest rolling across the tub, 134-148.
  - Route the junk low across the floor into the arch with a clear stream behind it.
  - Make the day-reel icons 2x.

**B3. 0-100 (the scroll-stopper + "Seriously"): Brainy is half hidden and has no sponge.**
- *What:*
  - Only the right half of Brainy's face and cap show at the rim. Its left side, both arms and THE SPONGE are clipped away, so there is no
    visible scrub (4-32).
  - On 68, the deadpan reads small. The open lid is a big tan disc that dominates the head.
- *Cause:* cast_bw_brainy.ts:373 (`s.rot = 0.8 * d.ang`, a lean that differs from the door) + the clip half-plane :179-184 cut everything
  below the tilted rim axis. The sponge at :325 lands below it.
- *Fix:*
  - Use `s.rot = d.ang` in the door.
  - In the bedroom, raise the sponge target above the cap (about `[-0.35, 1.15]`) so it is inside the clip.
  - Shrink the lid disc (cast_bw_bean.ts:392) or tilt it farther back.

**B4. 515-598 + 598-770: no MOON and no MORNING SUN in the window (rule 3).**
- *What:* At night the window shows rooftops only (530, 580). In the morning (640) the window is pale sky with no disc.
- *Cause:* sets_room.ts:49 puts `MOON_UV` and `SUN_MORN` at u 0.24-0.25, behind the left curtain in C4night and behind BEAN + Brainy in
  C5meme.
- *Fix:* Move them to the right pane, upper half (about `[0.7, 0.68]`). Check that they are clear of the watermark corner.

**B5. 515-598 (known open: BEAN reads small) + the pile.**
- *What:* The trash pile on the quilt is 4 bags about 4 % wide (554-590), and "trash piles up" reads weakly. The alarm clock is cut by the
  left edge.
- *Fix:*
  - Tighten C4night (story.ts:741: pos z 3.2 -> about 2.4, fov 58 -> 52, look x about -0.2).
  - Make the bags 1.5x (cast_bw_brainy.ts:54 `BAG_M`).

**B6. 682-692: the rinse pour is a thin dotted chain beside his head, and the bucket is tiny.**
- *What:* The drops line up into a bead-string (a worm-like chain at 686-688) that falls past his ear, not over the fog. At phone size the
  "rinse" barely reads.
- *Cause:* fx.ts:152-164 (14 drops on one path), cast_bw_brainy.ts:77-78 (bucket 0.24 u).
- *Fix:*
  - Make a wider, broken curtain of bigger bubbles on 2-3 offset paths, landing ON the fog round his crown.
  - Make the bucket about 1.6x.

**B7. 545-547, 666-690: the bag and bucket holds use long straight upright arms (reach 0.82).** These are not knob-tipped, because the prop
hides the mitten, but they are long tubes.
- *Fix:* Same as A3: cap the reach at 0.6 and hold the prop lower, just above the cap.

## C: polish
- **C1. 706-708:** the FOLLOW sparkle ring is already at full size round the empty board home while the board is still tiny at his fist.
  - *Fix:* Start `followAt.sparkle` at 711.
- **C2. 708:** the growing board passes across BEAN's hair and forehead.
  - *Fix:* Grow it from about 709, or shrink less about the grip.
- **C3. 713-759: the FOLLOW pole is a thin cream line on a pale lilac wall,** so at phone size the board looks like it floats.
  - *Fix:* Make the pole about 1.6x wider (cast_bw_bean.ts:415) or a darker wood tone.
- **C4. 444-515: THE STREAM is a straight-edged horizontal bar.**
  - *Fix:* Give its top edge a soft wave.
  - Brainy leaves the frame at 498, so 500-515 is an empty hold; end the ride about 508.
- **C5. 690-694:** a rinse sparkle touches BEAN's left temple.
  - *Fix:* Push the sparkles out (fx.ts:167, radius x1.2).
- **C6. 714 / 757-759:** BEAN's mouth is a frown on "Follow" 714 (the grin starts 715) and again on "facts" 757-759.
  - *Fix:* Start the grin at 711 and hold it to 760.
