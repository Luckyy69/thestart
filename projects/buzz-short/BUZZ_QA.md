# BUZZ QA: "Phantom Buzz" (BuzzShort), frames 0-696: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BuzzShort (src/videos/buzz, main entry) with the hook text,
captions and watermark ON.

What I checked:
- **118 stills at scale 0.4** (432x768): every 8 frames, plus every key word (34, 74, 86, 128, 142, 184, 247, 312, 330, 387, 396, 402, 456,
  476, 490, 551, 566, 572, 605, 606, 614, 647, 656, 662, 676, 686, 688, 693) and the cut / loop pairs 217/218, 371/372, 521/522, 696/0.
- **102 stills at scale 1** (1080x1920), zoom-cropped:
  - BEAN's hands: the slap, fling and draw 0-28; the stow, hover and "felt" slap 36-78; the queue slap 156-186; phones out 190-217; the
    burger and phone 372-490; the burger to the ear 551-566; FOLLOW 598-610; the poof and steal 652-672; the settle and flinch 676-696.
  - The queue: the domino 156-186 and phones out 190-217.
  - The worker: the beg 247-251, the wind-up 316-329, the slam 330-348, the cheer 348-371.
  - The cut pairs.
- I also read cast.ts, cast_bz_chars.ts, fx.ts and the story.ts state functions.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 5 A, 12 B, 6 C.**

## Passes
- **No obscene hand pose found.**
  - I zoomed every BEAN arm move, the queue slaps, the worker's wind-up fists (324-328: closed fists, no lone digit), the slam and the cheer
    palms, the FOLLOW fist and the 690-697 flinch.
  - No lone upright finger appears in any frame I checked, in-betweens included. The empty raised fist at 662-668 is a closed fist (see C4).
- **The phone is always in the CHEST pocket or in his hand.** It is never in a trouser pocket, and his trousers have no pockets. The
  queue's phones are in their chest pockets too.
- **No tongue anywhere.**
  - The buzz lines are zigzags, not tails.
  - The bubbles are rounded with small tails.
  - The snack is a round burger.
  - The headset boom is short.
- **Text is spelled right:** YOUR PHONE / DIDN'T / BUZZ, 9/10, NEW MESSAGE?, BUZZ! (cap + plate), SCREEN TIME, FOLLOW, and the captions.
  - There are no real brands or logos. The bus flag and board are generic bus icons.
- **The labels are big enough on their words:**
  - "9/10" is about 7.8 % of the frame height from 136.
  - "NEW MESSAGE?" is about 9 % on 247.
  - The "BUZZ!" plate is about 7 % on 330.
  - "SCREEN TIME" with the needle in the red reads on 456.
  - FOLLOW is about 7.5 % at 614-656.
- **The watermark corner is clear on every frame**, glides included.
- **The hook is crisp and fully on at frame 0.** It is gone by 75 and never over BEAN's face. His hair top is at about .40 (below .37 CLEAR).
- **The loop 696 -> 0 is seamless.** Camera, pose (LEFT palm on the pocket, RIGHT palm flung), bursts and golden light all match. Only the
  hook overlay differs.
- **The hard cuts 218 / 372 / 522 are clean** (no black frames, no 1-frame pops at the cuts).
- **The worker reads well on 247-251:** a wet-eyed worry with fists clasped at his chest. The cheer 348-371 is open palms OUT.
- **The meme reads well:** saucer eyes, pinned darting pupils, a sweat bead, and the burger at the right side of his head with a round "o"
  on "texts" 572.
- **Frame 0 is a decent scroll-stopper.**
  - BEAN is centred, whole and frozen mid-flinch: saucer eyes, an "o" mouth, spiky hair, a palm on the pocket, the right palm flung out, and
    the yellow zigzags.
  - He could be bigger: he fills only about 55 % of the height. Also see B11 (the stray letters under the hook).

## A: must fix

**A1. 98-217: BEAN's RIGHT hand hangs right in front of the orange queue bean's crotch (C1queue, the whole queue section).**
- *What:*
  - QUEUE_L[1] (x -0.18, z -1.4) stands directly behind BEAN's right side.
  - BEAN's resting RIGHT arm (screen-left) drops a long, thin, skin-coloured forearm straight down over the orange bean's trouser front. The
    hand lands at its groin.
  - It is visible for 4 seconds in the reveal shot, the domino included.
- *Files:* story.ts QUEUE_L (lead) / cast.ts restArm (c) / C1queue in CAMS.
- *Fix:*
  - Move queue bean 1 off BEAN's arm line, e.g. QUEUE_L[1] x from -0.18 to about -0.45 (or +0.3 behind his LEFT, the kerb side). Re-check
    that the heads don't stack (B6).
  - Alternatively, in shot 1 put BEAN's right hand ON his hip-side further out (restArm dy -0.08, x +0.05 UM outward) so it sits over the
    pavement, not over a body.

