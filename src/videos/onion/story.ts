// "Tiny Bomb" (why onions make you cry): Bean Stories short #20, timed to ~/onion-short/voice/words.json (97 words,
// voice "Liam", last word ends 33.40 s, voice.wav 33.62 s = 1009 frames). TOTAL 1044 frames = voice + ~1.2 s (the
// white-flag button).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Onions make you cry because every onion is a tiny
// chemical bomb"), climbs to ONE twist: the onion isn't attacking you, it's DEFENDING itself from animals that try to eat
// it ... so to the onion, YOU are the monster. 2 CAMERA very few cuts: travel, LAND, then the key word is said while
// still; continuous moves + portal transitions. 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES when the
// story turns. 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: ONE hard cut (shot 3, "boom.", cut 418,
// face fully on 421, "boom" 422).
// Facts (SCRIPT.md): an onion cell keeps the enzyme ALLIINASE (in the vacuole) apart from SULFUR compounds (sulfoxides,
// in the cytoplasm). Cutting ruptures the cells, the two mix, and (via lachrymatory-factor synthase) they make a volatile
// "tear gas" (syn-propanethial-S-oxide) that reaches the eye, activates corneal nerves, and triggers reflex tears to flush
// it. The system is a chemical defence against animals / pests that bite the bulb. (Avoid "sulfuric acid in your eye".)
// Watermark + captions on (Onion.tsx). World units metres. PLACES (each its own world offset):
//   KITCHEN (0,0,0)    a cosy KITCHEN at GOLDEN HOUR (shots 1, 3, 6). Floor y 0. A wooden COUNTER (island) across the
//                    room: x -1.3..+1.3, z -0.32..+0.32, top y 0.9. BEAN stands BEHIND it (soles (0,0,-0.62), card yaw
//                    FIXED 0, facing +z: the cameras stand in FRONT, z 0.45..3.5, looking -z = THE CAMERA SPACE, keep it
//                    empty; the room's front is an open cutaway). On the counter: the CUTTING BOARD (top centre
//                    BOARD_L (0,0.915,0.06), 0.44 x 0.30), the hero ONION on it (bulb centre ONION_L (0.02,0.99,0.08), r
//                    ~0.075), a wicker BASKET of little onions at (0.62,0.9,-0.02) (they SCREAM in shot 6). Back wall
//                    (front face z -1.5) with the WINDOW behind BEAN, left of him (centre (-1.0,1.55,-1.5), 1.0 x 0.9):
//                    the low sun comes through it from BEHIND-LEFT (camera-relative az ~-25, a backlight): long shadows
//                    run TOWARD the camera across the board. Pendant LAMP over the counter at LAMP_L (0.1,2.15,-0.1).
//                    BEAN's RIGHT eye (screen left) at BEAN_EYE_L (-0.075,1.36,-0.59): the portal 2 face (fx's IRIS card).
//   ONION  (1000,0,0) INSIDE THE ONION: ONE CELL drawn as a cutaway two-room APARTMENT / BUNKER (open front, a cut face at
//                    z +1.0; the cameras stand in front of it, z 1.4..6.5). Floor y 0, x -2.4..+2.4, back wall front face
//                    z -1.2, ceiling y 2.4 (the roof above: the onion's translucent layered "sky", neighbour cells). A
//                    THICK DIVIDING WALL x -0.25..+0.25 splits it: the LEFT room is the ENZYME's (ENZ_HOME (-1.05,0,-0.2)),
//                    the RIGHT room is the SULFUR guy's (SUL_HOME (1.05,0,-0.2)). On the wall's front (cut) face: the round
//                    "DO NOT MIX" hazard PLAQUE at PLAQUE_L (0,1.5,1.02), PLAQUE_D across: the portal 0 landing. On the
//                    roof: the ONION STATUS board ("WHOLE" -> "CUT!"). On "cut" a GIANT KNIFE BLADE (plane x = 0) drops
//                    through the roof, the dividing wall breaks, the two crash together at MIX_L (0,0,0.15).
//   EYE    (2000,0,0) INSIDE BEAN's EYE: the EYE CONTROL ROOM (shot 4), like a submarine bridge / mission control. Floor y
//                    0, x -2.2..+2.2, ceiling y 2.7; the FRONT wall (front face z -2.0) holds the big round WINDOW (the
//                    cornea, centre WINDOW_L (0,1.5,-2.0), WINDOW_D across, facing +z): it shows the blurry kitchen
//                    outside + the GAS cloud pressing on the glass; it is the portal 2 landing and the portal 3 out face.
//                    Under it the SENSOR DESK with the three NERVE guys (soles (-0.6,0,-1.45) (0,0,-1.5) (0.6,0,-1.45)).
//                    Left wall: the TEAR DUCT valve wheel; right: the PANIC console; ceiling: SPRINKLERS; walls: ALARM
//                    BELLS. The room floods with tears (props floodY). The cameras stand at z -0.8..3.0 looking -z.
//   FIELD  (3000,0,0) a vegetable garden at NIGHT under a full moon (THE TURN). Path / lawn y 0. A RAISED WOODEN BED
//                    x -1.6..+1.6, z -0.6..+0.7, soil top y 0.6, its FRONT board cut away (the soil CUT FACE at z +0.7 shows
//                    the onions growing underground: bulb centres y ~0.36, the hero onion card at HERO_L (0,0.36,0.72), just in front of the cut face, green
//                    sprouts above the soil). A round PUDDLE on the path in front at PUDDLE_L (-0.7,0.005,1.4) reflects
//                    the moon: the portal 3 landing (round water window -> round water puddle). The MOON at MOON_L
//                    (0.6,4.6,-16) r 1.1 (sets). The RABBIT hops in from the left (cast). Cameras at z 0.9..4, y 0.2..1.6.
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1044;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const KITCHEN: V3 = [0, 0, 0];
export const ONION: V3 = [1000, 0, 0];
export const EYE: V3 = [2000, 0, 0];
export const FIELD: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  wary: 2,                           // 2-37 BEAN, knife raised over the onion, squints at it suspiciously ("Onions make you cry")
  tick: fr(W.tiny),                  // 63: the onion starts to TICK (a faint tick-tock; it sweats one bead)
  bomb: fr(W.bomb),                  // 85: its sprout curls into a FIZZING FUSE + a "BOMB" tag swings on it (sparks)
  lens: 92,                          // 92: a round MAGNIFIER LENS swings in front of the onion (glass ding): portal 0 starts
  land: 134,                         // 134 landed on the "DO NOT MIX" plaque inside one onion cell ("two" 136)
  rooms: fr(W.separate),             // 170: the two rooms + nameplates "ENZYME" / "SULFUR" (separate rooms)
  whole: fr(W.whole),                // 246: the roof STATUS board glows "WHOLE" (a smug green tick)
  never: fr(W.never),                // 267: both press a glass / an ear to the wall from each side: they knock (knock knock 275)
  cut: fr(W.cut),                    // 325: a GIANT KNIFE BLADE slams down through the roof (shadow passes 312-322)
  walls: fr(W.walls),                // 346: the dividing wall CRACKS and breaks (crumble 346-367)
  mix: fr(W.mix),                    // 396: the two crash together + SWIRL (they run at each other 374-394)
  peak: fr(W.boom) - 4,              // 418: HARD CUT to BEAN's MEME face in the kitchen + the onion's MUSHROOM CLOUD
  peakFace: fr(W.boom) - 1,          // 421: the meme face fully on (THE PEAK FRAME); "boom" 422
  gas: fr(W.gas),                    // 474: the GAS cloud character (a sneaky little cloud) rises off the onion halves
  up: fr(W.up),                      // 511: it floats up past BEAN's nose
  poke: fr(W.eyes),                  // 525: it pokes BEAN in the eyes (his eyes squeeze + water): portal 2 starts 526
  sting: fr(W.nerves),               // 550: inside the eye: the gas seeps through the window and STINGS the nerve guys (ZAP)
  alarm: fr(W.nerves) + 6,           // 556-600 ALARM BELLS ring
  panic: fr(W.panic),                // 602: PANIC: the big red button gets smashed, red beacons spin, everyone runs in circles
  flood: fr(W.flood),                // 629: the TEAR DUCT valve is spun, sprinklers + firehoses blast tears
  tears: fr(W.tears),                // 655: the room floods (rubber rings, a snorkel)
  wash: fr(W.wash),                  // 668: the hoses wash the gas cloud OUT through the window (it shakes its fist)
  portal3: 670,                      // 670-712 push INTO the round window (now full of tear water) -> (dissolve 696-712) -> the moon in a round PUDDLE, landed before "now" (719)
  turn: fr(W.now),                   // 719: THE TURN: moonlit night garden ("weird part" 728-747)
  innocent: fr(W.attacking),         // 786: the hero onion, underground, hands up: "who, ME?" (innocent)
  defend: fr(W.defending),           // 823: it pulls on a tiny helmet + a "KEEP OUT" shield (defensive)
  rabbit: fr(W.animals),             // 853: a cute RABBIT hops in, sniffs, digs
  chomp: fr(W.eat),                  // 875: CHOMP on the onion -> a little gas POOF (880)
  flee: fr(W.it3) + 4,               // 884: the rabbit's eyes gush, it runs off bawling
  pov: 897,                          // 897-913 (dissolve) push into the hero onion's face -> its EYELIDS open: the onion's POV
  loom: fr(W.which),                 // 907: BEAN looms over us, knife raised, lit from below (horror)
  scream: fr(W.onion4),              // 941: the little onions in the basket SCREAM
  monster: fr(W.monster),            // 986: "monster": the under-light swells, a thunder flicker in the window, the knife glints
  lights: 1004,                      // 1004-1016 the horror light snaps back to warm sunset (someone flicked the switch)
  flag: 1018,                        // 1018-1030 the onion on the board slowly raises a tiny WHITE FLAG on a toothpick
  sniff: 1007,                       // 1007 (qa2: on the audio's tissue pluck + nose-blow, was 1032) BEAN, still sobbing, sets the knife down and honks into a tissue at his eye; hold to the end
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the PEAK punch (one decaying flash, no strobe)

