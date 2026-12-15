# DREAMS QA: "Dreams" (DreamsShort), frames 0-678: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp DreamsShort (main entry, src/videos/dreams) with the hook,
captions and watermark ON.

What I checked:
- **137 stills at scale 0.4**: every 10th frame 0-670, every key-word frame on the brief's list, every cut ±2 (243-250, 524-528), the hook
  out (62/75/76) and 677/678 (vs 0/1/2).
- **57 stills at scale 1**, zoom-cropped: 0, 54, 57, 60, 100, 116, 118, 122, 126, 141, 178, 234, 248-278 (c1 press + cheer), 310, 372, 377,
  388-396 (palm brush), 430, 446, 466-520 (lid lift / peek / shrug), 543, 546, 566, 586-600 (FOLLOW rise), 640-660 (poof + flop).
- I measured the luma at the seams and the loop, and the FOLLOW cap height in pixels.

My stills are deleted, and so is every bundle my runs made (each one checked as a main-entry DreamsShort bundle before I removed it).

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 9 B, 8 C.**

## Passes
- **THE LOOP 678 -> 0 is seamless.** The mean luma difference below the hook band is 1.67/255, about the same as 0->1 (1.61). The pose,
  the bubble, the moon and the camera all match.
- **The hook** is fully on at frame 0, fades 62-75, and is gone by 76. BEAN's face, the pancake bubble (top at about .385) and the moon all
  sit below .36.
- **The cuts are clean.**
  - 245 sits under a full lilac-cream wipe from 242 to 248 (luma 242, never black). The iris opens at 250.
  - 526 is a hard cut (diff 68.8, then 0.8).
  - There are no black frames. The darkest frame is 470 (luma 78).
- **BED RULES pass in every frame I checked.** BEAN wears long sleeves with cuffs. Both fists stay ON TOP of the quilt at chest height
  through the wake 52-64, the shake, the flop 118-130, the jolt 539-546, the stare, the FOLLOW rise 586-596 and the poof/flop 640-660.
  Nothing goes under the hem.
- **Other safety checks pass.**
  - No upright digit: the 590 and 648 fists show four knuckles on top.
  - No tongue (the mouths are plum), no scary dreams, and the crew are wide blobs.
  - FOLLOW scales in as ONE piece (592-596), and the poof shrinks the whole board + pole.
- **Rule 3 passes.**
  - The sun disc is in the window 60-124 and 546-648, and the moon disc 0-48 and 660-678.
  - At 252 the projector lens is lit, and the screen, a sconce and the dark REC lamp are all in frame.
- **The labels pass.**
  - The counter "4"/"5"/"6" is about 14 % of the frame height, settled on 141/160/178.
  - "SAVE", "ON"/"OFF" and "REC" are each 6 % or more on C2panel, and "OFF" is readable on "button" 384.
  - "SAVED DREAMS" reads at about 7 % per line 470-526.
  - Everything is spelled right.
- **The meme shows only at the peak** (541-589). The insert REC flashes on 572 and the polaroid lands at 584.
- **The script follows the 4-rule shape:** a strange fact -> one explanation -> the twist -> the peak -> follow.

## A: must fix

