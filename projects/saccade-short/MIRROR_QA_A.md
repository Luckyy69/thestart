# MIRROR QA A: frames 0-560 (report only)

I rendered stills from the merged `src/videos/mirror` at scale 0.4 (576x1024) and checked them in contact sheets plus PIL zoom crops of the hands and eyes. Frames checked: 0, 10, 20, 36, 44, 50, 56, 63-67, 69, 73, 80, 85, 87-92, 96, 100, 104, 108, 116, 124, 130, 138, 146-151, 160, 176, 186, 197, 198, 201, 206, 214, 222, 226, 229, 236, 239, 244, 250, 256, 262, 272, 280, 290, 296, 304, 310, 314-325, 332, 340, 345, 352, 353, 356, 365, 380, 389, 397-401, 408, 412, 420, 428, 436, 444, 450, 454, 456-458, 466, 474, 480, 488, 492, 495-498, 500, 503, 504, 511, 515, 519, 524, 532, 542, 550, 554, 556-558, 560.

Severity: **A** = channel-safety risk or broken key read, must fix. **B** = visible glitch or a gag that does not read. **C** = polish.

---

## A: must fix

**A1. Frame 65 (probably 64-66): "you" point blend: the arm flips and leaves a long pale rounded shape at hip height (PHALLIC READ + TANGLED ARM).**
- **Problem:** On frame 65 his right upper arm crosses in front of his belly. The forearm then sticks out diagonally down and to screen-left from the waistline, with the rounded hand at its end at hip or crotch height. It is a long skin-coloured rounded shape near the hips, which is exactly what the safety rules forbid. It lasts one frame (64 = arms down, 66 = at chest), so it is also a pop.
- **Cause:** `cast.ts` `youArm()`. The code calls `mixArmS(rest, P, sm(u/0.55))`, which blends two separately solved arms. Mid-blend, the elbow and forearm angles take the long way round: the elbow folds onto the belly and the forearm swings outward.
- **Fix:** Interpolate the wrist target in 3D, from the rest wrist to `Wp`, and re-solve `arm3` every frame with the same pole, instead of mixing two arm solutions. Or keep the wrist at or above mid-chest for the whole travel. Re-check 62-70 one frame at a time.

**A2. Frames 66, 88, 89: the point blend draws a translucent, ink-less lump of flesh on his chest.**
- **Problem:** On the in-blend (66) and the out-blend (88-89), the hand is a double exposure: two semi-transparent hand sprites with no outline, merged into a knobbly blob. On 89 it is a long horizontal blob across the belly. At phone size it reads as an unidentifiable fleshy shape, and the rules say blends must pass through a clean open hand. His forearm is also not visible on 66 (or on 69-87, where it is foreshortened), so the hand looks detached.
- **Cause:** `cast.ts` `youArm()`. `mixHand(flat → you, k)` cross-fades with the hand nearly edge-on (`pt: 1.5, D: 60`), and the cast_tn_hand blend fades alpha instead of blending per joint. The return trip (84-90) has the same problem.
- **Fix:** Never alpha-blend hand art. Blend per joint, with ink, starting from a palm-forward open hand. Or switch hand pose in one frame while the hand is held still in front of the chest (u > 0.55 only). Show a sliver of the forearm or sleeve behind the hand.

**A3. Frames 480-560 (every grab, OFF and frenzy frame): the operator's fists are never on the switch grip. His sleeves end in stumps, and the grip floats in front of his chest, then his chin, then his mouth (560).**
- **Problem:**
  - **Hands:** On 480 one sleeve points off to the right with no hand on the grip. On 492-497 the arm passes behind his head or the lever, and the red ball sits on his collar or chin. On 560 the red ball is at his mouth.
  - **Belly ring:** On 556-558 the console's black lamp ring is drawn over his coat belly, so it looks like a hole in his body.
  - **Key read:** 497 requires "the operator's hands on the grip".
- **Cause:** Depth order. The 3D lever (pivot at `SWITCH_FACE + 0.06`), the grip sphere and the lamp bezels draw in front of his card. `OP_DZ = 0.07` in `cast_mi_chars.ts` (`opCardO`) does not bring the fists in front of the grip as its comment claims. The arms are solved onto the grip, but the fists are hidden.
- **Fix:** Draw the operator's fists as a separate card layer in front of the lever, or raise `OP_DZ` until the fists clear the grip sphere (check that the coat then clears the lamp ring). Or move the lever pivot and lamps behind his card plane. Keep the grip at chest height, never at his face.