export type Look = "kitchen" | "cell" | "cut" | "mix" | "peak" | "gas" | "eye" | "panic" | "flood" | "night" | "monster" | "button";
export type Place = "kitchen" | "onion" | "eye" | "field";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 118, look: "kitchen", place: "kitchen", light: "golden" }, // HOOK (golden-hour kitchen): "Onions make you cry" (0-27) BEAN, knife raised, eyes the onion with deep suspicion; "because every onion is a tiny chemical bomb" (29-99) push in: the onion TICKS (63), its sprout becomes a fizzing FUSE + a "BOMB" tag on "bomb" (85); a magnifier LENS swings in (92) and we DIVE into it
  { id: 2, a: 118, b: 418, look: "cell", place: "onion", light: "golden" },    // INSIDE THE ONION (one cell = a two-room bunker): land on the "DO NOT MIX" plaque "Inside, two" (118-140); pull back: "ingredients are kept in separate rooms" (142-195) ENZYME (left) + SULFUR (right); "As long as the onion is whole" (214-258) rise: the roof STATUS board "WHOLE"; "they never meet" (261-286) both press to the wall, knock, sigh; "But when you cut it" (312-337) a shadow, the GIANT BLADE slams through the roof (LOOK cell -> cut); "the walls break" (341-367) the wall crumbles; "the ingredients mix" (374-410) they crash together + swirl (LOOK cut -> mix)
  { id: 3, a: 418, b: 541, look: "peak", place: "kitchen", light: "day" },     // THE PEAK (ONE HARD CUT, the kitchen): "boom." (422) BEAN's MEME face, a MUSHROOM CLOUD off the cut onion, hair blown back; then (LOOK peak -> gas) "They make a gas" (459-483) a sneaky gas cloud rises off the halves; "that floats straight up into your eyes" (484-532) it tiptoes up his face and pokes him in the eyes (525); PORTAL 2: push into his eye
  { id: 4, a: 541, b: 704, look: "eye", place: "eye", light: "golden" },       // INSIDE THE EYE (the control room): "and stings the nerves" (533-565) the gas seeps through the window, ZAPS the nerve guys, alarm bells; "So your eyes panic" (584-616) red beacons, the PANIC button (LOOK eye -> panic); "and flood themselves with tears" (623-663) the TEAR DUCT valve, sprinklers, firehoses (LOOK panic -> flood); "to wash it out" (664-689) the gas is hosed out of the window; PORTAL 3: push into the water-filled window
  { id: 5, a: 704, b: 905, look: "night", place: "field", light: "golden" },   // THE TWIST (THE LIGHT TURNS: a moonlit garden): out of the moon's reflection in a PUDDLE: "Now the weird part" (719-747), tilt up to the garden; "The onion isn't attacking you" (766-808) the hero onion underground, hands up, innocent; "It's defending itself" (816-846) tiny helmet + shield; "from animals trying to eat it" (847-888) a RABBIT digs in, CHOMP (875), POOF, it runs away bawling; push into the onion's face
  { id: 6, a: 905, b: 1044, look: "monster", place: "kitchen", light: "golden" }, // THE MONSTER + BUTTON (the kitchen at night, the onion's POV): its eyelids open: "Which means, to the onion..." (907-956) BEAN towers over us, knife raised, lit from below like a horror movie, the basket onions scream; "you're the monster." (975-1002) still; then the lights snap back (LOOK monster -> button 1004-1016), the camera rises: BEAN is SOBBING, the onion raises a tiny white flag (1018), he dabs his eyes with a tissue (1032); hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 14, 4: 8, 5: 16, 6: 6 }; // (qa2) 6: 16 -> 6: the garden->kitchen dissolve now sits wholly under the onion's SHUT lids (902-907): no ghost of the kitchen over its face
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["cell", "cut", 312, 328, "onion"],         // "But when you cut it": the blade's shadow falls, a tense red alarm cast
  ["cut", "mix", 384, 400, "onion"],          // the ingredients mix: a hot chemical glow (acid green + magenta)
  ["peak", "gas", 436, 462, "kitchen"],       // after the boom: the golden kitchen goes hazy + sickly green-yellow (the gas)
  ["eye", "panic", 590, 604, "eye"],          // "panic": red alarm beacons
  ["panic", "flood", 624, 642, "eye"],        // "flood": cool aqua water light, caustics
  ["monster", "button", 1004, 1008, "kitchen"], // the lights SNAP back on (qa2: 4 frames on the switch CLICK, was 12): warm sunset kitchen (the deadpan button)
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;

