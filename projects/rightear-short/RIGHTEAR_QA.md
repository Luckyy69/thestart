# RIGHT EAR QA: "Right Ear" (RightEarShort), frames 0-708: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp RightEarShort (src/index.ts, main entry) with the hook,
captions and watermark ON.

What I checked:
- **96 stills at scale 0.4**: every 8 frames 0-704, plus 708, the key words 63 / 71 / 295 / 333 / 506 / 591 / 619 and the cut/loop pairs
  107/108, 388/389, 544/545, 708/0.
- **80 stills at scale 1**, zoom-cropped (some magnified 2-3x):
  - the whisper cup and its flips (0-8, 42-56, 63, 71, 96) and the phone show (10);
  - the scientist's leans and cups (168-250, 300, 312-336, 360);
  - the dancers and the strangers' soda cups (168-360);
  - the head: the card in the ear window, the crossing and the landing (452-498), the stamp (494-510);
  - the hand-off and the meme fist (580-618);
  - the FOLLOW grip and pop (619-640), the poof (676, 684), the loop cup (686-708 vs 0).
- I measured the label letter heights on the scale-1 stills.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the final).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 2 A, 12 B, 7 C.**

## Passes
- **No obscene hand pose found.**
  - Checked at scale 1, and at phone size for the in-betweens: every BEAN cup flip (2-6, 42-50, 582-588, 696-706), the hand-off
    (594-612), the meme fist (606-618), the FOLLOW grip (619-640) and the empty fist after the poof (684-690). Also the scientist's cups and
    returns (168-344), the strangers, the dancers, the YES worker's stamp (494-514) and the friend's hands.
  - No lone upright finger and no point. Every in-between is a fist, a curled hand or an open palm.
- **The 608-612 change is verified.** BEAN's left hand is a clean closed fist round the charger at chest/shoulder height, knuckles to the
  lens. Only the charger's two little prongs show above it, and they read as the charger. No digit sticks up anywhere 600-618.
- **No hands at laps, hips or bellies, and no low sticks.**
  - The friend's fists stay at his chest, and so do BEAN's phone fist and the strangers' soda cups.
  - The clipboard is at the chest. The stamp knob is at the chest over the tall desk, and the FOLLOW pole is gripped at the shoulder.
- **The dancers are fine.** They are spread at the edges, waving open palms at shoulder height, with no hip poses and nobody directly
  behind a hip line.
- **No kissing read.** The heads stay a hand apart in shots 1/4 and in the scientist's leans.
- **No alcohol or smoking.** The soda cups have lids and striped straws, and the charger has no cable.
- **No black frames.** The 389 head is dim purple, not black.
- **The 389 light change has a visible cause.** The neon "YES" is in frame on 389 and floods pink by 397, with one soft dip and no strobe.
- **The cuts 108, 389 and 545 are clean hard cuts.**
- **The loop 708 -> 0 is seamless.** The camera, the cup, the grin, the phone and the friend all match. Only the hook overlay differs,
  which is expected.
- **The hook is fully on at frame 0**, three lines with EAR in yellow, and gone by 80. Both faces, the cup and the arrow board sit below
  it. Captions are off until 108.
- **Spelling is correct:** RIGHT, R, L, LEFT EAR, RIGHT EAR, YES, LEFT, RIGHT, YES!, FOLLOW and the captions. Caption timing matches
  words.ts.
- **The watermark corner is clear** in every still. The sun disc sits at y ~0.27 in C4meme, clear of the faces and the corner.
- **The labels that pass 6 %:** "RIGHT" on 63 measures 6.0 %, the room plates LEFT / RIGHT about 9 %, and the scoreboard words about 5 % per
  line (about 11 % for the two-line block).

## A: must fix