**A1. 470-486 (LID LIFT): the operator's arms are long horizontal tubes, and one crosses its face.**
- *What:*
  - At 474 (scale 1), its screen-left arm runs as a long horizontal sleeve tube from cheek height to the lid, with a round knob mitten at the
    end. This confirms the known open item.
  - Its screen-right arm reaches ACROSS its body. That mitten sits right beside its mouth and mic at 474-480, with the sleeve over its lower
    cheek.
  - The same horizontal knob-arm sits at face height 494-504 (the shrug's screen-left arm, pointing at the box).
- *Cause:*
  - cast_dm_chars.ts:235-245 (lid0). Both mittens go to `q ± 0.07·UM` at `y = max(q, SH_Y+0.12)`. The lid edge projects beside its head
    (C2box, story.ts:840), so both arms run sideways at eye/mouth height. The far mitten crosses the face.
  - The reach clamp (:259-261, ARM_L 0.27) only limits the length, not the direction.
- *Fix:*
  - Stand the operator BEHIND the box (CREW_BOX_L so the box front edge is within ~0.15 m of its body x). Lift with the NEAR mitten only,
    with the far one at rest.
  - Or lower the lid edge in frame (C2box camera higher, looking down), so the lift happens at chest height (y ≤ MOUTH_Y − 0.12).
  - Never let a mitten target cross the body centreline above the mouth line.
  - Re-check 466-508 at scale 1.

**A2. 262-280 (CHEER1): the projectionist's TA-DA arm is a long UPRIGHT tube with a knob tip beside its face.**
- *What:* At 266-274 (scale 1), its screen-left arm rises straight up beside its eye as a sleeve tube topped by a round mitten. This is the
  banned BONES/PAST A1 silhouette. Its other arm is cut off by the right frame edge (C2now), so the ta-da reads as ONE raised tube.
- *Cause:* cast_dm_chars.ts:197-201. The targets are `T(±0.5, 0.82)` (eye height, EYE_Y 0.85) at angles ±0.55. stubArm bend 0.5 keeps it
  nearly straight.
- *Fix:*
  - Put the ta-da at SHOULDER height (y ≤ 0.68), splayed OUT (x ±0.6, angle ≥ ±1.1 from vertical).
  - Raise stubArm bend to ≥ 0.8.
  - Frame C2now so both arms are in frame, or drop the ta-da for a happy hop with mittens at chest height.

**A3. 252 (PRESS1): the "press" reads as a hand to its own cheek; the ON dome isn't visible.**
- *What:* At 248-256 its screen-left arm rises across its lower face. The mitten lands at cheek/mouth height with no dome under it, because
  the projector's top is hidden behind its body in C2now. That is an arm over a face, and the cause of the light-up is unreadable.
- *Cause:*
  - cast_dm_chars.ts:190-195: `onCard(B.btn)` projects the dome onto c1's own face area.
  - C2now (story.ts:834) looks from behind and right of c1, so its body occludes PROJ_BTN.
- *Fix:*
  - Swing C2now left/up (for example Cn(1.6, 2.0, 4.4)), or move CREW_L.c1 to the projector's FAR side, so the dome is clear of its body
    and sits below its mouth line.
  - Press from the outer side (an outer arc), never across the face.
  - Re-check 246-262 at scale 1.

**A4. 252-526, worst on C2panel 310-398 and C2screen 410: a HARD-edged diagonal light shaft.**
- *What:* A straight bright band with crisp edges runs across the top third of every C2panel frame, and across the screen at 410. The
  brief's safety list says "projector light = soft glow, no hard shafts".
- *Cause:* lightfx_place.ts:179-186. The haze `cone(lens -> screen)` box is seen from close range in C2panel/C2screen (the camera sits near
  or inside the cone), and its basis-box/taper edge draws as a hard line. `shape([0.55, 1.0], 0.12, …)` doesn't feather the side walls.
- *Fix:*
  - Fade `haze.look` to 0 when the camera is within the cone's radius of the lens->screen axis, or gate it per shot (C2now only).
  - Or widen the side feather (soft 1 -> a radial smoothstep across the full radius).
  - Verify on 310, 330, 377 and 410.

## B: should fix

**B1. 596-640: the FOLLOW letters are 3.4 % of the frame height** (the cap height is 66 px @1920, measured at scale 1; the board is 9 %).
This is well under the 6 % rule. The camera pass's "~5 %" over-reads it.
- *Cause:* story.ts:384 (FOLLOW_W 0.5 / FOLLOW_H 0.24). glyph.ts:73-76 sizes the text by WIDTH (6 letters, so `w·0.86` binds), and C3meme
  (story.ts:830) is at 1.85 m.
- *Fix:* FOLLOW_W ≈ 0.72 / FOLLOW_H ≈ 0.32 (+44 %), plus a slow dolly of C3meme from 596 to ~1.5 m (+23 %). That lands the letters at
  about 6.1 %. Keep the board screen-left of the head (BOARD_D cast_dm_bean.ts:93 x −0.12).

**B2. Half-lidded / glaring eyes (all are blink tails, some with a squint).**
- *Where:* BEAN at 100 (smug), 118 (deadpan) and 600; the projectionist at 278; the operator at 392-396, 446 and 520. All of them read sly
  or half-lidded at phone size.
- *Cause:*
  - The open half of every blink. lidEnv story.ts:464 uses o = 2, so p+2 gives lid 0.5, on BLINKS 98/116/598 (story.ts:467) and
    CREW_BLINKS 276/444/518 (:477).
  - It is stacked on squints: smug `bot 0.38` (cast_dm_bean.ts:126), cheer/dust `bot 0.45` (cast_dm_chars.ts:201, 231), meh
    `bot 0.25` + brow (:253).
- *Fix:*
  - Make blinks binary-snappy: lidEnv c 1, h 1, o 1, or quantize `lid` in cast_dm_eye.ts:27 to 0 / ≥0.85.
  - Cap `bot` at ≤0.15 whenever `lid > 0.2`.
  - Move BLINKS 98 / CREW_BLINKS 444/518 off the held smug/meh beats.
  - Smug = brows + smirk, not a squint.

**B3. 377 "save": "OFF" is not readable on the key word.** The pressing mitten covers the top of the "O" (it reads "ƆFF"), and yellow click
ticks sit across "ON" and "OFF".
- *Cause:* the mitten target is saveRockerAt.top (cast_dm_chars.ts:218-222), on the label's top edge. The clack ticks are in fx.ts.
- *Fix:* press on the rocker's OFF half BEHIND/ABOVE the lettering (move the contact point to the rear half of the cap), and place the ticks
  outside the plate. "OFF" must be clean by 377.

**B4. 490 "saved": the shrug doesn't read.** The screen-right arm is outside the frame (C2box crops the operator's right side). The
screen-left mitten sits beside its cheek. At 490 it reads as a confused stare.
- *Cause:* C2box story.ts:840 framing, and shrug0 targets `T(±0.43, 0.67)` (cast_dm_chars.ts:246-252).
- *Fix:* pan C2box ~0.25 m to the right, or move the operator left, so both shrug mittens are in frame at chest height (y 0.55) and splayed
  outward.