// ---------------- story state (pure functions of id, t) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
/** shot 1 hook: knife (0..1 BEAN's knife raised high, slowly lowering toward the onion over the line), wary (his
 *  suspicious squint: one feeling for the line), tick (0..1 the onion starts ticking: a 2 Hz wobble amplitude), fuse
 *  (0..1 its sprout curls into a fuse + lights on "bomb"), tag (0..1 the "BOMB" tag swings down on the fuse), gulp (BEAN
 *  freezes, a single sweat drop, as the fuse lights), lens (0..1 the round magnifier lens swings in: the portal 0 out face) */
export const hookAt = (id: number, t: number) => (id === 1 ? {
  knife: 1 - 0.35 * ramp(t, T(30), T(80)), wary: ramp(t, T(BEAT.wary), 0.25), tick: ramp(t, W.tiny - 0.05, 0.3),
  fuse: ramp(t, W.bomb - 0.08, 0.18), tag: ramp(t, W.bomb + 0.02, 0.25), gulp: ramp(t, W.bomb + 0.15, 0.2),
  lens: ramp(t, T(BEAT.lens) - 0.1, 0.25),
} : { knife: 0, wary: 0, tick: 0, fuse: 0, tag: 0, gulp: 0, lens: 0 });
/** shot 2 inside the onion cell: plates (0..1 the "ENZYME" / "SULFUR" nameplates light up on "separate rooms"), whole
 *  (0..1 the roof STATUS board glows "WHOLE"), yearn (0..1 both lean on the wall from each side, longing), knock (a 0..1
 *  pulse train: knock-knock on "meet"), shadow (0..1 the blade's shadow sweeps over the roof), blade (0..1 the giant blade
 *  drops from the sky through the roof to the floor: interior bladeY), crack (0..1 the dividing wall cracks + breaks),
 *  run (0..1 they run at each other through the gap), mix (0..1 they crash together + swirl into one: chemistry) */
