// "Pitbull" (PitbullShort): "EXILED TO ALASKA?!" A funny TRUE story for a broad American audience (YouTube Shorts / TikTok / Reels), a NEW
// series on this channel: NO Bean, NO Pal, NO "BEAN STORIES" watermark. A premium cinematic cartoon look: bold, colourful, expressive, crisp
// 2D character cards in painted 3D worlds.
//
// THE TRUE STORY (verified; NEVER add details beyond this): Summer 2012, Walmart + an energy-strip brand ran a Facebook contest: the store that
// got the most new "likes" would get a visit from Pitbull. Writer David Thorpe had a sneaky idea: everyone should vote for the most far-away
// store in the country: Kodiak, Alaska, an island. Tens of thousands of people clicked "like" just to ship him off, and Kodiak won. Pitbull
// didn't get mad: he said he'd go anywhere in the world for his fans, and invited the prankster to come along. On July 30 he landed in Kodiak,
// performed at the Coast Guard base, got a care package with bear repellent, and the mayor gave him the key to the city. "Exiled? Nope. That's
// Mr. Worldwide." (ADN, ABC News, Adweek, Pollstar, Fox News/AP, SPIN; see /home/user/pitbull-short/SCRIPT.md.) When a detail is unknown we
// use a SYMBOL (the contest = store pins on a giant US map with heart-like counters; the invitation = a paper-plane ticket).
// Timed to /home/user/pitbull-short/voice/words.json (142 words, "Worldwide." ends 1608; voice.wav 53.82 s, female narrator, NO inserted
// pauses). TOTAL 1646 frames (54.867 s) = the voice + a 1.3 s LOOP tail (the labels pop away, the key sparkles off, the sunset cools back to
// icy daylight, the camera glides back to the hook framing, the giant cursor comes back down and DROPS him = frame 0). The mix is exactly
// MIX_SAMPLES = 2633600 samples at 48 kHz.
//
// ===================== THE FORMAT ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Pitbull.tsx): "EXILED / TO / ALASKA?!" ("ALASKA?!" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP (HOOK_TOP .07 -> ~HOOK_BOTTOM .29), out by HOOK_OUT 75; ALASKA?! punches ON "exile" 29
//   (HOOK_PULSE, pulseBounce). Every face sits BELOW HOOK_CLEAR_Y while it shows. Captions OFF 0-56 (CAP_OFF: the hook says it).
// 2 FRAME 0 = THE SCROLL-STOPPER: PITBULL (suit + shades) sitting on his SUITCASE on a TINY SNOWY ISLAND in a vast ICY SEA, ONE generic
//   blue big-box STORE behind him, snow falling, a GIANT CARTOON CURSOR ARROW lifting away above him (it just "dropped" him there: he has just
//   landed, a squash); motion from frame 0 (the camera pushing in, the snow, his tie flapping in the wind, the cursor rising).
// 3 11 SHOTS, 10 HARD CUTS (186, 487, 607, 814, 983, 1140, 1214, 1298, 1425, 1499), every gag on its word, ONE hero label per beat.
//
// STYLE RULES (binding):
// 1 CAMERA few cuts: travel, LAND, then the key word on a STILL camera. Glides >= 16 frames, eased, never a whip, never through anything.
//   THE LOOP: 1646 flows into 0 (the camera glides back to C1hook, no cut).
// 2 LIGHT per story beat (looks): "icy" = crisp ICY-BLUE Alaskan daylight with a LOW SUN DISC (THE ISLE hook, KODIAK runway, THE TOWN
//   square); "golden" = sunny MIAMI-WARM golden (THE MAP contest + prank, MIAMI balcony); "warm" = the writer's DEN in warm afternoon sun
//   through the window; "stage" = warm stage lights in the Coast Guard HANGAR; "sunset" = the golden SUNSET payoff over THE ISLE ("sunset" ->
//   "icy" 1612-1640 on the loop).
// 3 FACES one feeling per line; Pitbull is ALWAYS cool, warm and likeable (never mocked, never humiliated): unbothered cool -> shrug ->
//   "he went" ta-da -> (the prank) -> reads the news, lowers his shades a little... a big grin -> open palms "bring it on" -> tosses the
//   ticket -> greets Kodiak -> performs -> mock-surprised at the bear repellent -> proud with the key -> the cool payoff.
// CHARACTERS (all clearly stylized cartoons, NO photo likeness, NO Bean head / Bean design anywhere):
//   PITBULL: a confident warm cartoon star: a smooth bald ROUND head, DARK SUNGLASSES (always on: cute, glossy, a highlight glint; never
//     creepy), a sharp DARK SUIT (charcoal / navy) + a crisp WHITE SHIRT + a slim dark tie (flaps in the wind), a big friendly closed GRIN, a
//     relaxed swagger. He reads instantly as "the rapper in the suit and shades".
//   THE WRITER (symbolic: we do not know his look): a hoodie, a laptop, a mischievous closed grin; a little LIGHTBULB pops above him.
//   THE MAYOR: a generic friendly cartoon mayor with a SASH (no text), presenting a GIANT GOLDEN KEY.
//   THE CROWD: Coast Guard folks in generic NAVY JACKETS (no insignia, no logos, no text), cheering with BOTH open palms at shoulder height.
//   THE BEAR: a cute round plush-like cartoon KODIAK BEAR mascot (no claws) beside the care package.
// SAFETY (zero tolerance; every earlier QA lesson is binding: LEMON_QA.md, EYETWITCH_QA.md): no lone upright digit, NO THUMBS-UP (the "like"
// button is a HEART-like button, NEVER a thumb), no raised lone mitten (greetings / cheers / performing = BOTH palms), no claws, bump-free
// FOUR-LOBE mitten palms or smooth fists only; arms SHORT, BENT, SLEEVED, never crossing faces; hands NEVER at the belly / hips / crotch (every
// transition at chest height or above; folded arms at the chest are fine); nothing stick- / tube-shaped at hip height (the key's shaft is
// short + fat and never reaches below the chest; railings = solid parapets; no poles at hip height); no tongue, no open mouth showing its
// inside (grins are closed curves); no smoking / alcohol; NO BRAND LOGOS anywhere (the store = a generic BLUE big-box store with the word
// "STORE" or no text; the energy strips are NEVER shown; no social-network logo: the counters use a HEART icon); no real insignia. No
// full-black frames. Faces never cropped; labels never over faces / mouths; labels <= ~0.86 of the frame width, >= 6 % of the frame height,
// SETTLED (exactly scale 1, no motion) on their key word, appearing only after the camera LANDS. No hard light-shaft lines (soft pools only).
//
// ===================== PLACES (world offsets 1000 m apart; each module hides its roots by SHOTS[id - 1].place) ====
//   ISLE   (0, 0, 0)     THE TINY SNOWY ISLAND (shots 1 + 11 = THE LOOP): a round snowy island (ISLE_C, ISLE_R) in a vast ICY SEA (SEA_Y),
//                        Pitbull on his SUITCASE (SUIT_C) facing the lens (+z), the generic blue big-box STORE behind him (STORE_C, -z),
//                        far snowy mountain islands on the horizon, THE LOW SUN DISC (icy: low + pale-gold; sunset: big + orange).
//   MAP    (1000, 0, 0)  THE GIANT MAP (shots 2, 4, 5): a huge painted 3D relief map (sea plane y 0, land raised MAP_LAND_Y) of the US
//                        mainland + Canada (pale, no pins) + Alaska + the tiny KODIAK island, in warm golden light; mapPt(lon, lat).
//   DEN    (2000, 0, 0)  THE WRITER'S DEN (shots 3 + 7): a cosy room, a desk + laptop (its back to the lens: blank, no logo), the writer
//                        seated behind it facing the lens, a sunny WINDOW on the back wall screen-left (the paper plane flies in through it).
//   MIAMI  (3000, 0, 0)  THE MIAMI BALCONY (shot 6): a sunny rooftop terrace at golden hour, a SOLID parapet behind Pitbull, palms, the
//                        ocean + a generic skyline beyond.
//   KODIAK (4000, 0, 0)  THE RUNWAY (shot 8): a snowy airstrip (RUNWAY_Z) with snowy mountains + the sea beyond; the small plane lands.
//   HANGAR (5000, 0, 0)  THE COAST GUARD HANGAR (shot 9): a big hangar interior, a low STAGE (STAGE_C) under warm stage lights, the cheering
//                        crowd in front; the care package on a little table on the stage (PKG_C).
//   TOWN   (6000, 0, 0)  THE TOWN SQUARE (shot 10): a snowy little town square in front of the generic blue big-box STORE (TOWN_STORE_C),
//                        snowy mountains; the mayor + Pitbull.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 1646;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 2633600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const ISLE: V3 = [0, 0, 0];
export const MAP: V3 = [1000, 0, 0];
export const DEN: V3 = [2000, 0, 0];
export const MIAMI: V3 = [3000, 0, 0];
export const KODIAK: V3 = [4000, 0, 0];
export const HANGAR: V3 = [5000, 0, 0];
export const TOWN: V3 = [6000, 0, 0];

/** THE HOOK TEXT (lead overlay): visible from frame 0 (fully), easing out to gone at HOOK_OUT; ALASKA?! punches on "exile" 29. No watermark
 *  in this series, so the band starts higher (HOOK_TOP .07). Every face sits below HOOK_CLEAR_Y while it shows (C1hook). */
