# GHOST_QA_B: "Ghost Colours" QA, frames 620–1128 (reviewer B, report only)

**How I checked:** I rendered stills from the main source (`src/videos/ghost`, comp GhostShort) at scale 0.4, which gives 432x768 images. I sampled about every 8 frames, and every 1–2 frames around each listed hotspot. I also rendered extra frames at 757, 882–890, 1006–1009 and 1090–1094 to confirm the pops. Frame positions in px are given in final 1440x2560 terms unless noted.

**Severity:** A = a glitch or brief violation; must fix before render. B = clearly visible, or a gag that doesn't read; should fix. C = polish.

**What passes:**
- The loop is clean. 1128 against 0 differs by an RMSE of 2.1 % above the caption band, which is smaller than the 1127→1128 step.
- All on-screen words are spelled right.
- The meme bubble stays clear of the watermark.
- The dab lands on the nose at 1000.
- The thumbs-up hand is clean.
- No lone upright middle finger anywhere.

---

## A: must fix

1. **886, 888, 889: THE RUG FLICKERS OUT in C4shutter.**
   - **Problem:** at 886 and 889 the whole round rose rug vanishes, leaving bare wood with the flood pool. At 888 its lower-left part is missing. 880, 882–885, 887 and 890 are normal. These are unplanned 1-frame pops on a still camera.
   - **Probable cause:** the rug mesh (`sets_eye.ts` ~l.196–197: CircleGeometry at y = 0.006, `receiveShadow`) loses the depth or sort fight against the floor boards or the flood floor-pool decal (`lightfx_place.ts` EyeFx flood) as C4shutter creeps its `d` drift. The window shadow shapes are drawn but the rug isn't.
   - **Fix:** lift the rug to y ≈ 0.015 with `polygonOffset` (-1/-1) or `renderOrder` above the boards. Make sure the flood pool is NOINK, `depthWrite: false`, and rendered after the rug. Re-check every frame 857–892.

2. **936–937: THE FIXATION DOT VANISHES from the phone screen** 2 frames before the meme cut.
   - **Problem:** it is present at 926–934 and gone at 936–937. This breaks "plain white + the dot" exactly as the payoff line starts.
   - **Probable cause:** `body_gh.ts` PhoneScreen puts the dot only 0.6 mm in front of the screen (`dot.position.z = 0.0006`). The DenFx `WallWash` quad sits 2 mm in front (`lightfx_place.ts` l.97), and the C5screen end-key drift (0.005) changes the depth or sort outcome.
   - **Fix:** give the dot `depthTest: false` and a higher `renderOrder` (or a 2–3 mm offset), and keep the wash `depthWrite: false`.

3. **1088–1096: THE FOLLOW SIGN SHRINKS AND FLOATS FREE of his hand** instead of going straight down out of frame.
   - **Problem:** at 1090 the sign is big. At 1092 it is half size and beside the fist, not in it. At 1094 a tiny "FOLLOW" sign stands by his hip on the grass while his fist is empty. That is a stray, unreadable mini-label, and it breaks "in his grip" and "straight DOWN".
   - **Probable cause:** `cast.ts` l.157–168. `kB` telescopes the sign (scale → 0 over 1088–1096) while `armL` blends to `restArm` (l.161), so the hand leaves the grip point. `gy` lerps only to 0.5, not below the frame.
   - **Fix:** keep the fist on the pole: drive `grip` down with `down` (gy → past the frame bottom) and the arm with `wristFor(grip)` until the sign is out of frame. Drop the `kB` shrink, or exit the sign at full size, then release the arm.

4. **758: 1-FRAME POP.**
   - **Problem:** BLUE goes from the sleepy, hat-tilted face (757) to a straight hat and a happy open-mouth grin (758), then back into the slump (760).
   - **Probable cause:** `cast_gh_chars.ts` l.219 covers `f >= 726 && f < 758`, but droop = `grow(758, 770)` is 0 at 758. The droop branch (l.221) doesn't run, so the head falls back to the default face and `hatTilt` 0.
   - **Fix:** extend the hold to `f < 760`, or run the droop branch from `f >= 758` regardless of the droop value, keeping hatTilt 0.32 and the sleep face.

