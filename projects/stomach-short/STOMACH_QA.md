# STOMACH QA: "Stomach Eats Itself" (StomachShort), frames 0-686: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp StomachShort (main entry) from one bundle, with the hook,
captions and watermark ON.

What I checked:
- **104 stills at scale 0.4**: every 8 frames 0-680, plus 686 and the key and cut frames 17, 18, 30, 84, 142, 157, 186, 187, 273, 332, 340,
  490, 491, 549, 564, 576, 594, 595.
- **71 stills at scale 1**, zoom-cropped:
  - BEAN: the whoa/burger (0, 4, 12), the bite and whoa (658-686) and the FOLLOW grip, pop and poof (595-654);
  - monitor-BEAN's arm hide (142-170);
  - Tummy: the present and cheer (26-100), the shrug (204-224), the alarm (336), the worry hands (384, 395, 440), the last tile and
    press (552-566), the brow wipe (570-575) and the meme (578-594);
  - the crew's rollers (236-312) and trowels/time-lapse (500-556);
  - the cut pairs 17/18, 186/187, 490/491, 594/595, 686/0.
- I measured the loop seam, the blankness of the cloud wipe and the RGB shift at the 332 lamp turn.

The stills and my bundle are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 2 A, 12 B, 8 C.** (The three known issues are confirmed and not counted: the tiles under the watermark in C3tiles/C4meme, the
thought-bubble pop clipped at the right edge at 595, and the sun sitting high in C5follow.)

## Passes
- **No obscene hand pose found.**
  - Checked at scale 1: every in-between is an open palm, a fist (knuckles to the lens) or a grip. This covers BEAN's whoa (0, 684), the
    fist rising 674-680, the FOLLOW grip 597-650, Tummy's present/cheer/shrug/worry/press and the crew.
  - No lone finger anywhere. (674 is a blobby edge-on fist: C8.)
- **No hands at bellies, hips or laps.**
  - BEAN's burger stays at chest (0-650) and rises to the mouth (658-670) cleanly.
  - Tummy's hands stay at chest or shoulder. Nobody touches a belly.
  - Monitor-BEAN's "hide" goes up over his shoulder, never down.
- **No gross-out imagery.** No organs, blood or vomit. The bite mouths are closed or dark, with no tongue. The eyes are cute throughout:
  the alarm "O" at 336 is dark, and the meme stare is round and level.
- **THE LOOP 686 -> 0 is seamless.** The mean luma difference below the hook is 2.2/255. The camera, pose, burger, bubble and wink all
  match.
- **The 332 light turn has a visible cause.** The lamp is in frame in C3wall. The mean blue drops 133 -> 104 over 332-340 as one smooth
  ramp, with no strobe. It returns to white at 549 and goes amber again on the chomp (584-592).
- **The hard cuts 187, 491 and 595 are clean.**
- **The hook is fully on at frame 0** (three lines, ITSELF yellow) and gone by 60. BEAN's face, the burger and the bubble sit below it.
- **Spelling is correct:** ACID, STOMACH, SLIME SHIELD, EVERY 3–5 DAYS (with the en dash), FOLLOW and the captions.
- **The "ACID" needle is in the red ON 30.** "SLIME SHIELD" is settled ON 273 (pop 268-272). "EVERY 3–5 DAYS" is settled ON 549. All of
  these are >= 6 %.
- **The crumbles (434-452) and the calendar 1 -> 2 -> 3 (446/454) read well in C3tiles.**

## A: must fix

**A1. 556-580: Tummy's arm becomes a long straight orange SLEEVE TUBE.**
- *What:*
  - 556: the tile floats at his side with no arm attached.
  - 560-566: the reach to LAST_TILE is a horizontal tube about as long as his body is wide.
  - 570-575 (the brow wipe): the raised arm is a long vertical tube running up his side, and the forearm overlaps his screen-left eye/cheek.
  - This is the BLINK A2 "long arm / tube" ban, plus "arms never cross faces".
- *File:* cast_sm_chars.ts lines ~205-220 (the place/press arm and `wipeA = armOnto(...)`, the `mixUp` at 219), with the arm IK in
  cast_sm_kit.ts.