export const HOOK_LINES = ["EXILED", "TO", "*ALASKA?!*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.07, HOOK_BOTTOM = 0.29, HOOK_CLEAR_Y = 0.32, HOOK_SIZE = 150, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.exile];
/** captions hidden 0-56 (the hook text says it: "The internet tried to exile Pitbull") */
export const CAP_OFF: [number, number] = [0, 56];

/** THE LOOP + BEAT GRID: 1646 frames = 2633600 samples = 100 beats x 26336 samples EXACTLY. LOOP_N = 50 whole idle cycles per loop (CYC_P =
 *  32.92 frames); BEAT_P = CYC_P / 2 = 16.46 frames = 109.36 BPM (the Latin-pop / reggaeton party groove), 100 beats per loop (frame 0 = a
 *  downbeat; beat b at sample b x 26336). Every periodic idle in a looping shot (1, 11) is cyc(f, k) (k whole, or a whole fraction of LOOP_N:
 *  1/2, 1/5, 1/10, 1/25, 1/50) or is still at 0 and 1646. Never use f % CYC_P. */
export const LOOP_N = 50;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE ISLE: THE HOOK (C1hook push 0-56 -> crane 60-96 -> C1wide STILL 96-128 -> glide 128-146 -> C1went STILL 146-186; "icy") ----
  the: 0,          // frame 0: PITBULL has just LANDED on his suitcase (dropAt squash), arms FOLDED (unbothered cool), the GIANT CURSOR rising
  internet: 6,     //   away above him (cursorAt), snow, his tie flapping; he glances up after the cursor (lookUp 4-26), then to the lens
  exile: 29,       // ALASKA?! punches 29 (HOOK_PULSE)
  pitbull: 42,
  most: 63,        // "...TO THE MOST REMOTE WALMART IN AMERICA": the camera CRANES up + back 60-96 (C1wide): the TINY island, the lone store,
  remote: 71,      //   the vast icy sea; Pitbull SHRUGS (both open palms up at shoulder height) 74-104
  america: 96,
  and: 133,        // "...AND HE ACTUALLY WENT.": the glide back in 128-146 (C1went); he STANDS up 128-146 (sitK), spreads BOTH open palms
  actually: 143,   //   at shoulder height ("ta-da") 150-157 + a big grin; "HE WENT." SETTLED ON "went." 158 (from 150), held to 180
  went: 158,
  // ---- shot 2 THE MAP: THE CONTEST (HARD CUT 186; C2in descending 186-206 -> C2map STILL 206-487; "golden") ----
  cut1: 186,
  summer: 186,     // "SUMMER, 2012.": the camera descends over the GIANT MAP (sunny, golden); "SUMMER 2012" SETTLED ON "2012." 209 (from 206)
  y2012: 209,
  walmart2: 261,   // "WALMART AND AN ENERGY-STRIP BRAND RAN A CONTEST:": generic STORE PINS pop up across the mainland 261-300 (pinAt: one by
  contest: 323,    //   one, a springy pop each); ON "contest:" 323 every pin sprouts a round HEART-COUNTER badge (counterAt.k 318-326)
  whichever: 356,  // "WHICHEVER STORE GOT THE MOST NEW FACEBOOK LIKES": the counters TICK up (rolling digits, little hearts floating up)
  likes: 413,      //   356-436; "MOST LIKES WINS" SETTLED ON "likes" 413 (from 407), held to 436
  visit: 433,      // "...WOULD GET A VISIT FROM PITBULL.": a golden PRIZE CARD with Pitbull's cartoon portrait + "WIN A VISIT" spins in
  from: 441,       //   above the map (prizeAt: 434-441), SETTLED ON "Pitbull." 446, held to 482
  pitbull2: 446,
  // ---- shot 3 THE DEN: THE SNEAKY IDEA (HARD CUT 487; C3a push 487-505 -> C3den STILL 505-607; "warm") ----
  cut2: 487,
  then: 488,       // "THEN A WRITER NAMED DAVID THORPE": the writer at his laptop (hoodie), typing-free: mittens resting on the desk top
  writer: 499,
  thorpe: 526,
  had: 537,        // "...HAD A SNEAKY IDEA.": a SLOW mischievous closed GRIN 537-552, eyes narrowing; THE LIGHTBULB pops above his head
  sneaky: 544,     //   541-544 (bulbAt, a "ding" ON "sneaky" 544), glows; "SNEAKY IDEA" SETTLED ON "idea." 556 (from 550), held to 598; he
  idea: 556,       //   leans in to the laptop + wiggles his brows 575-600
  // ---- shot 4 THE MAP: THE FARTHEST STORE (HARD CUT 607; C4us STILL 607-650 -> ZOOM OUT 650-690 -> C4far STILL 690-768 -> push 768-784 ->
  //      C4isle STILL 784-814; "golden") ----
  cut3: 607,
  what: 607,       // "WHAT IF EVERYONE VOTED FOR THE MOST FAR-AWAY STORE IN THE COUNTRY?": the mainland pins + counters (C4us), then on
  everyone: 617,   //   "far-away" 654 the camera ZOOMS WAAAY OUT 650-690 past the mainland (C4far: the mainland + Canada + Alaska + tiny
  faraway: 654,    //   KODIAK far up the frame); a DOTTED PATH skips from the mainland over the sea to Kodiak 668-704 (pathAt)
  store2: 668,
  country: 682,
  kodiak: 714,     // "KODIAK, ALASKA.": the KODIAK PIN SLAMS in (kodiakPinAt.slam, SETTLED ON 714); "KODIAK, ALASKA" SETTLED ON "Kodiak," 714
  alaska: 744,     //   (from 708), held to 768
  island: 786,     // "AN ISLAND!": the push in 768-784 to C4isle (the tiny island + its pin, the sea all round); "AN ISLAND!" SETTLED ON 786
  // ---- shot 5 THE MAP: THE VOTE STORM (HARD CUT 814; C5storm STILL 814-928 -> glide 928-942 -> C5win STILL 942-983; "golden") ----
  cut4: 814,
  tens: 817,       // "TENS OF THOUSANDS OF PEOPLE CLICKED 'LIKE,'": a BLIZZARD of little HEART-likes swirls down into the Kodiak counter
  thousands: 830,  //   (blizzardAt 814-940); "TENS OF THOUSANDS" SETTLED ON "thousands" 830 (from 824), held to 856
  like: 863,       // THE RACE (raceAt: an overlay leaderboard 860-935: four bars, Kodiak's bar (a snowflake icon) ROCKETS from last to first
  ship: 893,       //   870-903, overtaking ON "off." 903)
  off: 903,
  kodiak2: 944,    // "AND KODIAK WON.": a golden TROPHY pops up over the Kodiak pin (trophyAt 943-950) + a confetti burst ON "won." 957;
  won: 957,        //   "KODIAK WINS!" SETTLED ON "won." 957 (from 948), held to 978
  // ---- shot 6 MIAMI: THE TWIST (HARD CUT 983; C6news STILL 983-1038 -> glide 1038-1056 -> C6wide STILL 1056-1140; "golden") ----
  cut5: 983,
  but: 984,        // "BUT PITBULL DIDN'T GET MAD.": on his sunny Miami balcony, his PHONE buzzes (buzz ON 984) and glows at CHEST height (phoneAt),
  pitbull3: 989,   //   he reads it, cool (990-1003); he LOWERS HIS SHADES a little 1003-1010 (shadesAt: his cute eyes peek over the rim ON
  mad: 1010,       //   "mad." 1010)... and GRINS 1010-1030; the phone is tucked away 1030-1038 (a pocket pop)
  said: 1044,      // "HE SAID HE'D GO ANYWHERE IN THE WORLD FOR HIS FANS...": BOTH open palms spread wide at SHOULDER height ("bring it on")
  anywhere: 1060,  //   1052-1060, held to 1118; "ANYWHERE / FOR MY FANS" (a paraphrase label, NO quote marks) SETTLED ON "anywhere" 1060
  world: 1077,     //   (from 1056), held to 1118
  fans: 1094,
  and4: 1129,      // "...AND HE": a PAPER-PLANE TICKET pops into his right mitten 1120-1126, he TOSSES it forward-right (chest height, a
  // short open-palm push: never a raised lone arm) 1130-1137, it flies off screen-right 1137-1140
  // ---- shot 7 THE DEN: THE INVITATION (HARD CUT 1140; C7den STILL 1140-1214; "warm") ----
  cut6: 1140,
  invited: 1140,   // "INVITED THE PRANKSTER TO COME ALONG.": the ticket flies in through the window 1140-1160, loops once, lands in the writer's
  prankster: 1154, //   mittens at chest 1160-1168 (ticketAt); the writer looks to the window 1142-1150, SURPRISED (wide eyes) 1150-1176, then
  along: 1175,     //   delighted 1180-1214; "COME ALONG!" SETTLED ON "along." 1175 (from 1169), held to 1208
  // ---- shot 8 KODIAK: THE LANDING (HARD CUT 1214; C8wide STILL 1214-1264 -> glide 1264-1282 -> C8door STILL 1282-1298; "icy") ----
  cut7: 1214,
  on: 1215,        // "ON JULY THIRTIETH, HE LANDED IN KODIAK.": the small plane descends over the sea (planeAt), TOUCHES DOWN on the snowy runway
  july: 1221,      //   ON "landed" 1249 (a snow puff), rolls to a stop 1249-1278, the door opens 1276-1284; "JULY 30, 2012" SETTLED ON "July"
  landed: 1249,    //   1221 (from 1216), held to 1262; Pitbull appears in the doorway 1284 and spreads BOTH palms at shoulder height (greeting)
  kodiak3: 1261,
  // ---- shot 9 THE HANGAR: THE SHOW + THE CARE PACKAGE (HARD CUT 1298; C9show STILL 1298-1352 -> glide 1352-1370 -> C9pkg STILL 1370-1425;
  //      "stage") ----
  cut8: 1298,
  performed: 1304, // "HE PERFORMED AT THE COAST GUARD BASE,": Pitbull on the low stage under warm stage lights, BOTH open palms pumping at shoulder
  coast: 1322,     //   height on the beat (performAt), the navy-jacket crowd cheering (BOTH palms up at shoulder height, bouncing on the beat),
  base: 1337,      //   confetti ON "Coast" 1322; "COAST GUARD SHOW" SETTLED ON "Coast" 1322 (from 1316), held to 1350
  got2: 1358,      // "GOT A CARE PACKAGE WITH BEAR REPELLENT...": the glide 1352-1370 to the little table on the stage: the CARE PACKAGE (a
  package: 1372,   //   cardboard box with a bow) POPS OPEN ON "package" 1372 (packageAt.open 1368-1372); the cute plush BEAR mascot pops up beside
  bear: 1390,      //   it 1374-1380; a BEAR-REPELLENT CAN (generic: a bear-paw-free icon, no brand) rises out 1384-1390 + little BELLS jingle
  repellent: 1396, //   (ON 1392); Pitbull mock-surprised (brows up over the shades) 1388-1404, then grins; "BEAR REPELLENT!" SETTLED ON "bear"
  //                    1390 (from 1384), held to 1420
  // ---- shot 10 THE TOWN: THE KEY (HARD CUT 1425; C10 STILL 1425-1499; "icy") ----
  cut9: 1425,
  mayor: 1435,     // "AND THE MAYOR GAVE HIM THE KEY TO THE CITY.": in the snowy town square in front of the generic store, THE MAYOR (sash)
  gave: 1443,      //   presents a GIANT GOLDEN KEY at chest height with both mittens (1425-1445), hands it over 1445-1455 (keyAt.pass); Pitbull holds
  key: 1455,       //   it at chest, proud; a golden SHING sparkle ON "key" 1455; "KEY TO THE CITY" SETTLED ON "key" 1455 (from 1449), held to
  city: 1468,      //   1494; the mayor claps (palms at chest) 1462-1490
  // ---- shot 11 THE ISLE: THE PAYOFF + THE LOOP (HARD CUT 1499; C11pay STILL 1499-1612 -> THE LOOP glide 1612-1640 -> C1hook 1640-1646;
  //      "sunset" -> "icy" 1612-1640) ----
  cut10: 1499,
  exiled: 1499,    // "EXILED?": golden SUNSET over the snowy island, Pitbull sitting on his suitcase with the giant key over his shoulder (both
  nope: 1543,      //   mittens on the key, short bent arms), the store glowing behind; "EXILED?" pops 1499-1505 (settled from 1505), held to 1564;
  thats: 1572,     //   a big red "NOPE." STAMP SLAMS onto it ON "Nope." 1543 (stampAt); Pitbull's tiny cool head-shake 1543-1556
  mr: 1580,        // "THAT'S MR. WORLDWIDE.": a giant spinning GLOBE rises out of the sea behind him 1558-1576 (globeAt, up ON 1580); confetti;
  worldwide: 1588, //   "MR. WORLDWIDE" SETTLED ON "Mr." 1580 (from 1574), held to 1612; Pitbull's big grin
  loop: 1612,      // THE LOOP: labels out 1612-1617, the globe sinks 1612-1632, the key sparkles away 1614-1620, arms fold 1620-1634, sunset ->
  //                    icy 1612-1640, snow returns, the camera glides 1612-1640 back to C1hook, the GIANT CURSOR comes down 1622-1640, clicks
  //                    1642, Pitbull hops 1636-1646 and LANDS on frame 0 (the squash) = frame 0
  end: 1646,
} as const;

