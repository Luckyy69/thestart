# PITBULL QA: "Pitbull" (PitbullShort), frames 0-1645: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/pb_qa/index.tsx, comp
PitbullShort) with the hook, captions and overlays ON. I ran one still process at a time, in batches of 8, at scale 0.4, and reused one
bundle (plus 4 frames at scale 1.0 for the hand close-ups).

What I checked:
- **About 245 frames at scale 0.4.** That is every 15th frame, every key-word frame, every cut +/-2 and the loop seam:
  - THE ISLE (shot 1): 0/1/2/10/15/20/29/30/40/45/56/60/62/66/70/74/75/90/105/106/120/128/135/138/142/146/150/158/165/180/184/185
  - THE MAP (shot 2): 186/187/188/195/209/210/225/240/255/261/270/285/300/315/323/330/345/360/375/390/405/413/420/435/436/441/446/450/465/480/485/486
  - THE DEN (shot 3): 487/488/489/495/510/525/540/544/555/556/570/585/600/605/606
  - THE MAP (shots 4 + 5): 607/608/609/615/630/645/654/660/675/690/704/705/714/720/735/750/765/780/786/795/810/812/813/814/815/816/825/830/840/855/870/885/900/903/915/930/943/945/957/960/975/981/982
  - MIAMI (shot 6): 983/984/985/990/1003/1005/1010/1020/1035/1050/1060/1065/1080/1095/1110/1120/1122/1124/1125/1126/1128/1130/1132/1134/1136/1137/1138/1139
  - THE DEN (shot 7): 1140/1141/1142/1155/1158/1168/1170/1175/1185/1200/1212/1213
  - KODIAK (shot 8): 1214/1215/1216/1221/1230/1245/1249/1260/1275/1278/1280/1282/1284/1286/1290/1296/1297
  - THE HANGAR (shot 9): 1298/1299/1300/1305/1320/1322/1335/1350/1365/1366/1368/1370/1372/1380/1390/1392/1395/1408/1410/1423/1424
  - THE TOWN (shot 10): 1425/1426/1427/1440/1445/1450/1455/1456/1470/1485/1497/1498
  - THE PAYOFF + LOOP (shot 11): 1499/1500/1501/1505/1515/1530/1543/1545/1558/1560/1575/1580/1590/1605/1612/1616/1620/1625/1630/1635/1640/1642/1643/1644/1645, then 0/1/2
- **Zoom crops** (PIL, 2-3.5x) of hands, faces and props at 0, 29, 105, 150, 158, 413, 441, 489, 600, 714, 983, 1003, 1035, 1060, 1120,
  1122, 1158, 1175, 1284, 1322, 1390, 1440, 1456 and 1500. **Full-scale (1.0) stills** of 0, 150, 1120 and 1456 for the hand read.
- **Seam numbers** (mean luma difference below the hook band, y > 0.36): 1642->1643 5.91, 1643->1644 6.55, 1644->1645 6.06,
  **1645->0 26.27**, 0->1 5.19, 1->2 5.40.
- **Cleanup.** My stills, crops, contact sheets and private still script (out/pitbull/qa/) are deleted. My one bundle
  (`remotion-webpack-bundle-e3COb4`, naming `sandboxes/pb_qa`) is deleted. The renders created no new chromium or asset dirs.

Severity:
- **A** = channel safety, a binding rule broken, or a visual that contradicts the verified facts.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 4 A, 17 B, 8 C.**

## Passes
- **The hook has motion from frame 0.** The cursor is already rising away, snow falls, the camera pushes. "EXILED / TO / ALASKA?!" is
  fully on at 0, ALASKA?! punches on 29, and it is gone by 74. Pitbull's face sits below the hook band (top of head about 0.47).
- **Pitbull reads instantly as "the suit and shades rapper"**: bald round head, glossy dark shades on in every frame, dark suit, white shirt,
  slim tie, pocket square, closed confident grin. He is never mocked; he stays cool and likeable throughout.
- **THE SHADES SLIDE (1003-1035) is the best gag in the film.** The shades drop, two cute eyes peek over the rim, then the big closed grin.
  It reads at phone size.
- **C1wide (90-128) reads as an island:** a small white disc with the lone store in a vast icy sea with floes. Good.
- **No tongue and no open mouth anywhere.** Grins are closed curves; the mock-surprise (1390) is a small closed pucker.
- **No thumbs-up.** The like counters use a HEART icon, never a thumb. No pointing.
- **No brand logos anywhere.** The store says only "STORE"; no energy strips; no logo on the plane, phone, can or box; Coast Guard crowd in
  plain navy jackets + beanies, no insignia. The writer and mayor are generic cartoons (no likeness).