export const cellAt = (id: number, t: number) => (id === 2 ? {
  plates: ramp(t, W.separate - 0.1, 0.3), whole: ramp(t, W.whole - 0.15, 0.3) * (1 - ramp(t, W.cut, 0.15)),
  yearn: ramp(t, W.they - 0.1, 0.3) * (1 - ramp(t, W.but - 0.1, 0.3)),
  knock: t > W.meet - 0.05 && t < W.meet + 0.5 ? (Math.floor((t - W.meet + 0.05) * 8) % 2 === 0 ? 1 : 0) : 0,
  shadow: ramp(t, W.but - 0.05, W.cut - W.but), blade: ramp(t, W.cut - 0.08, 0.12), crack: ramp(t, W.walls - 0.05, W.break + 0.35 - W.walls),
  run: ramp(t, W.the3 - 0.05, W.mix - W.the3), mix: ramp(t, W.mix - 0.05, 0.35),
} : { plates: 0, whole: 0, yearn: 0, knock: 0, shadow: 0, blade: 0, crack: 0, run: 0, mix: 0 });
/** shot 3 PEAK + gas: pop (0..1 the meme face on: instant), buzz (a 0..1 sawtooth at 15 Hz for the two-drawing jitter),
 *  settle (the meme eases into a stunned blink), cloud (0..1 the onion's MUSHROOM CLOUD rises + fades), gas (0..1 the
 *  gas character's climb from the onion halves to BEAN's eyes), poke (0..1 it pokes his eyes), sting (his eyes squeeze +
 *  water) */
export const boomAt = (id: number, t: number) => (id === 3 ? {
  pop: ramp(t, T(BEAT.peak) - 0.01, 0.03), buzz: ((t * FPS) % 2) / 2, settle: ramp(t, T(440), 0.35), cloud: ramp(t, T(BEAT.peak), 0.9),
  gas: ramp(t, W.gas - 0.4, W.eyes - W.gas + 0.4), poke: ramp(t, W.eyes - 0.08, 0.12), sting: ramp(t, W.eyes, 0.2),
} : { pop: 0, buzz: 0, settle: 0, cloud: 0, gas: 0, poke: 0, sting: 0 });
/** shot 4 inside the eye: seep (0..1 the gas wisps seep through the window), sting (the nerve guys get ZAPPED: jump,
 *  hair on end), alarm (bells ringing, beacons start), panic (0..1 everybody runs in circles), slam (the PANIC button
 *  slammed: 0..1 press), valve (0..1 the TEAR DUCT valve wheel spun open), flood (0..1 the water level: props floodY),
 *  hoses (0..1 the firehoses blast), wash (0..1 the gas cloud gets hosed back out through the window), cheer (the nerve
 *  guys cheer, floating in rubber rings) */
