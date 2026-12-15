# BLINK QA: "Blink Blackout" (BlinkShort), frames 0-708: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BlinkShort (src/videos/blink, main entry) with the hook,
captions, watermark and shutters ON.

What I checked:
- **157 stills at scale 0.4**: every 8 frames 0-704, plus 708, every key word and the cut/loop pairs 174/175, 406/407, 619/620, 708/0.
- **67 stills at scale 1**, zoom-cropped:
  - the whoa -> clicker (14-26) and the clicker exit (96-104);
  - the BLACKOUT pop and poof (128-174);
  - the PRESENT palm (226-256) and the doze/peek (292-362, 400);
  - the room at 407 and 446;
  - the scissors (508-530), the tape (556-580) and the pat (584-598);
  - the squint and the wink (604-612);
  - the FOLLOW grip (620-627) and the poof -> whoa (676-700).
- I also read props.ts, sets_edit.ts, body.ts (bin, projector, stamp consts) and the story.ts cams.
- I measured luminance on every 0.4 still.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 12 B, 7 C.**

## Passes
- **No obscene hand pose found.**
  - Checked at scale 1: every BEAN transition (whoa, clicker, BLACKOUT, PRESENT, doze, FOLLOW, poof -> whoa) and the editor's
    scissors, tape and pat.
  - No lone upright finger and no point. Every in-between is a fist, an open palm or a curled hand (but see B2 for the wrist artifacts).
- **No hands at laps, hips or bellies.** BEAN's hands stay at chest/shoulder. The editor's hips are hidden by the desk. No sticks are
  held low: the poles are gripped at shoulder height.
- **The safety scissors are fine:** round pink handles, blades down at the strip, at chest height (516-530).
- **The eyes are cute throughout.** No bloodshot or veiny eyes, and no pin pupils. The meme's eyes are round, not bulging. (Ghost-outline
  glitches: B3.)
- **No full-black frames.**
  - The shutters at 11, 85 and 128 leave a warm slit, and the hook, captions and watermark draw on top.
  - The darkest frame is 407 (see B4).
- **The loop 708 -> 0 is seamless.** The camera, the heavy lid, the burst, the sparkle and the whoa all match. Only the hook overlay
  differs, which is expected.
- **The hard cuts 175, 407 and 620 are clean.**
- **The hook is fully on at frame 0**, three lines with DAY in yellow, and gone by 75. It sits over sky only, and BEAN's face is below it.
- **Spelling is correct:** 15, BLACKOUT, 10%, EDITING ROOM, DELETED, NO BLINKS, FOLLOW and the captions.
- **The watermark corner is clear** in every still.
- **The meme never blinks.** The squint is one eye.
- **The snip -> drop -> bin -> close-up -> tape -> NO BLINKS chain reads in order**, and the reflection's head stays inside the oval rim.

## A: must fix

**A1. 407-619 (whole editing room): the stray GREEN OUTLINED BLOBS are the potted fern's leaves, scattered round the room.**
- *What:*
  - props.ts:102 builds each leaf with `sph(..., ED_X0+0.3+cos(a)*0.1, 1.04.., 0.85+sin(a)*0.1, ...)` and THEN calls `.rotateY(a)`.
    The geometry is already translated, so each leaf is rotated about the room ORIGIN onto a ~2.2 m circle.
  - Computed leaf positions (local): #5 (-0.26, 1.09, -2.24), the blob on the wall right under the screen, visible 407-619 and sitting
    on the "NO BLINKS" stamp's lower edge at 580-619; #2 (1.40, 1.04, 1.86), the big dark leaf near the projector stand / bin at 407-495;
    #4 (1.62, 1.04, -1.68); #1 (-0.54, 1.09, 2.17); #3 (2.36, 1.09, 0.15).
- *File:* props.ts buildEdit, the fern loop (line 102) (b).
- *Fix:*
  - Build the leaf at the origin, rotate, then translate: `sph(0.11,0,0,0,1.4,0.5,0.7,8).rotateY(a).translate(ED_X0+0.3+cos(a)*0.1,
    1.04+(i%2)*0.05, 0.85+sin(a)*0.1)`.
  - Re-check 407, 446, 508 and 586. The fern should then sit only by the side bench (screen-left, front).

**A2. 407-495 and 586-619 (and 523-530): the editor's mustard SLEEVE is a long straight TUBE that runs past his glove.**
- *What:*
  - At 407 and 446 a ~0.5 m mustard bar runs from his shoulder to beyond the frame's left edge, with the glove sitting halfway along it.
  - 592-619: the same horizontal bar extends past the left glove.
  - 523-530: the arm is a sagging sausage "U" in front of his torso.
  - This is the "long arm / tube shape" the brief bans, on screen for ~4 s.
