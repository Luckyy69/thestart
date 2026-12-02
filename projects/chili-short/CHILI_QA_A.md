# CHILI_QA_A: "Fake Fire" (ChiliShort) glitch review, frames 0-510

Reviewer A, report only (no code edited). I rendered the main source with `bridge-stills.mjs` at scale 0.4 (432x768), 168 stills:
every ~8 frames, every 1-2 frames in the hot zones, plus re-renders of 107, 233, 236, 238 and 454-460 to confirm pops. All stills
are deleted. Frame numbers are global. "Sheet px" sizes are measured on the 0.4 stills.

**Severity:** A = a visible glitch or a broken key gag that has to be fixed before the final render. B = the gag or the read is clearly
weakened, or a house rule is broken. C = polish.

**What works:** the 21°C badge and the 43°C padlock read well at phone size (badge ≈6.5 % of the height, padlock digits ≈5 %). The
hard cuts at 255 and 334 are clean. The red alarm ramp at 238-248 lands. The CHOMP burst stays inside the frame. The nose-run gag
works from 413 to 449. The leaf wipe is fully shut from 492 to 498 and reads as open on "Now" at 502. Captions stay off the faces
everywhere.

---

## A: must fix

### 1. [A] 106 → 107 → 108: one-frame lighting pop inside the mouth (the dive crossing the lips gate)
- **Problem:** at 106 the tongue is pale pink, with a big soft sun pool and a grey throat. At 107 the whole frame turns deep crimson,
  the throat goes black and the sun pool disappears. A hard diagonal tonal seam appears across the lower tongue. At 108 the frame is
  mid-red again, still with the seam. That is three different looks on three consecutive frames, in the middle of the DIVE.
- **Probable cause:** the DIVE camera (story.ts `DIVE`: from about z 9 at 98 to z 5.4 at 111) crosses the lips-gate plane
  (`MGATE_L` z 6.0) at about 107. Something keyed to which side of the gate the camera is on (or culled at the near plane) switches
  on that frame. Candidates: the mouth sun shafts or the light pool in lightfx_place.ts, the outer face wall of the gate in
  sets_mouth.ts dropping into or out of the 0.2 m near plane (its shadow or occlusion leaves the seam), or a look ramp in world.ts.
- **Fix:** keep the sun shafts and the pool continuous across the gate: fade them over ≥ 8 frames, or key them to the camera's
  distance rather than its side of the plane. Make sure the gate wall's shadow caster does not pop at the near plane (exclude it
  from the shadow map, or keep it beyond the near plane on the dive path). Check frames 104-110 one by one.

### 2. [A] 205-220: muddy portal-2 dissolve; the lamp never fills the frame and the officer sweeps through it big
- **Problem:** the push into the red lamp stops with the lamp at only about 55 % of the frame width at 209. The box body, the shackle
  and a huge "43°C" plate fill the lower half. The dissolve (209-213) layers them over the HQ room: the officer's face and body ghost
  inside the box and plate, the "43°C" digits sit across his chest, and a FIRE-sign ghost shows at the top. At 214-218 the officer
  crosses the bottom third very large and cropped (head cut at 214, a big ghosted torso at 215-216). This is the known risk, and it is
  confirmed. It repeats the "muddy dissolve" mistake from nose B #17 and blush B #2.
- **Probable cause:** story.ts `PORTAL2 = bounceTo(196, 214, 232, kMid 0.34, C2lock(196,1) …, aim)`. A kMid of 0.34 from the C2lock
  rest pose does not get close enough. The rest pose looks at the lock, so the lamp sits high in the frame and the box stays in
  front. On the HQ side, the pull-back from the ALARM screen (`C3LAND_POS` y 3.0, z 4.35) passes over the officer's head early.
