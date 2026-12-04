# DEJA QA B: frames 430-884 (report only)

How I checked: about 115 stills at scale 0.4 from the main source (`src/videos/deja`). I sampled every 8 frames and every 1 to 2 frames in the hot spots the brief lists. "Screen-left" and "screen-right" are as seen in the frame. Findings are ranked by severity (A = must fix, B = should fix, C = polish).

## A

1. **505-572: the lab's TILE WALL still z-fights (the earlier fix did not cure it).** Below the scan screen, the mint tile band flickers between the tile texture, fine vertical streaks (505, 511, 514) and a flat light-blue plane with no grout at all (527, 544, 552, 572). This happens every few frames, all through the MEMORY/zzz beat.
   - Cause: `sets_lab.ts` ~L139 draws the wall's outer-skin box `b.box(P.paint, X0-0.2, -0.1, BZ-0.2, X1+0.2, CEIL+0.2, BZ, ...)`. Its front face sits exactly on `z = BZ`, the same plane as `wallZ(X0, X1, 0, TILE, BZ)` (tiles) and the plaster wall. The 1 cm fix in `body_lab.ts` L173 only moved the screen plane. The ceiling skin box on L138 has the same problem: its bottom face is at `CEIL`, the same plane as the ceiling flat.
   - Fix: end the back skin box at `BZ - 0.01` and start the ceiling skin box at `CEIL + 0.01`.

