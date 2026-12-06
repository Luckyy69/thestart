# FINGER_QA_A: "Puppet Fingers" QA, frames 0-510 (reviewer A, report only)

I rendered about 190 stills from the main source at scale 0.4. They cover every 8 frames, with every 1-2 frames in the dense windows. The findings are ranked by severity: A = must fix before render (it breaks the viral read or is a visible glitch), B = clearly visible defect, C = polish.
Frame numbers are global. Files are under `src/videos/finger/`.

## A: must fix

**1. 104-219: there is no forearm shot, and the ripple can't be seen. The viral test (a) fails.**
- **Problem:** The camera never glides down to the forearm (planned for 104-112), and there is no push-in at 186-204. 114-204 is the same medium shot as the wiggle. The forearm is a thin, pale strip at the screen-right edge, about 8% of the frame width. The "lumps" are faint, light blobs with a few tick lines, and they don't read as anything travelling under the skin at phone size.
- **Cause:** In `story.ts:487-488`, `C2arm` is almost identical to `C2hand`. Its eye is (0.36,1.22,0.45) and its look target is (0.25,1.13,-1.33), which is the hand height, not FOREARM_MID_L (0.43,0.92,-1.31). `C2arm(219,1)` only moves 4 cm. In `cast.ts:195-207` the ripple swell is `0.021 * ripple` m, with no ink or shading on the lumps.
- **Fix:**
  - Retarget `C2arm` to FOREARM_MID_L, about 0.6 m away, so the forearm fills 40% or more of the frame height and the hand stays at the top of the frame.
  - Glide there over 104-114 (at least 18 frames, eased), then push about 25% closer over 186-204 using `D.push`.
  - Make the lumps about 3x larger (0.06), with a darker skin shade on their lower side and an ink crease line that travels with each lump, so the crawl reads.

**2. 0-110: the hero hand is small.**
- **Problem:** In the hook (0-62), the raised hand is about 12% of the frame width. In the wiggle (74-100) it is about 20-23%. The frame is centred on BEAN's face, and the bottom third of the hook is table front plus checked floor.
- **Cause:** `C1hook` and `C2hand` (`story.ts:486-487`) look at the face or chest.
- **Fix:**
  - Hook: frame BEAN plus the hand, with the hand at 18% or more of the width, and crop the dead table and floor.
  - Wiggle (C2hand): put the hand at 30% or more of the width, in the upper-right third, with the face still in frame. The brief asks for 25% or more.

**3. 0-219, and again at 502: a lighting seam crosses BEAN's face and torso.**
- **Problem:** A hard vertical tone step runs through his right eye, cheek and the shirt stripes. The screen-right half is darker and greyer, so his right iris reads grey while the left reads brown. It is clearest at 73-74, 104 and 156.
- **Cause:** The sun shaft, haze slab or window-frame shadow edge crosses the seated BEAN card with no guard cylinder. Look at the kitchen sun layers in `lightfx.ts` and `lightfx_place.ts`.
- **Fix:** Add the soles-to-head guard cylinder (r ≥ 0.35) around BEAN_SOLES for every desk lightfx layer, or soften or move the shaft edge off the card.

**4. 0-219 and 502-506: the raised arm is disconnected.**
- **Problem:** The raised forearm is a straight stick rising from behind the table edge beside his torso. No upper arm or elbow joins it to the red sleeve, so the sleeve ends in a pill with nothing coming out of it. This is very visible in the close wiggle shots (74-200).
- **Cause:** In `cast.ts:178-207` the arm parts are hidden or occluded. Either the upper arm is drawn behind the torso, or the elbow at ELBOW_L sits below the table top.
- **Fix:** Draw the upper arm from the sleeve down to a visible elbow resting on the table top (ELBOW_L y 0.71 is above TABLE_Y 0.68). Keep the elbow in front of the torso card and outline the elbow bend.

**5. 205-214: the forearm iris is far too fast, and its first frames are a flat colour.**
- **Problem:** The circle's diameter grows by about 21% of the frame width per frame at 206→208 and about 27% at 208→210. The frame is covered by about 214, so the 15-frame iris really plays out in about 9 frames. At 205-206 the inside of the circle is an almost flat dark-blue curtain.
- **Cause:** `IRIS` / `irisAt` in `story.ts:148-153`. `coverR * trap(...)` grows nearly linearly in area terms, and the centre is low on the forearm.
- **Fix:** Use an ease-in curve on the radius, capped at 12% of the frame per frame. Start it about 200, or end it about 222. Aim the theatre layer's camera so the puppets and footlights sit at the circle's centre during 205-210.