export const eyeAt = (id: number, t: number) => (id === 4 ? {
  seep: ramp(t, W.stings - 0.2, 0.4), sting: ramp(t, W.nerves - 0.05, 0.1), alarm: ramp(t, T(BEAT.alarm), 0.15),
  panic: ramp(t, W.so - 0.1, W.panic - W.so), slam: ramp(t, W.panic - 0.05, 0.08) * (1 - ramp(t, W.panic + 0.4, 0.2)),
  valve: ramp(t, W.and3 - 0.05, W.flood - W.and3), flood: ramp(t, W.flood, W.out + 0.3 - W.flood), hoses: ramp(t, W.flood - 0.03, 0.12),
  wash: ramp(t, W.wash - 0.1, W.out + 0.2 - W.wash), cheer: ramp(t, W.out + 0.1, 0.3),
} : { seep: 0, sting: 0, alarm: 0, panic: 0, slam: 0, valve: 0, flood: 0, hoses: 0, wash: 0, cheer: 0 });
/** shot 5 the moonlit garden: innocent (the hero onion's "who, me?" hands up), defend (0..1 helmet + shield on), rabbit
 *  (0..1 the rabbit hops in from the left to the bed: cast rabbitAt), dig (it digs + sniffs), chomp (the bite: 0..1),
 *  poof (0..1 the onion's little gas puff on the bite), cry (the rabbit's eyes gush), flee (0..1 it runs off right) */
export const fieldAt = (id: number, t: number) => (id === 5 ? {
  innocent: ramp(t, W.the6 - 0.1, 0.3) * (1 - ramp(t, W.its - 0.15, 0.25)), defend: ramp(t, W.its - 0.1, W.defending + 0.1 - W.its),
  rabbit: ramp(t, W.from - 0.1, W.trying + 0.1 - W.from), dig: ramp(t, W.trying, 0.2) * (1 - ramp(t, W.eat - 0.05, 0.1)),
  chomp: ramp(t, W.eat - 0.05, 0.08), poof: ramp(t, W.eat + 0.1, 0.3), cry: ramp(t, W.it3, 0.15), flee: ramp(t, T(BEAT.flee), 0.7),
} : { innocent: 0, defend: 0, rabbit: 0, dig: 0, chomp: 0, poof: 0, cry: 0, flee: 0 });
/** shot 6 the monster + the button: lids (0..1 the onion's eyelids open: the POV mask, fx), pov (1 while the camera IS
 *  the onion: cast hides the board onion's card; 0 once the camera rises), loom (BEAN towering, knife high, horror
 *  under-light), tremble (0..1 the POV trembles), scream (0..1 the basket onions scream), monster (0..1 the under-light
 *  swells + the knife glints on "monster"), lights (0..1 the lights snap back: the look ramp), sob (BEAN sobbing buckets),
 *  flag (0..1 the white flag rises on its toothpick), sniff (he sets the knife down + dabs his eyes with a tissue) */
export const endAt = (id: number, t: number) => (id === 6 ? {
  lids: ramp(t, T(BEAT.pov) + 0.3, 0.4), pov: 1 - ramp(t, T(BEAT.lights), T(3)), /* (qa2) with the light snap: the board onion appears under the CLICK, not after it */ loom: ramp(t, T(BEAT.pov), 0.4),
  tremble: ramp(t, W.to3 - 0.2, 0.3) * (1 - ramp(t, W.monster + 0.4, 0.3)), scream: ramp(t, W.onion4 - 0.08, 0.15) * (1 - ramp(t, W.youre - 0.3, 0.3)),
  monster: ramp(t, W.monster - 0.08, 0.2), lights: ramp(t, T(BEAT.lights), T(4)), sob: ramp(t, T(BEAT.lights) + 0.1, 0.3),
  flag: ramp(t, T(BEAT.flag), T(12)), sniff: ramp(t, T(BEAT.sniff), 0.1),
} : { lids: 0, pov: 0, loom: 0, tremble: 0, scream: 0, monster: 0, lights: 0, sob: 0, flag: 0, sniff: 0 });

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ki = at(KITCHEN), On = at(ONION), Ey = at(EYE), Fi = at(FIELD);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: onions 0 cry 22 |
// tiny 63 chemical 72 BOMB 85 | inside 118 two 136 ingredients 142 separate 170 rooms 180 | whole 246 | never 267 meet 275 |
// cut 325 | walls 346 break 355 | mix 396 | BOOM 422 (PEAK) | gas 474 | up 511 eyes 525 | stings 537 nerves 550 | panic 602 |
// flood 629 tears 655 | wash 668 out 678 | now 719 weird 728 part 735 | attacking 786 | defending 823 | animals 853 eat 875 |
// which 907 means 915 | onion 941 | you're 975 MONSTER 986.
/** the hero ONION on the cutting board (bulb centre, local to KITCHEN; cast draws it as a card there; r ~0.075) and the
 *  round magnifier LENS in front of it (fx card, centre ONION_L + (0,0,LENS_DZ), LENS_D across): the portal 0 out face */
