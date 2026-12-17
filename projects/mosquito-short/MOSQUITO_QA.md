# MOSQUITO QA: "Mosquito" (MosquitoShort), frames 0-853: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/mq_qa/index.tsx, comp
MosquitoShort) with the hook, captions and watermark ON, one still process at a time, in batches of 8 or fewer, at scale 0.4.

What I checked:
- **120 frames at scale 0.4.** That is every ~10-15th frame, every key-word frame, the cuts (104/106/108/110, 352/358/361/365/371,
  662/664/668), THE TURN (478-530, with 486/490/492/498/502/506/511/520), the meme (664-752), FOLLOW + poof (756-822, with
  809/810/811/812/813/814/816/818/820) and the loop (836-853, 0).
- **Zoom crops** (PIL, 2-3x) of 62, 200, 549, 575, 622, 635, 650, 690, 696, 746, 752, 756, 762 and 770.
- **Cleanup.** My stills are deleted, and so are my 15 bundles (each one checked as naming `sandboxes/mq_qa`, then deleted right after its
  render). The bundle count is back to its starting 102, and my two temp scripts are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 9 A, 8 B, 5 C.**

## Passes
- **THE LOOP 853 -> 0 is seamless.**
  - The mean luma difference below the hook band is 1.83/255. For comparison, 850->853 is 2.51.
  - These all match: the camera, the golden look, the sun disc, the bulbs off, 9 bugs, both melons at chest, and both faces.
- **The cuts are clean, and there are no black frames.**
  - 108 and 664 are clean hard cuts.
  - 361 sits under the full puff cover (358-365).
  - The darkest frame I checked is 520 (luma 107).
- **The hook is fully on at frame 0 and has faded by 75 (66-75).** No letter is ever over a face, and the sun disc shows under it.
- **The watermark is on every frame, and its corner stays clear.**
- **These labels pass:** "YOU" (80), "X100" (ON 289), "CHEESY ACID" (450), "MAGNET SCORE 100" (549, roll 560, clunk 565), "YEARS" (600),
  "SHOWERS" (635) and "MAGNET" (686).
  - Each one is settled on its word, at 8-18 % of the frame height, and spelled right.
  - None is over a face. YEARS and SHOWERS never overlap the score card.
- **Nothing else from the safety list showed up:**
  - The bugs are round and fuzzy, with no needle or stinger, and there are never more than about 12.
  - BEAN stays fully clothed in the bubbles, with his face clear.
  - There are no light shafts and no open mouths.
- **Rule 3 reads:** the lantern and bulbs click on 506-511, then it is dusk blue with warm pools.
- **The meme only plays at the peak (664-816):** the crown V 664-676, the crown lands ON 686, the halo, and the sparkle 732.
- **Timing matches words.json.** The story reads: favorite -> sleeves test -> X100 -> cheesy acid -> the twist -> the crown. The socks gag and the
  deadpan crown are funny.