**B5. 474-504: "nothing gets saved" doesn't read as EMPTY.** C2box looks at the box from below its rim. You can't see inside, only the lid
back, the cobweb on the rim and the dust puff.
- *Fix:* raise C2box (y ~1.7, look at the box interior) so the empty floor shows, or tilt the box toward the lens. Keep the label at 6 % or
  more.

**B6. 180-245: the 6th (strawberry) bubble is cut by the right frame edge, and at 234 BEAN's face is cut off by the left edge (the push).**
- *Cause:* BUBBLES6[5] [0.36, 1.88] (story.ts:382) sits outside C1count's (story.ts:822) right margin. The RIDE push to C1in centres
  bubble 0, so BEAN slides off the left edge before the wipe covers it (238).
- *Fix:* move BUBBLES6[5] to about x 0.22, or widen C1count fov 56 -> 60. Start the wipe cover over his face earlier, or ease the push so
  his face stays whole until 236.

**B7. 245-298 (C2now): the projectionist fills the bottom-right and is cropped at the right and bottom edges.** The operator is only a cap
and eyes over the console, so the scene reads as "big mint blob" more than "cinema".
- *Fix:* together with A3, pull C2now back (z +0.6) and to the left so c1 is whole, at about 35 % of the frame height.

**B8. 250-298: the projectionist's mic stub sticks out past its silhouette** as a stick with an orange knob at mouth height. It reads like a
pipe or lollipop.
- *Cause:* cast_dm_chars.ts:135-136: `m0`->`m1 = T(BODY_RX·0.5, MOUTH_Y)` for a 3/4-turned c1 (fdx −0.07).
- *Fix:* keep the bud INSIDE the body outline (m1 x ≤ 0.35·BODY_RX) and shorten the stub to ~0.08 m. Check c0 too.

**B9. The gag timing is late vs its key word.**
- The loop-the-loop is visible at 440, not at "plays" 430 (story screenAt.loop 428-446 peaks late): shift the loop's peak to 430.
- The counter glow shows at 210, not at "night" 200 (ov_count.tsx:46, dreamCountAt.glow): ramp it 197-203.

## C: polish
- **C1.** The headboard's star cut-out is seen almost edge-on (props_dm.ts:49) and reads as a scratchy little stick figure at 0, 138, 526
  and 640. Use a painted/inlaid star on the board's face instead of a hole, or turn the cut-out into a heart that reads edge-on.
- **C2.** At 310 (the glide to C2panel), the screen's butter/pancake passes through the watermark corner. In C2panel the pancake's bottom
  edge is a cropped strip along the top. Tilt C2panel down slightly or mask it.