export type Look = "icy" | "golden" | "warm" | "stage" | "sunset";
export type Place = "isle" | "map" | "den" | "miami" | "kodiak" | "hangar" | "town";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 186, look: "icy", place: "isle", light: "day" },             // THE HOOK on the tiny island + "HE WENT."
  { id: 2, a: 186, b: 487, look: "golden", place: "map", light: "golden" },      // THE CONTEST: SUMMER 2012, pins, counters, MOST LIKES WINS, the prize card
  { id: 3, a: 487, b: 607, look: "warm", place: "den", light: "golden" },        // THE SNEAKY IDEA (the lightbulb)
  { id: 4, a: 607, b: 814, look: "golden", place: "map", light: "golden" },      // THE FARTHEST STORE: the zoom out, the dotted path, KODIAK, ALASKA, AN ISLAND!
  { id: 5, a: 814, b: 983, look: "golden", place: "map", light: "golden" },      // THE VOTE STORM: the heart blizzard, THE RACE, KODIAK WINS!
  { id: 6, a: 983, b: 1140, look: "golden", place: "miami", light: "golden" },   // THE TWIST: the phone, the shades, ANYWHERE FOR MY FANS, the toss
  { id: 7, a: 1140, b: 1214, look: "warm", place: "den", light: "golden" },      // THE INVITATION: the paper-plane ticket, COME ALONG!
  { id: 8, a: 1214, b: 1298, look: "icy", place: "kodiak", light: "day" },       // THE LANDING: JULY 30, 2012
  { id: 9, a: 1298, b: 1425, look: "stage", place: "hangar", light: "golden" },  // THE SHOW + THE CARE PACKAGE: COAST GUARD SHOW, BEAR REPELLENT!
  { id: 10, a: 1425, b: 1499, look: "icy", place: "town", light: "day" },        // THE KEY: KEY TO THE CITY
  { id: 11, a: 1499, b: 1646, look: "sunset", place: "isle", light: "golden" },  // THE PAYOFF: EXILED? NOPE. MR. WORLDWIDE + THE LOOP (icy 1612-1640)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["sunset", "icy", 1612, 1640, "isle"],   // THE LOOP: the sunset cools back to icy daylight = frame 0
];
/** shots that share another shot's (frozen) sun: one sun per place (THE LOOP 11 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 2, 5: 2, 7: 3, 11: 1 };
export const CUTS = [186, 487, 607, 814, 983, 1140, 1214, 1298, 1425, 1499];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
export const PLACE_O: Record<Place, V3> = { isle: ISLE, map: MAP, den: DEN, miami: MIAMI, kodiak: KODIAK, hangar: HANGAR, town: TOWN };
/** which 3D layer Pitbull.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe). NOT loop-safe: never in frame 0's pose */
export const pair = (f: number) => (Math.floor(f / 2) % 2 ? 1 : -1);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
/** a point a fraction u (0..1) along a 3D polyline (constant speed) */
export const along3 = (P: V3[], u: number): V3 => {
  const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const d = clamp01(u) * L[L.length - 1];
  let i = 1;
  while (i < P.length - 1 && d > L[i]) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), A = P[i - 1], B = P[i];
  return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k];
};
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop frame mapped to (-TOTAL/2, TOTAL/2]: frames near the END of the loop read as small NEGATIVE frames (THE LOOP's run-up into frame 0) */
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32.92 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT: phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 100 per loop) + the beat index 0..99 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popScale = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word: lands FROM 1.35 at f0 - 7 to 0.96 at f0 - 5, a tiny squash, exactly 1 from f0 - 1 */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** an overlay EXIT: 1 at f0 -> a tiny 1.08 swell -> 0.5 at f1, then 0 (the overlays fade with ovOp: never a lingering speck) */
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : keys(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]])[0]);
/** an overlay's opacity from its scale k: fully opaque from 0.95, gone at 0.5 */
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
export const labelAt = (f: number, key: number, hold: number, out = 5) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : exitK(f, hold, hold + out));
/** a label that may only START popping at f0 (after a camera move lands / a cut): SETTLED exactly 1 from key - 1, out like labelAt */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? keys(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]])[0] : exitK(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE arm design, fixed lengths) ----------------
/** Pitbull's STANDING proportions (metres; cast draws them EXACTLY): a cartoon star, a big round head, short bent sleeved arms */
export const PB_H = 1.82, PB_HEAD_Y = 1.56, PB_HEAD_R = 0.24;
/** a SEATED character's head centre above its seat point (Pitbull on the suitcase, the writer on his chair) */
export const SIT_HEAD_DY = 0.82;
/** the shared limb kit's sizes (cast_rl_limb / cast_tn_hand read these names; the mitten arms of every character use these lengths x their
 *  own scale) */
export const SHOULDER_Y = 1.28, SHOULDER_HW = 0.2, HIP_Y = 0.86, HIP_HW = 0.13;
export const UPPER_M = 0.27, FOREARM_M = 0.25, HAND_M = 0.14;
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.78, FOOT_M = 0.27, ANKLE_Y = 0.07;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.12, HEART_D = 0.12;
export const PALM_M = 0.07, MID_M = HAND_M - PALM_M, FING_M = 0.064, FING_W = 0.022;
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (each local to its place; the world anchors below add the place offset) ----------------
export const GROUND_Y = 0;
/** THE ISLE (local): a round snowy island (centre ISLE_C, radius ISLE_R; its top a gentle snowy dome at GROUND_Y around the suitcase) in the
 *  ICY SEA (SEA_Y; the sea reaches the horizon all round). THE SUITCASE (SUIT_C = its bottom centre; SUIT_W x SUIT_H x SUIT_D, a chunky
 *  hard-shell case lying flat, its top = Pitbull's seat). THE STORE (STORE_C = its front-face centre on the ground; STORE_W x STORE_H x
 *  STORE_D; a generic BLUE big-box store, a flat roof, a yellow-free plain front band with the word "STORE" or nothing, glass doors, lit
 *  windows in the sunset). THE GLOBE (props: rises out of the sea at GLOBE_C, radius GLOBE_R, behind the store in shot 11). Far snowy
 *  mountain islands on the horizon (sets). The low sun: ISLE_SUN_BEARING / _EL (icy) + ISLE_SET_BEARING / _EL (sunset): screen-left behind
 *  Pitbull in C1hook, clear of the hook band. */
export const ISLE_C: V3 = [0, 0, -6], ISLE_R = 16, SEA_Y = -0.7;
export const SUIT_C: V3 = [0, 0, 0], SUIT_W = 0.72, SUIT_H = 0.42, SUIT_D = 0.34;
export const STORE_C: V3 = [0, 0, -13], STORE_W = 13, STORE_H = 4.4, STORE_D = 7;
export const GLOBE_C: V3 = [-52, 8, -19.6], GLOBE_R = 11;
export const ISLE_SUN_BEARING = 241, ISLE_SUN_EL = 7, ISLE_SET_BEARING = 178, ISLE_SET_EL = 3;
/** Pitbull's seat on the suitcase (the hip line on the case top, its card plane z) */
export const PB_SIT: V3 = [SUIT_C[0], SUIT_H + 0.04, SUIT_C[2] + 0.02];
/** Pitbull standing on THE ISLE (shot 1 after he stands up 128-146: in front of the suitcase, screen-right of it) */
export const PB_ISLE_STAND: V3 = [0.15, GROUND_Y, 0.35];

/** THE MAP (local): the sea plane at y 0 (a glossy painted blue), the land raised MAP_LAND_Y (a thick slab with an inked coastline, painted
 *  relief, soft mountains): the US mainland, Canada (pale + desaturated, no pins), Alaska (snowy) + THE KODIAK ISLAND (a small island off
 *  Alaska's south coast). Equirectangular: MAP_K metres per degree about lon -96 / lat 38 (mainland ~29 m wide). mapPt(lon, lat). */
export const MAP_K = 0.5, MAP_LAND_Y = 0.12, MAP_LON0 = -96, MAP_LAT0 = 38;
/** the STORE PINS on the mainland ([lon, lat], generic cities: NO names on screen): the order is their pop order (261-300) */
export const PINS: [number, number][] = [
  [-80.2, 25.8], [-74.0, 40.7], [-87.6, 41.9], [-118.2, 34.0], [-95.4, 29.8], [-104.9, 39.7], [-122.3, 47.6], [-84.4, 33.7],
  [-112.0, 33.4], [-93.3, 45.0], [-96.8, 32.8], [-71.1, 42.4], [-94.6, 39.1], [-86.8, 36.2], [-90.2, 38.6], [-81.7, 41.5],
];
/** THE KODIAK PIN ([lon, lat]: Kodiak, Alaska) */
export const KODIAK_LL: [number, number] = [-151.0, 56.4];
/** THE DOTTED PATH (pathAt): from the mainland's north-west corner (Seattle-ish) up the coast over the sea to Kodiak ([lon, lat] waypoints) */
export const PATH_LL: [number, number][] = [[-125.6, 47.9], [-131, 51.4], [-137.5, 55.0], [-144.0, 56.9], [-148.6, 56.6]];

