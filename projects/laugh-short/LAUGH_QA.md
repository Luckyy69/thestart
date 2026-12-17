# LAUGH QA: "Laugh" (LaughShort), frames 0-805: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/lg_qa/index.tsx, comp LaughShort)
with the hook, captions and watermark ON, one still process at a time, in batches of 8, at scale 0.4.

What I checked:
- **136 frames at scale 0.4.** That is every ~8-12th frame, every key-word frame, and these spans:
  - the cuts: 298/300/302, 500/502, 706/708
  - THE TURN: 164-226, with 168/175/182/188/191/196/200/205/214
  - the glide 388-406: 388/392/394/396/398/400/404/406
  - the meme 529-600: 529/538/545/549/550/556/560/564/566/568/570/572/575/576/580/584/590/596/600
  - "I like you": 660/666/671/672/680/686/690
  - FOLLOW and the poof: 708/712/714/716/717/725/736/750/762/770/772/773/774/776/778/780/784
  - the loop: 788-804, then 0
- **Zoom crops** (PIL, 3-8x) of hands and faces at 0, 100, 118, 125, 152, 191, 270, 275, 290, 334, 360, 388, 392, 396, 400, 416, 466,
  480, 507, 538, 550, 564, 572, 690, 708, 712, 725, 762, 776 and 778.
- **Cleanup.** My stills are deleted, and so are my 17 bundles. I checked that each one named `sandboxes/lg_qa`, and deleted it right
  after its render. The /home/user/remotion-tmp entry count is back to its starting 55, and my temp scripts are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 7 A, 9 B, 5 C.**

## Passes
- **THE LOOP 804 -> 0 is seamless.**
  - The mean luma difference below the hook band (y > 280 of 768) is 2.39/255.
  - These all match: the camera, the golden look, the sun disc left of the parked cloud, BEAN deadpan with the phone in both mittens, and
    PAL + PIP laughing.
- **No black frames and no light shafts.** The darkest frame is the shade in shot 2, and it stays bright blue. The cuts at 300, 502 and
  708 are clean.
- **The hook (0-75)** is fully on at 0, ALONE punches at 31, and it has faded by 75. No letter is over a face, and the sun disc shows
  under it at 0-62.
- **The watermark corner is clear on every frame I checked.** "HI!" (y 103/768) and "I LIKE YOU" (y 112) sit just below the zone.
- **The light change at 191 has a visible cause.** The cloud slides over the disc 175-188, and at 191 the disc is gone and the sky goes cool.
  - At 672 -> 686 the disc comes back out, left of the cloud, and gold floods back.
- **These labels pass:** "x30" (settled 68), "JOKES?" (265), "1 IN 5" (421), "SEE YOU LATER!" (549) and "I LIKE YOU" (671).
  - Each one is settled on its word, at 9-15 % of the frame height, and spelled right.
  - None is over a face.
- **The joke counter reads:** HI! / OK! / star / I KNOW! / SEE YOU LATER!. The star glows and the others dim at 462-472, the bubbles pop
  away at 490-500, and the lone star pops ON 616.
- **The FOLLOW sign follows the rules:**
  - The board and pole pop in together (712) and are settled at 716.
  - At 773 both are fully visible. At 774 they vanish under ONE filled round cream poof, with no ring, no column and no dark frame.
  - The poof is gone by 784.
- **BEAN's phone** is a plain dark slab with no logo.
- **Safe parts with no findings:**
  - No cables, mic poles or straws.
  - The headphones have no cable.
  - Laughing faces are closed crescents with closed smiles. I saw no tongue and no open mouth.
  - All held mittens are at chest height or above.
  - PIP's wave is an open mitten at shoulder height.
  - In the poses I checked, no lone upright digit and no thumbs-up.
- **The story beats are on the voice:**
  - x30 -> lone "ha" -> cloud ON "Now" -> JOKES? -> spies -> 1 IN 5 -> SEE YOU LATER bubble 550 -> laugh burst 566 -> NOT FUNNY 575 ->
    BEAN late 584 -> star pop 616 -> I LIKE YOU 671 -> FOLLOW 716 -> poof 774.
  - The meme only plays at the peak.

