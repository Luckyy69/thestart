# FLOAT_QA_B: "Floating Arm" QA, frames 600–1185 (reviewer B, report only)

**How I checked:** I rendered stills of the main source (`src/videos/float`, comp FloatShort, captions on) at scale 0.4, which gives 432x768 images. That came to 237 frames, in batches of 8 or fewer. I sampled every 8 frames, plus every 1–2 frames in 640–720, around the cuts 779, 844, 1054 and 1101, and in 895–920, 955–1025, 1050–1112 and 1135–1150. I also compared 1185 against 0. Pixel positions below are in 432x768 still space unless they are marked "@1440".

**Severity:** A = a glitch or brief violation; must fix. B = clearly visible, or a gag that doesn't read; should fix. C = polish.

**What passes:**
- **Channel safety:** no lone upright middle finger and no single raised finger anywhere in 640–730 or 1054–1185. The float hand is open with its fingers together, and the FOLLOW grip is a closed fist round the pole. The triangle sandwich is fine. The deltoid is a round red striped pillow, not phallic. The giraffe's neck and head stay above shoulder height except where its chin is on BEAN's hair. There are no props near the groin.
- **The loop is seamless.** 1185 against 0 differs by an RMSE of 1.9 % above the caption band, which is smaller than the 1184→1185 step (2.25 %).
- **Hard cuts are clean** at 779, 844, 1054 and 1101. There are no black frames.
- **All words are spelled right:** PUSH, ARM, MUSCLES, BRAIN, SOLD! and FOLLOW.
- **The meme face reads on the cut frame 1054.**
- **The turn reads at 899–920:** chain bump, CLICK lines, then the orange sunset window.

---

## A: must fix