- **No black frames, no smoking.** The hangar stays bright; faces are lit in every look.
- **Labels pass for spelling, size and width:** HE WENT., SUMMER 2012, MOST LIKES WINS, WIN A VISIT, SNEAKY IDEA, KODIAK, ALASKA, AN ISLAND!,
  TENS OF THOUSANDS, KODIAK (race), KODIAK WINS!, ANYWHERE FOR MY FANS, COME ALONG!, JULY 30, 2012, COAST GUARD SHOW, BEAR REPELLENT!,
  KEY TO THE CITY, EXILED?, NOPE., MR. WORLDWIDE. Each is settled on its key word, 6-10 % of the frame height, and at most about 0.85 of
  the width with the badge (SUMMER 2012, MOST LIKES WINS and KODIAK, ALASKA are at the limit). Dates are correct.
- **The cuts at 186, 487, 607, 983, 1140, 1214, 1298, 1425 and 1499 are clean** (each cut lands on a still camera; no half-frames).
- **The NOPE. stamp (1543) lands well** on EXILED?, settled, with ink specks. The race overtakes on time (by 900-903).
- **Shot 6 framing is cinematic** (close-up for the phone + shades, then the terrace wide with palms, skyline and a sun disc).

## A (safety / binding / facts)
1. **Folded arms: the fist + an upright white cuff bar reads as a raised lone digit** (0-60, 146-150, 983-1000, 1035-1050, 1372-1385,
   1408-1425, 1440-1450, 1612-1645; worst at 0, 983 and 1035 where it is big on screen).
   - In the folded-arms pose, the screen-left mitten is a round orange disc at mid-chest. Right beside it, a narrow white bar (the shirt
     cuff / placket of the tucked arm) stands vertically and rises above the fist. At phone size this is a fist with one white upright
     "finger". It is on FRAME 0 (the thumbnail frame) and again huge in the Miami close-up at 983 and 1035.
   - Owner: c (cast_pb / cast_pb_rig, the fold pose). Fix:
     - Hide the tucked hand's cuff entirely (the forearm goes under the other sleeve; no white shows between the arms).
     - If a cuff shows, draw it along the forearm axis (horizontal / diagonal), never vertical, and never taller than it is wide.
     - Re-check 0, 150, 983, 1035, 1380, 1440, 1640 at scale 1.0.
2. **Raised lone mitten / lone raised arm in the toss and the door greeting** (1120-1122, 1137-1139, 1284).
   - 1120-1122: the screen-right mitten is raised at shoulder height, palm out with finger lines, before the ticket appears; the other hand
     is at mid-chest with the upright cuff bar (A1). That is a lone raised hand.
   - 1137-1139: after the toss the ticket is gone and the same lone mitten stays raised until the cut.
   - 1284: in the doorway, the screen-right arm is a raised dark sleeve stub next to the face with no visible mitten (an upright knob-tube),
     while the other hand sits at the chest on the white cuff bar. Both palms only arrive at 1286.
   - Owner: c (pbAt toss / greet + ticketAt hand-off). Fix:
     - Pop the ticket into the mitten BEFORE the arm lifts (the hand is never raised empty), and on release fold the arm down within 2
       frames (or end the shot on the release frame 1137).
     - Or toss with BOTH hands from the chest (a two-hand underarm push), which is safer.
     - The door greeting: start both palms together from the chest (mixArm, both sides in sync), with the palms visible from the first
       frame he is in the doorway.
3. **Kodiak reads as the tip of the mainland, not an island** (690-768; the payoff of "An island!" 786-813 is weak).
   - In C4far the Kodiak pin slams onto the end of the beige Alaska landmass. No water separates it from the mainland, and there is no
     island shape to see. The viewer learns "Kodiak = tip of Alaska", which contradicts "Kodiak, Alaska, an island" (SCRIPT.md).
   - At 780-813 the island is a thin flat sliver (like a surfboard) half hidden under the giant white heart pin, with the big peninsula
     filling the frame behind it. It reads as a floating slab, not "a remote island".
   - The KODIAK, ALASKA label also hides the Kodiak counter (714-765; only its bottom edge shows).
   - Owners: a (sets_pb_map Kodiak land shape) + b (kodiakPinAt / pin size) + lead (C4far / C4isle). Fix:
     - Make Kodiak a clearly separate, chunky island (rounded, with a mountain or two and a white surf ring) with a wide band of sea
       between it and the mainland. Exaggerate the gap; it's a cartoon.
     - Put the pin's tip ON the island's centre, and shrink the C4isle pin to about 1/3 so the island is the hero of 786.
     - In C4far, frame so that the sea gap is visible, and move the label so the counter is not under it.