## A (safety / binding)
1. **Faces are cut by the LEFT frame edge during the C2spy -> C2count glide** (392-400). The camera-pass report was right.
   - Frames:
     - 392-394: PIP's face is half out (eye at the edge).
     - 396: PAL's face is half out.
     - 400: BEAN's face is clipped through the eye.
   - File: story.ts CAMS, the 388-406 glide (C2spy -> C2count, around lines 693-696). Owner: lead.
   - Fix (either one):
     - Swing the path so the friends ENTER from the bottom or the right: raise and pull back first, then pan.
     - Or cut hard to C2count at 402 ("and"). Never let a head straddle x = 0 for more than 1 frame.
2. **The shrug arms are long U-shaped sleeve tubes, and PIP's arm crosses PAL's body** (272-288, worst 275-285).
   - The palms are pushed to hip x +/-0.4, so:
     - each upper arm runs straight down the torso to an elbow at belly height, then out and up again;
     - PIP's right sleeve is drawn across PAL's chest, which breaks the "no arm drawn on another card" rule;
     - the up-turned claw hands at 270 and 290 read as long tan forearm tubes.
   - File: cast_lg_bean.ts:182-193 (the "JOKES?" shrug, `U(hip[0] -/+ 0.4, 0.93)`). Owner: c.
   - Fix:
     - Put the palm targets at hip x +/-0.2 to 0.24, y 1.0 (beside the shoulders, elbows bent and tucked).
     - Draw OPEN palms facing the lens (no finger fan).
     - Clamp every palm inside its own card's half-width, so no sleeve ever crosses the neighbour.
3. **The friends' lower bodies read as tubes at crotch height.**
   - The poufs render as TALL striped drums (POUF_R 0.21 with top 0.45 gives a 1:1.07 drum, not a "fat round cushion").
   - The cream socks are two long vertical shins hanging straight down in front of each drum, with knob feet.
   - In the close shots this sits mid-frame, right under the caption: C1jokes 246-300, C2count 406-502, C3 502-708.
   - A yellow drum sliver also shows between PAL's legs (246-298).
   - Files: props.ts:120-130 (the pouf lathe, owner b) and cast_lg_bean seated legs (owner c).
   - Fix:
     - Make the poufs WIDE, LOW cushions: radius 0.3 or more, height 0.3 or less, a fat bulge. Keep the seat height with a flat cushion
       top, or drop SEAT to the pouf.
     - Draw the legs as short bent shins (knees forward, feet tucked) that never hang past the pouf's front.
     - Or tilt C1jokes up so the frame ends at the knees.
4. **The bench's side panel reads as a narrow post with a knob block, right in front of PAL's hips and legs.**
   - Frames: C1hook / C1x30 0-140, C1turn 164-226, C4follow and the loop 708-805 (clearest at 0, 152, 191 and 798).
   - At these angles the 0.16-wide panel plus its dark armrest cap reads as a stick with a box tip, at hip height, directly over PAL's
     crotch.
   - File: props.ts:112-118 (side panel rbox 0.16 and armrest cap 0.24 x 0.07). Owner: b.
   - Fix:
     - Make the side panels full-depth SOLID slabs that are visibly wide from the 3/4 angle: depth = the bench depth, with a rounded front
       face.
     - Make the armrest cap a flat wide pad, flush with the panel and not overhanging.
     - Or nudge the bench to x -0.6, so the right panel sits between the friends rather than over PAL.
5. **"NOT FUNNY" does not read as coming from the clipboard** (572-604).
   - The tag pops in the top sky (y about 0.17-0.34) and is 4-5x bigger than the 22 px clipboard, about 300 px away, with no pointer.
   - The flip itself (568-576) is hidden behind the bush. At 572 the edge-on board is a thin dark vertical stick beside SCI B.
   - Files: ov_labels.tsx:80-100 (the solve() pushes it up because memeLayout().rect blocks the want spot) and cast_lg_sci (the flip
     height). Owners: b + c.
   - Fix:
     - Lift SCI B and the clipboard 0.15 above the bush top for 566-600 and scale the board 1.5x.
     - Anchor "NOT FUNNY" directly above the clipboard (NOTFUNNY_SCR about [0.82, 0.55]), with the short pointer down to it.
     - Hide the meme bubble from 574 (it is done after "later" 564), so the tag gets that room.