/** THE DEN (local; looking toward -z): the back wall at DEN_BACK_Z with a sunny WINDOW (DEN_WIN: [centre x, centre y, w, h] on that wall,
 *  screen-left of the writer); THE DESK (DESK_C = its front-edge centre on the floor; DESK_W x DESK_H x DESK_D, solid front panel: his legs
 *  hidden); THE LAPTOP (LAPTOP_C = its hinge centre on the desk top; its lid faces the writer: the lens sees a BLANK lid back, NO logo);
 *  THE WRITER sits behind the desk on a chair (WRITER_SEAT = his hip line, facing the lens); the side walls DEN_X0 / DEN_X1. */
export const DEN_BACK_Z = -3.2, DEN_X0 = -2.6, DEN_X1 = 2.6, DEN_H = 2.8;
export const DEN_WIN: [number, number, number, number] = [-1.35, 1.55, 1.2, 1.15];
export const DESK_C: V3 = [0, 0, -0.35], DESK_W = 1.5, DESK_H = 0.8, DESK_D = 0.7;
export const LAPTOP_C: V3 = [0, DESK_H, -0.78];
export const WRITER_SEAT: V3 = [0, 0.5, -1.25];

/** MIAMI (local; looking toward -z): the rooftop terrace floor at GROUND_Y, a SOLID parapet (glass panels in a thick solid frame: never a
 *  thin rail) behind Pitbull at MIA_PARAPET_Z (top MIA_PARAPET_H), palms, the ocean + a generic skyline (no signs, no logos) beyond;
 *  Pitbull stands at PB_MIAMI facing the lens; the low warm sun MIA_SUN_*. */
export const MIA_PARAPET_Z = -1.5, MIA_PARAPET_H = 1.1;
export const PB_MIAMI: V3 = [0, GROUND_Y, -0.4];
export const MIA_SUN_BEARING = 275, MIA_SUN_EL = 9;

/** KODIAK (local): THE RUNWAY runs along x at RUNWAY_Z (RUNWAY_W wide; snowy verges, a few marker lights), snowy mountains + the sea
 *  beyond (-z). THE PLANE (props; planeAt): a small generic twin-prop plane (white + a blue stripe, NO airline logo, no text) descending from
 *  screen-right over the sea, touching down at PLANE_TOUCH ON "landed" 1249, rolling to PLANE_STOP by 1278; its door (screen-side) opens
 *  1276-1284; Pitbull stands in it (PB_DOOR = his feet in the doorway, relative to PLANE_STOP). */
export const RUNWAY_Z = -30, RUNWAY_W = 26, PLANE_TOUCH: V3 = [24, 0, -30], PLANE_STOP: V3 = [-8, 0, -30];
export const PLANE_FROM: V3 = [36, 13, -44];
export const PB_DOOR: V3 = [-8 + 1.1, 1.05, -30 + 1.45];
export const KD_SUN_BEARING = 250, KD_SUN_EL = 9;

/** THE HANGAR (local; looking toward -z): a big arched hangar interior (HG_W wide, HG_H high, back wall HG_BACK_Z), THE STAGE (STAGE_C =
 *  its front-edge centre on the floor, STAGE_W x STAGE_H x STAGE_D: a solid low platform, a warm lit front skirt), stage lights on a high
 *  truss (soft coloured pools, never hard shafts), THE CROWD standing in rows in front of the stage (CROWD_ROWS: z per row, x from -CROWD_HW
 *  to +CROWD_HW), THE CARE-PACKAGE TABLE on the stage (stage-right = screen-right; PKG_C = the box's bottom centre on the table top); Pitbull
 *  at PB_STAGE (performing) then beside the table at PB_PKG (1352+). */
export const HG_W = 26, HG_H = 11, HG_BACK_Z = -14;
export const STAGE_C: V3 = [0, 0, -5.5], STAGE_W = 7, STAGE_H = 0.7, STAGE_D = 3.2;
export const PB_STAGE: V3 = [-0.3, STAGE_H, -7.0];
export const PB_PKG: V3 = [0.6, STAGE_H, -7.0];
export const TABLE_C: V3 = [1.75, STAGE_H, -6.9], TABLE_W = 0.9, TABLE_H = 0.78, TABLE_D = 0.55;
export const PKG_C: V3 = [1.6, STAGE_H + TABLE_H, -6.9], PKG_W = 0.46, PKG_H = 0.34;
export const BEAR_PT: V3 = [2.05, STAGE_H + TABLE_H, -6.85];
export const CROWD_ROWS = [-3.6, -2.4, -1.2], CROWD_HW = 1.9; // cam pass: a tight crowd that fits C9show whole (no edge-cut people = no lone mittens at the frame edge)

/** THE TOWN (local; looking toward -z): a snowy little town square, THE STORE (generic blue big-box, TOWN_STORE_C = its front-face centre),
 *  little snowy wooden houses, snowy mountains beyond; THE MAYOR at MAYOR_PT (screen-left) + Pitbull at PB_TOWN (screen-right), facing each
 *  other 3/4 toward the lens. */
export const TOWN_STORE_C: V3 = [0, 0, -16], TOWN_STORE_W = 15, TOWN_STORE_H = 4.6;
export const MAYOR_PT: V3 = [-0.62, GROUND_Y, -0.2];
export const PB_TOWN: V3 = [0.62, GROUND_Y, -0.2];

/** the KEY (cast draws it, held at chest): a GIANT GOLDEN KEY, KEY_L long (bow = a big round ring with a cut-out heart-free clover, a SHORT
 *  FAT shaft, a chunky bit), never reaching below the holder's chest */
export const KEY_L = 0.7;

/** the 2D OVERLAY spots (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)); the overlay agent
 *  solves the final spot clear of faces (ov_kit solve / facesOver) near these. No watermark: only the hook band 0-75 (.07-.32) is reserved. */
export const LABEL_SCR: Record<LabelKey, [number, number, number]> = {
  went: [0.5, 0.2, 0.085], summer: [0.5, 0.17, 0.075], mostLikes: [0.5, 0.17, 0.07], sneaky: [0.5, 0.15, 0.075], kodiak: [0.5, 0.17, 0.07],
  island: [0.5, 0.2, 0.08], tens: [0.5, 0.17, 0.068], wins: [0.5, 0.17, 0.08], anywhere: [0.5, 0.16, 0.066], along: [0.5, 0.16, 0.075],
  july: [0.5, 0.17, 0.075], show: [0.5, 0.15, 0.068], bear: [0.5, 0.16, 0.068], key: [0.5, 0.16, 0.068], exiled: [0.5, 0.17, 0.085],
  worldwide: [0.5, 0.17, 0.08],
};
/** THE PRIZE CARD (ov: centre x, y, card WIDTH as a fraction of the frame width), THE RACE (ov: centre x, y, width) */
export const PRIZE_SCR: [number, number, number] = [0.5, 0.36, 0.6];
export const RACE_SCR: [number, number, number] = [0.5, 0.22, 0.82];

// ---------------- anchors (world) ----------------
export const Pl = (p: Place, x: number, y: number, z: number): V3 => at(PLACE_O[p], x, y, z);
const PlV = (p: Place, v: V3): V3 => at(PLACE_O[p], v[0], v[1], v[2]);
/** a point on THE MAP at (lon, lat) on the land top (world) */
export const mapPt = (lon: number, lat: number, y = MAP_LAND_Y): V3 => Pl("map", (lon - MAP_LON0) * MAP_K, y, -(lat - MAP_LAT0) * MAP_K);
export const pinPt = (i: number): V3 => mapPt(PINS[i][0], PINS[i][1]);
export const kodiakPt = (): V3 => mapPt(KODIAK_LL[0], KODIAK_LL[1]);
export type Who = "pb" | "writer" | "mayor" | "bear" | "crowd";
/** a character's feet / seat point (world) in shot id: Pitbull per place (sitting on the suitcase in shots 1 (to 128) + 11; standing
 *  elsewhere), the writer (seated: his hip line), the mayor, the bear (sitting on the table), the crowd's centre */
export const anchorAt = (who: Who, id: number): V3 => {
  const pl = SHOTS[id - 1].place;
  if (who === "writer") return PlV("den", WRITER_SEAT);
  if (who === "mayor") return PlV("town", MAYOR_PT);
  if (who === "bear") return PlV("hangar", BEAR_PT);
  if (who === "crowd") return Pl("hangar", 0, 0, CROWD_ROWS[1]);
  if (pl === "isle") return id === 1 ? PlV("isle", PB_SIT) : PlV("isle", PB_SIT);
  if (pl === "miami") return PlV("miami", PB_MIAMI);
  if (pl === "kodiak") return PlV("kodiak", PB_DOOR);
  if (pl === "hangar") return PlV("hangar", PB_STAGE);
  if (pl === "town") return PlV("town", PB_TOWN);
  return PlV("isle", PB_SIT);
};
/** a character's head centre at rest (world): the contract line (cast headAt is the drawn one) */
export const headRestPt = (who: Who, id: number): V3 => {
  const a = anchorAt(who, id);
  if (who === "writer") return [a[0], a[1] + SIT_HEAD_DY, a[2] + 0.04];
  if (who === "bear") return [a[0], a[1] + 0.36, a[2]];
  if (who === "pb" && SHOTS[id - 1].place === "isle") return [a[0], a[1] + SIT_HEAD_DY, a[2] + 0.04];
  return [a[0], a[1] + PB_HEAD_Y, a[2]];
};
export const storePt = (): V3 => PlV("isle", STORE_C);
export const globePt = (): V3 => PlV("isle", GLOBE_C);
export const laptopPt = (): V3 => PlV("den", LAPTOP_C);
export const denWindowPt = (): V3 => Pl("den", DEN_WIN[0], DEN_WIN[1], DEN_BACK_Z + 0.05);
export const pkgPt = (): V3 => PlV("hangar", PKG_C);
/** the lightbulb's spot (fx): above the writer's head */
export const bulbPt = (): V3 => { const h = headRestPt("writer", 3); return [h[0] + 0.05, h[1] + 0.5, h[2] + 0.05]; };
/** who is IN a shot (drawn; the faces-guard of the overlays) */
export const inShot = (id: number): Who[] => {
  const pl = SHOTS[id - 1].place;
  return pl === "den" ? ["writer"] : pl === "map" ? [] : pl === "hangar" ? ["pb", "bear", "crowd"] : pl === "town" ? ["pb", "mayor"] : ["pb"];
};

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1 */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** Pitbull's blinks are hidden by his shades EXCEPT while shadesAt lowers them (the eyes peek over the rim): blinks there only */
export const PB_BLINKS = [1022, 1046, 1396];
export const WRITER_BLINKS = [494, 520, 532, 586, 1146, 1192];
export const MAYOR_BLINKS = [1432, 1470, 1488];
export const blinkAt = (t: number, who: Who = "pb") => {
  const f = t * FPS, L = who === "writer" ? WRITER_BLINKS : who === "mayor" ? MAYOR_BLINKS : who === "pb" ? PB_BLINKS : [];
  let b = 0;
  for (const p of L) b = Math.max(b, lidEnv(f, p));
  return b;
};