**6. 314-326: the camera whips off "FOREARM" on the key word.**
- **Problem:** "forearm" is spoken at 314, and the camera starts panning right at that moment. The sign is cropped to "OREARM" at 318, "REARM" at 320 and "ARM" at 322. The pan moves about 23% of the frame width per 2 frames, which reads as a whip.
- **Cause:** In `story.ts:514`, `C3bridge(312,1)` goes to `C3palm(330)`, so the move runs during the key word.
- **Fix:** Hold `C3bridge` still until about 322, then glide 322-340 to the palm, and accept "palm" (332) landing late. A better option is one wider still frame that holds both FOREARM and PALM for 314-346.

**7. 459-502: the turn frame isn't side-on, and it's mostly empty.**
- **Problem:**
  - `C5turn` is a distant, front-on, high wide shot, and the bottom ~40% of the frame is an empty dark-purple floor.
  - The stagehand is about 12% of the frame height, and the lever handle about 6% (the brief asks for 10% or more).
  - The five puppets are about 3% of the frame width each.
  - Cause and effect can't be read at phone size.
- **Cause:** `story.ts:497`: `C5turn` is at Th(-1.3,3.6,5.5), looks at y 1.9, fov 64.
- **Fix:**
  - Bring the camera down and in, side-on (looking roughly along x from house left), so the stagehand, lever, spot fixture and stage deck fill the frame.
  - Drop the look target to about y 1.2, narrow the fov to about 45, and crop the floor.

**8. 469-501: the spotlight has no visible beam, so the light change has no readable cause or target.**
- **Problem:**
  - There is no cone from the fixture lens (left column) to the ring puppet. The only bright change is a hard diagonal wedge on the top-left proscenium, which looks like it comes from off screen.
  - From 477 on, the brightest spot is the TENDONS sign, not the ring puppet. The ring puppet's pool is faint.
  - The whole frame goes murky purple, which is the known risk.
- **Cause:** The spot beam layer in `lightfx.ts` (`spotLens`/`spotAim` in `story.ts`). The beam is either not drawn or not visible from C5turn, the spot frustum hits the sign, and the wedge is the spot's shadow camera or a proscenium spill.
- **Fix:**
  - Draw a visible volumetric cone, an additive haze card running from `spotLens` to `spotAim`.
  - Aim the cone below the sign at the ring puppet's chest.
  - Raise the blue house fill so the puppeteers, stagehand and stage stay readable.
  - Remove the top-left wedge.

**9. 463-501: the stagehand lets go of the lever and teleports.**
- **Problem:** Between 464 and 466 the stagehand jumps about 80 px (at 0.4 scale) to the left. From 466 his arm points left, holding nothing, while the lever stays to his right. At 472-476 the lever handle crosses his torso. The empty-handed pose is held to 501.
- **Cause:** The stagehand cast card (`cast_ptr.ts` or `cast_p3.ts`) doesn't follow `leverGrip(id,t)` after the throw, and its base x snaps.
- **Fix:** Keep both hands IK'd to `leverGrip` for 459-502, keep STAGEHAND_L fixed, keep his body on the far side of the lever's swing plane, and change poses along a path of 8 frames or more.

**10. 219-459: the finger puppets are too small for the "BIG, countable" rule.**
- **Problem:** In C3stage and C4wide, each puppet is about 5-6% of the frame width and about 9% of its height. The puppeteers above them are much bigger. The "ta-da" bow (238-253) and the dance hops (371-448) barely read: the puppets look static at 240-268. The ray burst sits off-centre, behind the thumb and index puppets (252).
- **Cause:** `C3stage` and `C4wide` (`story.ts:491,494`) frame the whole proscenium.
- **Fix:** For "puppets" (219-270), frame the stage deck and the five puppets at 15% or more of the width each. Bigger hops and bow amplitude also help. In C4wide, crop the valance and footlight apron so the puppets grow.

