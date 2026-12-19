# LEMON QA: "Lemon" (LemonShort), frames 0-658: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/lm_qa/index.tsx, comp
LemonShort, identical to src/videos/lemon at review time) with the hook, captions and watermark ON. I ran one still process at a time,
in batches of 8, at scale 0.4, and reused one bundle.

What I checked:
- **About 150 frames at scale 0.4.** That is every ~10th frame, every key-word frame, and every cut +/-2:
  - the hook + lemon + cut: 0/1/2/10/20/28/30/40/44/50/56/60/63/65/70/72/80/88/90/92/96/100/110/120/124/128/132/136/137
  - cut 138 + THE SOUR FACE: 138/139/140/145/149/155/160/165/170/175/180/185/190/197/205/210/217/218
  - cut 219 + the inside bubble + glide: 219/220/221/225/230/233/240/245/250/255/259/265/270/275/280/288
  - the flicker + THE BREATH: 292/296/300/302/304/306/308/310/312/315/318/325/330/338/340/350/355
  - THE TURN: 357/358/359/360/361/362/365/370/375/381/385/390/393/394
  - cut 395 + THE PHANTOM LEMON: 395/396/397/400/406/410/415/420/425/433/439/445/450/455/460/465/469/475/480/485/488/493/500/505/510/515/520/530/535/540/545/549/551/552
  - cut 553 + the ask: 553/554/555/560/566/570/573/580/585/590/595/601/605/610/612/616/620/625/626/630/634
  - the loop: 638/640/642/644/646/648/650/654/656/657/658, then 0/1/2
- **Zoom crops** (PIL, 2-4x) of hands, mouths, the lemon / halves, the inside bubble, the hologram, the labels and the bubble at 0, 1, 28,
  60, 96, 110, 136, 139, 145, 160, 233, 259, 280, 288, 292, 296-315, 330, 338, 360-370, 381, 395, 400, 415, 425, 445, 488-545, 554,
  566, 573, 590 and 650.
- **Seam numbers:** mean luma difference below the hook band (y > 0.36): 656->657 2.09, 657->658 1.83, **658->0 1.44**, 0->1 1.56,
  1->2 2.13.
- **Cleanup.** My stills, crops, contact sheets and private still script are deleted. My bundle (`remotion-webpack-bundle-*`, naming
  `sandboxes/lm_qa`) was deleted. The render created no new chromium or asset dirs. /home/user/remotion-tmp is back to its starting 28
  entries.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 3 A, 13 B, 9 C.**

## Passes
- **THE LOOP 658 -> 0 is seamless** (1.44/255, the same as a normal frame step): C1hook, golden, lights off, the whole lemon rising at the
  chest, eyes wide, the drop at the mouth. The lemon pop-back (636-642, with a sparkle) and the gold return read well.
- **The hook has motion from frame 0.** The lemon rises from frame 0, the eyes are wide, and the drop is already there. The 3-line hook
  is fully on at frame 0, WATER punches on 28, and it is gone by 72. BEAN's face, the lemon and THE SUN DISC sit below the hook band.
- **No black frames.** Dusk (381-634) stays bright and the faces are lit. No smoking, no alcohol, no brands and no text on the market;
  the fruit has no stickers.
- **No tongue and no open mouth anywhere.** Mouths are closed curves, a "~" squiggle and the sour knot. The bite is implied (no mouth
  opens).
- **No thumbs-up and no lone middle digit in any frame I checked.** Arms never cross a face. MIND-BLOWN (489-514) has the palms beside
  the head at shoulder height, outside the cheeks.
- **THE SOUR FACE is cute and reads:** squeezed happy-arc eyes with tick marks, sucked cheek lines, a tiny closed knot mouth, round green
  sour sparks and the head pop (175). "SOUR!" is settled on 149 and clear of the face.