/** THE DROP (cast; shot 1 + THE LOOP): hop (m: Pitbull's little hop above the suitcase: loop-wrapped, up from 1636 (-10), 0.14 at 1641,
 *  LANDING ON frame 0), squash (0..1 the landing squash: 1 ON frame 0, decaying over ~8 frames) */
// (fix B17) THE LOOP seam: no mid-air hop at 1645; the cursor CLICK (-4 = 1642) presses him down -4..-1 and he springs back from there,
//  so 1645 -> 0 is one continuous squash (no pop). hop stays in the API (0).
export const dropAt = (t: number) => { const w = wrapF(t * FPS); return { hop: 0, squash: w < -4 || w > 40 ? 0 : w < -1 ? k1(w, [[-4, 0], [-1, 1]]) : wob(w, -1, 1, 6) }; };
/** THE GIANT CURSOR (fx; THE ISLE): a big glossy cartoon ARROW cursor (white, ink outline, a soft shadow; never a hand / finger cursor),
 *  k (0..1 visible), y (m above Pitbull's head: low = just let go), click (envelope: the "click" squash at 1642 = -4 wrapped). Loop-wrapped:
 *  comes down -24..-6 (1622-1640), clicks -4, lets go ON frame 0, rises 0-26 + fades 16-30. */
export const cursorAt = (t: number) => {
  const w = wrapF(t * FPS);
  if (w < -26 || w > 32) return { k: 0, y: 2, click: 0 };
  return { k: w < 0 ? k1(w, [[-26, 0], [-20, 1]]) : 1 - k1(w, [[16, 0], [30, 1]]), y: w < 0 ? k1(w, [[-24, 2.2], [-6, 0.45]]) : k1(w, [[0, 0.45], [26, 2.6]]), click: w >= -4 && w < 6 ? wob(w, -4, 1, 3) : 0 };
};
/** SNOW (sets / lightfx: deterministic falling flakes, loop-safe on THE ISLE): k (0..1 density): THE ISLE icy (shot 1 + the loop tail from
 *  1612), a few in the sunset (0.25), KODIAK light (0.35), THE TOWN gentle (0.7); wind (m/s sideways drift, loop-safe) */
export const snowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const k = id === 1 ? 1 : id === 11 ? 0.25 + 0.75 * k1(f, [[1612, 0], [1640, 1]]) : id === 8 ? 0.35 : id === 10 ? 0.7 : 0;
  return { k, wind: 0.6 + 0.25 * cycSin(f, 1 / 25) };
};
/** HIS TIE + JACKET in the wind (cast; THE ISLE + THE TOWN): flap (loop-safe flutter phase -1..1) + gust (0..1) */
export const windAt = (t: number) => { const f = t * FPS, id = shotAt(f).id; return { flap: cycSin(f, 3), gust: id === 1 || id === 11 || id === 10 ? 0.6 + 0.4 * cycSin(f, 1 / 5) : 0.15 }; };

/** PITBULL's POSE + MOOD (cast; one feeling per line; ALWAYS cool + likeable). Every value 0..1:
 *  sit (1 = on the suitcase: shot 1 0-128 then STANDS 128-146; shot 11 sits from 1499), fold (arms FOLDED at the chest: frame 0 + the loop
 *  1620-1634 -> 0..70), shrug (both open palms up at SHOULDER height 74-104), tada (both palms spread at shoulder height 150-180: "HE WENT."),
 *  lookUp (after the cursor 4-26), phone (holding the PHONE at chest, reading: 986-1034), shades (= shadesAt), grin (the big closed grin),
 *  palms ("bring it on": both open palms spread wide at shoulder height 1052-1118), toss (the paper-plane toss 1126-1138: chest height),
 *  greet (both palms at shoulder in the plane door 1284-1298), perform (stage: both palms pumping on the beat 1298-1356), wow (mock-surprised
 *  brows up over the shades 1388-1404), keyHold (the key at chest with both mittens 1450-1499), keyShoulder (the key over his shoulder, both
 *  mittens on it 1499-1614), nope (a tiny cool head-shake 1543-1556 = shakeAng), cool (a confident half-smile: the default) */
export const pbAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  const S = (K: number[][], ids: number[]) => (ids.includes(id) ? k1(f, K) : 0);
  const sit = id === 1 ? 1 - k1(f, [[128, 0], [146, 1]]) : id === 11 ? 1 : 0;
  const fold = id === 1 || id === 11 ? (w < 0 ? k1(w, [[-26, 0], [-12, 1]]) : 1 - k1(w, [[62, 0], [74, 1]])) : 0;
  const shrug = S([[74, 0], [82, 1], [98, 1], [106, 0]], [1]);
  const tada = S([[148, 0], [156, 1], [178, 1], [186, 1]], [1]);
  const phone = S([[984, 0], [992, 1], [1028, 1], [1036, 0]], [6]);
  const palms = S([[1048, 0], [1058, 1], [1120, 1], [1127, 0]], [6]);
  const toss = S([[1128, 0], [1134, 1], [1135, 1], [1139, 0]], [6]);
  const greet = S([[1286, 0], [1294, 1]], [8]);
  const perform = S([[1298, 1], [1350, 1], [1360, 0]], [9]);
  const wow = S([[1386, 0], [1391, 1], [1402, 1], [1408, 0]], [9]);
  const keyHold = id === 10 ? k1(f, [[1445, 0], [1455, 1]]) : 0;
  const keyShoulder = id === 11 ? 1 - k1(f, [[1614, 0], [1620, 1]]) : 0;
  const nopeK = S([[1541, 0], [1544, 1], [1554, 1], [1558, 0]], [11]);
  const grin = Math.max(S([[150, 0], [156, 1], [186, 1]], [1]), S([[1008, 0], [1014, 1], [1140, 1]], [6]), S([[1286, 0], [1292, 1]], [8]), id === 9 ? 1 - wow : 0,
    S([[1440, 0], [1446, 1]], [10]), S([[1574, 0], [1580, 1], [1612, 1], [1620, 0]], [11]));
  return {
    sit, fold, shrug, tada, lookUp: id === 1 ? k1(w, [[2, 0], [8, 1], [22, 1], [30, 0]]) : 0, phone, shades: shadesAt(t), grin, palms, toss, greet, perform,
    beat: beatPh(f), wow, keyHold, keyShoulder, nope: nopeK, shakeAng: 0.1 * nopeK * Math.sin(((f - 1541) / 7) * Math.PI), cool: 1,
  };
};
/** HIS SHADES (cast): down (0..1: the shades slide DOWN his nose a little: 1003-1010, FULL ON "mad." 1010 (his cute eyes peek over the rim:
 *  "for real?"), held to 1030, pushed back up 1030-1038; a small peek again for the bear repellent 1390-1404), glint (envelope: a highlight
 *  glint sweeping across the lenses ON 29 (hook), 158, 1060, 1290, 1455, 1580) */
export const shadesAt = (t: number) => {
  const f = t * FPS;
  const down = Math.max(f >= 983 && f < 1140 ? k1(f, [[1003, 0], [1010, 1], [1030, 1], [1038, 0]]) : 0, f >= 1298 && f < 1425 ? 0.6 * k1(f, [[1388, 0], [1392, 1], [1402, 1], [1408, 0]]) : 0);
  return { down, glint: Math.max(...[29, 158, 1060, 1290, 1455, 1580].map((g) => (f >= g - 1 && f < g + 12 ? wob(f, g, 1, 4) : 0))) };
};
/** THE PHONE (cast: in his mitten at CHEST height; fx: the buzz lines): k (0..1 shown: pops into his hand 984-988, tucked away 1030-1036),
 *  glow (the screen glow: a heart-like notification icon, no app logo), buzz (envelope ON 984 + 996: a little shake + buzz arcs) */
export const phoneAt = (t: number) => { const f = t * FPS; return f >= 983 && f < 1140 ? { k: k1(f, [[984, 0], [988, 1], [1030, 1], [1036, 0]]), glow: k1(f, [[986, 0], [990, 1], [1028, 1], [1034, 0]]), buzz: Math.max(wob(f, 984, 1, 4), wob(f, 996, 0.7, 4)) } : { k: 0, glow: 0, buzz: 0 }; };
/** THE PAPER-PLANE TICKET (fx; a folded golden-cream paper plane with a little ticket stripe, NO text): shot 6: fold (0..1 pops into
 *  Pitbull's right mitten 1120-1126), thrown (0..1 the flight off screen-right 1136-1140); shot 7: u (0..1 along the den path: in through
 *  the window 1140, a loop-de-loop, landing in the writer's mittens at chest 1168), held (1 from 1168: the writer holds it at chest) */
export const ticketAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 6) return { fold: k1(f, [[1116, 0], [1121, 1]]), thrown: k1(f, [[1134, 0], [1139, 1]]), u: 0, held: 0 };
  if (id === 7) return { fold: 1, thrown: 1, u: k1(f, [[1140, 0], [1168, 1]]), held: f >= 1168 ? 1 : 0 };
  return { fold: 0, thrown: 0, u: 0, held: 0 };
};
/** the ticket's flight path in THE DEN (world, fx): in through the window, a loop, down to the writer's chest */
export const TICKET_PATH = (): V3[] => {
  const wv = denWindowPt(), h = headRestPt("writer", 7), cx = h[0] - 0.62, cy = h[1] + 0.36, cz = h[2] + 0.35, r = 0.27;
  return [[wv[0], wv[1], wv[2] + 0.2], [wv[0] + 0.25, wv[1] + 0.3, wv[2] + 0.9], [cx - 0.1, cy + r, cz - 0.1], [cx + r, cy, cz], [cx, cy - r, cz + 0.05], [cx - r, cy, cz], [cx, cy + r, cz],
    [cx + 0.38, cy + 0.05, cz + 0.1], [h[0], h[1] - 0.38, h[2] + 0.42]];
};
/** THE WRITER (cast; shots 3 + 7; seated behind the desk, hoodie): rest (mittens resting on the desk top beside the laptop: default),
 *  grin (0..1 the slow mischievous closed grin 537-552, held to 600), narrow (eyes narrowing, scheming 540-600), wiggle (brow wiggle phase
 *  575-600: cycSin), lean (leaning in to the laptop 575-600), lookWin (looking to the window 1142-1150), surprised (wide eyes, brows up
 *  1150-1176), catch (mittens up at chest to catch the ticket 1158-1168, holding it after), delighted (a happy closed grin + a little bounce
 *  1178-1214) */