**A1. 440-545: the twist's "wiring" does not read. The sparkle-dot path is nearly invisible, and the RIGHT EAR window is cut off by the
frame edge.**
- *What:*
  - At phone size there is no visible dotted path from the ear window to the left room. At scale 1 there are only a few 4-6 px pale-yellow
    dots to the right of the bridge (475-498), lost on the pink wall.
  - In C3wide (389-456) the ear window is a pink ring seen edge-on, half cut by the right frame edge.
  - On "right ear" 444-452 the card is a ~3 % white blob at that edge. Nothing ties the card's entry point to "right ear".
  - The viewer sees a card fly right -> left, but never the RIGHT EAR -> LEFT brain link, which is the whole twist.
- *Files:* fx.ts (the sparkle path: dot size / brightness / count); story.ts C3wide (lead cam); sets_head.ts EAR_WIN_C / the porthole
  ring (a).
- *Fix:*
  - Make the trail dots ~0.06-0.08 m (3-4x now), warm white-gold with an ink outline and a soft glow, ~0.09 m apart, plus a 4-point
    sparkle every 4th dot. Light the whole path ear -> bridge -> REQ_END from 444 so it is visible on the C3wide hold too.
  - Pan C3wide ~0.25 m right, or yaw it ~8 deg toward the right wall, so the whole ear window is in frame on 444-452, facing the lens more
    (or turn the porthole ~30 deg toward the camera).
  - Grow the card to settled ~6 % in the window on 444-452.
  - Optional: a small cartoon ear shape on the porthole rim so it reads "EAR" without new text.

**A2. 619-676: FOLLOW is too small and cropped.**
- *What:*
  - The letters measure ~3.0 % of the frame height (58 px of 1920). The board is ~8.6 %.
  - The board's left end is cut by the left frame edge on the whole hold (623-676).
  - At 621, mid-pop, the board grows over BEAN's screen-left eye.
- *Files:* cast_re_bean.ts FOLLOW_W / FOLLOW_H (0.58 x 0.25 UM) + the drawPlate text fill; cast.ts signAt (the board offset) (c); C4meme
  (lead).
- *Fix:*
  - Make the board ~0.78 x 0.34 UM with the text filling ~70 % of the board height, so the letters reach >= 6 %.
  - Move the board offset ~+0.12 m screen-right, or nudge C4meme 0.1 m left, so the whole board is inside frame with a 16 px margin.
  - Scale the pop from the fist upward so it never passes over the face (board bottom above his hair line from 619).
  - Re-check 621, 625, 640 and 672.

## B: should fix

**B1. 0-8, 48-108, 545-586, 698-709: the whisper doesn't read at phone size.**
- *What:*
  - The "cup" is a flat palm, palm to the lens, pressed on BEAN's own cheek. It reads as "oh my" or a cheek pat, not a cupped whisper
    toward the friend.
  - The psst dots are 2-3 tiny gold specks (0, 63-86, 552-576), invisible at 0.4.
  - The friend's right ear sits behind BEAN's hand and hair, so the ear wiggle (71-80, 572-580) can't be seen.
  - Frame 0 still stops the scroll on the hook, but its gag (the whisper) is weak.
- *Files:* cast_re_plan.ts the CUP hand (turn ~60 deg so the curved palm faces the friend, the hand off the cheek, beside the mouth in the
  gap); fx.ts psst (dots 3x, + 2-3 short swish arcs, gold with ink outline); cast_re_chars.ts friend ear / earAt (c).
- *Fix:*
  - Curve the cup and angle it toward the friend's ear, ~0.03 m off BEAN's cheek.
  - Make the psst dots 0.03-0.04 m with outlines.
  - Make the friend's right ear visible: push it ~0.02 m out from the hair and wiggle it ±15 deg.

**B2. The cup <-> rest flips 2-6, 42-48 and 698-702 (plus 582-586) show the "wrist block".**
- *What:*
  - A flat tan rectangle sticks out of the sleeve, with a thin edge-on hand stem and a small curled hand on top (frame 4 and frame 46 are
    the clearest).
  - It is safe (no digit), but it reads as a broken wrist or a stick with a knob.
  - At 582 the curled hand passes right over BEAN's own ear and looks like ear-scratching.