5. **959–967: THE "PAINT STROKE" BEAT READS AS A SCANLINE OR DOUBLE-EXPOSURE GLITCH.**
   - **Problem:** 30 horizontal bands tinted red, yellow, blue, green and pink, with dark seams, run across his face, hair and legs. At phone size it looks like the striped shirt pasted over his face, or a broken video signal, not paint strokes. It also hides the horror face exactly as "I'M NOT REAL?!" lands (960–965).
   - **Probable cause:** `cast.ts` `ghostDraw` l.308–323 (`strips = 30`, `source-atop` colour fills at 0.32 alpha + 3 px dark seams).
   - **Fix:**
     - Keep the face region out of the effect (mask from the neck up), or limit it to the OUTLINE: break the ink rim into a few thick, offset brush dabs.
     - Use 6–8 wavy strokes, not 30 flat bands, and no colour tint over the skin.

6. **762–892: THE "ASLEEP" POSE DOESN'T READ AS ASLEEP.**
   - **Problem:** BLUE sits upright with two fists clasped knuckle-to-knuckle under his chin, on top of the dial (zoom at 768). It reads as praying or clutching the dial, not slumped head-on-arms. The fists touch his chin, and the forearms are drawn over the dial's gold rim. The same pose persists tiny in C3win and C4shutter until the jolt.
   - **Probable cause:** `cast_gh_chars.ts` `foldA` (l.189–192) targets `DIAL_TOP + 0.035` just in front of the dial, so the hands meet at the centre top of the dial. The head is never lowered onto them (`hcS` only slumps slightly). The big dial hides the desk top the brief wants him lying on.
   - **Fix:**
     - Fold the arms on the desk BESIDE the dial, or lower the dial, and drop the head (tilt about 0.5, cheek on the forearm) clearly below its awake height.
     - Never put the hands in front of the chin.
     - Add the drool or bubble snore for a stronger read.

7. **857–878: THE TURN'S CAUSE AND EFFECT DON'T READ.**
   - **Problem:** the eyelid shutter snaps up (858–864) behind the lit YELLOW! box, so in C4shutter the roller blind is almost entirely hidden by the sign: only its bottom edge and lashes show at 857–858. The window was already plain white since 792, so "the sunbeam floods in" is only a mild warm lift on the floor (compare 857 with 878). There is no sun disc or visible source.
   - **Probable cause:** YELLOW_L (0, 2.95, -1.3) sits in front of the shutter housing, and C4shutter is framed at the same height.
   - **Fix (any of these):**
     - Turn the YELLOW! box off or swing it aside at 857.
     - Re-frame C4shutter lower or tilt it up so the blind is visible below the sign.
     - Give the outside a blazing sun disc and a clear before/after: the room is dim until 858, then a big gold flood, haze shafts and bloom over 860–878.

## B: should fix

8. **980–984 (also 970–979): THE POKE HAND IS A LONE FINGER WITH NO THUMB.**
   - **Problem:** the back of the hand faces the camera, one finger points DOWN, the other three are curled, and the thumb is not visible (zoom 982). The poke then holds on the chest centre to the cut. It is not upright, but it is the same silhouette the hand law forbids, just inverted, and it sits at chest centre on a push-in.
   - **Probable cause:** `cast.ts` memePlan l.217 uses `tnHandP("point", -1, false)` with the back of the hand to the camera, and the arm stays on its target after `M.poke` returns to 0.
   - **Fix:**
     - Rotate the hand so the thumb reads (side view, thumb up along the index).
     - After 980, return the hand to the see-through raised pose instead of holding the point.

9. **967–984: HIS EYES GO BLANK WHITE.**
   - **Problem:** the horror pupils (`h.R = 4.6`) are invisible at phone size, and the ghost wash greys the whites. He reads as eyeless or zombie rather than horrified, through the whole bubble and poke hold.
   - **Probable cause:** `cast.ts` l.201 (pupil radius 4.6) together with GHOST_A/HEAD_A alpha.
   - **Fix:** keep the pupils tiny but with a heavy black dot (about 2x) plus a highlight, or keep the eyes at full opacity above the ghost wash.

10. **970–980: THE POKE GAG DOESN'T READ.**
    - **Problem:** the contact point is low on the belly. Both translucent arms overlap the sofa's black cushion outlines, which show through him, so arm and sofa lines merge into a tangle. The C6poke push-in ends at 980 with him still small, and the only clear cue is the tiny ring fx, which reads as a crosshair.
    - **Probable cause:** `cast.ts` l.213 puts the watch-check forearm at `mU(-0.06, 0.74)` (belly height). The meme ghost alpha is 0.44 with a busy sofa behind. C6poke is in `story.ts` l.581.
    - **Fix:**
      - Raise the forearm to chest level, angled, with the elbow out.
      - Push in tighter (head + forearm).
      - Raise the arm alpha locally, or darken the sofa behind the contact point.
      - Show the fingertip clearly emerging UNDER the forearm with a small "through" puff.