export const writerAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 3) return { grin: k1(f, [[537, 0], [552, 1]]), narrow: k1(f, [[540, 0], [550, 1]]), wiggle: f >= 575 && f < 600 ? Math.sin(((f - 575) / 6) * Math.PI) : 0, lean: k1(f, [[572, 0], [582, 1], [600, 1], [607, 1]]), lookWin: 0, surprised: 0, catch: 0, delighted: 0 };
  if (id === 7) return { grin: 0, narrow: 0, wiggle: 0, lean: 0, lookWin: k1(f, [[1142, 0], [1148, 1], [1156, 1], [1162, 0]]), surprised: k1(f, [[1148, 0], [1152, 1], [1172, 1], [1180, 0]]), catch: k1(f, [[1158, 0], [1166, 1]]), delighted: k1(f, [[1176, 0], [1182, 1]]) };
  return { grin: 0, narrow: 0, wiggle: 0, lean: 0, lookWin: 0, surprised: 0, catch: 0, delighted: 0 };
};
/** THE LIGHTBULB (fx; shot 3; above the writer's head at bulbPt): k (0..1 pops in 541-544 with a springy overshoot, "ding" ON "sneaky" 544,
 *  held to 600, out 600-606), glow (0..1: off -> a warm glow ON 544, a soft pulse), rays (envelope ON 544: a ring of short ROUND sparkle dots:
 *  no hard rays) */
export const bulbAt = (t: number) => { const f = t * FPS; return f >= 487 && f < 607 ? { k: f < 600 ? Math.min(1.1, spring(f, 541, 0.7, 3)) : popOut(f, 600, 606), glow: k1(f, [[543, 0], [545, 1]]), rays: wob(f, 544, 1, 8) } : { k: 0, glow: 0, rays: 0 }; };

/** THE MAP (props): pinAt(i) = 0..1 the springy POP of store pin i (a fat TEARDROP map marker in brand-free BLUE with a tiny white store
 *  icon: never a stick / needle) at 261 + 2.5 i (shot 2) and up from the start of shots 4 + 5 */
export const pinAt = (i: number, t: number) => { const f = t * FPS, id = shotAt(f).id; return id === 2 ? Math.min(1.12, spring(f, 261 + 2.5 * i, 0.6, 3)) : id === 4 || id === 5 ? 1 : 0; };
/** THE COUNTERS (props: a round white badge above each pin with a red HEART icon + rolling digits; NEVER a thumb): k (0..1 the badge pops
 *  318-326 for every pin), roll (0..1 the digits rolling / the count's growth: 356-436 + shot 4; frozen small in shot 5) */
export const counterAt = (i: number, t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 2) return { k: Math.min(1.1, spring(f, 318 + 0.5 * i, 0.6, 3)), roll: k1(f, [[356, 0], [436, 0.6 + 0.4 * hash2(i, 3)]]) };
  if (id === 4 || id === 5) return { k: 1, roll: 0.6 + 0.4 * hash2(i, 3) };
  return { k: 0, roll: 0 };
};
/** THE KODIAK PIN (props; a bigger SNOWY-white pin with a red heart counter): slam (slamAt ON "Kodiak," 714), counter (the Kodiak count
 *  0..1: 0 until 814, ROCKETING 816-950 (heart blizzard), past every other store ON "off." 903), win (0..1 the trophy moment 943-950) */
export const kodiakPinAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 4) return { slam: slamAt(f, WF.kodiak), counter: 0, win: 0 };
  if (id === 5) return { slam: 1, counter: k1(f, [[816, 0], [880, 0.45], [903, 0.75], [950, 1]]), win: k1(f, [[943, 0], [950, 1]]) };
  return { slam: 0, counter: 0, win: 0 };
};
/** THE DOTTED PATH (props; shot 4): u (0..1 the dots revealed along PATH_LL 668-704, each dot a little HOP arc over the sea) */
export const pathAt = (t: number) => { const f = t * FPS; return { u: shotAt(f).id === 4 ? k1(f, [[668, 0], [704, 1]]) : shotAt(f).id === 5 ? 1 : 0 }; };
/** THE HEART BLIZZARD (fx; shot 5): k (0..1: 814-828 in, 1 to 934, out 934-948), rate (hearts per frame: 6 -> 24 frenzy by 903) */
export const blizzardAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 5 ? { k: k1(f, [[814, 0], [826, 1], [934, 1], [948, 0]]), rate: k1(f, [[814, 6], [903, 24], [934, 24]]) } : { k: 0, rate: 0 }; };
/** THE RACE (ov; shot 5): k (0..1 pops 860-866, held to 930, out 930-936), u (0..1 Kodiak's bar: last at 0 -> FIRST at 1; overtakes ON 903) */
export const raceAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 5 ? { k: labelFrom(f, 860, 866, 930, 6), u: k1(f, [[870, 0], [903, 1]]) } : { k: 0, u: 0 }; };
/** THE TROPHY (props; shot 5; a chunky round golden trophy cup, a star on it, no text) over the Kodiak pin: k (pops 943-950 springy),
 *  shine (envelope ON 957) */
export const trophyAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 5 ? { k: Math.min(1.12, spring(f, 943, 0.6, 3)), shine: wob(f, WF.won, 1, 8) } : { k: 0, shine: 0 }; };
/** THE PRIZE CARD (ov; shot 2): k (0..1 spins in 434-441, SETTLED ON "Pitbull." 446, held to 482, out 482-487), spin (0..1 its flip-in) */
export const prizeAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 2 ? { k: labelFrom(f, 434, WF.pitbull2, 482, 5), spin: 1 - k1(f, [[434, 0], [444, 1]]) } : { k: 0, spin: 0 }; };
/** CONFETTI (fx; round dots + little stars + hearts; never streamers / tubes): bursts ON 957 (shot 5), 1322 (shot 9), 1580 (shot 11) */
export const confettiAt = (t: number) => { const f = t * FPS; return { k: Math.max(...[WF.won, WF.coast, WF.mr].map((g) => (f >= g && f < g + 40 ? 1 - smooth((f - g - 20) / 20) : 0))), t0: [WF.won, WF.coast, WF.mr].reduce((a, g) => (f >= g ? g : a), -1) }; };

/** THE PLANE (props; shot 8): u (0..1 along the approach PLANE_FROM -> PLANE_TOUCH: 1214-1249, ON "landed" 1249 = touchdown), roll (0..1 the
 *  roll PLANE_TOUCH -> PLANE_STOP 1249-1278, decelerating), door (0..1 the door opens 1276-1284), puff (envelope ON 1249: the snow puff at
 *  the wheels: fx), props (the propeller spin: blurred discs) */
export const planeAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 8) return { u: 1, roll: 1, door: 1, puff: 0, props: 0 };
  return { u: clamp01((f - 1214) / (WF.landed - 1214)), roll: k1(f, [[WF.landed, 0], [1278, 1]]), door: k1(f, [[1276, 0], [1284, 1]]), puff: wob(f, WF.landed, 1, 8), props: 1 - k1(f, [[1270, 0], [1290, 0.7]]) };
};
/** THE STAGE (sets / lightfx; shot 9): pulse (0..1 the stage lights' pulse ON every beat: beatPh-locked), sweep (a slow loop-free pan of the
 *  coloured pools), crowd (0..1 the crowd's cheer: 1 through the show, 0.6 during the package) */
export const stageAt = (t: number) => { const f = t * FPS; return { pulse: 1 - smooth(beatPh(f) * 3), sweep: Math.sin(((f - 1298) / 90) * Math.PI), crowd: shotAt(f).id === 9 ? 1 - 0.4 * k1(f, [[1352, 0], [1370, 1]]) : 0 }; };
/** THE CROWD (cast; shot 9; generic navy jackets, no insignia): cheer (0..1 both open palms up at shoulder height), bounce (the beat bounce
 *  phase: beatPh), each person offset by its own hash */
export const crowdAt = (t: number) => { const f = t * FPS; return { cheer: stageAt(t).crowd, bounce: beatPh(f) }; };
/** THE CARE PACKAGE (props; shot 9: a cardboard box with a red ribbon bow, NO text): k (1 on the table from 1298), open (the flaps pop OPEN
 *  1368-1372, ON "package" 1372), can (0..1 the BEAR-REPELLENT CAN (a generic orange can with a paw-free bear-face icon, no brand) rises
 *  out 1384-1390, SETTLED ON "bear" 1390), bells (envelope ON 1392 + small re-jingles every 2 beats to 1420: little round golden bells on a
 *  ribbon) */
export const packageAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 9) return { k: 0, open: 0, can: 0, bells: 0 };
  return { k: 1, open: k1(f, [[1366, 0], [1372, 1]]), can: k1(f, [[1384, 0], [1389, 1.08], [1390, 1]]), bells: Math.max(wob(f, 1392, 1, 6), f > 1392 && f < 1420 ? 0.4 * (1 - smooth(cyc(f, 1) * 4)) : 0) };
};
/** THE BEAR (cast; shot 9; a cute round plush Kodiak bear mascot, no claws, sitting on the table beside the package): pop (0..1 pops up
 *  1374-1380), jingle (= packageAt.bells: a happy wiggle), wiggle (loop-free idle sway) */
export const bearAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 9 ? { pop: Math.min(1.1, spring(f, 1374, 0.6, 3)), jingle: packageAt(t).bells, wiggle: Math.sin(((f - 1374) / 22) * Math.PI) } : { pop: 0, jingle: 0, wiggle: 0 }; };
/** THE KEY (cast draws it; shots 10 + 11): holder ("mayor" 1425-1450, "pb" from 1450), pass (0..1 the hand-over 1445-1455: both lift it at
 *  chest from the mayor's mittens into Pitbull's), shing (envelope ON "key" 1455: a golden SHING sparkle sweep: fx), shoulder (= pbAt
 *  .keyShoulder: shot 11), gone (0..1 the loop sparkle-off 1614-1620: fx sparkle) */