2. **743-884: BEAN's FEET (and grandpa's) are buried in the pavement.** BEAN's trouser legs end in a flat cut at a slab joint, and no shoes are visible for the whole button shot. Grandpa's trousers also end flat (830-884).
   - Cause: `cast.ts` `beanAt` (id 9, `BEAN9_L` y 0) and `gpaAt` (L299, y forced to 0) put the soles at y = 0, but the pavement top is `PAVE_Y = 0.12` (`sets_street.ts` L30).
   - Fix: lift the street soles by 0.12, by exporting `PAVE_Y` or adding a `STREET_FLOOR_Y` and using it in `beanAt` and `gpaAt`. The same applies to `BEAN_L` in shots 1 and 4 (reviewer A's range): check them.

3. **644-646 (and 650-656): the STAMP teleports across his body.** The stamp is raised beside his screen-right shoulder at 644 and sits on the magnifier stand at 645. At 646 the stamp and its arm are suddenly at the far screen-left end of the desk, with the arm crossing his whole torso. That is a jump of about 40 % of the frame width in one frame. It sweeps back across his body by 655.
   - Cause: `cast.ts` `fcState`: `Lk` keys `[644, upK] -> [646, slamK]` with `slamK` aimed at `deskT`. `FC_TICKET_DESK` is at x -0.12 (screen-left of centre), on the side opposite the stamp hand.
   - Fix: lay the ticket down on the stamp side (`FC_TICKET_DESK` x about +0.2, in front of the pad), so the slam is a straight vertical drop. Spread the travel to above the ticket over 636-643 and keep only the drop for 643-646. Keep the stamp clear of the magnifier stand.

## B

4. **788-884: GRANDPA's stick arm bends the wrong way.** The rust cardigan arm forms a ">" chevron, with the elbow folded inward across his belly. The stick hand then floats off to the left of his body, so it reads as a boomerang on his tummy plus a separate hand.
   - Cause: `cast.ts` ~L404 `elbowOf(K.SR, gp, 150, 150, -1)` (wrong elbow side).
   - Fix: use +1, or cast_hb `solveArm` with a fixed outward elbow, and bring `gp` closer to his hip (`K.SR[0] - 10`).

5. **706-743: the THUMBS-UP arm has no upper arm.** The thumb points UP and the fist is big (about 12 % of frame height), so the gesture itself reads. But the arm is a bare, flesh-coloured horizontal forearm that enters from outside his silhouette on the screen-left. There is no white sleeve and no shoulder link (zoom of 708). The thumb tip also nearly touches his chin.
   - Cause: `cast.ts` `thumbK {el:[150,610], gp:[150,566], hand:"thumb", k:1.6}` plus the `thumbUpAn` override in `armOf`. `softElbow` folds the elbow outside his body and the upper arm is lost.
   - Fix: put the elbow below and outside the shoulder (for example `el ~[175,690]`, `gp ~[200,580]`) so the sleeved upper arm shows. Keep the fist lower, at chest height, clear of the chin.

6. **574-578: the camera push into the FRONT runs away from the lobe.** The push (`labAt.push` 566-584) zooms about 1.8x in 5 frames toward the frame centre. The HOT frontal lobe slides off the top-left (575-577) while the scan burst stays fixed at `SCANWIPE.c0`, so the burst no longer comes out of the lobe. The giant "MEMORY" label also drops into the caption band: "your" is printed over "MEMORY" at 574-577.
   - Cause: `story.ts` CAMS C7 push target / `SCANWIPE.c0`; `Deja.tsx` `CAP_Y [433, 586, 0.86]`.
   - Fix: aim the push at `scanPt(SCAN_FRONT_UV)`, or set c0 to that point's projected position at 571. Ease the push over more frames. Raise the captions to about 0.7, or fade the MEMORY label, from 566.

7. **444-456 (+ a stub at 456-570): the pull cord crosses the scan screen.** After the yank, the cord card retracts upward (`cordUp` 444-456) right through the brain picture; at 448 the tassel sits inside the brain. Afterwards a short dark stub hangs under the ceiling (top-left, near the watermark at 456 and 480). The cord also hangs from the middle of the ceiling, far from the (off-screen) window, so "blinds" never reads; only the light change does.
   - Cause: `fx.ts` L164 (cord card, `cordUp`); `cast.ts` `CORD_AT`.
   - Fix: stop drawing the cord at 445, or keep it to the side of the screen rectangle. Better still, frame a sliver of the dropping blinds at 432-440 so the yank has a visible cause.

8. **602-630 and 662-690: the TICKET text is unreadable.** During the squint the ticket reads "N IT!" because his sleeve and hand cover "SEE". During the SHOW the stamped ticket reads "S..ROR!" with the forearm over half of "ERROR!". It is also held at belly height, not "up to camera".
   - Cause: `cast.ts` `TOFF` / `chinK` / `showK` (the hand grips the middle of the ticket).
   - Fix: offset the ticket toward screen-centre (TOFF x +) so the fist holds its left corner, and raise `showK` (gp y about 600) with `big` at about 1.6.

9. **612-616: the MAGNIFIER passes over his mouth.** At 614 the lens sits over his mouth and chin on the way to the eye, which breaks the brief's rule that the rim never cuts the mouth or nose.
   - Cause: `cast.ts` `Lk [610 standK] -> [617 magK]`, a straight path.
   - Fix: add a waypoint beside the cheek, outside the face (about `[eyeC[0]+90, eyeC[1]+60]`, around 613), so the lens arrives from the side.

10. **640-662: hands leave the frame.** The stamp hand reaches past the screen-right frame edge at 640 and 662. The ticket hand is cut at the screen-left edge at 640-648, and the arms look very stretched.
    - Cause: the C8 framing is too tight for `asideK` / `restL` / `padK`.
    - Fix: pull the camera back about 10 % for 636-664, or keep the gp targets within the shoulder width.

11. **700-743: the FC's hands hang in front of the desk front.** Both palms dangle below the desk-top line, over the desk's front face and the magnifier base. He stands behind the desk, so they should rest on top of it.
    - Cause: `restR`/`restL` `edge(...)` at z -1.08, projected to the FRONT card.
    - Fix: raise the rest targets onto the desk top (about 25 px up) or tuck them behind its edge.

12. **819-823: BEAN's "baffled" arm swings out of frame, then across his eye.** At 820-821 the arm flies out past the screen-left frame edge. At 823 the open palm is over his eye, and only at 825 does it settle beside his head.
    - Cause: the `cast.ts` BEAN dusk arm (baffled / scratch pose), with a straight lerp through an outside elbow.
    - Fix: route the hand up along his side, behind the head card, over 8 or more frames.

13. **858-866: grandpa's cap arm snaps and leaves the frame.** The arm is raised at 860. At 862 it is a horizontal bar running off the screen-right edge with the hand at his chest, and at 864 the elbow is cut by the frame edge.
    - Cause: `cast.ts` ~L393-397: `reach` ramps down 858-866 through `elbowOf(SL, capW, 112, 112, -1)` (elbow thrown outward).
    - Fix: flip the elbow side, or drop the arm straight down along his side, and keep the elbow inside the frame.

14. **585 -> 586: the SCAN WIPE changes colour in one frame.** The full cover goes from a pale white-gold (584, 585) to a saturated orange (586) in a single frame, so the cut reads as a flash.
    - Cause: `fx_vision.tsx` `ScanWipe`: the closing and opening gradients are different (L92-110).
    - Fix: start the opening at the closing colours and ease to orange over 586-592, or end the closing on that orange.

15. **780-816: grandpa doesn't "stroll past", he leaks out from behind a post.** At 780 only his hand and cane poke out from behind the shop's dark corner post. Until about 816 he is half hidden by it, then he stands squeezed against it, never clearly crossing the frame.
    - Cause: `GPA_WALK` start versus the C9 framing (`STREETD`).
    - Fix: start him in clear view (move the walk or the camera about 0.4 m) so the stroll reads at phone size.

16. **788-836 and 862-884: grandpa looks GRUMPY.** The "hum" face has knitted brows and an "o" mouth, and the shot ends (884) on it. The brief wants him serene. The jolly face shows only at 836-862.
    - Cause: `cast.ts` ~L398 `folkS(..., {e: "hum"})` / the folk "hum" expression.
    - Fix: give the hum face soft, closed-eye content brows (or keep "jolly" from 862 to the end).

## C

17. **743, 820, 825: the captions lag by one frame.** "working." is still showing on the first dusk frame (743). Frame 820 shows "get," (the5 starts at 820) and frame 825 shows "the" (less starts at 825), so captions run about 1 frame behind `WF`.
    - Cause: rounding in `common/Captions.tsx` or `words.ts`.
    - Fix: switch the caption on `floor(W*30)`, and clear it at hard cuts.

18. **586: the caption moves mid-word.** "brain's" jumps from 0.86 to 0.88 of the frame height at 586 while it stays on screen over the wipe.
    - Cause: `Deja.tsx` `CAP_Y` boundary at 586.
    - Fix: move the boundary into the 609-628 word gap, or keep the pass at 0.86.

19. **743-884: an unexplained peach blob hangs under the striped awning** (top centre-right). It reads as a body part or a stray card. It is probably a lamp globe or an awning part.
    - Cause: `sets_street.ts` (lamp / awning).
    - Fix: make it read as a lamp (bracket plus a warm glow) or remove it.

20. **743-884: the dusk look is flat and mauve.** No rosy sky shows in frame, and there are no warm lamp pools; only the warm pavement stripe on the right reads.
    - Cause: `looks.ts` dusk / `lightfx_place` StreetFx.
    - Fix: tilt the framing up a little to show sky, and add a lamp pool on the pavement between BEAN and grandpa.

21. **530-544: the zzz Zs overlap into a "ZZ" clump.**
    - Cause: `fx.ts` zzz emitter spacing.
    - Fix: spread the Zs (about +0.12 m up/right per Z) and stagger them by 6 or more frames.

22. **519-570: the scan sweep line draws through the "MEMORY" label text.**
    - Cause: `body_lab.ts` screen shader: the sweep is added before the `tMem` mix, so the label's partial alpha lets it through.
    - Fix: multiply the sweep by `(1.0 - m.a * uMem)`.

23. **630-640: the "!" catch pop sits at the very top edge,** about 5 % from the top and far above his head, so it reads as detached.
    - Cause: `fx.ts` catch fx anchor.
    - Fix: anchor it just above his visor.

24. **646-664: the "ERROR!" sound word is too small and overlaps his arm.** At 646 it is about 3 % of frame height and about 5 % afterwards, below the 6 % spec. It sits over his screen-left shoulder and arm.
    - Cause: `fx.ts` L219: the anchor is `handAt(646)` with a -0.12/-0.2 offset and size 0.48.
    - Fix: scale it to about 0.6 and anchor it at screen-centre-left, above the desk and clear of the arm.

25. **456-472: the glide onto the screen looks rough.** At 456 the volunteer lies back with stiff legs sticking up at the screen-right edge. At 464 and 472 the scientist is half cut at the screen-left edge.
    - Fix: no change needed for the glide itself (it is a glide), but ease the `labAt.bed` lie-back so the legs bend, or let the bed leave the frame sooner.

## Verified OK
- The turn 432-445 reads: the warm floor shaft and stripes die by 438 and the room is cool blue by 442.
- The screen's CRT power-up line (440-452) reads well.
- MEMORY (about 6 %) and zzz appear only from 516.
- The front lights HOT from 562.
- The wipe covers 100 % at 584-586 and the hole opens on the fact-checker's face.
- The eye-in-lens gag reads at 618-630.
- The thumbs up points UP.
- "?!" (about 5.5 %) is inside the frame.
- "Déjà" renders with its accents (690).
- The watermark corner is clear in every sampled frame, apart from the cord stub in finding 7.