**A4. Frame 0 (and 0-62): the hook does not stop a scroll.**
- **Problem:** BEAN stands upright and stiff with his arms hanging, about 57% of the frame height. The "squint" reads as sleepy, nearly closed eyes: heavy lid bars with no visible pupils, one brow barely raised. He does not lean in. Nothing surprising or funny happens in frame 0, and the next 2 s only change his face. The brief asks for a hard suspicious squint straight into the lens, leaning in.
- **Cause:**
  - **Eyes:** `cast.ts` `suspicious()`: `h.top = .55*squint` plus `h.bot = .3*squint` closes the eyes into lines.
  - **Lean:** the only lean is `s.headDy = -4*Hk.lean`.
  - **Camera:** `C1hook` is a wide head-to-toe shot.
- **Fix:**
  - **Squint:** keep the pupils visible and narrowed (top ≈ .35, bot ≈ .2), one brow cranked up, the other down hard.
  - **Lean:** tilt the torso and head toward the lens (card forward plus a head tilt).
  - **Hands:** add a gesture, such as one hand on the chin or rubbing it, or pulling the lower eyelid down, kept away from the hips.
  - **Life:** add motion in 0-30, such as a slow suspicious lean-in or a head bob (loop-safe with `cyc()`).

**A5. Frame 497 ("off", a key read) and every OFF (503, 511, 515, 519, 556, 560): the iris is only half shut, so BEAN's face shows as a floating cut-out head over the dark blades. The eye-window is also cut off by the right frame edge.**
- **Problem:**
  - **Iris:** On the key frame 497 the aperture is still open about face-size. A round patch of BEAN's face with a pale bluish halo sits on the spiral blades, which reads as a decapitated sticker, not "the iris SNAPS shut". It is fully shut only on 498 and 500.
  - **Framing:** In the whole of C3switch, about 20-25% of the eye-window lies past the right edge. The lightbox also pokes in at the right edge as a cropped flat slab.
- **Cause:**
  - **Iris timing:** `story.ts` `boothAt`: `shut` ramps from `a-1` with `smooth(…/2)`, so it is around 0.5-0.8 on the OFF frame. `body_mibooth.ts` `FRAG_IRIS` then shows the picture through the octagon.
  - **Framing:** the `C3switch` camera framing.
- **Fix:** Make `shut` reach 1 on the lever's OFF frame: start the ramp at `a-2`, or snap it. Pan or widen `C3switch` so the whole eye-window and its brass bezel sit inside the frame, at least 80 px from the edge.

---

## B: visible glitches and gags that don't read

**B6. Frames 353-456 (C2friend): the friend gag does not read at phone size.**
- **Size and framing:** The friend's face is only about 6-8% of the frame width. A third to half of it is hidden behind the door jamb for the whole shot (353, 365, 399, 412, 436-456). The top 35% of the frame is empty pink wall, and BEAN is cropped at mid-thigh.
- **Eyes:** The friend's pupils sit centred or fixed (412, 428), so the "tennis-match" following does not happen.
- **Laugh:** The laugh (436-456) is a small, half-hidden face.
- **Cause:** The `C2friend` camera in `story.ts` (`Ba(1.45,2.1,0.26)` looking at `(-1.03,1.12,-1.12)`, fov 58) plus `FRIEND_L` / `DOOR_Z` (the brief already flags this as a weak point). The friend's look in `cast_mi_chars.ts`.
- **Fix:** Move the friend fully into the door opening, clear of the jamb and nearer the camera. Lower and tighten the camera so both faces are at least 12% of the frame width. Drive the friend's pupils from `gazeAt(2).x` with a lag.

**B7. Frames 389-456: the "boing" coil never leaves BEAN's head.**
- **Problem:** Zips come every ~10 frames and each coil lasts 12, so a spring sits permanently above his hair tuft. It reads as an antenna or prop, not a boing, and it sits against the friend's body.
- **Cause:** `fx.ts` line ~143, `d >= 0 && d < 12`.
- **Fix:** Shorten it to about 6 frames with a scale-from-0 pop, and place it beside the eyes. Or drop the coil and keep only the speed lines plus the sound.

**B8. Frames 316-321: the "can't" beat is mistimed.**
- **Mouth:** At 316-317 he wears a smile, and the key word 317 lands on a gap frame (veil, no pupils, smile).
- **Pose snap:** At 320→321 the hands-on-hips pose snaps in one frame: on 320 his arms hang at his sides, on 321 his hands are on his hips.
- **Hand drift:** The hands then drift (321 low near the belt front with fingers pointing down and in, 325 higher).
- **Cause:** In `cast.ts`, the `Hk.annoyed` blend into `hipArm` is too short or starts late, and `Hk.grin` / `focus` leave a smile.
- **Fix:** Blend the arms 312-324 over 8 frames or more. Put the scowl on from 314. Keep 317 out of the gap, or hold the scowl under it. Pin the hip contact point (fingers forward and down along the hip side, not toward the crotch).