export const keyAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { holder: (id === 10 && f < 1450 ? "mayor" : id === 10 || id === 11 ? "pb" : "none") as "mayor" | "pb" | "none", pass: id === 10 ? k1(f, [[1445, 0], [1455, 1]]) : 0,
    shing: id === 10 ? wob(f, WF.key, 1, 7) : 0, shoulder: pbAt(t).keyShoulder, gone: id === 11 ? k1(f, [[1614, 0], [1620, 1]]) : 0 };
};
/** THE MAYOR (cast; shot 10; a friendly generic cartoon mayor: a warm coat + a SASH (no text) + a little scarf): present (0..1 the key at
 *  chest in both mittens 1425-1445), give (= keyAt.pass), clap (0..1 clapping, palms at CHEST height 1462-1490), smile (proud: default) */
export const mayorAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 10 ? { present: 1 - k1(f, [[1450, 0], [1456, 1]]), give: keyAt(t).pass, clap: k1(f, [[1460, 0], [1464, 1], [1488, 1], [1494, 0]]), clapPh: cyc(f, 2) } : { present: 0, give: 0, clap: 0, clapPh: 0 }; };
/** THE GLOBE (props; shot 11): rise (0..1 rises out of the sea behind the store 1558-1576, fully up ON "Mr." 1580, sinks 1612-1632),
 *  spin (rad: a steady spin) */
export const globeAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 11 ? { rise: f < 1612 ? k1(f, [[1556, 0], [1574, 1.04], [1579, 1]]) : 1 - k1(f, [[1612, 0], [1632, 1]]), spin: (f - 1556) * 0.03 } : { rise: 0, spin: 0 }; };
/** THE STORE glow (sets; shot 11): 0..1 its windows + front band glow warm in the sunset (1499-1612, off 1612-1630) */
export const storeGlowAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 11 ? 1 - k1(f, [[1612, 0], [1630, 1]]) : 0; };
/** THE NOPE STAMP (ov; shot 11): k (slamAt ON "Nope." 1543: a big red rubber-stamp "NOPE." rotated -8 deg slamming ONTO the "EXILED?"
 *  label; out with it 1564-1569) */
export const stampAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 11 ? (f < 1564 ? slamAt(f, WF.nope) : exitK(f, 1564, 1569)) : 0; };

export type LabelKey = "went" | "summer" | "mostLikes" | "sneaky" | "kodiak" | "island" | "tens" | "wins" | "anywhere" | "along" | "july" | "show" | "bear" | "key" | "exiled" | "worldwide";
/** THE LABEL TEXTS (exact spelling; "\n" = a line break) */
export const LABEL_TEXT: Record<LabelKey, string> = {
  went: "HE WENT.", summer: "SUMMER 2012", mostLikes: "MOST LIKES\nWINS", sneaky: "SNEAKY IDEA", kodiak: "KODIAK,\nALASKA", island: "AN ISLAND!",
  tens: "TENS OF\nTHOUSANDS", wins: "KODIAK\nWINS!", anywhere: "ANYWHERE\nFOR MY FANS", along: "COME ALONG!", july: "JULY 30, 2012",
  show: "COAST GUARD\nSHOW", bear: "BEAR\nREPELLENT!", key: "KEY TO\nTHE CITY", exiled: "EXILED?", worldwide: "MR.\nWORLDWIDE",
};
/** THE LABEL WINDOWS [from (the camera has landed), key (SETTLED from key - 1), hold] (labelFrom; out over 5 frames after hold) */
export const LABEL_WIN: Record<LabelKey, [number, number, number]> = {
  went: [150, WF.went, 180], summer: [203, WF[2012], 250], mostLikes: [407, WF.likes, 430], sneaky: [550, WF.idea, 598], kodiak: [706, WF.kodiak, 768],
  island: [784, WF.island, 808], tens: [822, WF.thousands, 856], wins: [948, WF.won, 978], anywhere: [1056, WF.anywhere, 1116], along: [1169, WF.along, 1208],
  july: [1216, WF.july, 1262], show: [1314, WF.coast, 1350], bear: [1383, WF.bear, 1420], key: [1449, WF.key, 1494], exiled: [1499, 1505, 1564],
  worldwide: [1574, WF.mr, 1612],
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): each label's scale 0..1 (labelFrom over LABEL_WIN; 0 outside its own shot) */
export const labelsAt = (t: number): Record<LabelKey, number> => {
  const f = t * FPS, o = {} as Record<LabelKey, number>;
  for (const k of Object.keys(LABEL_WIN) as LabelKey[]) { const [a, key, hold] = LABEL_WIN[k]; o[k] = shotAt(a).id === shotAt(f).id ? labelFrom(f, a, key, hold) : 0; }
  return o;
};

// ---------------- palettes ----------------
/** cute-eye kit colours (cast_dm_eye / fx_port) */
export const EYE_PAL = { iris: "#6a4a2a", rim: "#2a1a10", fleck: "#c8a060", pupil: "#140c12", sclera: "#fffaf2" };
/** the shared limb + head kits' colour names (cast_rl_* / cast_tn_* read these) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726", sock: "#f8f4ec", sockStripe: "#2a3a5a",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#e8b83a", brassDk: "#9a7a2a", room: "#f08a8a", roomDk: "#b84a5a",
  rib: "#fff0e0", follow: "#ff4a6a", followText: "#ffffff",
};
export const TN_PAL = {
  nose: "#c87a5a", noseDk: "#8a4a3a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#e8b83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
/** "Pitbull"'s colours. PITBULL (skin / skinDk / skinHi, suit / suitDk / suitHi, shirt / shirtDk, tie / tieDk, shades / shadesHi / shadesRim,
 *  shoe), THE WRITER (hoodie / hoodieDk / hoodieStr (drawstrings: short, fat, at the collar only), wSkin / wSkinDk, wHair / wHairDk, jeans),
 *  THE MAYOR (coat / coatDk, sash / sashDk, scarf, mSkin, mHair), THE CROWD (navy / navyDk, beanie hats crowdHatA..C, skin tones skinA..D),
 *  THE BEAR (bear / bearDk / bearMuzzle / bearNose), THE KEY (gold / goldDk / goldHi), THE SUITCASE (case / caseDk / caseBand), THE CURSOR
 *  (cursor / cursorDk), THE PHONE (phone / phoneGlow), THE TICKET (ticket / ticketStripe), THE LIGHTBULB (bulbGlass / bulbGlow / bulbBase).
 *  THE ISLE + THE TOWN (snow / snowShade / snowHi, ice / iceDk, sea / seaDk / seaHi, store / storeDk / storeBand / storeGlass / storeGlow,
 *  rock, mountain / mountainSnow, house colours houseA..D, iceSky / sunsetSky). THE MAP (mapSea / mapSeaDk / mapLand / mapLandDk / mapCanada /
 *  mapAlaska / mapCoast, pin / pinDk / pinKodiak, counter / counterInk / heart, path, trophy / trophyDk). THE DEN (denWall / denWallDk /
 *  denFloor, desk / deskDk, laptop / laptopDk, window / windowSun, plant), MIAMI (miaFloor, parapet / parapetGlass, palm / palmDk / trunk,
 *  ocean / oceanHi, skyline / skylineDk), KODIAK (runway / runwayLine, plane / planeStripe / planeWin), THE HANGAR (hangarWall / hangarDk,
 *  stage / stageDk / stageSkirt, light colours stageA / stageB / stageC, box / boxDk / ribbon, can / canDk, bell). OVERLAYS (labelBg /
 *  labelInk / labelRim; one tag colour per label: tagWent, tagSummer, tagLikes, tagSneaky, tagKodiak, tagIsland, tagTens, tagWins, tagAnywhere,
 *  tagAlong, tagJuly, tagShow, tagBear, tagKey, tagExiled, tagWorld; the prize card prize / prizeDk / prizeInk; the race raceBg / raceBar /
 *  raceKodiak; the stamp stampRed). */
export const PB_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#1c1424", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a8a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#e8b83a", brassDk: "#9a7a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#2a1c3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fff6e0", poofShade: "#e8d8f0",
  eyeWhite: "#ffffff", eyeInk: "#1c1424", pupil: "#2a1a20", shine: "#ffffff",
  // PITBULL
  skin: "#dcaa80", skinDk: "#b27e5a", skinHi: "#f2c8a0", suit: "#2c3142", suitDk: "#1a1e2c", suitHi: "#4a5168", shirt: "#ffffff", shirtDk: "#d8dcea",
  tie: "#1e2230", tieDk: "#10121a", shades: "#14161e", shadesHi: "#6a8ac8", shadesRim: "#0a0b10", shoe: "#16161c",
  // THE WRITER / THE MAYOR / THE CROWD / THE BEAR
  hoodie: "#3ab0a0", hoodieDk: "#22786c", hoodieStr: "#f4f0e4", wSkin: "#f0c09a", wSkinDk: "#c8906c", wHair: "#5a3a24", wHairDk: "#3a2414", jeans: "#3a5a8a",
  coat: "#8a2a3a", coatDk: "#5a1a26", sash: "#ffd23a", sashDk: "#c89a1a", scarf: "#3a8a5a", mSkin: "#f2c8a4", mHair: "#d8d4d0",
  navy: "#1e2e5a", navyDk: "#121c3a", crowdHatA: "#e84a3a", crowdHatB: "#ffd23a", crowdHatC: "#3ab0e8", skinA: "#f2c8a4", skinB: "#c88a62", skinC: "#8a5a3a", skinD: "#e8b090",
  bear: "#9a6a44", bearDk: "#6a4426", bearMuzzle: "#e8c8a0", bearNose: "#2a1a14",
  // HELD + FX THINGS
  gold: "#ffc83a", goldDk: "#c88a14", goldHi: "#fff2a8", case: "#e8503a", caseDk: "#a8302a", caseBand: "#ffd23a", cursor: "#ffffff", cursorDk: "#c8d0e0",
  phone: "#22242e", phoneGlow: "#8ae0ff", ticket: "#fff0c8", ticketStripe: "#e8503a", bulbGlass: "#fff8c8", bulbGlow: "#ffe27a", bulbBase: "#9aa0b0",
  // THE ISLE + THE TOWN + KODIAK
  snow: "#f4f8ff", snowShade: "#b8c8ea", snowHi: "#ffffff", ice: "#cfe8f4", iceDk: "#8ab8d8", sea: "#2a6a9a", seaDk: "#1a4a74", seaHi: "#8ac8e8", rock: "#5a6070",
  mountain: "#7a88a8", mountainSnow: "#f0f4ff", store: "#2a6ad0", storeDk: "#1a4a9a", storeBand: "#ffffff", storeGlass: "#a8d8f0", storeGlow: "#ffd890",
  houseA: "#c84a3a", houseB: "#3a7ab0", houseC: "#e8b84a", houseD: "#5a9a6a", iceSky: "#9ac8f0", sunsetSky: "#ff9a5a",
  runway: "#4a4e5a", runwayLine: "#ffffff", plane: "#f4f6fa", planeStripe: "#2a6ad0", planeWin: "#3a4a6a",
  // THE MAP
  mapSea: "#2a8ad0", mapSeaDk: "#1a5a9a", mapLand: "#8ad06a", mapLandDk: "#5aa04a", mapCanada: "#d8dcc8", mapAlaska: "#e8f0f4", mapCoast: "#1c1424",
  pin: "#2a6ad0", pinDk: "#1a4a9a", pinKodiak: "#ffffff", counter: "#ffffff", counterInk: "#1c1424", heart: "#ff3a5a", path: "#ffffff", trophy: "#ffc83a", trophyDk: "#c88a14",
  // THE DEN + MIAMI + THE HANGAR
  denWall: "#f4d8b0", denWallDk: "#d8b088", denFloor: "#a8744a", desk: "#c8945a", deskDk: "#8a5a3a", laptop: "#c8ccd8", laptopDk: "#8a90a0", window: "#ffffff",
  windowSun: "#ffe8a8", plant: "#4aa85a", miaFloor: "#f0dcc0", parapet: "#ffffff", parapetGlass: "#a8e0f0", palm: "#3ab05a", palmDk: "#2a7a3a", trunk: "#a8784a",
  ocean: "#1ab0d0", oceanHi: "#a8f0ff", skyline: "#f0b890", skylineDk: "#c88a6a", hangarWall: "#8a94a8", hangarDk: "#5a6274", stage: "#3a3044", stageDk: "#221a2a",
  stageSkirt: "#c8303a", stageA: "#ff4a8a", stageB: "#ffc83a", stageC: "#3ac8ff", box: "#c8945a", boxDk: "#8a5a3a", ribbon: "#e8303a", can: "#ff7a2a", canDk: "#c84a14", bell: "#ffd23a",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#1c1424", labelRim: "#ffd23a",
  tagWent: "#ffd23a", tagSummer: "#ff8a3a", tagLikes: "#ff3a5a", tagSneaky: "#ffd23a", tagKodiak: "#ffffff", tagIsland: "#3ac8ff", tagTens: "#ff3a5a",
  tagWins: "#ffc83a", tagAnywhere: "#ffffff", tagAlong: "#ffd23a", tagJuly: "#ffffff", tagShow: "#3ac8ff", tagBear: "#ff7a2a", tagKey: "#ffc83a",
  tagExiled: "#ffffff", tagWorld: "#ffd23a",
  prize: "#ffc83a", prizeDk: "#c88a14", prizeInk: "#1c1424", raceBg: "#ffffff", raceBar: "#2a6ad0", raceKodiak: "#ff3a5a",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = PB_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