- *File:* cast_bl_chars.ts editor pose (edP: s.aR / s.aL), sleeveArm calls (lines 178-187); cast_bl_kit.ts sleeveArm / armPts (c).
- *Fix:*
  - Clamp the editor's IK (0.7 x upper <= forearm <= 1.0 x upper) and end the sleeve at the wrist cuff, never beyond the palm.
  - Bend the elbows outward and down beside the torso so the forearms come forward over the glass.
  - Re-check 407, 446, 523, 598 and 612 at scale 1.

**A3. 407-535: the "DELETED" plate is there from the first frame of the room, and it is huge (BINP_W 1.0 m on a 0.48 m bin). It gives
the punchline away 4 s early and covers the bin. At 544 it is cut by the frame edge ("ELETED").**
- *File:* body.ts buildBin (static plate; BINP_W / BINP_H / BINP_TILT, line 67) and update (b).
- *Fix:*
  - Keep the bin plain (or a blank red plate) until the bonk.
  - Pop the plate in from scale 0 over 532-536 (binAt / filmAt.pile), settled ON 536, at ~0.65 m wide.
  - Let it leave frame cleanly in the 537-555 glide (or end the glide before the plate is clipped).

**A4. 580-619: the "NO BLINKS" stamp sits over the reflection's chin and the lower mirror rim.**
- *What:* The meme's pursed mouth sits right on the stamp's top edge and the chin is hidden: "a label over a face", during the
  squint payoff.
