# TONGUE_QA: "TongueShort" (697 f), report-only QA pass, 2026-12-20

Method: 227 overlay stills (every 12 f, every key word ±2, every cut ±2, the loop 664-696 + 0), 39 clean stills (`noOverlays`), 10 stills at
1440x2560 for hands (0, 233, 322, 374, 379, 386, 566, 571, 600, 685), PIL zoom crops, and pixel measurements of label widths. No code was edited.

## Verdict
The story reads, the light turn has its cause in frame, and the loop is clean. It is **not channel-safe yet**: there are 6 A issues
(two face-cut camera tilts, PAL's card hand, the brain librarian's stick arm, the cat's eye, and label pop overshoot past 0.86).

---

## A: must fix

**A1. Faces cut by the frame edge in both C2 tilts (253-257 and 300-305).**
- Going up: 254 cuts BEAN's head on the right edge (hair, cheek and ear out of frame). At 256 only half his face is in frame, at the bottom-right corner.
- Going down: at 301-302 only a slice of hair, an eye and an ear are in the bottom-right corner. At 303 half the face is cut on the right. At 304 the right cheek is cut. At 305 the right ear touches the edge.
- Cause: `C2ceil` looks at `Sp(-1.6, 2.85, -1.0)`, far left of BEAN (story.ts:782). The glides C2face→C2ceil (248-266) and C2ceil→C2blank (294-310, story.ts:796) therefore swing sideways as well as up, and drag his head out through the right edge.
- Fix: keep the C2ceil target near BEAN's x so the tilt is mostly vertical. Or let the head leave through the bottom fast (in 1-2 frames), never half-cropped at the side. (Bonus: the brief's ceiling ROSE is not in C2ceil either; see B4.)