4. **Hard-edged light bands (light shafts) on the snow and the sea** (0-60, 146-186, 1612-1645; also 90-128).
   - C1hook: a bright, straight-edged white band runs diagonally from the suitcase up to the store across the snow. It is a hard light
     shaft on frame 0.
   - C1wide: a dark translucent straight slab runs from the island down-right over the sea (the store shadow?), reading as a shaft.
   - Owner: a (lightfx_pb / looks, icy). Fix: replace them with soft, feathered pools (a radial glow under the sun direction); no
     straight-edged bands.

## B (visible glitch / read)
1. **The SHRUG gag is invisible** (74-106).
   - The crane-out starts at 62, so Pitbull leaves the frame at the bottom by 66 (half his head cut by the bottom edge at 66). In C1wide he
     is a 2-pixel speck. The shrug 74-106 can't be seen.
   - Owner: lead (C1push / C1wide timing). Fix: hold C1push to about 80 with the shrug in frame (both palms at shoulder height), crane out
     80-100; or add an inset-free tighter C1wide with Pitbull at least 5 % of the frame height.
2. **THE MAP (shot 2) doesn't read as the US** (209-486).
   - C2map is so tight that you see a green blob, a sliver of Gulf and two flat-blue Great Lakes polygons. The US silhouette is lost. One
     pin + counter is clipped at the right edge the whole time (270-486), and long dark diagonal pin shadows smear across the land.
   - Owners: lead (C2map) + b (pin shadow). Fix: pull back so the whole mainland outline (both coasts + Florida) is in frame with every pin
     inside a 0.06 margin; soften / shorten the pin shadows (or a small round contact shadow only).
3. **The DOTTED PATH is a fat bead chain** (690-960).
   - The path is a solid chain of overlapping cream balls that reads as a worm / caterpillar or a tube, and it runs over LAND, not over the
     sea. At 780-960 three giant cream balls float beside the Kodiak pin.
   - Owner: b (pathAt / props_pb_map). Fix: small spaced dots (gap >= dot size), over the sea (offshore), and fade them out after 768 so
     they don't sit in the close-ups.
4. **Jump cut at 814** (813 -> 814).
   - Shots 4 and 5 frame the same pin + counter from almost the same angle; at the cut everything jumps down a little (pin, counter, island),
     so it reads as a pop, not a cut. The orange sky horizon also appears out of nowhere.
   - Owner: lead (C5storm). Fix: make C5storm a clearly different size (a lower, wider angle with the horizon) or continue the camera
     through the cut (no visual cut at 814).
5. **THE AN ISLAND! label fades over the Kodiak counter** (786-813).
   - The label sits on top of the counter pill (its outline peeks above the label), and on 812 the fading label and "0" overlap into a mess.
   - Owner: b (LABEL_SCR island). Fix: place the label clear of the counter (or hide the counter until 814).
6. **THE RACE card hides the Kodiak counter and the KODIAK bar text spills off its pill** (860-936).
   - The counter peeks out below the card with half-cut digits ("22,1..", "35,3.."). At 870-885 the word KODIAK runs past the red bar end:
     half white-on-red, half black-on-white ("KOD|IAK").
   - Owner: b (ov_cards). Fix: move the race card up or the counter down so they never overlap; clip/fit the KODIAK text inside its bar
     (or put it as a tag left of the bar).
7. **The writer's arms are spider loops with black triangle lines** (487-606, 1140-1214).
   - The arms bow out into huge loops, and in the lean (585-606) and the catch (1168-1213) straight black ink lines cut diagonally across
     both sleeves (a triangle outline glitch). The fists show finger crease lines and a thumb bump (rule: smooth bump-free mittens).
   - Owner: c (cast_pb writer). Fix: short bent sleeves with the forearms resting on the desk; fix the outline pass on the folded/lean pose;
     smooth round mittens with no lines.
8. **Pitbull's phone hold is a pair of balls on upright cuff bars** (984-1030).
   - Two round fists side by side hide most of the phone; each sits above a vertical white cuff stub (the lollipop hold).
   - Owner: c. Fix: hold the phone from the sides (mittens on the phone edges, phone screen visible), cuffs along the forearm.
9. **THE TICKET + the catch are too small to read** (1140-1175).
   - C7den is wide: the writer's face is about 7 % of the frame, the paper plane is a few pixels, and it leaves the frame at the right
     edge on 1158 instead of looping in front of him. The surprised eyes don't sell.
   - Owner: lead (C7den) + c (TICKET_PATH). Fix: tighter frame (writer + window), the plane at least 4 % of the width, the loop fully in frame.