export const ONION_L: V3 = [0.02, 0.99, 0.08];
export const LENS_DZ = 0.09, LENS_D = 0.16;
/** BEAN's RIGHT eye (screen left; local to KITCHEN): cast MUST draw that eye's pupil here (his card at z -0.6, yaw 0);
 *  fx's round IRIS close-up card sits 2 cm in front (EYE_D across): the portal 2 out face */
export const BEAN_EYE_L: V3 = [-0.075, 1.36, -0.59];
export const EYE_D = 0.08;
/** the "DO NOT MIX" plaque on the dividing wall's front face (local to ONION, facing +z, PLAQUE_D across): portal 0 in face */
export const PLAQUE_L: V3 = [0, 1.5, 1.02];
export const PLAQUE_D = 0.42;
/** the eye control room's round WINDOW (the cornea; local to EYE, facing +z into the room, WINDOW_D across): the portal 2
 *  in face AND the portal 3 out face */
export const WINDOW_L: V3 = [0, 1.5, -2.0];
export const WINDOW_D = 1.5;
/** the round PUDDLE on the garden path (local to FIELD, facing UP, PUDDLE_D across, the moon reflected in it): portal 3 in face */
export const PUDDLE_L: V3 = [-0.7, 0.005, 1.4];
export const PUDDLE_D = 0.8;
/** the hero onion in the garden bed (bulb centre, local to FIELD; its card sits 2 cm in front of the soil cut face z +0.7) */
export const HERO_L: V3 = [0, 0.36, 0.72];
/** the kitchen pendant LAMP (local to KITCHEN; the halo behind BEAN's head in the POV) */
export const LAMP_L: V3 = [0.1, 2.15, -0.1];
export type Path = { k: CK[]; rest: [boolean, boolean] };
const P = (rest: [boolean, boolean], ...k: CK[]): Path => ({ k, rest });
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of the face's
// width, expressed in each face's own basis: r = screen right, u = screen up, n = the face normal toward the camera),
// so the two faces sit at the SAME screen position at the SAME screen size on every frame of the dissolve. A face basis
// lets the two faces point different ways (portal 3: the vertical eye window -> the FLAT puddle seen from above). One
// glide k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the middle); the outgoing shot uses it up to
// its last rendered frame, the incoming shot from its first.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
const ABOVE: Basis = { r: [1, 0, 0], u: [0, 0.174, -0.985], n: [0, 0.985, 0.174] }; // a floor face seen from above + in front (10 deg off vertical: no lookAt gimbal)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face; top?: V3 };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB([rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]], out.b),
});
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side];
  let u0 = Q.u0, dir = Q.dir;
  if (Q.top) { // the dolly line swings up to `top` (face basis) as it closes in, ending aimed at the face centre
    const s = smooth(Math.sqrt(clamp01((1 - k) / (1 - Q.kEnd)))), L = Math.hypot(...Q.u0), a = nrm(Q.u0), b = nrm(Q.top);
    const m = nrm([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]);
    u0 = [m[0] * L, m[1] * L, m[2] * L];
    const dv = nrm(Q.dir), dl = Math.hypot(...Q.dir);
    const e = nrm([dv[0] - (dv[0] + m[0]) * s, dv[1] - (dv[1] + m[1]) * s, dv[2] - (dv[2] + m[2]) * s]);
    dir = [e[0] * dl, e[1] * dl, e[2] * dl];
  }
  const d = ofB(u0, o.b), v = ofB(dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
const portalK = (Q: Portal, f: number) => 1 + (Q.kEnd - 1) * glide((f - Q.f0) / (Q.f1 - Q.f0));
// ---- shot 1: the hook (cameras in front of the counter, z 0.45..3.5, looking -z) ----
// (cam) still through "Onions make you cry"; the push lands (62) before "tiny" (63) and holds through "BOMB" (85); the lens
// dive leaves at 90 and lands on the plaque at 134, before "two" (136).
const C1wide = (f: number, d = 0) => K(f, Ki(0.35 - 0.05 * d, 1.45 - 0.1 * d, 2.6 - d), Ki(0, 1.12, -0.4), 50);        // BEAN behind the counter, knife up, the window behind-left: "Onions make you cry"
const C1onion = (f: number, d = 0) => K(f, Ki(0.12, 1.2, 0.9 - d), Ki(0.0, 1.02, -0.2), 44);                          // the onion (bottom) + BEAN's suspicious face (top): "tiny (63) chemical BOMB (85)"
const PORTAL0 = mkPortal(90, 134, 0.4, C1onion(90), { id: 1, c: Ki(ONION_L[0], ONION_L[1], ONION_L[2] + LENS_DZ), w: LENS_D, b: FRONT }, { id: 2, c: On(...PLAQUE_L), w: PLAQUE_D, b: FRONT });
// ---- shot 2: inside the onion cell (cameras in front of the cut face, z > 1.4) ----
const C2wide = (f: number, d = 0) => K(f, On(0, 1.6, 6.4 - d), On(0, 1.4, -0.3), 58);           // (qa1) back + up: both nameplates (x +-1.56) inside the frame on "separate"           // both flats + both folk + nameplates: "separate (170) rooms (180)"
const C2whole = (f: number, d = 0) => K(f, On(0.2, 2.7, 5.6 - d), On(0, 1.72, -0.5), 52);        // (qa1: look 2.2 -> 1.72, the plaque clears the caption band) higher: the roof STATUS board "WHOLE" + the onion's layered sky: "whole" (246)
const C2wall = (f: number, d = 0) => K(f, On(0, 1.0, 3.0 - d), On(0, 0.85, 0.4), 52);           // (cam) both of them at the wall with their glasses to it: "never (267) meet (275)"
const C2cut = (f: number, d = 0) => K(f, On(0, 1.9, 6.2 - d), On(0, 1.75, -0.3), 54);           // wide incl. the roof: the blade from above "cut" (325), "walls (346) break (355)"
const C2mix = (f: number, d = 0) => K(f, On(0, 1.25, 3.6 - d), On(0, 0.95, -0.2), 50);          // (cam) the crash in the middle, the rubble kept small: "mix" (396)
// ---- shot 3: the PEAK + the gas (the kitchen) ----
const C3meme = (f: number, d = 0) => K(f, Ki(0.0, 1.45, 1.42 - d), Ki(-0.01, 1.42, -0.6), 58);   // (cam) BEAN's meme face with the toque + blown hair in frame, the mushroom cloud below: "boom" (422)
const C3gas = (f: number, d = 0) => K(f, Ki(0.15, 1.22, 1.5 - d), Ki(0, 1.12, -0.3), 48);       // medium: the gas cloud rising off the halves: "gas" (474)
const C3eye = (f: number, d = 0) => K(f, Ki(-0.05, 1.38, 0.12 - d), Ki(BEAN_EYE_L[0], BEAN_EYE_L[1], BEAN_EYE_L[2]), 50); // his face, the gas at his eyes: "up (511) into your eyes (525)" = the POKE, still
// (cam) a fast whip-dive into his eye right after the poke (523-541): the dissolve (537-545) sits at the end of the push
// (k <= 0.3, so the eye-room camera stays inside the room) and "stings" (537) is said as it lands.
const PORTAL2 = mkPortal(523, 541, 0.24, C3eye(523), { id: 3, c: Ki(BEAN_EYE_L[0], BEAN_EYE_L[1], BEAN_EYE_L[2] + 0.02), w: EYE_D, b: FRONT }, { id: 4, c: Ey(...WINDOW_L), w: WINDOW_D, b: FRONT });
// ---- shot 4: inside the eye (cameras in the room, z -0.8..3.0) ----
const C4panic = (f: number, d = 0) => K(f, Ey(0.55, 1.6, 2.9 - d), Ey(0.45, 1.1, -1.0), 56);    // (cam) the desk, the running nerves + the chief at the PANIC console (right): "panic" (602)
const C4flood = (f: number, d = 0) => K(f, Ey(-0.3, 1.65, 3.0 - d), Ey(-1.15, 1.2, -1.0), 56);  // (cam) the TEAR DUCT valve (left wall), the left firehose, sprinklers + the window: "flood (629) .. tears (655)"
const C4WASH: CK = K(BEAT.portal3, Ey(0, 1.45, 1.3), Ey(0, 1.45, -2.0), 50);                    // the window centred: the gas hosed out "wash (668)"; also the REST pose of portal 3
const PORTAL3 = mkPortal(BEAT.portal3, 712, 0.15, C4WASH, { id: 4, c: Ey(...WINDOW_L), w: WINDOW_D, b: FRONT }, { id: 5, c: Fi(...PUDDLE_L), w: PUDDLE_D, b: ABOVE });
const C4wash = (f: number, k = 1) => portalPose(PORTAL3, "out", k, f);
// ---- shot 5: the moonlit garden ----
const C5land = (f: number, k = PORTAL3.kEnd) => portalPose(PORTAL3, "inn", k, f);               // landed (712) over the puddle, the moon in it: "NOW (719) the WEIRD (728) PART (735)"
const C5up = (f: number, d = 0) => K(f, Fi(0, 0.85, 2.9 - d), Fi(-1.25, 1.3, -6), 52);          // (cam) the garden, the bed, the moon AND the farmhouse window
const C5onion = (f: number, d = 0) => K(f, Fi(0.0, 0.45, 1.6 - d), Fi(0, 0.4, 0.45), 46);       // the soil cut face, the hero onion: "attacking (786) .. defending (823)"
const C5rabbit = (f: number, d = 0) => K(f, Fi(0.35, 0.55, 2.1 - d), Fi(-0.1, 0.4, 0.75), 56); // (cam) lower + closer: the rabbit at RABBIT_AT + the helmeted hero: lands (872) for "eat (875)" CHOMP
const C5rwide = (f: number, d = 0) => K(f, Fi(-0.6, 0.55, 3.2 - d), Fi(-0.6, 0.64, 0.9), 60); // (cam) wider: the rabbit HOPS IN from the left on "animals" (853), the hero right
const C5push = (f: number) => K(f, Fi(0.0, 0.42, 0.98), Fi(...HERO_L), 44);                       // push into the onion's terrified face (the dissolve 897-913)
// the tilt up off the puddle (736-762): rise + swing the lens from the moon's reflection up to the garden
const TILT = P([true, true], C5land(736), K(749, Fi(-0.45, 0.5, 2.1), Fi(-0.8, 0.75, -2.0), 50), C5up(762));
// ---- shot 6: the monster + the button (the kitchen, the onion's POV) ----
// (cam) the POV from the board's right end, low (y ~1.0), looking UP past the screaming basket (foreground right) at BEAN
// towering against the night window (behind-left of him), the knife high; a slow creep in 905-975, still for "monster".
const C6pov = (f: number, d = 0) => K(f, Ki(0.85 - 0.08 * d, 1.0 + 0.03 * d, 0.75 - 0.1 * d), Ki(0.05, 1.68, -0.8), 72);
const C6two = (f: number, d = 0) => K(f, Ki(-0.2, 1.1, 1.25 - d), Ki(0.02, 1.3, -0.4), 50);         // the button: BEAN sobbing + the white flag on the board
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(34, 0.06), C1onion(62), C1onion(90)],
  2: [portalPose(PORTAL0, "inn", PORTAL0.kEnd, 134), C2wide(164), C2wide(208, 0.06), C2whole(238), C2whole(250, 0.02), C2wall(264), C2wall(300, 0.06),
    C2cut(318), C2cut(372, 0.05), C2mix(392), C2mix(418, 0.05)],
  3: [C3meme(418), C3meme(440, 0.04), C3gas(468), C3gas(486, 0.04), C3eye(506), C3eye(523)],
  4: [portalPose(PORTAL2, "inn", PORTAL2.kEnd, 541), portalPose(PORTAL2, "inn", PORTAL2.kEnd, 558), C4panic(582), C4panic(612, 0.06), C4flood(626), C4flood(652, 0.05), C4wash(668), C4wash(BEAT.portal3)],
  5: [C5land(712), C5land(736), C5up(762), C5up(764, 0.01), C5onion(782), C5onion(834, 0.06), C5rwide(850), C5rwide(856, 0.03), C5rabbit(872), C5rabbit(886, 0.02), C5push(905)],
  6: [C6pov(905), C6pov(975, 1), C6pov(1004, 1), C6two(1022), C6two(1044, 0.12)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys) */