**11. 414-501: the TENDONS sign covers the strings it labels.**
- **Problem:** The sign flies in at the centre, right across the five strings, and the strings run behind it. No painted arrow at the strings is visible. The brief puts the sign at the side (TENDONSIGN_L x -1.75).
- **Cause:** The sign position in `sets_theatre.ts` or `props.ts` is off-contract, or it is centred.
- **Fix:** Hang the sign at TENDONSIGN_L, left of the string bank, 1-2 cm in front of its board, with a big painted arrow pointing at the strings.

## B: clearly visible defects

**12. 120-200: the ripple "!" marks pop between two positions.**
- **Problem:** Every 10 frames, the "!" jumps between the right side of the forearm and a spot over BEAN's shirt. Examples: 169 shirt → 170 right, 179 right → 180 shirt. When it is over the shirt (142, 160-168, 180-198) it reads as a stray mark on his chest.
- **Cause:** `fx.ts:95-97`: `Math.floor((f-120)/10)%2` hard-switches `j`, and `dx -0.4` lands it on the torso.
- **Fix:** Keep the mark on the outer side only (dx > 0) and follow the travelling lump. Alternatively, cross-fade over 4 frames or more, with an `avoid` for the torso.

**13. 104-204: BEAN looks the wrong way.**
- **Problem:** On "watch your forearm" and "Something's moving in there", his pupils look down to screen-LEFT, away from the raised forearm on screen-right.
- **Cause:** The `lookArm` / `stare` eye target in `cast.ts`. The pupil offset sign is flipped for the left arm.
- **Fix:** Aim the pupils at FOREARM_MID_L's screen side (down-right).

**14. 219-501: the strings cross the FOREARM sign and are too thin.**
- **Problem:** All five strings are drawn in front of the FOREARM sign's letters. They are about 1 px at 0.4 scale, roughly 2.5 px at 1080 wide, which is under the 3 px minimum.
- **Cause:** `stringPath` and the string draw (`props.ts` or `sets_theatre.ts`): the bars are behind the rail sign, or the strings sit in front of it.
- **Fix:** Route the strings behind the sign (z behind FOREARMSIGN_L) or raise the sign above the bar line, and make them 4 px or more with an ink edge.

**15. 219-501: the puppeteers' heads overlap.**
- **Problem:** The five heads overlap their neighbours like a stacked collage, and their arms and controls make a jumble. During the wave (316-322), waving arms cross the neighbours' faces and mouths.
- **Cause:** In `cast_ptr.ts`, the head size is too large for PTR_X spacing of 0.45, and the wave arc swings inward.
- **Fix:** Scale the heads to about 0.8x, or stagger them in depth or height, and make the wave arc go up and outward, never across a face.

**16. 322-352: the PALM helper's head floats.**
- **Problem:** The head hovers well above the overalls, with no neck and a gap of about half a head. He also isn't holding the palm string, which starts at the desk corner.
- **Cause:** The helper card offsets in `cast_ptr.ts` or `cast_p3.ts`, plus the start point of `palmString`.
- **Fix:** Seat the head on the body and start the string in his tugging hand.

**17. 316-326 and 352: signs and heads are cropped, and the watermark overlaps a hat.**
- **Problem:** PALM is cropped at the right edge ("PA" at 322, "PALM" clipped at 324). FOREARM is cropped at 316-324. Puppeteer heads are cut by the top edge at 320-324. The watermark sits on a puppeteer's hat at 322 and on a puppeteer at 352.
- **Cause:** The pan path between `C3bridge` and `C3palm`.
- **Fix:** This is solved by finding 6. Keep every sign fully in frame while it is on screen.

**18. 469 and 479-481: CLUNK! is clipped by the floor.**
- **Problem:** On its first frame (469) the bottom of the letters is cut off by a horizontal edge, and it sinks the same way on exit (479).
- **Cause:** The CLUNK card in `fx.ts` is placed below or behind the stage-front or floor plane and gets depth-occluded.
- **Fix:** Lift it about 0.2 m, or render the fx card with `depthTest: false` / renderOrder on top. It must stay inside the frame and fully visible.

**19. FX lands over signs and faces.**
- **Problem:**
  - At 477-485 the puppets' "!" marks sit on the TENDONS letters.
  - At 432-440, music notes sit on the "O" of TENDONS.
  - At 238-244, ta-da sparkles land on the index and middle puppets' faces.
  - At 78-80, a wiggle tick sits near the top edge beside the watermark row.
  - At 82-100, wiggle ticks sit on BEAN's upper sleeve instead of at the fingertips.