10. **No plane for the first 35 frames of shot 8, and the touchdown is tiny** (1214-1248).
    - 1214-1245 show an empty landscape under JULY 30, 2012. At 1249 the plane is already on the runway, small, with no visible snow puff.
    - Owner: b (planeAt path) + lead (C8wide). Fix: have the plane enter frame by 1216 and descend across it; frame the touchdown point
      larger, with the puff readable on 1249.
11. **Pitbull pops into the doorway** (1282 -> 1284), **and his head is clipped by the door edge** (1284).
    - At 1282 the doorway is empty; at 1284 he is just there mid-pose. The right side of his head is cut straight by the door panel.
    - Owner: c (pbAt greet / visibility) + b (door). Fix: step him into the doorway over 4-6 frames (or have him there when the door
      opens); keep the head clear of the door leaf.
12. **THE SHOW wide is too small** (1298-1365).
    - Pitbull's head is about 3 % of the frame width, far behind 20 crowd backs. He is barely visible on stage; the "performing" doesn't read.
    - The crowd are tall capsules on thin black stick legs (rule: round wide blobs).
    - Owner: lead (C9show) + c (crowd). Fix: a lower, closer camera with Pitbull at least 12 % of the frame height above the crowd's heads;
      crowd as short wide blobs with stubby legs (or cropped at the waist by the frame bottom).
13. **A camera pop inside shot 9** (1365 -> 1366).
    - The glide to C9pkg doesn't happen: the camera jumps from the stage wide to the package close-up between two frames, mid-shot.
    - Owner: lead (C9 cameras). Fix: a real eased glide (>= 16 frames, 1350-1370) or make it a listed hard cut (and gate the audio).
14. **THE BEAR-REPELLENT CAN reads as a bottle** (1384-1425).
    - It's a tall red-and-white bottle with a neck and a cap (ketchup / soda / beer bottle silhouette). With "no alcohol" this is risky.
    - Owner: b (props). Fix: a squat spray can (straight cylinder, a dome cap + nozzle, a small mist puff), bear icon on it is fine.
15. **The payoff doesn't land** (1499-1612).
    - There is no sea, no island and no sun disc in C11pay: Pitbull sits in front of a store wall that fills the frame. He is small (head
      about 6 % of the width), and his big grin on 1580 is barely visible. The globe rises behind the store roof, not "out of the sea",
      and the confetti is a few specks.
    - Owners: lead (C11pay) + a (sunset sun) + c (confetti). Fix: a lower, wider shot of the island with the sea to the horizon and the big
      orange sun, Pitbull larger (head >= 10 % of width), the globe rising out of the sea beside the store, a real confetti burst on 1580.
16. **"STORE" is cut into a partial word** (C1hook "S"/"ST" at the right edge: 0-60, 146-186, 1630-1645; C11pay "STORE" sliced by the
    canopy: 1499-1620).
    - Owner: lead (C1hook framing) + a (store sign vs canopy). Fix: either show the whole word or none of it (drop the sign text on THE
      ISLE store, or lower the canopy below the band).
17. **THE LOOP pops at 1645 -> 0** (diff 26.3 vs 5-6 for normal frames).
    - The whole frame shifts in colour/exposure (the icy look at 1645 is darker/cooler than at 0), the camera is a few pixels off, and the
      figure jumps from mid-hop to the squash.
    - Owner: lead (THE LOOP camera + look blend) + c (dropAt). Fix: finish the look blend and the camera at exactly C1hook by 1640, and make
      1645 the frame just before the squash (feet almost touching).

## C (polish)
1. **The pin icon** (a white "U with prongs") is unclear (fork / crown?). Use a tiny white store box or a heart. (b, 261-487)
2. **The prize card covers several counters** (441-486). Fine for the beat, but nudge it up so the lower counters stay visible. (b)
3. **The raised "bring it on" mittens have finger lines** (1048-1120), close to the claw lesson. Make them smooth four-lobe palms. (c)
4. **Crowd edge members show a single raised hand** (1298-1365; the other hand hidden behind a neighbour). Tiny at phone size, but keep
   both palms visible on the edge members. (c)
5. **The key hand-over is small and the SHING is not visible** (1440-1460). A tighter C10 (mayor + Pitbull + key) would sell it. (lead, c)
6. **The mayor's clapping mittens are upright with finger lines** (1455-1494). Smooth mittens. (c)
7. **Captions sit over the map counters** in C4far (714-768; "Kodiak," over two counters). Move the caption or the counters. (lead)
8. **Small confetti** at 975 (trophy) and 1335 (show) reads as specks; make the bursts bigger. (c)