export const RIDE: Record<number, Path[]> = { 5: [TILT] };
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL0, PORTAL2, PORTAL3];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.cut, 0.01], [BEAT.walls, 0.008], [BEAT.mix, 0.008], [BEAT.peak, 0.02], [BEAT.panic, 0.008], [BEAT.chomp, 0.006], [BEAT.monster, 0.01]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], B = ks[i + 1];
  if (f >= B.f) return { pos: B.pos, look: B.look, fov: B.fov, roll: B.roll ?? 0 };
  const Tn = B.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, B.look, g);
  const dA = sub(A.pos, A.look), dB = sub(B.pos, B.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (B.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (B.fov - A.fov) * g, roll: (A.roll ?? 0) + ((B.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], B = ks[i + 1], Tn = B.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(B) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  // the onion's POV trembles (shot 6, endAt.tremble): a small deterministic wobble of the look point
  const tr = endAt(id, f / FPS).tremble;
  if (tr > 0) c.look = [c.look[0] + 0.006 * tr * Math.sin(f * 2.3), c.look[1] + 0.005 * tr * Math.sin(f * 3.1 + 1), c.look[2]];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], B = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = B[0] > A[0] ? clamp01((f - A[0]) / (B[0] - A[0])) : 0;
  return { cInf: A[1] + (B[1] - A[1]) * u };
};