1. **985–990: THE ARM TAG SHRINKS AWAY.**
   - **Problem:** ARM is full size at 985, smaller at 986, a tiny pill at 987 with its string hanging loose from the wrist, and gone by 989. That breaks "tags once popped only GROW". The arm → muscles → brain build ends with only MUSCLES and BRAIN on screen.
   - **Cause:** `fx.ts` l.196 `const kArm = S.tagArm * (1 - sm((f - 982) / 8));` scales the tag out on purpose.
   - **Fix:** use `kArm = S.tagArm` and hold it to 1054. If the wrist leaves frame in C5musc / C5brain (see #8), reframe so all three tags stay visible together by 1019.

2. **1072→1073 on: THE GIRAFFE'S NECK VANISHES.**
   - **Problem:** at 1072 the long neck is still there. From 1073 the head lies flat on top of the body's front with the bow under its jaw, with no neck. From 1076 to 1100 the head sits on BEAN's hair as a neckless head growing out of the body. So the swing-down gag (a long neck lowering) is lost, and the change is a 1-frame pop.
   - **Cause:** `cast_fa_chars.ts` `giraffeBodyDraw` (l.360–372) draws the neck as a band from N0 (the shoulders) to the projection of the head card's neck joint NJ. As the chin comes forward to BEAN's depth (`girState` l.329–338: the chin lerps toward `hairTop` near the lens), NJ projects almost onto N0. The band collapses, and the head card covers what is left.
   - **Fix:** keep the neck's screen length. Either draw it on its own card at the head's depth as a visible arch (ctrl point well above both ends, length kept), or pivot the head about the shoulders along an arc in the body's plane, so the neck stays visible as it bends down to BEAN's hair.

3. **1054–1100: BEAN'S CHAIR IS DRAWN IN FRONT OF HIS LEGS.**
   - **Problem:** the gilt chair's front legs and front stretcher are painted over his trousers and shoes. He reads as standing behind a chair frame (caged), not seated in it. This is on the meme's cut frame.
   - **Cause:** `sets_auction.ts` l.196–203. The front legs (dz +0.17) and the stretcher at y 0.2, z+0.17 sit nearer the lens than BEAN's flat card at the seat centre, so the depth test lets them overdraw him.
   - **Fix:** push BEAN's seated card in front of the chair's front plane (≈ z+0.22) in shot 6, or drop the front legs and stretcher on the `AUC_SEAT_L` chair only. Make sure his shins read as bent and seated.

4. **779–843: SHOT 4 (THE OPERATOR HANGING) DOESN'T READ AND IS FROZEN.**
   - **Problem:** the operator looks like he is standing with both hands clamped to his ears.
     - The knob is hidden behind his head.
     - His legs and feet are hidden behind the PUSH box, so "feet off the floor" never shows.
     - 800 and 843 are pixel-identical: no visible kick, no swing, no pulses.
     - The nerve cable is not in frame.
     - The shot is 65 frames with one held drawing, against the brief's "the lever still ON, glowing; the operator HANGING; pulses still running".
   - **Cause:** the `C4hang` framing (`story.ts` l.631, `Br(-0.05, 0.88, 2.4)`) and the `opState` hang pose (`cast_fa_chars.ts` l.72–74, `hangAt(kn)` = the knob minus HANG_DROP) put his body directly in front of the knob and behind the lever base. The kick fx (`fx.ts` l.163–166) is too small to see.
   - **Fix:** put the knob and hands clearly above his head (hands IN FRONT of the knob), with his body dangling beside the base in clear air and his feet visibly off the floor. Raise the kick amplitude and add a slow pendulum sway. Show a slice of the cable with a pulse every 14 frames (`pulsesAt(4)`).

5. **722–778: THE "NOT ME" SHRUG IS CROPPED.**
   - **Problem:** the open-palm shrug hand (his right, screen-left) leaves the left edge. From 736 to 778 only a sliver of fingers shows at x 0–20, so the shrug, the deadpan gag of "You're not doing that", doesn't read. A partly visible hand also can't be safety-checked.
   - **Cause:** `C3float` (`story.ts` l.629) is centred at x 0.38 while BEAN stands at `BEAN_L` x 0.12, so he sits left of centre.
   - **Fix:** dolly back to ≈ 3.8 m or widen slightly. Keep the 85° float hand ≥ 80 px@1440 inside the right edge (at 778 it is ≈ 120 px@1440 now). Alternatively bring the shrug hand in front of the hip instead of out to the side.

## B: should fix

6. **675 ("floating"): THE ARM HAS BARELY LIFTED.**
   - **Problem:** the arm is about 10° from hanging at 675. At phone size it still reads as hanging until ~700. The key word lands on no visible float.
   - **Cause:** `heroUp(3)` in `story.ts` l.267 (`[664,2],[690,22]`); this is lead-owned.
   - **Fix:** use e.g. `[660,3],[676,26],[700,48],[718,62],[778,85]`, so the rise is obvious on the word.

7. **1136–1145: THE FOLLOW SIGN SLIDES OFF TO THE RIGHT.**
   - **Problem:** from 1137 the board leaves his hand and drifts right. At 1139–1143 it is cut by the right edge ("FOLL", "FOL") while it falls slowly. It reads as a sideways pop-off, not "STRAIGHT DOWN out of the frame bottom".
   - **Cause:** `cast.ts` l.345 `grip x = W[0] + 0.6 * SIGN_W * sm(min(1, drop*3))` (a sideways shift in the first third), plus the slow-start `fall = 2.8*UM*drop²`.
   - **Fix:** drop the x shift, keep the board fully inside the frame, and accelerate it straight down (e.g. `fall ∝ drop^1.6` with a larger gain), so it exits the bottom by ~1146.

8. **979–1053: THE FLOATING HAND IS CROPPED in C5musc / C5brain.**
   - **Problem:** the hand is cut at the right edge at 979, 983, 991, 999 and 1003, and is fully out of frame from 1007. The arm that is the subject of "your arm…" is gone for the punchline triad.
   - **Cause:** `story.ts` `C5musc` / `C5brain` (l.637–638) are centred at x −1.8 while the arm reaches past x −1.1.
   - **Fix:** move the target about +0.12 m, or pull back about 0.3 m, so the hand plus the ARM tag (#1) stay in frame with his whole head.

9. **984–1053: THE MUSCLES TAG SITS OVER HIS HAND AND SANDWICH, AND ITS STRING CUTS THE LETTERS.**
   - **Problem:** the tag covers his right hand and sandwich and the edge of his belly. The string is drawn over the word, between the U and S of MUSCLES.
   - **Cause:** `fx.ts` l.203 `off [0.06, -0.24]` hangs the tag straight down from the shoulder into his torso. The string card (l.193) is drawn on top of the tag card.
   - **Fix:** hang it out to the right over the clear wainscot (e.g. `[0.32, -0.18]`). End the string at the tag's hole, or render the string before the tag (lower renderOrder).

10. **952–1053: THE TAG LETTERING IS ABOUT 3.5–3.9 % OF THE FRAME HEIGHT.**
    - **Problem:** measured letter heights are ARM 3.9 %, MUSCLES 3.5 % and BRAIN 3.6 %. The tag bodies are about 7–9 %. The brief asks for labels ≥ 6 %, and the words are small at phone size.
    - **Cause:** the tag widths in `fx.ts` l.197 / 203 / 208 (`w` 0.42 / 0.48 / 0.3).
    - **Fix:** scale them about 1.5x (letters ≥ 6 %) after #8 / #9 reframe.

11. **1061–1068: THE BANG STAR COVERS THE AUCTIONEER'S FACE, AND THE GAVEL NEVER READS.**
    - **Problem:** at 1062–1066 the star sits right over his face. Before that, 1054–1060, he is a small head half-hidden behind the giraffe's rump and BEAN's bid hand. The gavel raise is invisible, so BANG → SOLD! has no visible cause.
    - **Cause:** `fx.ts` l.213–215 (bang card at `BLOCK_L` + 0.06, 0.75 m) and the `C6sold` / `GIRAFFE_L` layout.
    - **Fix:** shrink the star to ≈ 0.4 m and place it below or right of the block. Move the podium or auctioneer clear of the giraffe body (or the giraffe −0.3 m in x), so his face plus a raised gavel read at 1056–1060.

12. **903–1053: THE LAMP SHADE STILL LOOKS LIT AFTER THE LAMP DIES.**
    - **Problem:** a bright warm streak remains inside the shade (clearly at 914–960), so "lamp off" is half-read.
    - **Cause:** `sets_hall.ts` lamp head / shade (≈ l.277–295). The comment there says the shade gets its own dimmed sun, but the grazing window sun still lights the inside.
    - **Fix:** after 903, multiply the shade's sun and its emissive by `lampAt().k` (or give the shade its own sunset-dark rig).

13. **900–1053: THE TURN IS A COLOUR SHIFT ONLY.**
    - **Problem:** the room tints mauve and the window goes orange. But there is no feathered sun beam, no long dramatic shadows and no deep blue shade pool. The brief's "cause + effect in ONE frame" lighting payoff is weak.
    - **Cause:** `lightfx_place.ts` HallFx l.57–68: the beam is `K.beam * 0.32 * zk`, clipped behind BEAN and faint at the bench.
    - **Fix:** in sunset, raise the beam and slab (or an extra sunset shaft from WIN_L across the bench and floor), and lay a long window-bar shadow on the floor and wall.

14. **844–1053: THE WINDOW TOP RAIL RUNS THROUGH THE WATERMARK.**
    - **Problem:** in C5snack (844–930) the window frame's top double line strikes through "BEAN STORIES". The window corner and rail sit right behind it in C5arm / C5musc / C5brain too. The brief says the watermark corner stays clear on every frame.
    - **Cause:** the C5snack camera height (`story.ts` C5 cams) against the WIN_L height (sets_layout).
    - **Fix:** tilt or lower the camera so the rail sits under y ≈ 320 px@1440, or lower the window or the curtain rod.

15. **779–843: THE LEVER ARM READS AS A PALE PINK, SKIN-TONED ROD.**
    - **Problem:** a long, round, pale-pink rod rises from the goo to the operator's face. That is channel-safety adjacent ("never rounded skin-coloured protrusions"). The brief says a steel arm with a red knob at chest height, and here the knob is at head height.
    - **Cause:** `body_fa_lever.ts` (the steel rod material is lit pink by the quilted wall), plus #4.
    - **Fix:** use a darker blue-grey steel or a brass rod with ink edges and a specular stripe, and frame the knob at chest height.

16. **1014–1015: THE BRAIN POPS IN.**
    - **Problem:** nothing at 1013; the brain is full and opaque at 1015.
    - **Cause:** `fx.ts` l.206: the card size is `0.36*(0.6+0.4k)`, so it starts at 60 % size, and `brainGlow(p,k)` draws the brain body at full alpha.
    - **Fix:** scale from 0 with an overshoot (`popAt`), and fade the alpha in with k.

17. **1112: AN EDGE-ON HAND FLIP.**
    - **Problem:** his right hand turns palm-up for the shrug and passes edge-on. At 0.4 it reads as one long digit pointing down. It is not obscene, but it violates "no edge-on hand flips / no single finger".
    - **Cause:** the shrug hand twist in `cast.ts` (endAt.shrug 1106–1118) does not go through `safeTurn`.
    - **Fix:** route it through `safeTurn` / per-joint blends, so the fingers fan before the palm turns.

18. **676–720: HIS EYES ARE NOT ON THE FLOATING ARM.**
    - **Problem:** in the "amazed" face the pupils roll up and diverge (one up-left, one up-right). The arm is low at screen-right, so he never looks at the thing he is amazed by.
    - **Cause:** the amazed look vector in the cast expression (`cast.ts`, doorAt.amazed).
    - **Fix:** aim both pupils down-right at `handAt(3)` during 670–720.

## C: polish

19. **640–674: THE LIMP DANGLE AND TWITCH DON'T READ, AND HE SMILES TOO EARLY.**
    - **Problem:** "loose" (644) shows both arms hanging identically with no visible dangle wobble. The twitch at 656 is a few tiny ticks. At 662–674 he smiles contentedly before anything has happened.
    - **Fix:** make the left arm swing visibly limp (a lagging pendulum), give the twitch a bigger hand pop plus "!" lines, and hold a "huh?" face until the arm moves.

20. **1064–1100: THE TWITCHING EYE READS AS AN EYE PATCH, AND THE BID HAND IS A HALF-FIST.**
    - **Problem:** the closed twitching lid is a pale disc that reads as a bandage. The bid hand is curled, not the open "bid" palm. It is safe, but it weakens the "my hand bid" read.
    - **Fix:** draw the twitch as a squinting lid plus tick lines on the eye, and open the bid hand (palm out, fingers together).

21. **1054–1100: A CROPPED BIDDER AND CHANDELIER.**
    - **Problem:** half a bidder's head and face peeks in at the left edge (x 0–40, y 400–480). The chandelier, the room's key light, shows only as bottom tips at the top edge.
    - **Fix:** move that bidder seat out of frame or fully in, and tilt up or show more of the chandelier.

22. **844–899: THE WINDOW IS ALREADY DUSKY BEFORE THE TURN.**
    - **Problem:** the pre-turn sky is pink and violet, so the 900–916 change to sunset has less contrast.
    - **Fix:** make it a clearer late-afternoon pale blue or gold sky before 900.

23. **901–903: THE SANDWICH SNAPS.**
    - **Problem:** it jumps from his belly to his shoulder in about 2 frames on the freeze. That is fine as a startle, but it reads as a pop.
    - **Fix:** use a 4-frame ease with overshoot.

24. **676–700: THE RISE LINES MEET THE CAPTION, AND THE CAPTION HAS A "?".**
    - **Problem:** the float rise lines under the hand sit on top of "floating" and "up?". The caption "up?" also has the only "?" glyph in the range; the brief says NO "?" lettering. That is a lead call for captions.
    - **Fix:** raise the rise lines or CAP_Y in the 657–665 gap, and decide on "?" in captions.

25. **628–636: THE SHAKE ARM LEAVES THE FRAME.**
    - **Problem:** the arm-shake swings his right arm off the left edge (628, 632, 636).
    - **Fix:** reduce the swing amplitude or reframe slightly (same camera as #5).