- **Fix:** start the aim earlier, or rest on a look point at `ALARMP_L`. Lower kMid to about 0.18-0.22 so the lamp spans 85-100 % of
  the width at 208. On the HQ side, keep the inn move framed on the screen and bezel only until 220 (raise the path or delay the
  tilt-down in `camAt`'s `R === PORTAL2` blend), so the officer enters only after the dissolve and never larger than the wide.

### 3. [A] 232-237: the officer's mug arm turns into a long handless pole
- **Problem:** at 233 and 236 (and in the wind-up around 235-237) a light-blue sleeve tube runs from his chest up and to the left,
  past his cap, with no hand at its end. The mug hand stays at his chest, so he seems to have a third, detached arm. It reads as a
  sleeve hole. By 238 it is gone.
- **Probable cause:** cast.ts `officerFrame`: the screen-left (R) arm target moves `mugRest → [246,600] → mugUp [176,470]` while
  `ofWrist` / `edIK` (cast_officer.ts) gets a target out of reach or on the wrong side. The elbow solution flips and stretches, and
  the mug draws at the old palm.
- **Fix:** clamp the wrist target to the arm's reach in `ofWrist`, and keep the elbow on one side (no flip) during 220-252. Or give
  the scream a hand-authored pose: mug flung up beside his head, `el` set explicitly. Re-check 230-240 frame by frame.

### 4. [A] 455-460: BEAN's arms flail through four poses in four frames ("For...")
- **Problem:** 455-456 palms-out shrug → 457 both hands flat and crossed on his chest → 458 hands up, "surrender" → 459 fists at his
  shoulders → 460 limp at his sides. Each frame snaps to a different drawing. It is unplanned and very visible on "For".
- **Probable cause:** cast.ts `beanFrame` id 5: `mixPose(P, P0.limp, kD)` with `kD = rmp(f, 455, 7)` over the earlier chain
  (`eek`, `huh`). The joint mix routes the hands through the torso, and the hand drawing (open, flat, fist, rest) switches at mix
  thresholds.
- **Fix:** cross-fade huh → limp over ≥ 8 frames on a path that keeps the hands outside the torso (go via an authored "drop"
  pose), and keep one hand drawing until the arms are down. Or hold "huh" until 462 and drop on the thermometer's shrug.

### 5. [A] 507-509: the milk glass floats free of BEAN's hand at the start of the sip
- **Problem:** at 508 his screen-left arm is out to the side with an empty open palm, and the milk glass hangs alone in mid-air
  beside his chest. At 506 the glass is in the hand at his hip; at 510 it is in the hand at his mouth. This is in my overlap with
  reviewer B.
- **Probable cause:** cast.ts jungle branch: `P = mixPose(P0.glass, P0.sip, J.sip)` moves the arm on one path while
  `body.heldR = glassH(lerp(0.12, 1.0, J.sip) …)` moves the glass on another. Also, `frontR` flips at `J.sip > 0.04` (505-506), so the
  glass changes layer.
- **Fix:** derive the glass position from the posed hand every frame (it is drawn by the cast in the hand, per the brief's "one
  continuous object" rule), and author the glass → sip path so the hand travels in front of the chest.

### 6. [A] 450-496: the tumbleweed is hidden behind BEAN and the thermometer for most of its run ("For nothing" cricket beat)
- **Problem:** it rolls exactly behind the two characters: half hidden by BEAN's arm at 463-467, between them and behind the tube
  at 476, fully behind the thermometer at 480, and a sliver at the right at 484-486. Where it is visible, it is a brown scribble
  about 7 % of the height on a brown and orange stall background. The gag does not read.
- **Probable cause:** fx.ts shot 5 tumbleweed: path `x -2.2 → 2.2` at `TUMBLE_Z -2.4`, radius 0.3. From C5two (camera x 0.24) the
  characters at x 0 and 0.56 cover the middle third of the screen at that depth.
- **Fix:** roll it lower and further back so it passes BELOW their shoulders in the open street, or in the gap at their feet.
  Alternatively, move it to z ≈ -1 with a larger radius (≥ 0.35, ≥ 8 % of the frame), use a lighter straw colour with an ink outline,
  and time its crossing of the BEAN-thermometer gap to "nothing" (463). A dust trail would help it read.

---

## B: weakens the read or breaks a house rule

### 7. [B] 140-166: the burglar's "tiptoe in" happens off-screen; only his shadow sneaks in
- **Problem:** at 142 and 150 there is no burglar. At 158 only his long purple shadow lies on the tongue at screen-left. He enters
  the frame already standing next to the box at about 162-166. "And CHILI" (167) gets no entrance.
- **Probable cause:** story.ts: `sneak` runs 140-170 from x -1.6, but `CAMS[2]` holds C2alarms (x 0.5, looking at x 0.18) until 146
  and reaches C2lock only at 170. The left edge of the frame is at about x -0.2 at his depth.
- **Fix:** start the C2alarms → C2lock glide earlier (about 132-152), or start the sneak at x -0.8, so he is in frame from about 145.
  The shadow lead-in is a nice touch: keep it, but let him follow within about 6 frames.

### 8. [B] 88-97: double exposure in the portal-1 dissolve (two uvulas, two tooth rows, a drifting ghost chili chunk)
- **Problem:** at 92-96, BEAN's mouth card and the lips gate do not register. There are two concentric tooth arcs, two uvulas (the
  card's longer ghost and the gate's), and the card's red and yellow chili chunk drifts as a ghost ellipse right of the hero box.
- **Probable cause:** fx_port `drawMouthFace` on the MOUTHPORT card (fx.ts, `chunk: 1`) versus the painting of the gate in
  sets_mouth.ts, not at the same normalized size. The aim portal's k-curve matches the face centre and width, but not the inner
  teeth and uvula.
- **Fix:** paint the gate's teeth and uvula from the same drawing parameters as the card (one shared fx_port call), and drop the
  chili chunk from the card after about 86, or put it on the tongue world's floor at the same spot.

### 9. [B] 255-333: THE PEAK is a frozen 80-frame hold; the flame is a thin beam; steam, tea and the deadpan ping don't read
- **Problem:**
  - BEAN's whole body is in frame and his head is only about 18 % of the width. The flame jet is a narrow "laser" (≈5 % of the
    height, ≈45 % of the width), not an inferno.
  - The ear steam is two pale puffs about 2 % in size (257-333).
  - The thermometer's teacup and saucer are about 1.5 % (unreadable).
  - The "deadpan" badge ping at 284 shows nothing visible (badge size and glow are unchanged in 284-296).
  - Nothing evolves between 258 and 333 apart from the 2-frame flicker and the blink at 308.