- *File:* body.ts NOB_C (y 1.36) / NOB_W 2.1 / NOB_H 0.7 (line 65) (b).
- *Fix:*
  - Drop NOB_C to ~y 1.05-1.1, below the oval rim (on the screen's bottom border / masking), or shrink it to ~1.7 x 0.55 and tilt it
    across the lower-right corner.
  - Keep the whole face and rim clear. Check C3deskB 586, 600 and 612.

## B: should fix

**B1. 134-174 BLACKOUT and 623-680 FOLLOW: the sign pole slants across the screen-right edge of BEAN's head.**
- *What:*
  - The pole crosses his hair, ear and cheek outline.
  - At 134 the board grows over his hair tuft.
  - At 623 the board emerges from BEHIND his head as a partial word, "LLOW".
- *Files:* props_blheld.ts (the sign build / pop), cast.ts signAt (c/b).
- *Fix:*
  - Move the board +0.12-0.15 m screen-right and make the pole near-vertical from the fist.
  - Scale the board from the fist outward, never through or behind the head.

**B2. Transitions 18, 131-133, 166, 230 and 690-694: a flat tan "wrist block" sticks out of BEAN's sleeve, and a navy cuff stroke floats
mid-forearm inside the sleeve.**
- *What:* The poses are safe, but at 0.4 they read as broken wrists.
- *File:* cast_bl_kit.ts sleeveArm (the cuff band position); cast_bl_bean.ts arm order (c).
- *Fix:* Draw the cuff only at the wrist end, and keep the wrist skin under the sleeve (length <= 0.3 x hand) during flips.

**B3. Ghost eye outlines.**
- *What:*
  - 300: both of BEAN's eyes show empty circle outlines while the lids close.
  - 604-619: the squinting eye keeps a faint round-eye ring under the lid.
  - 608: the editor's wink is a skin disc filling the lens, which reads as an eye patch.
- *File:* cast_bl_eye.ts (lid/eye crossfade); cast_bl_chars.ts editor wink (c).
- *Fix:*
  - Fade the white and the outline together with the lid, or clip the outline to the open part.
  - For the wink, draw a closed lid curve with lashes inside the lens.

**B4. 407-409: the darkest frames in the cut.**
- *What:*
  - 62% of pixels are below 25/255. This risks the black-frame tool and reads murky.
  - No beam from the lens to the screen is visible at any time. The cause (the lamp) shows, but the light path doesn't.
- *Files:* looks.ts editdark; lightfx_place.ts EditFx (the beam glow) (a).
- *Fix:*
  - Raise the editdark ambient floor ~30% (the eye-window glow visible on the back wall).
  - Ramp the lamp from ~0.3 at 407.
  - Add the soft feathered beam glow from the lens to the screen, with motes.

**B5. The label letters are under 6%.**
- *What:*
  - "BLACKOUT" 138: letters ~4.7% of frame height (plate ~10%).
  - "10%" 239: letters ~5% (plate ~8.4%).
  - FOLLOW 627: ~5.5%.
- *Files:* props_blheld.ts (signs); body.ts TEN_W / TEN_H (b).
- *Fix:* Enlarge the type ~25% within the same plates, or the plates themselves. Re-measure on the key frames.

**B6. C1face 80-174 and C4follow 620-676: BEAN's right ear (screen-left) is cut by the frame edge.**
- *File:* story.ts C1face / C4follow (lead cam).
- *Fix:* Shift the look ~0.05 m screen-left, or pull back 0.1 m, and keep the board inside the right edge.

**B7. 556-584: the tape floats above the strip, and the gloves aren't on it.**
- *What:*
  - At 560-570 a white tape piece hovers ~2 frame-heights above the strip.
  - At 575-584 the editor's gloves sit ~0.15 m above the tape on the glass.
- *Files:* body.ts jointAt / tape; cast_bl_chars.ts tape pose (b/c).
- *Fix:* Put the tape on the glass at stripFrameAt and drive the glove to tapeJointAt (the pat at 581-598 lands ON it).

**B8. 20-24: the clicker pop overshoots to ~1.5x.**
- *What:* It overlaps his ear and nearly leaves the frame on the right.
- *File:* props_blheld.ts clicker scale (clickerAt.show) (b).
- *Fix:* Overshoot <= 1.08, and settle by 24.

**B9. 134-174 and 590-600: the open grins show a pink lower fill that reads as a TONGUE.**
- *What:* BEAN at 136-166; the editor's laugh at 590-600 is similar. The brief says "No tongue anywhere".
- *Files:* cast_bl_bean.ts / cast_bl_kit.ts mouth (c).
- *Fix:* Use a dark plum interior with an upper teeth band only, with no pink lower lobe.

**B10. Frame 0 is a weak scroll-stopper.**
- *What:*
  - BEAN is only ~40% of the frame height, and the bottom third is empty paving.
  - The heavy lid and the burst are small at phone size.
- *File:* story.ts C1hook (lead).
- *Fix:*
  - Push in ~15% (crop at the shins, face still below .37), and make the burst ~1.3x.
  - Change C1hook(698-709) the same way to keep the loop.

**B11. C2clock 175-407: BEAN is full-body and small (face ~7% of the height).**
- *What:* The doze (303), the one-eye peek (360) and "ooh" (400) barely read on a phone.
- *File:* story.ts C2clock (lead).
- *Fix:* Push in toward waist-up so BEAN's face is ~11-12% of the frame height. Keep the clock whole and the sun in frame.

**B12. 160-170 and 620-648: a far gull "V" lines up exactly on BEAN's hair tuft.**
- *What:* It looks like a bird or bug sitting on his head.
- *File:* props.ts gull path (update, cyc) (b).
- *Fix:* Offset the gulls' x by ~+8 m (or raise them) in shots 1 and 4, keeping the cyc phase.

## C: nice to have

**C1. 168-170 and 680: the POOF rings are outline-only.**
- *What:* The sign shows through ("BLA", "FO..") and reads as partial words.
- *File:* fx.ts drawPoof call.
- *Fix:* Fill the puffs white, at an opacity of ~0.9.

**C2. 300-352: the drawn "Zzz" glyphs are an extra beyond fx.ts's text list.**
- *What:* The header admits it.
- *Fix:* Get the lead's sign-off, or swap it for wordless sleep bubbles.

**C3. C2clock: a lamp post is half-cut at the left edge for the whole shot.**
- *Fix:* Move it off-frame (sets_prom) or reframe.

**C4. 26-60: the clicker's tick marks and red button touch y ~.36-.38, grazing HOOK_CLEAR .37.**
- *File:* props_blheld / the cam.
- *Fix:* Lower the clicker ~0.03 m.

**C5. 604-612: the editor's wink is tiny at phone size (his face is ~6% of the frame).**
- *Fix:* Add a small sparkle tick by his eye on 606, or push C3deskB in slightly toward the editor at 600-612.

**C6. sets_edit.ts and props.ts both build film-can shelves on the left wall at overlapping spots.**
- *What:* Also, sconce ED_SCONCES[0] sits inside the top shelf. It is not in any current camera, but it will z-fight if seen.
- *Fix:* Drop one set of shelves.

**C7. 400: the "ooh" mouth is a brown smudge ring with wrinkle lines.**
- *What:* It could read as dirt.
- *File:* cast_bl_bean mouth.
- *Fix:* Draw a clean dark oval.

## Comedy / readability
- **The twist reads** (strip with navy frames -> snip -> bin -> tape -> NO BLINKS), but A3 spoils it: the "DELETED" label is on screen
  4 s before "deletes".
- **The meme reads as a puffed, determined stare**, and the squint 588+ is clear. The stamp crowding its chin (A4) is the main hit to
  it.
- **Frame 0 stops the scroll on the text,** but BEAN's heavy lid is small (B10).