- *File:* cast_re_plan.ts the cup -> rest blend; the sleeveArm cuff / wrist length (cast kit) (c).
- *Fix:*
  - Keep the wrist inside the cuff (<= 0.3 x hand) during the flip.
  - Rotate the palm on the path, not edge-on to the lens.
  - Route the 580-586 drop in front of the chest, away from the ear.

**B3. Labels under 6 %.**
- *What:*
  - The "R" / "L" tags: ~2.6 % (170-389).
  - The favor bubble (charger + "?"): ~3 % on 204, and it overlaps the "RIGHT EAR" plate's bottom edge at 200-216.
  - The friend's "YES!": 4.3 % (591-648).
  - The stamp "YES!" on 506: ~4.6 %.
- *Files:* fx.ts (drawTag size, favor bubble size and position, the friend's bubble); fx.ts / story.ts REQ_W / REQ_H for the stamp (c /
  lead).
- *Fix:*
  - Make the tags ~2.3x (>= 6 %), keeping them beside the ear and off faces.
  - Make the favor bubble 2x, placed beside the scientist's head below the board's frame.
  - Enlarge the "YES!" text ~1.4x in its bubble.
  - Make the card ~1.3x (REQ_W 1.05) or the stamp text larger within the card.

**B4. C2floor 108-232: the people are tiny.**
- *What:*
  - The faces are ~3 % of the frame height, and the board fills the top half while it is still empty.
  - "nightclubs" 146, the lean on "asked" 165 and the favor bubble on 204 don't read on a phone.
- *File:* story.ts C2floor (lead).
- *Fix:* Push in / lower the camera so the trio is mid-frame waist-up (faces ~7-8 %), with the board top cropped. C2board then reveals the
  board.