11. **948–953 (seen at 952): THE SEE-THROUGH ARMS TANGLE ACROSS THE BELLY.**
    - **Problem:** while the hands rise, both translucent forearms cross horizontally over the tummy (one over the other) before reaching the raised pose.
    - **Probable cause:** `cast.ts` l.189–190: `mixArmS(restArm, seeArm, sm(M.hands))` interpolates through the body midline.
    - **Fix:** blend through an elbows-out key, or blend elbow and wrist positions in arm space so the hands rise up the sides.

12. **686–689: EXPRESSION POP.**
    - **Problem:** the sleepy face at 684 jumps to a happy open grin with no hat tilt at 686–688, then to the grimace and brace at 690.
    - **Probable cause:** `cast_gh_chars.ts` l.210: the sleep hold ends at `f < 686`, but the brace branch only starts when br > 0.001 (688+).
    - **Fix:** extend the sleep hold to the start of the brace (or start the brace at 686) and blend the face, so there is no default face in between.

13. **690–726: THE BRACE ARMS ARE DRAWN OVER THE DIAL BEZEL and sliced by a circle at the dial face.**
    - **Problem:** the screen-right sleeve and forearm lie on the gold rim and are clipped in a crescent along the face edge (zoom 690). They look cut off or melting into the dial.
    - **Probable cause:** `cast_gh_chars.ts` l.290–296: the front-arm card clips only the dial FACE (`P.dial` radius), not the bezel.
    - **Fix:** clip with the outer bezel radius (or draw the arms behind the whole dial), and route the grip hands to the desk edges outside the rim.

14. **790–856: C3win CREW TOO SMALL, so the crank and cheer don't read.**
    - **Problem:** each head is about 5 % of the frame height and the crank arcs are about 10 px at phone size, so "RED + GREEN crank together" and the cheer are barely visible. The top 25 % of the frame is empty wall and ceiling (C4shutter has the same issue).
    - **Probable cause:** `story.ts` C3win l.571 (z 4.85, looking at y 1.74, fov 51).
    - **Fix:**
      - Lower the look point to about y 1.2.
      - Move in to z of about 3.6, keeping YELLOW! and the window rim in frame.
      - Or add a short cut-in or push to the dials at 795–815.
      - Enlarge the crank arcs and confetti.