6. **The FOLLOW board is too small.** It is about 4 % of the frame height, and its letters are about 2.5 % (712-773).
   - Files: story.ts:352 FOLLOW_W/H 0.8 x 0.3, and C4follow story.ts:707. Owners: lead + c.
   - Fix: scale the board 1.6x (1.3 x 0.48), or push C4follow in about 25 %. Keep it clear of the left edge and the watermark (its top
     must stay below y 0.13).
7. **The characters are too small at the meme** (C3meme 502-640).
   - Heads are about 6 % of the frame height, and the top 55 % is empty sky.
   - The burst at 566 is only a few tiny HA letters, and SCI B's deadpan look (578-600) is unreadable at phone size.
   - File: story.ts:699-702 (C3meme / C3memeIn, FOV 66, dist 2.3). Owner: lead.
   - Fix:
     - Push in to about 1.5x (heads 10 % or more), frame from the blanket's front edge up to about 0.45 of the frame, with SCI B and the
       clipboard screen-right.
     - Put the meme bubble in the freed sky above PIP.

## B (visible glitch / read)
1. **C1turn and C4follow are tiny.** The cast is about 15 % of the frame height, under 50 % empty sky (164-226 and 708-778).
   - File: story.ts:689 and 707. Owner: lead.
   - Fix: tighten by about 20 % and lower the horizon. The sun and the cloud must stay in frame.
2. **C2spy (300-388) shows the spies at about 6 % of the frame height.** Their mouths are hidden by the bush from 334, and the frame is half
   empty lawn. Nothing shows WHO they listen to.
   - Owner: lead (CAMS) + c (sciPt peek height).
   - Fix: push in, and lift the peek 0.08 so the mouths clear the bush. Keep a sliver of the blanket and a friend's head in the foreground.
3. **The "x30" stamp covers the HA PILE.** The pile is squeezed into one row of 2 %-tall letters under the stamp (69-130), so "the pile"
   doesn't read.
   - Owners: b (ov_stamp) + c (fx pile).
   - Fix: stack the pile as a tall heap beside the friends, below the stamp, with letters 3-4 % tall.
4. **The SEE YOU LATER! counter bubble touches or clips the right edge** (421-430).
   - File: ov_bubbles.tsx bubbleRow (line 68+). Owner: b.
   - Fix: add an 18 px side margin to the row solve, or drop the cap 5 %.
5. **SCI A's hand has knuckle bumps on a raised fist** (388, the listen -> down transition, at its chin).
   - File: cast_lg_sci. Owner: c.
   - Fix: blend straight to an open mitten, with no curled in-between.
6. **The edge-on clipboard reads as a thin dark stick beside SCI B's head** (572).
   - Owner: c.
   - Fix: give the board thickness, or flip it in 2 frames under its own motion-smear puff.
7. **The calm and blank faces (502-560, 576-580, 712-776) use big ringed lashed eyes.** At 0.4 they read like goggles or staring.
   - File: cast_lg_bean eyes. Owner: c.
   - Fix: smaller pupils with no white ring, or the soft dot eyes of the deadpan.
8. **At 672 ("I") the disc is still mostly behind the cloud.** It only clears at about 680.
   - Owner: a (cloudAt slide-off).
   - Fix: start the slide at 660, so the disc rim is visible ON 672.
9. **The HA letters land ON the cloud** (136-300). The pile's tumble reads as letters printed on the cloud.
   - Owner: c (fx).
   - Fix: keep the HA letters below the cloud's bottom, or fade them out before they reach it.

## C (polish)
1. **BEAN's deadpan has heavy lids and under-eye lines** (0-62, 788-805). It reads grumpy and tired rather than blank.
   - Fix: a flat lid line, no lower lashes. Owner: c.
2. **BEAN's "tiny ha" reads as a wink** (one wide eye, one closed; 112-130), and the "ha" is about 1 % of the frame height.
   - Fix: both eyes crescents, and make the "ha" 2.5 %. Owner: c.
3. **The long lawn shadows stay hard after the sun is covered** (188-226).
   - Fix: soften them with sunAt.glow. Owner: a.
4. **The big tree at the right edge of C3** is a cut green blob (502-708).
   - Fix: push it out of frame, or show it whole. Owner: a.
5. **The captions sit on the friends' legs and crotch** in C1jokes / C2count / C3.
   - Fix: CAP_Y lower, over the blanket. Owner: lead.