**B5. 295-388: stranger A's little "YES!" pop sits on the orange-haired background dancer's face at the right edge.**
- *What:* The pop is ~2 %, half over the dancer's face, and touches the frame edge.
- *File:* fx.ts (A's YES! pop position) (c).
- *Fix:* Place it above-left of A's head, inside frame, off every face. Or drop it: the bar already carries the yes.

**B6. 312-344: the scientist's cup for B is at EYE height, the hand on his own glasses.**
- *What:*
  - It reads as a salute or "shading his eyes", not a whisper.
  - He barely leans toward B, so the "L" whisper is weaker than the "R" one.
- *File:* cast_re_chars.ts the scientist's lean -1 / cup (c).
- *Fix:* Lower the cup to mouth height on B's side, 0.03 m off his face, and lean his head ~0.1 m toward B's ear (a hand's width).

**B7. 470-484: the request card passes BEHIND the bridge rail.**
- *What:* The arched rail is drawn across the card's face ("charger ?" sliced by the rail). It reads as clipping.
- *Files:* fx.ts card draw order / depth vs sets_head bridge (c/a).
- *Fix:* Render the card on top (depthTest off or renderOrder above the bridge), or route the path 0.15 m above the rail.

**B8. 500-506: the "YES!" ink is printed before the stamp touches the card, and the stamp lands on the card's left EDGE, not its face.**
- *What:* At 500 the stamp is still in the air at the card's border, but "YES!" already shows full size.
- *Files:* cast_re_chars.ts stampPt / the press arm; story.ts pathAt.stamp timing (c/lead).
- *Fix:*
  - Put stampPt on the card's centre (REQ_END).
  - Start the ink at contact (505-506, scale 1.35 -> 1 settled on 506).
  - Shorten the arm so the stamp comes down onto the face of the card.

**B9. 582-618: the hand-off and the charging don't read.**
- *What:*
  - The charger is ~1.5 % of the frame and mostly hidden inside the fists.
  - The phone's battery glyph is unreadable at phone size (also on the 10 "favor?" show).
  - The "favor -> charger -> full battery" payoff is lost.
- *Files:* cast_re_bean.ts CHG_S and the phone size; glyph drawCharger / drawBattery (c).
- *Fix:*
  - Make the charger ~2x, held at the fist's top so the whole brick shows.
  - Make the phone ~1.5x with a bold battery (thick outline, red -> green fill, a bolt).
  - Hold the full green battery toward the lens 610-616.

**B10. 591-618: the meme reads ANGRY, not smug.**
- *What:*
  - BEAN's brows are steep V-shapes the whole time.
  - The "boing" ticks at the wiggle peaks (598, 606) sit round his hair like anger marks.
  - The wiggle itself is small at phone size.
- *Files:* cast_re_bean.ts brows for memeAt (c); fx.ts meme ticks.
- *Fix:*
  - Use level, arched brows that bounce UP ~0.04 m (not inward-down).
  - Keep the smirk one corner up.
  - Put the ticks above the brows, short and upward, two per peak.

**B11. Half-lidded eyes (sleepy / sleazy read, and inconsistent with frame 0).**
- *What:*
  - The friend at 545-580: heavy lids, though his eyes are open at 0 and 708.
  - Stranger A at 340-388: a heavy-lidded grin.
  - The YES worker at 476-494.
- *File:* cast_re_chars.ts lids for listen / aYes / lLook (c).
- *Fix:* Lids no lower than ~25 % of the eye. Show "listening" with the eyes to the side, and the beam with happy arcs or wide eyes.

**B12. 336-388: B's "meh" hand rests on the scientist's upper arm / chest.**
- *What:* Her hand is an open hand against his sleeve, on screen for 1.7 s in the pause. It reads as touching him.
- *File:* cast_re_chars.ts bMeh arm (c).
- *Fix:* Make the shrug a palm-up open hand at her own shoulder, on her far side, ~0.1 m clear of him.

## C: nice to have

**C1. 678-682: the POOF puffs are outline circles, and "LL" shows through as a partial word.**
- *File:* fx.ts drawPoof call.
- *Fix:* Fill the puffs white at ~0.9.

**C2. 684-690: after the poof, a dark street-lamp post lines up exactly on BEAN's empty raised fist.**
- *What:* It reads as if he is still gripping a pole.
- *Files:* props.ts / sets_street lamp x (b/a), or lower the fist faster.
- *Fix:* Shift that lamp ~0.4 m, or drop the fist to the chest by 684.

**C3. 591-648: the friend's "YES!" bubble covers the RIGHT arrow's arrowhead.**
- *Fix:* Move the bubble ~0.1 m right / lower, beside his head (inside frame).

**C4. 466-545: in the glide and C3left, a sliver of the blue "RIGHT" plate (and an "R" at 472) sits at the right edge.**
- *Fix:* Frame C3left so the plate is fully out.

**C5. 389-466: the partition reads as a tall rounded white POST in mid-frame.**
- *What:* It is seen edge-on and looks taller than the desks.
- *Files:* sets_head PART_* (a) / C3wide angle.
- *Fix:* Angle the camera or the partition so its top edge and length read as a low wall.

**C6. 108-284: the empty black scoreboard windows above the labels look like dead screens.**
- *Fix:* Add a faint glowing grid / zero line, or dim slots with tick marks (body.ts boardBodyAt).

**C7. 476-492: the right worker's shrug happens off-frame (the glide has left him), so the "not my department" gag is never seen.**
- *Fix:* Shrug at 456-470, before the glide, or keep him in frame to 480.

## Comedy / readability
- **The twist (right ear -> left brain -> yes) reads only through the narration.**
  - The LEFT / RIGHT rooms, the flying card and the big "YES!" stamp are clear and funny.
  - The RIGHT EAR entry and the wiring path don't read (A1). Fixing A1 makes the twist visual.
- **The scoreboard gag (295 / 333) reads well**: the green bar, then the red stub with the sad face. The tags and the favor bubble are too
  small (B3/B4).
- **The meme reads as a frown, not a smug brow wiggle (B10).** The charger payoff is invisible (B9). The friend's "YES!" lands well.
- **Frame 0:** the hook is strong and both beans are big and whole, but the whisper itself (cup + psst) is weak at phone size (B1).
- **The ending:** FOLLOW is small and cropped (A2). The loop back to the whisper is seamless.