const I = (x: number, y: number, z: number) => Pl("isle", x, y, z);
const M = (x: number, y: number, z: number) => Pl("map", x, y, z);
const D = (x: number, y: number, z: number) => Pl("den", x, y, z);
const Mi = (x: number, y: number, z: number) => Pl("miami", x, y, z);
const Kd = (x: number, y: number, z: number) => Pl("kodiak", x, y, z);
const Hg = (x: number, y: number, z: number) => Pl("hangar", x, y, z);
const Tw = (x: number, y: number, z: number) => Pl("town", x, y, z);
const KX = (MAP_K * (KODIAK_LL[0] - MAP_LON0)), KZ = -(MAP_K * (KODIAK_LL[1] - MAP_LAT0));
// C1hook (0, THE LOOP 1640-1646): Pitbull on his suitcase (face below HOOK_CLEAR_Y), the store behind, the sea + the low sun screen-left;
// C1push (56): the push-in lands; C1wide (96): the crane up + back: the TINY island, the lone store, the vast icy sea; C1went (146): Pitbull
// standing, palms spread, "HE WENT." room above
const C1hook = (f: number) => K(f, I(2.0, 1.45, 3.7), I(-1.4, 1.12, -4), 46);
const C1push = (f: number) => K(f, I(1.1, 1.38, 3.2), I(-1.25, 1.0, -4), 46);
const C1wide = (f: number) => K(f, I(30, 27, 72), I(0, 16.5, -6), 58);
const C1went = (f: number) => K(f, I(1.9, 1.5, 4.4), I(-1.0, 1.3, -3), 46);
// C2in (186) descending over THE MAP -> C2map (206): the mainland pins + counters (looking north), room up top for the labels + prize card
const C2in = (f: number) => K(f, M(4, 96, 58), M(-1.5, 0, -1), 44);
const C2map = (f: number, d = 0) => K(f, M(1.2, 57 - d * 0.006, 26 - d * 0.003), M(0.3, 0, -0.9), 44);
// C3a (487) -> C3den (505): the writer at his laptop, the window screen-left, room above his head for the bulb + "SNEAKY IDEA"
const C3a = (f: number) => K(f, D(0.35, 1.5, 2.7), D(0, 1.2, -1.5), 46);
const C3den = (f: number) => K(f, D(0.15, 1.45, 1.75), D(0, 1.32, -1.5), 48);
// C4us (607): the mainland pins close, looking NORTH-WEST (toward Kodiak: up the frame) -> C4far (690): WAAAY out: the mainland low, Canada,
// Alaska + tiny Kodiak far up the frame, the dotted path -> C4isle (784): the tiny Kodiak island + its pin, sea all round
const C4us = (f: number) => K(f, M(9, 9, 9), M(-3, 0, -1.5), 44);
const C4far = (f: number) => K(f, M(-11, 30, 9.5), M(-24.6, 0, -7.4), 50);
const C4isle = (f: number) => K(f, M(KX + 2.2, 4.6, KZ + 6.2), M(KX - 0.15, 1.75, KZ), 44);
// C5storm (814): Kodiak's pin + counter under the heart blizzard -> C5win (942): closer for the trophy, room up top for "KODIAK WINS!"
const C5storm = (f: number) => K(f, M(KX + 4, 3.4, KZ + 6.2), M(KX, 1.2, KZ), 46);
const C5win = (f: number) => K(f, M(KX + 2.6, 2.6, KZ + 4.6), M(KX, 2.35, KZ), 46);
// C6news (983): Pitbull's head + shoulders + the phone at his chest (the shades!) -> C6wide (1056): the balcony, palms, the ocean, his
// spread palms + "ANYWHERE FOR MY FANS" room up top
const C6news = (f: number) => K(f, Mi(0.12, 1.58, 1.35), Mi(0, 1.5, -1.5), 46);
const C6wide = (f: number) => K(f, Mi(0.5, 1.55, 3.9), Mi(0, 1.35, -2), 48);
// C7den (1140): wider: the window screen-left (the ticket flies in) + the writer
const C7den = (f: number) => K(f, D(-0.3, 1.5, 1.75), D(-0.42, 1.42, -1.5), 50);
// C8wide (1214): the snowy runway, mountains + the sea, the plane descending from screen-right -> C8door (1282): the stopped plane's door +
// Pitbull greeting
const C8wide = (f: number) => K(f, Kd(22, 1.8, 6), Kd(20, 5.6, -30), 55);
const C8door = (f: number) => K(f, Kd(-6.0, 0.9, -22.2), Kd(-6.9, 2.0, -28.6), 50);
// C9show (1298): the stage + Pitbull performing + the crowd's palms in the foreground -> C9pkg (1370): the table: the package, the bear,
// Pitbull beside it
const C9show = (f: number) => K(f, Hg(-0.1, 2.9, 3.5), Hg(-0.2, 1.75, -7), 34);
const C9pkg = (f: number) => K(f, Hg(0.85, 2.7, -2.85), Hg(0.85, 1.7, -7), 52);
// C10 (1425): the mayor + Pitbull + the key between them, the store + snowy mountains behind, room up top for "KEY TO THE CITY"
const C10 = (f: number) => K(f, Tw(2.8, 1.65, 4.6), Tw(-1.8, 1.25, -3.5), 56);
// C11pay (1499): the sunset island: Pitbull on his suitcase with the key, the glowing store, the globe rising behind, room up top
const C11pay = (f: number) => K(f, I(4.2, 0.95, 0.9), I(-4, 1.75, -0.4), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1push(56), C1push(86), C1wide(110), C1wide(124), C1went(146), C1went(186)],
  2: [C2in(186), C2map(206), C2map(487, 281)],
  3: [C3a(487), C3den(505), C3den(607)],
  4: [C4us(607), C4us(650), C4far(690), C4far(768), C4isle(784), C4isle(814)],
  5: [C4isle(814), C4isle(928), C5win(942), C5win(983)], // the camera continues THROUGH the cut 814 (no jump): the pin swells into the storm
  6: [C6news(983), C6news(1038), C6wide(1056), C6wide(1140)],
  7: [C7den(1140), C7den(1214)],
  8: [C8wide(1214), C8wide(1252), C8door(1282), C8door(1298)],
  9: [C9show(1298), C9show(1350), C9pkg(1368), C9pkg(1425)], // an eased glide up over the crowd's heads to the table
  10: [C10(1425), C10(1499)],
  11: [C11pay(1499), C11pay(1612), C1hook(1640), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the Kodiak slam 714, the trophy 957, the stamp 1543). Never at the loop. */
const KICKS: [number, number][] = [[714, 0.0003], [957, 0.00025], [1543, 0.0003]];

const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk2.f) return { pos: Bk2.pos, look: Bk2.look, fov: Bk2.fov, roll: Bk2.roll ?? 0 };
  const Tn = Bk2.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk2.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk2.pos, Bk2.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk2.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk2.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk2.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const camPathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[i + 1], Tn = Bk2.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk2) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
/** the story camera WITHOUT the kicks */
export const camBase = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  return Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
};
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll)) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 10) {
      const s = a * Math.sin(Math.PI * d * 0.9) * Math.exp(-d / 3);
      const dist = Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]);
      c.look = [c.look[0] + s * dist * 0.25, c.look[1] + s * dist * 0.5, c.look[2]];
      c.roll += s * 0.4;
    }
  }
  return c;
};
// mild lens blur only: [frame, cInf], linearly blended between keys; equal at THE LOOP's ends (1646 == 0); the MAP shots get a touch more
// (a miniature / tilt-shift feel), steps only on the cuts.
const DOFK: [number, number][] = [
  [0, 0.035], [185, 0.035], [186, 0.05], [486, 0.05], [487, 0.035], [606, 0.035], [607, 0.05], [982, 0.05], [983, 0.035], [1645, 0.035], [TOTAL, 0.035],
];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