- **Cause:** In `fx.ts`, these fx have no `avoid` for signs or puppet faces. The wiggle ticks' `fingerTipAt(id,t,i)` (`fx.ts:91`) seems to resolve to the wrong point during C2hand.
- **Fix:** Add `avoid` boxes for the sign rects and puppet heads, put the puppets' "!" above the heads but below the sign, and check `fingerTipAt` for the raised hand.

**20. Captions cover characters.**
- **Problem:**
  - At 240-268, "puppets." sits on the puppets' feet and the footlights.
  - At 284, during the tilt, "muscles" covers the puppets' heads.
  - At 154-168, "Something's" covers BEAN's resting fingers.
- **Cause:** The `CAP_Y` ranges in `Finger.tsx` (.90 for 219-365, .88 for 74-219).
- **Fix:** Use about .94 in 219-300, or move the camera so the deck sits higher. Nudge to .90 in 150-180.

**21. 54-74: the hook glide is short and the tag shrinks.**
- **Problem:** The glide from the hook to the wiggle takes about 14 frames (60→74), and the brief asks for 18 or more. During it, the "MUSCLES: 0" tag shrinks to about 3.5% of the frame height (66), under the 6% minimum. Across 17-66 its right edge sits within about 3% of the frame edge.
- **Cause:** `story.ts:512` (`C1hook(54,1)` → `C2hand(76)`), and the tag's `k`/`h` in `fx.ts:87`, which shrinks with the camera.
- **Fix:** Start the glide at 50, or end the tag at 60 before the move. Pin the tag at 6% or more of the frame height and keep it 6% or more inside the right edge.

**22. 108, 110, 154, 182: two mouth drawings overlap.**
- **Problem:** During mouth changes, two mouth drawings show at once. An "o" over a faded squiggle reads as a moustache (110, 154, 182), and the 108 tongue reads as a dark blob.
- **Cause:** The mouth cross-fade in the cast_nb face drawing.
- **Fix:** Snap mouth swaps (no alpha blend) or cross-fade over 2 frames or fewer, and redraw the tongue-out mouth.

**23. 210-310: FOREARM and the puppeteers are revealed early, and a stray line shows.**
- **Problem:** The FOREARM sign and all five puppeteers are fully visible from the iris (210) through C3stage. That spoils the tilt-up reveal on "forearm" (314). The palm string also shows from 219 as an unexplained white diagonal line across the curtain beside the little puppet.
- **Cause:** `C3stage` (`story.ts:491`) frames the bridge, and the palm string is always on.
- **Fix:** Frame C3stage below the bridge rail (deck and puppets only) until the tilt. Show the palm string only from about 326, or make it clearly read as a string, with an ink edge and a visible end in the helper's hand.

## C: polish

**24. 0-62 and 502-510: the desk lamp is cut at the left edge.**
- **Problem:** The shade is in frame but the arm and base are cut, so it reads as a floating blue cone. This is the known risk. In shot 6 (502+) the lamp is the visible light cause, so it should read whole.
- **Cause:** The `C1hook` / C6flat framing, or LAMP_L placement.
- **Fix:** Pan about 0.15 m left or move LAMP_L inward so the base, arm and shade all read.

**25. 364-501: unexplained grey shapes are cut by the top edge, and the stagehand's face is red.**
- **Problem:** In C4wide, grey shapes are cut by the top edge in both upper corners (364-458). In C5turn a grey pipe hangs from the top edge (459-501), and a brown seat-back sits cut at the bottom-left. The stagehand's face is tomato-red from 466. If that is an effort flush it collides with BEAN's meme-only red face.
- **Cause:** Flies props in `sets_theatre.ts`, and the stagehand drawing.
- **Fix:** Pull the flies props out of the camera frustum or frame them whole. Make the stagehand's effort read with gritted teeth and ticks instead of a full red face.

Checked and fine:
- The hard-cut captions at 459 ("Now") and 502 ("Lay") show no previous word.
- The tag is only on 17-68, and the spotlight is dark before 469.
- The watermark corner is clear of readable text everywhere except finding 17.
- Five fingers are countable on the raised hand at 0-74 and 104-204.