**A2. PAL's card hand reads as a lone upright digit or thumb (every frame he holds the card: 0-584 at shoulder height, 586-696 at chest height).**
- In the 1440 px stills (frames 0 and 600) the mitten is a single pale upright OVAL poking up onto the bottom edge of the card, straight above the cuff. At phone size it reads as a raised thumb pressed on the card. This is the "raised lone mitten / upright digit" silhouette.
- At 586-664 it sits on the card's lower middle at chest height, right in the centre of PAL's chest.
- File: cast_tg_bean.ts:216-222 (the card `c` sits just above the palm, so the mitten shows as an oval under or over the card's lower edge).
- Fix: let the mitten grip the card's SIDE edge (a sideways four-lobe mitten half hidden behind the card), or draw the card in front of the palm so no upright oval shows.

**A3. The brain librarian's arm is a thin stick at its belly height (thought bubble 485-530, the frantic search).**
- One arm is a thin pink stroked tube with a round knob, sticking out horizontally from the brain's lower left into the drawer (zoom of 492 / 504 / 516).
- This is a "stick or tube shape at belly height" and a "horizontal forearm tube".
- File: ov_thought.tsx:71-80 (`arm`: a quadratic stroke of width 0.13 s with a 0.12 s circle).
- Fix: short fat round arms (a stubby sleeve blob, or a four-lobe mitten directly on the lobe), or hide the digging hand behind the drawer front.

**A4. The cat's open eye is creepy (281-292).**
- When the eye opens on "ceiling", it is a big solid black disc with no visible highlight. It sits on the side of the head and reads like an eye patch or a hole (zoom of 283 / 288).
- File: props.ts:137-140 (the ink sphere 0.032 is scaled to 1.15; the highlight sphere is 0.008 and too small to read at this distance).
- Fix: a smaller eye with a large white highlight, or a soft "peeking" half-lid arc.

**A5. Label pop overshoot goes wider than 0.86 of the frame (measured on the coloured fill only; the ink rim adds about 0.01 more):**
- "BUTTON!" word bubble: 0.99 at 560, clipped by BOTH frame edges. Still 0.86+ at 564, and settled at 0.84-0.86.
  - File: ov_word.tsx:57 fits 0.86 at scale 1, but :135 `scale(k)` overshoots past it.
- "WHAT WORD / DID YOU LOSE?" bubble: 0.88 at 596. Settled it is about 0.85-0.86 including the rim, and its top edge sits at y ≈ 0.137, right on the watermark band (0.135), with its left edge at x 0.08.
  - File: ov_bubble.tsx:41 (BUDGET is computed for the settled size only).
- "TELL ME" + chevron: 0.88 at 636.
  - File: ov_bubble.tsx:61.
- "2 SYLLABLES": about 0.87 at 146, on the pop.
  - File: ov_labels.tsx:157 (the overshoot is kept 4 % from the edges, but the 0.86 width rule is not applied during the pop).
- Fix: budget against the PEAK pop scale (width x max k <= 0.86), or pop with a vertical-only squash.

**A6. Arm transits at belly height (PAL).**
- 373: on the way to the lamp, PAL's upper arm goes out horizontally and the forearm hangs down with the fist beside his belly.
- 386-388: on the way back, the fist swings down to hip height with the elbow out (the "hand-on-hip" silhouette), then hangs at hip level.
- Combined with PAL's REST pose (free hand hanging at the hip, visible all through 0-696), the free hand spends the whole short at hip height next to his body.
- File: cast_tg_bean.ts:226-232 (the `restL` target is `hip + 0.27, 0.62`; the swing uses `swing(...)` but lifts too late).
- Fix: lift the hand OUT and UP first (mixArm-style) and raise the rest so the mitten hangs higher or slightly behind the body line.

---

## B: should fix

- **B1. BEAN's REST arms read long, straight and dangling.** The brief asks for short, bent forearms ON the armrests. Instead, straight sleeves run diagonally from shoulder to a hand that HOVERS in front of or above the armrest roll at hip height, out to the sides (0-220, 340-586, 586-696). In C2blank / C4ask (310-340, 586-664) the hands sit at the bottom corners beside the lower belly. File: cast_tg_bean.ts:201-206 (`restR` / `restL` targets). Bend the elbow and plant the fist on top of the roll.
- **B2. The lamp tap has no visible result.** PAL's tap hand is a sideways closed FIST (punch-like, knuckle notches), not the open palm the brief asks for (cast_tg_bean.ts:228-230). It stops in front of the bookcase, not on the lamp's button. The green reading lamp never visibly glows: no warm light under the shade and no pool, in either the overlay or the clean stills at 386-480 (lightfx_place.ts glows for lampOn 0). The pendants do light (385/389), and the sun dips (381-386, gone by 386), so the turn itself READS.
- **B3. The thought-bubble sound balloon is too small to read.** It is about 20 px at 0.5 scale, with dots you can't read (444-483). When it "floats away" on "lost" (469-483) it first drifts DOWN inside the bubble and then appears as a speck in the window. The "lost the sound" gag only reads through the "NO SOUND" label. File: ov_thought.tsx:148-157 (`rB` / `sc`). Make it about 2x bigger and send it clearly up and out to the window.
- **B4. C2ceil misses the ceiling rose** (262-296). It shows plaster, beams, the shelf top and the cat only. The cat is small (about 12 % of the frame width), so "the cat opens one eye on ceiling" barely registers. File: story.ts:782.
- **B5. "2 SYLLABLES" covers the "B _ _" bubble** (146-170). The label sits exactly on top of the glow bubble, so the B disappears on "two syllables". The two orange dots peek out under the label. File: SYLL_SCR (story.ts) / ov_labels.
- **B6. The slump on "give up" does not hold.** BEAN dips at 530-532 and is back up by 536-538, then sits normally through 540-556. The "relaxed, gazing out of the window" beat reads as a bob, not as giving up. File: story.ts:570 (`giveUpAt.sq` envelope).
- **B7. The delight on "pops" uses two raised FISTS with knuckle notches** at shoulder height (559-584; 1440 px still of 566). That is not the brief's open palms splayed outward. It isn't obscene, but at phone size it is close to the "raised mitten" family. File: cast_tg_bean.ts:210 (`fR` / `fL` mitten state = 1). Use open four-lobe palms.
- **B8. The "GIVE UP" sticker icon is a white flag on a thin pole** (528-556). A thin stick shape. Swap it for a round icon (a deflating balloon, or a round "zzz").
- **B9. Dark brown haze on BEAN's hair under the glow bubble** (0-72, 682-696). The bubble's glow darkens instead of brightening the hair top. Minor, but it looks like dirt on frame 0.

## C: nice to have

- C1. 220-222: BEAN opens the scrunch shot with a calm SMILE and wide eyes ("Your face..."). Start him already straining.
- C2. The scrunch peak (233-250) uses closed downward arcs, which read slightly "asleep". Tighter `> <` eyes would sell SCRUNCH better.
- C3. Small dark star specks along the window arch top (e.g. 307, 340) and dark dots on the wall (102-174). The motes render darker than the wall.
- C4. The frantic search (485-530) is weak: two or three cards drift and the brain keeps smiling. A worried brow on the brain would help.
- C5. The glow bubble fades back in very fast at 685-686 (about 2 frames). That is acceptable, but a slower 682-688 rise would match the brief.
- C6. PAL's olive trousers have odd lighter round blotches at knee height (shading spheres). They read like stains.

---

## Judgement calls (the asked questions)

- **Premise:** reads. The hook "THE WORD IS / RIGHT / THERE" plus the straining face, sweat drop, puffs, the "B _ _" pill and PAL's quiz card make "he's trying to recall a word" clear in about 1 s. "B" crisp at 109, the two dots + "2 SYLLABLES" at 148, the pop into puffs + "GONE!" at 186: all on their words.
- **Light turn (375):** visible, and the cause is in frame in C3room. The sun slides behind the rooftops (381-386, gone by 386), the window goes violet, the pendants come on at 385/387-389, and the rooftop windows light up. The weak link is the green reading lamp: it never glows, so PAL's tap looks unrelated (B2).
- **Meme:** the structure is clear: brain with glasses → button card → "MEANING" → "NO SOUND" → "GIVE UP" → balloon returns → ring of puffs → "BUTTON!" + "POP!" + BEAN delighted + PAL deadpan. It is funny mainly thanks to PAL's deadpan and BEAN's grin. The balloon itself is too tiny to carry "the sound floats away" (B3), and the slump is too short (B6).
- **Hook 0-75:** readable. Three lines, THERE yellow, fully visible from frame 0, no face or sun under it, the watermark clear. It fades cleanly by 75.
- **Loop:** matches. 696 vs 0: same camera, golden light, sun up, lamps off, BEAN straining, the bubble on, the card up. Only the hook text appears at 0, as designed. Captions are gone by 676.
- **End bubble:** reads well. "WHAT WORD / DID YOU / LOSE?" + a drawn teal speech-dots icon, then "TELL ME" + a round chevron at 638. Neither covers a face. Widths are borderline (A5).
- **Clean checks (no issue found):** no full-black frames; no hard light shafts; no tongue or open mouth; no readable text on books (blank spines with stripes and dots); nothing between BEAN's seated legs; PAL is never behind BEAN's hips; no z-fighting or camera jumps seen inside shots (586/587 checked); the watermark corner stays clear of every overlay.