- **"Feel that?" works:** the knowing half-lidded look into the lens, one brow up, and the drop at the mouth corner with a glint on 197.
- **The cuts at 138, 219, 395 and 553 are clean.** Each camera is still on its key word. Captions never sit on a label.
- **Labels pass for spelling and size:** LEMON, CUT, SOUR!, SPIT GLANDS: ON (the pill turns green ON 259), NO LEMON, JUST A WORD, the
  thought-bubble LEMON, DID IT WORK?, TELL ME. Each is 6-10 % of the frame height and settled on its key word.
- **THE BRAIN is round, pink and wide,** with tiny round glasses. It pops in on 461-469. The sparkle beam is a trail of round dots.
- **THE SALIVA PUMPS are cute round blue blobs** with big eyes and round droplets (no jets, no tubes).
- **The watermark corner never has a sun, bulb, label or fx in it** (but see C3 for the roof lines).
- **The ending reads:** DID IT WORK? + the drawn lemon icon (567-630), TELL ME + the round chevron (601-630), both clear of BEAN's face
  (but see B12 for the edges).

## A (safety / binding)
1. **THE FLICKER turns the halves into two sausage tubes, and the mittens become lone upright knobs on stalks** (292-318, worst at 296,
   306, 308, 310, 312; also a little at 336-340).
   - On the "off" phase of the flicker, the halves vanish. Two long peach/tan sausage shapes then show diagonally from the shoulders
     toward the middle of the chest, ringed by loose yellow dots. They look like tubes / hot dogs, not a dotted lemon outline. They seem
     to be the forearm or hold geometry that the halves normally hide.
   - Under them, each hand is a lone round mitten on a thin vertical cream cuff bar, pointing up at chest height. Without the slice above
     it, this reads as a raised lone knob on a stick (digit-like).
   - Files: cast_lm_bean.ts (the flicker draw for lemonAt.flicker and the halves' hold pose). Owner: c.
   - Fix:
     - In the flicker, keep each half's round disc silhouette as a dashed yellow circle of the same size (never hide it).
     - Never reveal what is under the halves. Hide or tuck any forearm or hold geometry that shows when the halves fade.
     - Give the hold a real wrap: mitten on the side of the disc rim, sleeve angled, no vertical cuff bar sticking up.
     - Check 292-318 every 2 frames.
2. **The lifted half covers BEAN's mouth, with the mitten right under the chin** (130-137, worst at 136-137).
   - "Now take a...": the screen-left half rises to the face, so the slice disc sits over the mouth and the left cheek. Only the right
     mouth corner shows.
   - The mitten under it is at chin/mouth height. The brief says "just UNDER the chin, to the side: never over the mouth", and never a
     hand at the mouth.
   - Owners: c (lemonAt.lift target, cast_lm_bean) + lead (C1lemon framing).
   - Fix: stop the lift with the disc's top edge at the chin line and at least half a disc to the side of the mouth. The bite reads from
     the cut to 138 + the notch, not from covering the mouth.
3. **The empty-palm / pat / hologram hands are thumbed "claw" hands, not the bump-free mittens** (370-560: the poof hand-off 362-370, the
   empty palms 375-433, the dreamy hold 434-470, the hologram hold 476-549, the turn 553-556).
   - Each hand is drawn with separate curled fingers plus a clear side thumb, held upright at the shoulders. At phone size they read as
     grabby claws. The thumb is exactly what the kit rule forbids: "raised hands are open palms with four equal finger lobes, no thumb
     bump".
   - MIND-BLOWN (489-514) uses the same hand.
   - File: cast_lm_bean.ts (the open-palm hand used by emptyHandsAt / brainAt.holo / mindblownAt). Owner: c.
   - Fix: use the shared mittShape open palm (four equal rounded lobes, no thumb, no inner finger lines) for every open hand. Tilt the
     palms up/out so "empty hands" reads at phone size.

## B (visible glitch / read)
1. **The bite does not read** (138-149).
   - At the cut, BEAN just smiles with his eyes open. The bitten half sits in the bottom-left corner, cut by the frame edge, so the round
     bite-notch is mostly off screen (145, 160).
   - The chew (139-145) is only half-lidded eyes.
   - Owners: lead (C2sour framing) + c.
   - Fix: keep the bitten half fully in frame at the lower left with the notch facing the lens. Add a quick cheek-puff chew squash on
     138-146 (closed mouth) and a "crunch" sparkle at the notch on 138.
2. **The halves are held like lollipops** (95-395, every hold).
   - Each mitten sits under the slice on a vertical cream cuff, so every hold reads as a disc on a stick. This is the same pose that turns
     into A1 when the slice fades.
   - Owner: c. Fix: grip the rim from the side (the mitten overlapping the disc edge at 4 or 8 o'clock), with the sleeve angled in and
     no visible vertical cuff bar.
3. **The drool drop at frame 0 reads as a tear / nervous sweat** (0-20, 646-658).
   - On frame 0 it sits on the cheek under the screen-left eye, well above and beside the mouth. With the worried "~" mouth, it reads as
     sweat, not "mouth watering", and this is the hook's key image.
   - Owner: c (DROOL_HP / droolAt). Fix: anchor the drop at the mouth corner (touching the mouth line, slightly below), smaller, with the
     glint. Compare 197 and 439, which are right.
4. **The lemon's leaf pokes into BEAN's mouth / chin** (20-90; worst at 28, 60, 80).
   - The rising lemon tops out right under the chin, and its leaf reaches the mouth line.
   - Owners: c (lemonAt.rise height) + lead (C1lemon). Fix: stop the rise about one lemon-radius lower, or tilt the leaf to the side.
5. **THE INSIDE BUBBLE's pink lower half reads as a mouth floor / tongue bed** (219-274).
   - The bubble is "inside your mouth", and the pumps sit in a salmon-pink band filling the bottom third. It isn't tongue-shaped, but it
     is the one place a viewer could read "inside of a mouth".
   - Owner: c (fx THE INSIDE BUBBLE). Fix: make the floor a light-blue saliva pool with a wavy top and droplets (or a pale peach cheek wall
     with no pink band).
6. **"SPIT GLANDS: ON" overflows to the frame edges** (226-270).
   - The pill runs from x about 0.01 to 0.96, and the droplet icon disc touches the right edge (0.99). The text starts about 3 % from the
     left edge.
   - Owner: b (ov_labels.tsx). Fix: cap the label width at 0.88 of the frame (smaller font or a two-line "SPIT GLANDS" / "ON" stack), with
     the icon inside the safe area.
7. **"Now" 359: the poof is clear, but the string lights do not visibly cause the light change** (359-381).
   - The poof cloud is big and white. The stall bulbs, though, only turn into a soft blurry yellow band (365-381), and the overhead bulbs
     glow faintly. No bulb visibly "pops on".
   - The sky still reads golden until about 375.
   - Owners: a (bulbOn / MarketFx glows) + lead (C3stall).
   - Fix: make each bulb go from cream to bright warm-yellow with a round halo, rippling along the stall row on 359-365 (stall row first,
     then the street rows). Push the sky to blue faster (by 370), and frame the stall lights bigger in C3stall.
8. **C3stall / C4meme are wide, and the faces are small** (288-553).
   - BEAN's head is about 9 % of the frame height and PAL's about 7 %. The lower 35 % is the stool drum and empty cobbles.
   - The cut at 395 changes the framing only a little (it reads as a jump cut at the peak).
   - Owner: lead (story.ts cams). Fix: frame C4meme about 1.4x tighter (from the thought bubble's top to BEAN's belt, BEAN + PAL + THE
     CRATE), so the cut is a clear punch-in on "There is no lemon".
9. **The phantom-lemon meme is thin: the stare / pat / peek don't happen** (395-433).
   - The hands sit in the same raised pose from 375 to 553. There is no visible pat, and no peek under THE CRATE (THE CRATE isn't in
     frame; only a barrel edge shows at the left).
   - NO LEMON + the thought bubble carry the gag on their own. The "phantom" comedy beat is missing.
   - Owners: c (emptyHandsAt) + lead (C4meme framing to include THE CRATE).
   - Fix: stare down at the palms (head tilt 395-409), two clear air-pats (409-423), and a lean + peek toward THE CRATE (417-433) with a
     "?" sweat drop.
10. **A hard-edged light pool on the cobbles** (288-553, C3stall + C4meme).
    - A vertical brightness edge runs up the cobbles at about x 0.40-0.43, bottom 25 % of the frame: lighter on the right, darker on the
      left. It reads as a straight light-slab edge (the "no hard shafts" rule).
    - Owner: a (lightfx_place pools). Fix: feather the pool edge (a round soft falloff), or move it out of frame.
11. **PAL's head is cut by the right edge during the glide** (278-284).
    - Owner: lead (the glide 270-288). Fix: bring PAL in fully or keep him fully out until he lands.
12. **"DID IT WORK?" is about 1 % from the left edge, and its lemon icon is clipped by the right edge** (567-630).
    - The bubble's left border touches x 0.00-0.01 as it bobs (573, 601, 620). The lemon icon disc runs to x 1.00 and loses its right
      rim (590, 612, 630).
    - On phones that crop the sides slightly (or under a UI chrome edge) the "D" and the icon will be cut. This is the ending's key line.
    - Owner: b (ov_bubble.tsx, BUBBLE_SCR). Fix: cap the bubble at 0.86 of the frame width (font about 8 % smaller), and pull the icon
      inside the bubble's top-right corner (overlapping it, at x <= 0.93). Keep the bob within that margin.
13. **The hologram reads as a glowing cyan bowl more than a lemon** (479-549).
    - It is a pale cyan ellipse with scanlines over BEAN's chest, without the yellow, the leaf or the pointed ends at phone size.
    - Owner: c (lemonAt.holo). Fix: a yellow-tinted see-through lemon (pointed ends + leaf) with a cyan rim and scanlines, about 1.2x.

## C (polish)
1. **The cut swoosh frame shows pale petal / tooth shapes inside the lemon** (96). Fix: draw the juice as round drops outside the lemon,
   or open the halves 1 frame earlier. Owner: c.
2. **The sour face could be funnier:** the pucker barely differs from the chew face at 145. Fix: a bigger 146-152 squash (head 0.85x,
   cheeks in), a shiver you can see, and lips pushed forward as a tiny round knot. Owner: c.
3. **Roof ridge lines run through the watermark** "BEAN STORIES" (395-553): a red roof + chimney ink lines behind the text. Fix: tilt C4meme
   down slightly, or add a soft dark plate behind the watermark. Owners: lead / a.
4. **The hook's first line sits at y about 0.12**, touching the bottom of the watermark corner box. Fix: nudge the hook down 1 %. Owner:
   lead.
5. **MIND-BLOWN is small** (489-514): the puffs are tiny white dots. Fix: bigger round puff ring around the head + a camera kick that you
   can see. Owner: c.
6. **THE GULP barely reads** (613-626): only half-lidded eyes; the gulp ring isn't visible. Fix: a neck bob + a visible round ring.
   Owner: c.
7. **Captions linger:** "lemon." stays on until 90 under CUT, and "below." stays on until 638, into the loop glide. Fix: end captions at
   the word end + 6 frames. Owner: lead.
8. **BEAN's "curious" face at the inside bubble reads as angry** (226-265): brows pulled down. Fix: one brow up, round eyes. Owner: c.
9. **The drum stool reads as a tall green bucket** in C3stall / C4meme (no legs, so BEAN stacks into a totem). Fix: lower and wider drum,
   or crop it with a tighter C4meme (B8). Owner: b.