## A (safety / binding)
1. **Every fist has a bump on top, which reads as a thumb. It also gives thumbs-up-like raised fists in the transitions.**
   - Frames:
     - BEAN's two fists at chest: 543-662 and 664-690.
     - The raised fists: 694-698 (both of BEAN's, plus PAL's), 746-756 (the sign hand), and 809-822 (BEAN's empty raised fist after the
       sign vanishes).
     - PAL's fists: 686-746 and 790-830.
   - File: cast_mq_bean.ts, the mitten (around line 313) and the fist pose. Owner: c.
   - Fix:
     - Draw the fist as ONE smooth round paddle with no lighter top lobe or knuckle crease.
     - Better, use OPEN mittens for the C3score idle (hands on the chair's armrests or holding the cup at chest).
     - Blend palm -> grip without a raised fist: the 694-698 nod and palms, the 742-756 sign grab, and the 813-822 empty hand go straight
       to an open palm.
2. **The helper's arms are long upright tubes with knob mittens.** Frames 618-650: both arms go straight up past the hat to the bucket, and at
   635 one arm is a vertical tube with a round knob tip.
   - File: cast_mq_bugs.ts, drawBlob + bucketPt (around lines 195-201). Owner: c.
   - Fix:
     - Arms at most 0.5x their current length, with elbows bent under 100°.
     - Hold the bucket at hat-brim height, beside the head (screen-right), and tip it from there.
     - Use open palms on the bucket sides.
3. **The stink squiggles read as worms or tongues dangling from the bugs' mouths.** Frames 180-218: thin green wavy strands hang under the
   bugs' faces.
   - File: fx.ts:126-134 (mqStink). Owner: c.
   - Fix:
     - Draw them off the socks' tops, ABOVE the bugs, rising upward, and never under a bug face.
     - Make them short, thick soft S-curves (at most a bug's diameter), or swap them for 2-3 small round green-tinted puffs.
4. **The FOLLOW poof breaks the rule.**
   - The cloud starts at 809, not 813.
   - At 809-811 it sits beside and under the board, while the board stays fully visible above it (the board peeks over the cloud at 811).
   - At 816 it is a hollow donut, and at 818-820 it is a RING of separate white circles.
   - File: fx.ts:204+ (the sign poof) and cast.ts signPoofAt. Owner: c.
   - Fix:
     - Centre ONE filled cloud on the sign's centre (board + pole), at least FOLLOW_W x 0.9. Make it opaque from 812 and swallow both
       ON 813.
     - Then shrink and fade it as a filled cloud only: no puffRing gap, no hole, no ring of circles.
5. **The FOLLOW board is only about 5.6 % of the frame height, and its letters are about 3 %** (756-808, at 770).
   - Files: story.ts:376 FOLLOW_W/H 0.8 x 0.3, and the C4follow camera. Owner: lead + c.
   - Fix: scale the board about 1.3x (0.3 -> 0.4 high), or tighten C4follow by about 15 %, keeping the board clear of the watermark.
6. **PAL's face is cut by the right frame edge.** It happens at 58-64 (THE PUSH 52-72) and at 486-494 (THE BREATH glide).
   - File: story.ts CAMS, around line 143 (the C1hook push) and around line 197 (the 478-498 glide). Owner: lead.
   - Fix (either one):
     - End C1you as a tight two-shot with PAL's face fully inside.
     - Or truck the push so PAL's whole head leaves the frame in 2 frames or fewer (screen-right whip).
   - Also aim the 478-498 path wider (pull back first, then pan) so PAL enters whole.
7. **A landing bug covers BEAN's eye** (60-64).
   - File: cast_mq_bugs.ts:120-121 (the shot-1 land/hug path). Owner: c.
   - Fix: route the landing bugs around the face ellipse, never across the eyes or mouth. Clamp each path point to outside the head radius
     plus BUG_R.
8. **The helper's face is cut by the left edge as it exits** (654-660). Its eyes are half out of frame.
   - File: cast_mq_bugs.ts (helper exit) / helperPt. Owner: c.
   - Fix: hop it down behind the hedge or chair, or shrink-poof it in place. Never slide it out through the frame edge.
9. **The drum table is a tall narrow tube at hip / belly height between the two friends** (every yard frame: 0-108, 361-664, 664-853). It
   is about 2.7:1 tall, with a lid rim.
   - File: props.ts:8 (DRUM_R 0.16, the solid tall drum). Owner: b.
   - Fix: keep DRUM_Y 0.86 but make it read as a wide table.
     - Radius 0.3 or more, with a wide round tray top overhanging by 0.08.
     - Or make it a stacked crate, or a low wide table on a solid skirt. Its width must be at least its height.

## B (visible glitch / read)
1. **The reaching arms are long, straight tubes:** the melon set-down 543-549 (BEAN, horizontal), PAL 686-690, and the pick-up 826-836.
   - File: cast_mq_bean.ts. Owner: c.
   - Fix: slide the melon targets closer to each chair (the drum's near rim), so the elbow stays bent under 120°.
2. **BEAN's arms show as U-shaped outlined tubes through his torso** (694-698). This is a ghost in-between on the way to the palms.
   - File: cast_mq_bean.ts. Owner: c.
   - Fix: use shortest-path wrist blends, and keep the sleeves outside the body ellipse.
3. **The bubble pile is clipped by straight vertical card edges** (642-656, on both sides of his head).
   - File: fx.ts, the bubble card size. Owner: c.
   - Fix: widen the card by about 1.5x, or clamp the bubble x positions inside it.
4. **The sun dip happens inside the glide.**
   - C3turn lands at 498 when the sun has already gone, and the sky turns blue before the bulbs light.
   - The visible cause is only the bulbs.
   - Files: story.ts lanternAt.dip, sunAt and CAMS. Owner: lead + a.
   - Fix: land C3turn by 494, and run the dip 494-506 on the still camera with the disc sliding behind the crest.
5. **The smell puffs build ONE tapered column / tube from his mitten up past his face** (371-486). The cheese wedges near the puffs (440-450)
   are missing too: they only show in the wipe.
   - File: fx.ts (smell puffs + wedges). Owner: c.
   - Fix: separate round puffs drifting apart (gaps, varied sizes), and pop 3 cheese wedges in the puffs 440-450.
6. **The "sleeves" read as pink and blue pants or aprons (flat trapezoids with a waistband), not as sleeves** (222-352).
   - File: props.ts (sleevesAt shapes). Owner: b.
   - Fix: a long tapered flat sleeve silhouette with a cuff band at the narrow end, pegged by its wide end, hanging diagonally.
7. **DOC's gags don't read.**
   - DOC is cut by the left edge 108-160.
   - The button press "boop" 146 isn't visible (the button is off-frame).
   - DOC is absent 172-352, so the sheepish 196-228 and shocked X100 gags are lost.
   - Files: story.ts CAMS C2lab/C2score and cast_mq_bugs DOC. Owner: lead + c.
   - Fix: frame DOC whole with the button in C2lab, and add DOC's head at the side of C2score.
8. **The helper's body sits behind BEAN's chair at elbow and hip height** (622-650).
   - Files: story.ts HELPER_C / cast_mq_bugs. Owner: lead + c.
   - Fix: move the helper about 0.25 m further screen-left, so its body is never behind his chair or hips.

## C (polish)
1. The lonely bug on the right sleeve disappears after about 300. Keep it until the wipe (cast_mq_bugs pile mode).
2. C2lab 108-160 frames the box small, with the bottom ~40 % empty floor. Drop the target and push in a little (story CAMS).
3. The crown poof (816-822) has a dark centre (a donut look). Fill it (fx.ts:198).
4. The YOU arrow tip touches BEAN's ear (80-100). Leave a gap of about 20 px (ov_labels YOU_SCR, owner b).
5. "CHEESY ACID" shrinks mid-air through the glide (486-494). Pop it out before 478 (ov_labels).