**A2. 372-430: BEAN's burger sits at the orange queue bean's crotch (C3turn).**
- *What:*
  - The same overlap as A1. BEAN's RIGHT hand holds the burger at about his lower-chest height.
  - From this camera it lands exactly in front of queue bean 1's belt and fly, with BEAN's forearm across its pelvis.
  - A round thing held at someone's groin is a bad read in the reveal of the turn.
- *Files:* story.ts QUEUE_L / cast.ts burgerArm (shot 3) / C3turn.
- *Fix:*
  - Same as A1: move queue bean 1, so it fixes both.
  - Also raise the burger to true chest height: burgerArm y +0.11 -> about +0.02 UM, and x out to -0.22 UM.

**A3. 330-346: the worker's SLAM puts both fists at his HIP-FRONT (C2board).**
- *What:*
  - At 340 both forearms point straight DOWN, two long tan tubes in front of his belly.
  - The fists sit at belt level behind the cap, with buzz zigzags round them.
  - The brief is explicit: "the slam fists never at hip-front"; the button should be at his CHEST height.
  - At phone size it reads as both hands pumping at the crotch.
- *Files:* story.ts BUZZ_BTN_C / CONSOLE_H (lead), body.ts buttonAt.fists (b), cast_bz_chars.ts slam (c).
- *Fix:*
  - Raise the cap so its top is at the worker's sternum: BUZZ_BTN_C y 0.9 -> about 1.05-1.1, or raise the console. Or lower WORKER_L / make
    the console taller, so the console hides him to mid-chest as the header says.
  - Keep the elbows OUT (pole [sd, 0.4, -0.4]) so the forearms angle in, not hang vertical.
  - Re-check 340-348 at scale 1.

**A4. 520-570: a big, long, rounded skin-coloured arm on screen-right (C4meme close-up).**
- *What:*
  - In the push-in, BEAN's LEFT rest arm becomes a thick tan crescent. It runs from behind the sleeve down and out past the right frame edge
    at belly height.
  - Behind his RIGHT side, queue bean 1's tan hand dangles at BEAN's hip (522-680, also 440-521).
  - Both are exactly the "long rounded skin-coloured shape" / "hand at the hip" the brief bans, and they sit in the most-watched shot.
- *Files:* cast.ts restArm in shot 4 (c) / C4meme framing (lead) / QUEUE_L[1].
- *Fix:*
  - In shot 4 before 603, bend the LEFT arm with the hand ON the hip-side, well inside the frame (or a short hand-on-pocket-glow pose), so
    no long forearm crosses the edge.
  - Move or hide queue bean 1 in shots 3 and 4 (or occlude it fully behind BEAN).

**A5. 184-190: THE READER is not visible, so "1 in 10 doesn't" (the book page-turn) fails (C1queue key read).**
- *What:*
  - Only about 6 of 10 heads read. The back of the line is stacked behind the orange bean and the blue-cap bean.
  - The reader's book and page turn on "buzzes" 184 and the smug 190 are not visible at 0.4 or at 1.0.
- *Files:* story.ts QUEUE_L zig-zag + C1queue (lead).
- *Fix:*
  - Widen the zig-zag x (±0.07 -> ±0.2) and swing C1queue further to the front-left so all 10 are separated.
  - Or move the READER out of line (e.g. leaning on the shelter at x -0.9, z -3) in clear view.
  - Check 184 at 0.4: the book must be ≥ 3 % of the frame height.

## B: should fix

**B1. 16-62 and 118-217 (and 598-606, 676-692): BEAN's resting forearms look stretched and tube-like.**
- The hanging arm drops a forearm about 1.4× the sleeve length to a hand at hip height.
- *Files:* cast.ts restArm (c).
- *Fix:* bend the elbow more (`ex` -0.2 -> -0.45). Then clamp forearm ≤ 1.1× upper arm visually, and keep the hand at about mid-thigh OUT
  at the side.

**B2. 66-72: the "hover" hand before the felt slap sits at belly height in front of his tummy, palm up.**
- *Files:* cast.ts hoverArm (c).
- *Fix:* hover at pocket height: `S[1] + 0.22 UM` -> `+0.08 UM`, x +0.12 UM out to the side.

**B3. 30-48: the "0" + empty bubble on the phone is too small to read at phone size.**
- The phone is about 4 % of the frame height, at the shoulder.
- *Files:* cast.ts showArm (c) / C1hook.
- *Fix:* bring the phone nearer the lens and bigger (showArm z 0.42 -> about 0.55 UM, slightly lower, never over the face). Make the "0" fill
  about 60 % of the screen.