- *Fix:*
  - Clamp the IK (0.7 x upper <= forearm <= 1.0 x upper).
  - Move LAST_TILE's press point closer (or step Tummy 0.15 m toward the slot) so the arm stays bent.
  - For the wipe, sweep the back of the hand ABOVE the eye line, with the elbow out to the side and the forearm angled, never vertical
    along the body or over the eye.
  - Re-check 556, 562, 570 and 575 at scale 1.

**A2. 198-230 and 332-346: the "?" and "!" badges are ~3 % of the frame (the brief's key read wants >= 6 %).**
- *What:* In the wide C3wall they are tiny yellow coins beside the hard hat. At phone size the "?" on "eat itself?" 208 and the "!" on
  "Now" 332 do not read.
- *File:* fx.ts:136-138 (card sizes 0.32 / 0.28 m).
- *Fix:*
  - Scale the cards to ~0.7 m and offset them up-left so they sit above the tile band, clear of the face.
  - Or tighten C3wall (B6).

## B: should fix

**B1. 18-594: a dark blue-purple STAIN on the tile band.** It is the hanging lamp's cast shadow, under the lamp: col 3-5, row 3. On the
"lining" it reads as mould or a bruise (and as a wet hole once slimed). It is biggest in C3tiles at the left edge (372-491).
- *File:* body.ts (lamp mesh: castShadow) / lightfx_place.ts.
- *Fix:* Set `castShadow = false` on the lamp shade and stem (or move the key light so its shadow falls on the ceiling).

**B2. 12-19: the cloud wipe is ~8 frames of near-blank white.** Luma 253, stddev 16, with only 4-5 pink dots. It reads as a dead or white
flash.
- *File:* ov_cloud.tsx.
- *Fix:* Give the cover visible soft puff shapes with ink rims drifting outward (as the brief says), and keep full cover to 15-19 only.

**B3. 552-562: Tummy's hand shows THROUGH the last tile.** The open hand's outline is drawn inside the pink tile, so the tile looks like a
window with a hand behind it.
- *File:* cast_sm_chars.ts (the held tile vs the hand draw order / renderOrder).
- *Fix:* Draw the tile opaque behind the hand, with the fingers wrapping its edge in FRONT (the "gripping hand draws in front" lesson).

**B4. 446-575: falling calendar pages fly across Tummy's hard hat and face.**
- *What:*
  - 456 shows page "1" at his hat; 528, 552 and 560 show "10", "16" and "17" behind his hat.
  - 562-575: a red-topped page sits right of his face.
  - In the time-lapse the pad stacks 2-3 half-visible numerals ("12/11", "2|18"), which are partial numbers on holds.
- *File:* body.ts calendar update (with story calendarAt / CAL_FLIPS).
- *Fix:*
  - Flutter the pages up-right, away from Tummy, and fade them out within 8 frames.
  - In 512-542, show one page at a time (cross-fade the numeral) instead of stacked flips.

**B5. FOLLOW: the sign does not scale as a whole.**
- *What:*
  - 597: the pole is already full length with a tiny board on top.
  - 650-658 (the POOF): the board puffs away but a bare round-topped white pole stays upright in his fist (654).
  - That reads as a stick, and the brief says to shrink the WHOLE sign + pole uniformly.
- *File:* cast.ts signAt / the sign build.
- *Fix:* Scale the sign group (board + pole) about the grip point for both the pop (595-601) and the poof (650-658).

**B6. C3wall (187-350) is too wide.**
- *What:*
  - Tummy's face is ~4 % of the frame height, the crew are ~10 % tall, and the top third is empty ceiling.
  - The crew's rollers never touch the wall: they are held at chest height BELOW the tile band (256-270) while the coat appears by
    itself, so "rolled on with rollers" doesn't read.
- *File:* story.ts CAMS C3wall; crewAt.roller.
- *Fix:*
  - Push in ~20 % and lower the camera, keeping the lamp + plate in frame for 332.
  - Lower the tile band, or raise the roller contact (the crew reach up with the elbows bent so the roller head sits ON the bottom tile
    row), so each stroke visibly drags the coat.

**B7. 384-395 and 576: the chomper bubbles are ~1.5 % of the frame.** The "it eats itself" bite has no readable eater.
- *File:* fx.ts chomper card (0.14).
- *Fix:* Scale to ~0.3 m and hold each chomper 6 frames on the tile before it bobs away.

**B8. 56-88: the burger drop is tiny, and the hatch is half cut by the top edge.**
- *What:* The burger is ~3 % of the frame. The fizz at 72-84 is a few specks.
- *File:* story.ts CAMS C2pool (it widens between 48 and 56).
- *Fix:*
  - Frame the hatch fully (tilt up / pull back) and scale the burger x1.5.
  - Make the fizz a bigger crown of round bubbles.

**B9. Characters cropped by the frame edge on holds.**
- *What:*
  - Tummy is cut at the left edge in C2tummy (142-186: shoulder and arm).
  - He is cut at the right edge in C3tiles (372-491: the hat brim, the right side of his body and the right hand).
  - In C4crew he is partly hidden behind the monitor cart at the right edge (491-576).
- *File:* story.ts CAMS (C2tummy, C3tiles, C4crew).
- *Fix:* Pan each so Tummy sits >= 5 % inside the frame, and move the cart out of C4crew (shot 4 doesn't need it).

**B10. 576-594: the meme barely lands.**
- *What:*
  - The push-in runs to 592, so the still C4meme is only 3 frames.
  - The deflate and the askew hat are hardly perceptible.
  - The trowel is invisible (only a fist).
  - The flat stare reads, but the "womp" moment is ~0.5 s of motion.
- *File:* story.ts CAMS (the push 574-592) / memeAt.
- *Fix:*
  - Land the push by ~583 for a ~12-frame still.
  - Deflate ~10 % with the shoulders visibly sinking, and tilt the hat ~15°.
  - Show the trowel blade at chest height.

**B11. 352-368 (the glide to C3tiles): the "SLIME SHIELD" plate slides under the watermark.** It is cut at the frame edge ("SLIME" at
360), and the lamp is cut at the top.
- *File:* story.ts the C3wall -> C3tiles glide.
- *Fix:* Arc the glide down/right so the plate exits the top-right edge, not the top-left corner.

**B12. 491-574: no trowels are visible, and the crew don't zip.**
- *What:* The three workers stand in a row with fists at chest height, and Tummy's trowel is hidden. The time-lapse reads only from the
  tiles.
- *File:* cast_sm_chars.ts / props_hand.ts (the trowel draw); crewAt.x / zip.
- *Fix:*
  - Draw the steel trowel blades (in front of the fists).
  - Make the crew slide between 2-3 spots with speed lines during 512-540.

## C: nice to have
- **C1. 84:** the fizz bubbles at the gone-pop render dark grey (they read burnt). Make them lime/white. (fx.ts fizz.)
- **C2. 456:** the crumbling tile tips nearly edge-on (rx 1.45) and reads as a black bar on the floor. Cap rx at ~1.1 and shrink it
  sooner. (body.ts updateTiles fall.)
- **C3. Ring outlines that read as holes:** the pool bubble ring at 424 and the fading chomper ring at 584. Fill them or fade by alpha.
  (fx.ts / body acidBubble.)
- **C4. 142-170: monitor-BEAN is small** (face ~3 % of the frame). His arm "hide" goes over the shoulder and leaves a short stub with a
  white crumb (154-170). Push C2tummy toward the monitor and tuck the arm fully behind him. (cast monitor-BEAN, monAt.hide.)
- **C5. 666-670:** a lavender puff beside the burger on the bite looks off-palette. Use burger-crumb colours. (fx.ts bite crumbs.)
- **C6. Frame 0:** a strong scroll-stopper (horror face, hook, whoa), but the burger's bite mark isn't visible and the mini Tummy in the
  bubble is small. Turn the bite to the lens and scale the bubble ~1.2. (cast burgerPt / fx thought bubble.)
- **C7. 104:** "TOMACH" is a partial word at the left edge mid-glide. Brief, but avoidable with the glide path. (CAMS.)
- **C8. 674:** BEAN's free fist turns edge-on into a flat blob that half-reads as a sideways point. Keep the knuckles toward the lens
  through 670-678. (cast_sm_bean.ts free-hand blend.)

## Comedy / readability
- **The twist is clear enough at phone size:** the bites -> tiles crumble to brick -> the calendar counts days -> the time-lapse rebuild
  -> EVERY 3–5 DAYS. The weak link is WHO eats it: the chompers are too small (B7). Bigger chompers + a C3wall push (B6) would make
  "it eats itself" land.
- **The meme reads as a flat stare but is too brief** to feel like "dead inside" (B10).
- **Frame 0 works as a hook:** big horror face, burger, three-line headline. C6 would sharpen it.
- **Loop:** excellent.