15. **766–856: "Zzz" PLACEMENT.**
    - **Problem:**
      - At 766–770 the fading big "Z" sits over his hat crown.
      - During the 772–790 glide it is cropped at the right frame edge (776: only "Z z").
      - In C3win it floats in the middle of the WHITE window, far from BLUE's head. It reads as coming from the window, and the white letters with grey edges are low-contrast on the white glass (792–856). This is the "Zzz over the window" risk, confirmed.
    - **Probable cause:** `fx.ts` l.185–189: the offset is `S + dir*0.5*sz, -0.75*sz` with sz ≥ 440 px (huge in the wide shot), and the direction points toward the frame centre.
    - **Fix:**
      - Scale sz with the head size (≥ 6 % but anchored above BLUE's head).
      - Clamp it inside the frame.
      - Use dark-outlined blue-filled Z's when they sit over the white window.

16. **857: THE CUT DROPS CONTINUITY.**
    - **Problem:** at 856 Zzz is on and RED + GREEN have their fists up cheering. At 857 the Zzz is gone (BLUE is still asleep until 868) and both are standing with their arms down.
    - **Probable cause:**
      - `fx.ts` draws Zzz only in `id === 3`, though `sensorAt(4).zzz` is 1 until 866.
      - `cast_gh_chars.ts` id 4 (l.259–263) has no cheer carry-over.
    - **Fix:**
      - Draw Zzz in shot 4 too, fading 866–870.
      - Start shot 4 with the cheer pose easing down (857–862) into the startle.

17. **829–892: "YELLOW!" IS UNDER THE 6 % LABEL MINIMUM.**
    - **Problem:** the letters measure about 43 px of 768, about 5.6 % of the frame height, in both C3win and C4shutter.
    - **Probable cause:** YELLOW_W/H 1.5 x 0.5 at camera distance about 6 m.
    - **Fix:** enlarge the box or the glyph size by about 15 %, or frame tighter (see item 14).

18. **1004–1038: THE PAINTER IS CROPPED at the right frame edge.**
    - **Problem:** after the proud step back (+0.1 m), his palette arm and the palette are half out of frame through the present and the nod.
    - **Probable cause:** `cast_gh_chars.ts` `painterAt` (+0.1*proud), PAINTER_L x 0.5, with C7studio aimed at x -0.05 (`story.ts` l.583).
    - **Fix:** aim C7studio at about x +0.1, or step him back in z instead of x.

19. **985–999, 1003–1004 and 1008: BRUSH TIP ON THE PORTRAIT'S EYE, then across the painter's face.**
    - **Problem:**
      - The hover rest and the post-dab flick put the brush tip on the canvas BEAN's screen-right EYE: it looks like he is poking the eye.
      - At 1008 the brush shaft crosses the painter's own eye and beret during the ear tuck.
    - **Probable cause:** `cast_gh_chars.ts` l.426–430: `hov` [0.07, -0.06] and flick `-0.08*UM` send the tip up and right of the nose, which is the eye. The `earA` path passes over the face.
    - **Fix:**
      - Hover below and right of the nose (cheek or air, off the canvas surface).
      - Flick down and away.
      - Route the ear tuck behind the head (arm layer under the head until the brush is behind the ear).

20. **1100–1108: THE INVERSION RIPPLE DOESN'T START FROM HIS HANDS.**
    - **Problem:** at 1104 the ripple disc sits beside his right hip, in empty lawn right of his body, because the camera is mid-glide from C8follow (BEAN left of centre) to C1hook.
    - **Probable cause:** `story.ts` WIPE.c is a fixed [720, 1500] screen point, and the glide runs 1098–1129.
    - **Fix:** make WIPE.c follow the projected HANDS_L, or finish the glide before 1100 (glide 1086–1104).

21. **893–937: THE PHONE SCREEN IS CREAM, NOT WHITE.**
    - **Problem:** it measures (245, 243, 231), a warm off-white, against the stare's pure #FFFFFF, so "the same white you just looked at" is weaker. At 920 the white caption "saw…" sits on the white screen.
    - **Probable cause:** a warm grade or post on the den look over `GH_PAL.screen`, even with `toneMapped: false`.
    - **Fix:**
      - Exclude the screen from the warm grade, or push the screen colour to compensate.
      - Raise CAP_Y for 917–937 above the screen bottom, or keep the strong halo very dark there.

## C: polish

22. **1039–1095: FOLLOW BADGE.** The FOLLOW pill carries a red "+" in a white circle. It reads like a platform follow-button UI or a first-aid cross, and it is an extra symbol beyond the exhaustive text list. **Fix:** drop the badge, or make it a heart or sparkle that doesn't resemble UI (`cast.ts` follow pre-layer).

23. **640–656: THE YAWN.**
    - The yawn lines are drawn over his raised screen-left hand (646–656).
    - The raised screen-right fingertips touch or crop at the right frame edge (648–650).
    - **Fix:** start the yawn lines at the mouth, toward screen-left between the head and the hand (`fx.ts` yawn lines), and bring the yawnUp hands in by about 0.05 m (`cast_gh_chars.ts` l.186).

24. **893–984: THE DEN'S TOP 20–25 % IS A MURKY CEILING.** It is a blotchy beige-pink cloud-like gradient above the wallpaper that reads unfinished. The studio's busy brain-fold ceiling also sits behind the watermark (985–1038). **Fix:** use a cleaner ceiling (crown moulding plus a flat warm plaster tone) in `sets_den.ts`, frame the den lower, and calm the fold texture in the watermark corner (`sets_studio.ts`).

25. **Small reads.**
    - Captions trail the key word by about 2 frames ("get" on "tired" at 644, "opposite:" on "yellow" at 829; CAP_WORDS in Ghost.tsx).
    - The crew "hard hats" read as baseball caps.
    - The flood "shield" (864–892) is a hand over the eyes, which reads as a facepalm rather than a visor (`shield()` target `hp2([-0.3, -0.62])`; raise it about 0.1 above the brows).
    - The cat on the sofa reads as a sausage with a pipe stub at C5screen's left edge (928–937).