**B9. Frames 96-116 (the wipe): no glass or steam is visible, so the circling palm reads as a wave.**
- **Problem:** BEAN appears to wave hello. On 108, right on "mirror" (107), his palm sits on his own cheek, overlapping the face.
- **Cause:** The `C1test` camera is so close that no glass edge, steam or wiped patch is visible (body `glassAt.wipe`). `wipeArm()` puts the hand centre only `0.3*UM` off the face centre.
- **Fix:** Make the steam fog plus the growing clear patch clearly visible (streaks, drips). Move the wipe path further screen-left or up, off the face. Keep the face clear on 104-108.

**B10. Frames 272-315: the strain ticks in shot 1 look like shot 2's speed lines.**
- **Problem:** Horizontal streaks on both sides of his head read as motion lines, which contradicts the point that he cannot see his eyes move.
- **Cause:** `fx.ts` line ~120, `sideTicks` (`Hk.tries`).
- **Fix:** Use curved temple-throb marks, sweat drops or a pulsing vein instead, never straight horizontal streaks.

**B11. Every shot-1 gap (147-150, 198-201, 226-229, 236-239, 272-320): the gap reads as a render dip, not as "vision off".**
- **Problem:** The veil washes the whole frame evenly, because the glass fills the frame and no rail or bulb shows. On the frame after each gap, the pupils come back semi-transparent under the fading veil (150, 201, 229, 239) instead of "simply at the new place".
- **Cause:** `glassAt.veil` fade-out tail (body / body_miglass). The `C1test` framing excludes the mirror rails.
- **Fix:** Make the veil a hard 3-frame step, at 0 on the return frame. Frame C1test so a sliver of the bulb rail or glass edge stays in shot, so the veil reads as the glass.

**B12. Frames 457-590 (C3switch composition): too much empty floor, and the operator is crowded at the edge.**
- **Problem:** The bottom ~40% of the frame is an empty bullseye rug with only the caption on it. The operator is small (face about 10% of the width), and the left edge cuts his shoulder (474). The scene reads as distant and slightly murky.
- **Cause:** The `C3switch` camera aim in `story.ts`.
- **Fix:** Aim higher and tighter on the operator, switch and eye-window: the whole eye-window, the plate and the operator's whole body. This goes together with A5.

---

## C: polish

**C13. Frames 322-352: the caption "can't." sits between his hands-on-hips at belt level, touching the hands.**
- **Fix:** Adjust `CAP_Y` for 317-352 so the caption clears the hands (`Mirror.tsx` CAP_Y).

**C14. Cut 352→353: continuity jump.**
- **Problem:** On 352 he scowls with hands on hips. On 353 his arms hang and his tongue is out, concentrating.
- **Fix:** Hold the hands on his hips into 353, then release them by about 365.

**C15. Frames 457-560: the operator's face is nearly identical to BEAN's** (same brown hair shape, eyes and nose). He stands right next to BEAN's face in the eye-window and reads as a BEAN clone.
- **Fix:** Make him distinct (`cast_mi_chars.ts` `drawCrew` / operator head), for example a different hair colour and style, a rounder small body, or a cream cap with the headset.

**C16. Frames 69-87: the "you" point reads, but only weakly.**
- **Problem:** The round fingertip pad with its curved nail line looks like a ball or coin held in a fist. The forearm is hidden, so the hand floats at mid-chest.
- **Fix:** Bring the hand nearer the lens so it looks bigger. Add a sleeve or forearm stub to it, and a short wrist overlap with the cuff.

**C17. Frames 397-401: the zip itself is small at phone size.**
- **Problem:** The pupils are about 7% of the frame width, and the smear is subtle. The motion depends almost entirely on the speed lines placed beside his ears.
- **Fix:** Use a tighter C2friend (see B6) and a stronger pupil smear.

---

## What passed

- **Hands:** No hand anywhere in 0-560 reads as a raised middle finger or a lone upright finger.
- **Gap eyes:** On 147-149, 198-200 and 226-228 the eyes are clean, with no slivers, half-irises or broken pupils. The pupils are whole on return.
- **Watermark:** The top-left corner is clear in every frame checked: no bulbs, clock or porthole over it.
- **Text:**
  - The "ON|OFF" plate is readable, about 7.5% of the frame height.
  - Captions are spelled right.
  - None of the old placeholder labels show.
- **Cuts and frames:** No black frames. The hard cuts at 353 and 457 are clean.
- **Lighting:** The bathroom light is warm and clear, with the window glow behind BEAN.
- **Frenzy:** The lamps (red/green), the clunk stars and the sweat all fire.