- **Probable cause:** story.ts `C4meme` (z 3.7, fov 46) is a full-figure frame. fx.ts shot 4: flame `w ≤ 0.9`, `h = w/2`, steam
  `L 0.56`. cast_thermo.ts teacup design units are tiny. cast.ts thermo `ping = pulse(f, 284, 3, 3, 4)` only grows the badge by 18 %
  for 10 frames, with no sparkle card in fx.ts for shot 4.
- **Fix:**
  - Frame tighter: knees up (BEAN plus the thermometer's badge and bulb), at about z 2.6.
  - Fatten the jet (h ≈ 0.6 w), add a billowing tip and a heat-shimmer edge.
  - Make the steam jets about 2x and opaque white with an ink outline.
  - Make the teacup 2-3x.
  - Add the `ring4` sparkle card on the badge at 284-296, as in shot 1.
  - Add a slow push (C4meme d is 0 to 1 already, so make it bigger) or a flame gutter at 276 so the hold breathes.

### 10. [B] 228-254: the officer is too small for the SCREAMS / SLAM beat; the scream sits behind the mug; "FIRE!" is tiny
- **Problem:** the officer is about 30 % of the frame height and his face about 4 %. From 239 on the mug is held against his cheek
  beside the screaming mouth. The slam is mostly covered by the impact star (241-247). The "FIRE!" sound word is only ≈3 % high and
  overlaps the screen bezel.
- **Probable cause:** story.ts `C3wide` (z 4.35, fov 50) is framed for the wall and sign. fx.ts `word("fire", …, 0.46, …)`, the
  guard puts it at the bezel. cast.ts mug `mugUp [176,470]`.
- **Fix:** a slower, closer landing (or a push in to about z 3.2 during 236-246) so the officer reaches ≥ 45 % of the height with
  the button and sign still in frame. Fling the mug away from the face (up and out, coffee arcing). Make "FIRE!" ≥ 6 % and place it
  over the room, not the bezel.

### 11. [B] 214-222: the left siren and the FIRE sign's flame icon enter the watermark corner
- **Problem:** at 214-216 the sign's left flame icon sits just above "BEAN STORIES". At 220-222 the left siren dome lies right on top
  of the watermark logo. It clears by about 225.
- **Probable cause:** `SIREN_L[0]` (-1.5, 4.05) is clear only in C3wide (story comment). The PORTAL2 pull-back path (closer, higher
  look) puts it in the top-left corner.
- **Fix:** fixing #2 also fixes this. Otherwise keep the siren and sign out of the corner during 214-226 (a later tilt to C3_LOOK),
  or fade the siren in from 226.

### 12. [B] 243-254: the "lit" sirens look like empty clear glass, not red beacons
- **Problem:** while off (220-241) the siren domes are red. Once on, they render as pale pink or white glass with the mechanism
  visible, and there are no visible red beams in the stills.
- **Probable cause:** props_hq.ts:126: `emissive (0.48 + 1.4 s, …)` overdrives a single channel. NEUTRAL tone mapping plus bloom
  desaturate it to white against the red-washed room.
- **Fix:** cap the emissive at about 1.0-1.2 in red, raise the bulb instead, keep a saturated red dome colour, and add a visible
  rotating beam card (lightfx_place.ts).

### 13. [B] 378-402: the tear fountains cross the thermometer's face, and the left arc leaves the frame
- **Problem:** the right arc lands across the thermometer's bulb face and eyes (386-402). The left arc runs to and past the left frame
  edge (378-402). Both are thin, 1-2 px pale strokes at phone size.
- **Probable cause:** fx.ts tears: `W2 = min(0.56, roomSide(...)/0.84)`. The right side has room to the frame edge but not to the
  thermometer. The fxFountain stroke width is small.
- **Fix:** aim the right arc to land in front of the bulb (shorter, or arcing forward), cap the left arc at the frame margin, and make
  the streams 2-3x thicker with an ink outline and droplets.

### 14. [B] 108-212: the alarm field, its blink-on wave and the red wave don't read
- **Problem:** from 118 on, the hero box fills the middle of the frame and only 1-3 small boxes peek out at the edges. The 108-128
  lamp wave and the 192-212 red wave are not visible. "TINY HEAT ALARMS all over the tongue" reads as "one big box".
- **Probable cause:** story.ts `alarmPoint` puts the field at z -2.6 to -7.4, directly behind the hero box from C2alarms and C2lock.
- **Fix:** spread the field wider (x ±2.5, some rows nearer the camera at the sides), or hold a wide framing at 106-126 that shows the
  field before landing on the hero box. Make the red wave visible in C2lock (boxes at the left and right edges).

### 15. [B] 174-197: the lockpick, the jiggle and "CLICK!" are too small, and the click ring crosses the 43°C digits
- **Problem:** the lockpick is a hairline wire about 1 % of the width, so the 176-187 jiggle is invisible. At 176-186 the burglar's
  fist covers part of the "4". At 187 the click ring's ticks cross "43°C". "CLICK!" is ≈3 % high (188-195), below the 5 % rule, and
  sits on the shackle and gauge.
- **Probable cause:** cast_burglar.ts pick size. fx.ts `clickRing` radius `0.42` card on `LOCK_AT`. `word("click", …, 0.15, …)`.
- **Fix:** make the pick 2-3x thicker and longer with a bright tip, and jiggle it ±10° on frame pairs. Make the ring radius at least
  the plate's half-width, so it rings the plate, not the digits. Make "CLICK!" ≥ 0.25 m and place it up and right over the tongue.

### 16. [B] 449, 480 (BEAN's blinks in shot 5): the closed eye renders as an empty ring
- **Problem:** at 449 and 480 both eyes become skin-coloured discs inside the eye outline, with no lid line or lashes. They read as
  hollow, blank eyes (creepy), not a blink.
- **Probable cause:** cast.ts:236 `head.top = max(…, blink(5))` gives top = 1, and the cast_chili.ts lid drawing at full close fills
  the lid with no crease or lash stroke. The same blink path is probably used elsewhere (jungle `blink(7)`, hook `blink(3)`).
- **Fix:** at top ≥ 0.9, draw the closed-lid line (a thick curved lash stroke at mid-eye), as the thermometer's lid line does.

### 17. [B] 162-200: the burglar doesn't read as a chili, and his arms cover his face at the grin (192)
- **Problem:** the striped jumper covers nearly the whole pod. The result reads as a black-and-white striped beetle with a green cap.
  The black mask on a black head hides the eyes until 188. At 192 his black arms cross straight over his face, so the "grin" is lost.
- **Probable cause:** cast_burglar.ts proportions (jumper too tall, red pod showing only as a thin band) and the 190-196 "grin" arm
  pose.
- **Fix:** show more red pod: a cropped jumper, a red tip and shoulders, a red face band around the mask. Keep the arms below the
  chin in the grin and tiptoe-back poses.

### 18. [B] 500-510 (overlap): a blue-grey rounded slab at the left edge reads as a fridge or door, not a waterfall cliff
- **Problem:** a tall dark-blue rounded rectangle with a pale vertical stripe sits at the left edge, at mid-height, from the moment the
  leaves part. It looks man-made, a placeholder.
- **Probable cause:** sets_jungle.ts:140-142, the far waterfall `rbox(rockM, 14, 26, 6, 1.5, …)` (the "pale ribbon down a dark
  cliff").
- **Fix:** replace it with a craggy, painted cliff (noisy silhouette, moss and greenery, a foam pool), push it further back or hide it
  in haze, or drop it from C6wide.

---

## C: polish

### 19. [C] 0-30: the column's "bob + settle" is invisible, hidden under the badge; the badge sits at the ~26° mark
- At 0-8 the red column top is visible below the badge at about 13°C, while the badge reads 21°C. From 16 on the column top is
  hidden under the badge disc, so the settle (16-30) can't be seen. The badge centre sits between 20 and 30, nearer 30.
- **Cause:** cast.ts `badge` is pinned at `READ_L` (y 1.08), above the 21° mark, and the column bob happens under it.
- **Fix:** put the badge beside the tube (right of the scale, pointer to the 21 tick), or move `READ_L` so the badge centre sits at
  the 21° tick and the column top shows.

### 20. [C] 62-72: the chili goes over BEAN's eye; the bite lands on his cheek; the crumbs look like square pixels
- At 62 the chili tip crosses his screen-left eye. At 66-70 the bitten end is at cheek height, beside the mouth, not in it.
- The crumbs (fx.ts `dChiliCrumbs`) are outlined quads drawn with fading alpha, so their outlines show through each other as
  dashed boxes (70-72).
- At 72 the chili merges with the same-red sleeve.
- **Fix:** route the chili under the eye line (P0.bite), put the tip in the mouth at 66-69, and draw the crumbs as rounded inked
  blobs at full alpha that scale out instead of fading.

### 21. [C] 66-72: the thermometer is cut by the right edge during the glide-in
- At 70 its bulb face is half cropped, and at 72 only an arm is left. Better: keep it whole until 64, then let it leave cleanly
  (story.ts `C1hook(58,1) → C1face(80)`: start the lateral slide after 72, or shift the look left earlier).

### 22. [C] 74: the puffed CHOMP cheeks show as two little circles outside the face outline
- These are cast_chili.ts cheek bulges at `cheeks ≈ 0.4` while the eyes reopen. Fade them with the burst (end by 72), or draw them
  inside the jaw line.

### 23. [C] 98-150: the throat is a grey murky smudge, and a thin vertical "wire" hangs from the palate
- The throat hole is a desaturated grey fog disc, not a warm dark red throat. A hairline rod hangs from the top of the frame to
  about 20 % of the height at 98-110 (it looks like stray geometry).
- **Fix:** tint the throat haze deep maroon and check the palate's small hanging element in sets_mouth.ts (scale it into a clear
  uvula or remove it).

### 24. [C] 486-498: the leaf wipe has heavy black diagonal bars across the leaves, and a pepper sprig touches the watermark
- Thick black dashes over the leaf surfaces read as stray marks or a barcode, not veins. At 490 a chili sprig sits right against
  "BEAN STORIES".
- **Fix:** in fx_vision.tsx `LeafWipe`, thin the bars or tint them to dark green, and keep the sprigs out of x < 0.4, y 0.06-0.13.

### 25. [C] 334-372: the smoke curls read as black antennae; the sprinkler drops are pale on a pale sky
- fx.ts `fxSmoke` at α 0.85 with an ink stroke draws black squiggles on his hair. Make the smoke grey and soft (no ink), drifting.
- The sweat jets (light blue on a pink and peach sky) need a darker cyan rim or ink outline to read. The right jet also crosses the
  top of the thermometer at 356.