**B4. 372-424: BEAN isn't visibly scrolling, and no blue phone glow is on his face (C3turn key read).**
- The phone is held out at shoulder height on his left. He glares screen-left at the queue.
- *Files:* cast.ts shot 3 holdArm / face look (c), lightfx.ts phone glow (a).
- *Fix:* bring the phone to chin height in front-right of the chest, with the eyes looking down at it. Push the face glow (phoneAt.glow 1 at
  dusk) to a clear cold-blue wash on the cheeks by 400.

**B5. 376-387: the cloud swallows the sun at about 378, before "Now" 387.**
- At 387 the disc is already gone and the street is still golden. The dusk shift reads from 390-405.
- Cause and effect are never in one frame.
- *Files:* story.ts cloudAt (lead) / sets_stop cloud placement (a).
- *Fix:* key cover so the disc is half-covered at 384 and fully covered at 390, e.g. keys `[[372,-2.0],[390,0]]`. Start the dusk ramp on
  387 so the dimming disc and the street change overlap.

**B6. 120-217: the queue is a stack and the domino doesn't read.**
- Only BEAN and the orange bean flinch visibly. Beans 3-9 flinch hidden behind heads.
- *Files:* story.ts QUEUE_L / C1queue (lead).
- *Fix:* the same layout fix as A5. Also scale each queue burst at least 4 % so the wave reads left to right.

**B7. 288-330: in C2board the worker is tiny, and the arm spark on 312 is small.**
- The worker's face is about 6 % of the height. The spark is about 1.5 %, not the hottest thing in frame.
- The head-whip and the pop eyes barely read.
- *Files:* C2board cam (lead) / fx.ts twitch spark (c) / body.ts boardAt.spark (b).
- *Fix:* push C2board in about 15 % (the board, bell, worker and button still fit). Double the spark star plus a bright ring, and add a
  white flash on the board's upper-arm bulb.

**B8. 560-568: the burger's buzz zigzags cross his right eye and cheek as it reaches his ear.**
- *Files:* fx.ts burger site (c).
- *Fix:* fan only away from the head (a0 outward, arc ≤ 180°), or shrink the burst radius while ear > 0.3.

**B9. 656-662: the POOF doesn't shrink the whole sign + pole.**
- At 660 a tiny "FOLLOW" plate floats detached above the empty fist (no pole). The puff cluster sits higher and to the left.
- *Files:* cast.ts drawSign / sc (c), fx.ts poof (c).
- *Fix:* scale sign + pole about the fist grip point (G), and centre the puffs on the shrinking plate.

**B10. 664: the departing pigeon renders as two thin edge-on sticks in the sky (screen-right of the tree).**
- *Files:* cast_bz_chars.ts pigeon (steal flight) (c).
- *Fix:* keep the pigeon card facing the camera during the flight (yaw to the camera), or a flap drawing that never goes edge-on.

**B11. 0-75, 120-217, 432, 680-697: the cropped shelter ad shows stray letters "EEN / ME" and half a gauge at the left edge.**
- The letters sit right under the hook in C1hook and the loop. It is unreadable clutter.
- *Files:* sets_layout/body ad panel (a/b), C1hook / C1queue (lead).
- *Fix:* blank the ad face (or show only the gauge, no text) except in shot 3. Or frame the panel fully out of C1hook / C1queue.

**B12. 600-686: bright diagonal light streaks run across the pavement during DUSK while the sun is under the cloud.**
- They read as sun shafts with no source.
- *Files:* lightfx.ts / sets_stop sun-shadow layer (a).
- *Fix:* fade the sun-shadow / light stripes by duskAt (0 at dusk). Bring them back with the cloud slide-off 662-686.

## C: nice to have

**C1. 128: the board shows "9  /10" with a gap before "/10" joins up.** The brief says "/10" pops on 142.
- *File:* body_bzart.ts b9Layout.
- *Fix:* hide "/10" until 142, or keep the final kerning from the first frame.

**C2. 280: the caption "badly," sits over the "BUZZ!" plate during the glide.**
- *File:* Buzz.tsx CAP_Y.
- *Fix:* raise the caption above the plate for 268-290.

**C3. 247-280: the beg is fists at mid-chest, not palms pressed at the chin.**
- *File:* cast_bz_chars.ts beg.
- *Fix:* hc y +0.31 -> about +0.2 UM, and use flat palms together.

**C4. 662-668: after the poof BEAN holds an empty raised fist beside his head for about 6 frames.**
- *File:* cast.ts shot 4 L chain.
- *Fix:* open the hand (mixHand -> flat palm) from 657, or start the drop to rest at 660.

**C5. 521 -> 522: the phone jumps from his hand to his pocket across the cut.**
- It works as a hard cut, but a pocket-glow beat at 522 would sell it.
- *File:* lightfx pocketGlow.
- *Fix:* bright pocket glow for 522-530.

**C6. 288-371: the big red/white round floor disc under the console fills the bottom 20 %.** It reads as a floating prop.
- *File:* sets_ctrl.
- *Fix:* darken or texture it as a rug, or frame it out.