- **C3.** At 460 (the glide) the caption "plays..." overlaps the "SAVE" plate.
- **C4.** The pancake-dream mini-BEAN (fx_dm_dream.ts:58-66, arms "up") holds two near-vertical short arms. The left mitten's inner arc
  reads as a tiny thumb bump at scale 1 (0, 430). Splay the arms outward (as spec'd) and drop the arc on that mitten.
- **C5.** 644-652: after the poof, the empty right fist stays raised at shoulder height for ~8 frames. Lower it with the poof (start the
  `up` ramp-down at 640, cast_dm_bean.ts:221).
- **C6.** At 652 the flop's sleepy half-closed lids read half-lidded for 2-3 frames. Close the eyes on the U-lid snap (E.sleep ≥ 0.5 -> 1).
- **C7.** The screen lights up visibly at 254-258, not ON 252. The lens is already lit at 252, so this is only polish: start screenAt.on at
  251.
- **C8.** The caption at 81 still shows "you" ("don't" starts 2.705 s = 81.15). That is only 1 frame and harmless, unless you want CAP_WORDS
  to snap "don't" to 81.

## Ranking of the known camera-pass items
1. **Operator lid-lift arm**: worse than reported. It is long, horizontal AND crosses the face. **A1.**
2. **Half-lidded looks** (100/600 BEAN, 446/520 operator): confirmed, plus 118, 278 and 392-396. They are blink tails stacked on squints.
   **B2.**
3. **FOLLOW letters**: the real cap height is 3.4 %, not ~5 %. **B1.**

## FIXED (fixer, sandbox src/sandboxes/dm_qa/videos/dreams only)
I checked these fixes with stills: every frame of the c1 press and cheer (244-282) and of the c0 tap, lid, peek and shrug (462-510) at scale 1,
plus the key frames at 0.4. tsc is clean. The loop 678->0 still holds (the luma diff below the hook is 1.67, and 0->1 is 1.61).
- **A1** lid 462-488 (cast_dm_chars LID0; story savedBoxAt.lid): the operator stands beside the box.
  - Its near mitten TAPS the lid's front-right corner at chest height (on a nearer card, in front of the lid).
  - The lid then BOINGS open by itself with a springy overshoot (473 1.14 / 475 0.93 / 477 1.04), and the mitten drops back to the chest.
  - The far arm stays at rest. There are no long or horizontal arms and nothing near the face.
- **A2** cheer 262-280: the arms are short and splayed OUT at shoulder height (±0.53, 0.70), with the elbows drooping (per-arm bend bR/bL)
  and open mittens. c1 hops a step to the side (crewSoles 258-266), so both mittens stay clear of the projector.
  - The mitten crease arc is removed, so there is no thumb-like line.
- **A3/B7** CREW_L.c1 is moved to (1.9, 1.35), behind the dome's plane. C2now is now Cn(2.6,1.9,4.85)->(1.15,1,-1) at fov 60.
  - The ON dome is visible in front of c1's body at chest height, under the pressing mitten.
  - c1 is whole, at about 24 % of the frame height.
- **A4** the projector haze cone and its motes are off. The light is now the radial lens glow (a stronger halo) plus the screen spill
  (screenWash 0.3). No hard bands remain at 302/310/330/410.
- **B1** FOLLOW is 0.84x0.36, riding ABOVE-left of his head (BOARD_D [0.06,0.89]). The caps measure 6.1 % at 610. The poof card is scaled
  to match the board.
- **B2** cuteEye: the upper lid is binary (blinks are 2 clean shut frames) and the squint `bot` is capped at 0.15. The crew `bot` values
  are lowered too. Checked at 100, 118, 278, 392, 446, 490-500, 520 and 600.
- **B3** the press contact moves to the OFF half's rear, and the clack ticks fan upward. "OFF" is clean at 377.
- **B4/B5** C2box is raised and widened (Cn(-1.18,1.75,2.05), fov 50.5): both shrug mittens are in frame and the box interior and cobweb
  read. The shrug mittens are at ±0.54 / 0.69 with drooping elbows.
- **B6** BUBBLES6[5] is now at x 0.21. **B8** the mic stub is shorter and stays inside the body outline.
- **B9** the loop peaks at 430 (421-439), and the counter glow ramps 196-200.
- **C4** the mini-BEAN's arms are splayed out. **C6** the eyes shut cleanly at 651. **C7** screen.on starts at 251.
- **Not done:** the B6 face crop during the push (~234), C1, C2, C3, C5 and C8.
