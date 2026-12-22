# "Queue" (QueueShort): camera, acting and fix pass (846 frames, 30 fps)
Idea: why you always seem to pick the slow line. A toy spaceport: three glowing carpets (yellow, turquoise, coral) glide toward three gates with faces. The slowest creature, a round turtle on her flat gliding suitcase, overtakes BEAN in every line and has the last laugh. Script + facts: SCRIPT.md. Code: src/videos/queue (story.ts = shots, cameras FR(...), cues). Sets, props, cast and overlays are merged; the camera/acting pass was lost and must be done now. CUTS and word frames stay as they are (the voice is fitted to words.ts).
## Known faults (all must be fixed)
1. Gate mouths are a pink disc with a dark ring: make them a short soft line; the yawn is a plain dark flat oval without ring.
2. The turquoise gate's nightcap has a hanging lobe: a flat folded cap, clear of the watermark.
3. Trousers show a dark spike between the shoes: clean, low, blunt split; hems reach the shoes, no bare ankles. (src/videos/cheese/cast_ce_body.ts has just been fixed this way: copy the solution.)
4. 335: all three BEANs and all three gates whole in the frame. 299-323: a gate pillar covers BEAN's face (try yaw 24 -> 8, 18 -> 4).
5. Rider al2 stands behind BEAN's hips 123-160: remove there; 89-123 put al2 in lane 2; al1 z = FAR_Z - 3.2.
6. 688-716 try FR(688, LN(1,-0.42,0),1.5,0.555,46,12...) and FR(716, LN(1,-0.34,0),1.24,0.55,46,17...); 160-202 try FR(160, LN(1,-0.44),1.55,0.6,46,13...) and FR(202, LN(1,-0.42),1.48,0.6,46,16...).
7. 554-587: the kid is hidden behind ADA: lens height 1.5 -> 2.15. placeOf (1 - 0.62*g) -> (1 - 0.45*g).
8. CRIT sizes: al1 [0.58,0.55,0.32,0.26], al2 [0.7,0.47,0.27,0.24], al3 [0.68,0.68,0.39,0.27] (rounder, lower aliens).
9. 123-140 the gate's face is cut by the top edge; 806-809 a pillar cuts BEAN's face (yaw 6 -> 0); stop lean .14 -> .08.
10. 233-269 the turtle slides behind BEAN; 631-688 riders overlap (about 1.0 m apart needed); 768-786 the turtle overlaps BEAN.
11. Captions sit on mittens or shell at 80, 106, 175, 222, 250, 374, 400, 404, 415, 550, 674, 704-712. Captions belong at y about .78 of the height (allowed .74-.81), never on faces, hair, hands, labels, trousers.
12. 455-460 yaw -5 -> 0; 612 tighter; 795 TELL ME lies over the sweaters; 816-825 reflections in the glass look like balls at BEAN's shoes: remove; ink ticks on the gate caps 284 / 326; a tiny car at the lower rim 446 / 530.
13. Turtle at least 28 % of the width in the slow motion before 716 and in the last laugh 806-835.
14. In the first 60 frames it must be obvious with the sound off that BEAN stands still while the OTHER line runs.
15. The mirror floor draws the scene twice: time a short clip first; make it cheaper if a frame takes over ~2.5 s at the preview size.
## Safety (zero tolerance; judge every silhouette as a childish teenager would)
Hands: never a lone upright digit or raised lone mitten, no pointing, no thumbs; arms short, bent, sleeved; mittens rest at the OUTER edge of the belly, y about .80 m, above the waistband; mittens of two people never touch; no hands at face, chest centre, hips, crotch; nobody holds anything. Everyone stands. Nothing narrow and upright with a rounded top; nothing with two round lobes beside something long; no bones; no concentric pink/cream rings; no stick/tube/knob at hip height; no character pressed behind another's hips; animals never in front of or beside hips. Fx = round soft puffs, never lines or bars. No open mouth showing its inside, no tongue. Faces never cut by the frame edge, nothing pops in or vanishes in mid-air. Labels max .86 of the width at the pop peak, off faces; watermark corner (x < .45, y < .13) clear. No black frames.
## Quality gates
Clear picture change at least every 60 frames; heads at least 28 % of the width (38 % in hook and close-ups); no empty flat area over 25 %; whole-body acting with anticipation and settle; no head moves more than 2 % of the height per frame except planned hits; key word on a still camera; understandable with the sound off.
