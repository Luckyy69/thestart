// "Secret Tunnel" (why your ears pop on planes): Bean Stories short #19, timed to ~/ear-short/voice/words.json (102
// words, voice "Liam", last word ends 35.32 s, voice.wav 35.53 s). TOTAL 1096 frames = voice + ~1 s (the pudding button).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Your ears pop on planes because there's a secret
// tunnel inside your head"), climbs to ONE twist (the pinch-your-nose-and-blow trick is named after an Italian doctor of
// 1704 who invented it to blow PUS out of people's ears) + the deadpan button "Enjoy your flight." 2 CAMERA very few
// cuts: travel, LAND, then the key word is said while still; continuous moves + portal transitions. 3 LIGHT low sun,
// long shadows, blue shade, haze; the light CHANGES when the story turns. 4 FACES one feeling per line; BEAN's MEME face
// ONLY at the peak: ONE hard cut (shot 3, "pop.", f 654-680; face fully on 657, "pop" 658).
// Facts (SCRIPT.md): the Eustachian tube links the middle ear to the back of the throat (nasopharynx); it is normally
// closed and opens briefly on swallowing / yawning; on the climb cabin pressure falls, middle-ear air is relatively
// higher -> the eardrum bulges outward until the tube vents ("pop"); the Valsalva manoeuvre (pinch nose, close mouth,
// blow) is named after Antonio Maria Valsalva, "De Aure Humana Tractatus" (Bologna, 1704), who described it as a way to
// expel PUS from the middle ear. On screen: a GENERIC cartoon doctor in a powdered wig, NO likeness, NO name.
// Watermark + captions on (Ear.tsx). World units metres. PLACES (each its own world offset):
//   PLANE  (0,0,0)    a small airliner CABIN at GOLDEN HOUR (shots 1, 3, 6). Floor y 0; the long axis is z, the NOSE is
//                    +z (passengers face +z, the cameras mostly look -z, aft, down the cabin). 2+2 seating: seat
//                    centres x -1.05 (left window), -0.55, +0.55, +1.05 (right window); aisle x -0.25..+0.25; side walls
//                    (inner face) x -/+1.5 with OVAL WINDOWS (centre y 1.05) at every row. BEAN's row is ROW 1, the
//                    front row (seat centres z 0, cushion top y 0.45, seat-back top y 1.15 at z -0.32); more rows aft at
//                    z -0.85, -1.7, ... -5.1 (background passengers); NO row in front of him: an extra-legroom space
//                    z 0.4..2.3 (THE CAMERA SPACE: keep it empty), then a BULKHEAD at z 2.4 (galley curtain).
//                    BEAN SITS in the LEFT WINDOW seat, soles at PLANE+(-1.05,0,0), card yaw FIXED 0 (facing +z); his
//                    LEFT ear (screen right, aisle side) at EAR_L = PLANE+(-0.92,0.98,0.04): the x-ray cutaway + the dive
//                    target. The low sun comes through the LEFT windows (from -x, a little forward; looks.ts SUN_BEARING):
//                    honey shafts cross the aisle + oval patches land on the aisle seat beside him (backpack, cushion). Shot 6: an armrest TRAY in front of him with a green PUDDING cup
//                    (pudding top at PUDDING_L = PLANE+(-1.0,0.73,0.42)), the FLIGHT ATTENDANT leaning in from the aisle
//                    (soles PLANE+(-0.2,0,0.55)).
//   EAR    (1000,0,0) INSIDE BEAN's EAR, a VERTICAL CUTAWAY DIORAMA (open front, a cake-slice cut face at z +1.2; the
//                    cameras stand in front of it): top = the EAR CANAL ("outside", y 2.6..4.6, running off to an
//                    upper-left OPENING glowing with cabin light), middle = the EARDRUM: a big round taut DRUM SKIN lying
//                    HORIZONTAL as the ceiling skylight of the room (centre DRUM_L = EAR+(0,2.6,-0.35), radius 1.05, a
//                    drum hoop with tension lugs); it BULGES UP into the canal like a balloon (ear.ts drumBulge), below =
//                    the cosy MIDDLE-EAR ROOM (floor y 0, x -2..+2, back wall front face z -1.78, ceiling y 2.6). On
//                    the back wall: the "YOU ARE HERE" head MAP (left, MAP centre EAR+(-1.05,1.35,-1.76)), the cabin
//                    ALTIMETER (centre EAR+(0.05,1.72,-1.76)), the SECRET TUNNEL MOUTH (right, DOOR_L =
//                    EAR+(1.05,0.62,-1.78), r 0.45: the Eustachian tube, a puckered fleshy round mouth in a brass
//                    porthole frame, squeezed shut) with the GUARD (a beefy muscle bouncer) beside it at EAR+(1.72,0,
//                    -1.35). Behind the mouth the TUBE runs back + DOWN like a water slide (ear.ts TUBE_PATH) to the
//                    throat. The AIR MOLECULES (little two-ball characters): ~14 outside in the canal, ~14 inside.
//   BOLOGNA(2000,0,0) 1704: a candle-lit baroque ANATOMY ROOM at DUSK (THE TURN). Stone floor y 0, x -3.2..+3.2,
//                    z -3.0..+3.4, vaulted ceiling ~4.2. Back wall front face z -2.95 with a round OCULUS window (centre
//                    OCULUS_L = BOLOGNA+(0,2.1,-2.95), r 0.5) full of the last low crimson sun: the shot 4 -> 5 portal
//                    lands here; above it a carved date stone "MDCCIV". The DOCTOR (powdered wig) stands at
//                    BOLOGNA+(-0.5,0,-1.3); the PATIENT (bandaged sore ear) sits on a stool at BOLOGNA+(0.35,0,-1.1),
//                    his sore ear (screen left) ~BOLOGNA+(0.22,1.15,-1.08); an open BOOK on a reading stand centre-front
//                    (page top y ~0.87, z -0.15): the green "pus" blob splats on its right page at SPLAT_L =
//                    BOLOGNA+(0.08,0.875,-0.15) (the shot 5 -> 6 portal face). Candles everywhere (sets CANDLES).
import * as THREE from "three";
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1096;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const PLANE: V3 = [0, 0, 0];
export const EAR: V3 = [1000, 0, 0];
export const BOLOGNA: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  wince: 2,                          // 2-30 the plane climbs; BEAN winces, clutches his ear (a muffled "eek")
  secret: fr(W.secret),              // 56: BEAN's eyes slide sideways ("secret")
  xray: fr(W.secret) + 2,            // 58: the round X-RAY cutaway opens on the side of his head (whoosh + ding)
  tunnel: fr(W.tunnel),              // 66: inside it a dotted SECRET TUNNEL lights up, ear -> throat (blip blip)
  dive: 90,                          // 90-142 push INTO the cutaway ("inside your head") -> (dissolve 111-125) -> under the eardrum
  land: 142,                         // 142 at rest under the glowing eardrum skylight: "ear" (142)
  map: fr(W.back) - 4,               // 151-170 the YOU ARE HERE map: the route traces ear -> THROAT (blip at 170)
  squeeze: fr(W.squeezed),           // 228: the tunnel mouth squeezes tighter (rubber squeak), the GUARD hugs it
  shut: fr(W.shut),                  // 239: the porthole sign flips to "CLOSED" (clack)
  climb: fr(W.climbs),               // 290: the ALTIMETER spins up (wind-up whirr 270-500), the room tilts nose-up a little
  thin: fr(W.outside),               // 323-355 outside molecules float away up the canal ("bye!"), the few left shiver
  stay: fr(W.stays),                 // 406: the inside molecules plant themselves (thump) "put" 416: arms crossed, protest sign
  bulge: fr(W.bulges),               // 469: the eardrum BULGES up (rubber stretch creak) -> "balloon" 492 (boing)
  yawn: fr(W.yawn),                  // 527: a giant YAWN rumbles up the tunnel; the GUARD catches it (contagious yawn)
  gulp: fr(W.swallow),               // 548: GULP: the whole room bounces
  snap: fr(W.snaps),                 // 584: the tunnel mouth SNAPS open (rubbery SNAP) -> "open" 594
  rush: fr(W.air3),                  // 612-654 the inside crowd RUSHES into the tunnel, "WHEEE" down the slide; camera rides in
  peak: fr(W.pop2) - 4,              // 654: HARD CUT to BEAN's MEME face (the big ear POP)
  peakFace: fr(W.pop2) - 1,          // 657: the meme face fully on (THE PEAK FRAME); "pop" 658
  balanced: fr(W.balanced),          // 686: back in the ear: flat calm drum, the spirit level settles, molecules wave
  portal1: 688,                      // 688-730 push INTO the open tunnel mouth -> (dissolve 706-722) -> out of the 1704 OCULUS (lands 730)
  turn: fr(W.now),                   // 727: THE TURN (dusk + candles, Bologna 1704) "weird part" 737-745
  doc: fr(W.that) - 4,               // 771: the DOCTOR turns to us
  pinch: fr(W.pinch),                // 798: he pinches his nose (squeak)
  blow: fr(W.blow),                  // 822: he BLOWS: cheeks balloon, face red, his powdered WIG pops up (puff of powder)
  wigDown: fr(W.its2),               // 850: the wig flops back on, crooked
  named: fr(W.named),                // 857: a proud bow
  date: fr(W.seventeenohfour),       // 907: the MDCCIV date stone glints, a little paper note "= 1704" drops in (paper flutter)
  invent: fr(W.invented),            // 954: finger up, eureka (a candle flares)
  blow2: fr(W.blow2),                // 983: he pinches the PATIENT's nose, the patient puffs up
  pus: fr(W.pus),                    // 990: a comic green blob SHOOTS out of the patient's ear (SPLORT), the doctor ducks
  splat: fr(W.pus) + 9,              // 999: SPLAT on the open book's page
  portal2: 994,                      // 994-1014 push DOWN into the green splat (the blob lands on the way: 999) -> (dissolve 1002-1014) -> BEAN's green pudding; pull back 1014-1033
  attendant: fr(W.enjoy) - 8,        // 1027: the FLIGHT ATTENDANT leans in, professional smile: "Enjoy your flight" (1035-1060)
  lookDown: 1064,                    // 1064: BEAN looks down at his green pudding
  slide: 1078,                       // 1078: he slides it away with one finger (tiny scrape); hold to the end
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the PEAK punch (one decaying flash, no strobe)

export type Look = "cabin" | "ear" | "climb" | "bulge" | "rush" | "peak" | "balanced" | "bologna" | "reveal" | "dusk";
export type Place = "plane" | "ear" | "bologna";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 118, look: "cabin", place: "plane", light: "golden" },       // HOOK (the cabin at golden hour, climbing): "Your ears pop on planes" (0-37) BEAN in his window seat winces, clutches his ear; "because there's a secret tunnel" (39-73) his eyes slide sideways on "secret" (56), a round X-RAY cutaway opens on his head (58): a dotted SECRET TUNNEL lights up from his ear down to his throat (66); "inside your head" (75-99) push in, DIVE into the cutaway
  { id: 2, a: 118, b: 654, look: "ear", place: "ear", light: "golden" },         // INSIDE THE EAR (the cutaway diorama): land under the glowing drum skylight "ear" (142); "to the back of your throat" (148-184) the YOU ARE HERE map traces the tunnel down to the THROAT; "Normally, it's squeezed shut" (206-252) the puckered tunnel mouth squeezes, the GUARD hugs it, sign flips CLOSED; "But as the plane climbs" (268-306) the ALTIMETER spins up (LOOK ear -> climb); "the air outside gets thinner" (310-355) outside molecules drift away; "while the air behind your eardrum stays put" (362-428) the inside crowd plants itself; "So your eardrum bulges out like a balloon" (444-507) the drum domes UP (LOOK climb -> bulge); "Then you yawn, or swallow" (516-565) YAWN rumble, the guard yawns too, GULP; "the tunnel snaps open" (570-606) SNAP (LOOK bulge -> rush); "air rushes through..." (612-646) the crowd whooshes down the slide, the camera rides in
  { id: 3, a: 654, b: 680, look: "peak", place: "plane", light: "day" },          // THE PEAK (ONE HARD CUT, the cabin): "pop." (658): BEAN's MEME face: eyes huge, a perfect round "O" mouth, hair blown back, a cork shooting out of his ear with a giant "POP!"; pop-art cyan key
  { id: 4, a: 680, b: 714, look: "balanced", place: "ear", light: "golden" },     // BALANCED (the ear again): "Balanced." (686-704) the drum lies flat and calm, the spirit level on the hoop centres, a few molecules above + below wave at each other; PORTAL: push INTO the open tunnel mouth (688-730)
  { id: 5, a: 714, b: 1008, look: "bologna", place: "bologna", light: "golden" }, // THE TWIST (THE LIGHT TURNS: 1704, candles + a crimson dusk oculus): pull out of the OCULUS: "Now the weird part" (727-755); "That trick where you pinch your nose and blow?" (775-834) the DOCTOR demonstrates: pinch (798), BLOW (822): cheeks balloon, the wig pops up; "It's named after an Italian doctor, from seventeen-oh-four" (850-939) wig back on, a proud bow, the MDCCIV date stone + a "= 1704" note; "He invented it..." (949-973) eureka (LOOK bologna -> reveal: one candle, suspense); "to blow pus out of people's ears" (978-1025) he pinches the PATIENT's nose, the patient blows, a green blob SHOOTS out of his ear (990), SPLAT on the book (999); PORTAL: push down into the splat
  { id: 6, a: 1008, b: 1096, look: "dusk", place: "plane", light: "golden" },     // THE BUTTON (the cabin, sunset): pull up out of BEAN's green PUDDING (1014-1033); the attendant leans in: "Enjoy your flight." (1035-1060); BEAN, deadpan, looks down at his pudding (1064), slides it away (1078); hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 14, 4: 8, 5: 16, 6: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained),
 *  so a shot can turn several times (ear -> climb -> bulge -> rush). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["ear", "climb", 268, 298, "ear"],         // the climb: the canal light thins + cools (pale, high-altitude blue)
  ["climb", "bulge", 446, 480, "ear"],       // the bulge: pressure (a tense pink-magenta in the room, the drum glows hot)
  ["bulge", "rush", 578, 598, "ear"],        // snap open: a fresh bright cyan gust (the string lights in the tunnel blaze)
  ["bologna", "reveal", 946, 972, "bologna"], // "He invented it...": the room drops to ONE candle on the patient (suspense)
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 2 };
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
/** shot 1 hook: climb (0..1 over the shot: the plane's climb: window views sink, a cup slides), wince (BEAN winces,
 *  hand clamped on his ear), secret (his eyes slide sideways, sly), xray (0..1 the round x-ray cutaway opens on his
 *  head, centred on EAR_L), tunnel (0..1 the dotted tunnel traces ear -> throat inside it), curious (he peers in with
 *  one eye, the pain forgotten) */
export const hookAt = (id: number, t: number) => (id === 1 ? {
  climb: clamp01(t / T(118)), wince: ramp(t, T(BEAT.wince), 0.25) * (1 - ramp(t, W.secret - 0.25, 0.25)),
  secret: ramp(t, W.secret - 0.08, 0.15) * (1 - ramp(t, W.inside - 0.1, 0.25)), xray: ramp(t, T(BEAT.xray), 0.3),
  tunnel: ramp(t, W.tunnel - 0.05, W.inside + 0.1 - W.tunnel), curious: ramp(t, W.inside - 0.15, 0.25),
} : { climb: 0, wince: 0, secret: 0, xray: 0, tunnel: 0, curious: 0 });
/** shot 2 ear (shot 4 = the settled values): map (0..1 the YOU ARE HERE route traces ear -> throat), squeeze (the
 *  tunnel mouth pinches tighter + the guard's hug), shut (the porthole sign flips CLOSED), alt (0..1 the altimeter
 *  0 -> 8000 ft: props), tilt (0..1 the room's gentle nose-up tilt: frames swing; interior), thin (0..1 the OUTSIDE
 *  molecules drift away up the canal), stay (0..1 the INSIDE crowd plants itself, defiant), bulge (0..1 the drum domes
 *  up: ear.ts drumBulge), yawn (the YAWN: the guard yawns + stretches), gulp (the swallow bounce), open (0..1 the
 *  tunnel mouth snaps open; overshoot is interior's), rush (0..1 the inside crowd streams into the tunnel) */
export const earAt = (id: number, t: number) => (id === 2 ? {
  map: ramp(t, T(BEAT.map), W.throat + 0.1 - T(BEAT.map)), squeeze: ramp(t, W.squeezed - 0.1, 0.25), shut: ramp(t, W.shut - 0.05, 0.12),
  alt: ramp(t, W.but, T(500) - W.but), tilt: ramp(t, W.plane - 0.2, 0.8), thin: ramp(t, W.outside - 0.1, W.thinner + 0.4 - W.outside),
  stay: ramp(t, W.stays - 0.1, 0.25), bulge: ramp(t, W.bulges - 0.1, W.balloon + 0.3 - W.bulges) * (1 - 0.85 * ramp(t, T(BEAT.rush) + 0.3, 1.0)),
  yawn: ramp(t, W.yawn - 0.15, 0.25) * (1 - ramp(t, W.or + 0.05, 0.3)), gulp: ramp(t, W.swallow - 0.03, 0.1) * (1 - ramp(t, W.swallow + 0.2, 0.3)),
  open: ramp(t, W.snaps - 0.03, 0.1), rush: ramp(t, W.air3 - 0.1, T(BEAT.peak) - W.air3 + 0.1),
} : id === 4 ? { map: 1, squeeze: 0, shut: 0, alt: 1, tilt: 1, thin: 1, stay: 0, bulge: 0, yawn: 0, gulp: 0, open: 1, rush: 1 }
  : { map: 0, squeeze: 0, shut: 0, alt: 0, tilt: 0, thin: 0, stay: 0, bulge: 0, yawn: 0, gulp: 0, open: 0, rush: 0 });
/** how many air molecules are visible OUTSIDE (in the canal) and INSIDE (the room) at (id,t): 14 / 14 at the start;
 *  the outside thins to 5; the inside stays 14 until the rush, then drains to 5 (balanced). Fractional = the leaving
 *  one fades / slides out (cast decides how). */
export const AIR_N = 14, AIR_LOW = 5;
export const airAt = (id: number, t: number) => {
  const e = earAt(id, t);
  return { out: AIR_N - (AIR_N - AIR_LOW) * e.thin, in: AIR_N - (AIR_N - AIR_LOW) * e.rush };
};
/** shot 3 PEAK: pop (0..1 the meme face on: instant), buzz (a 0..1 sawtooth at 15 Hz for the two-drawing jitter,
 *  quantised per frame), settle (the last frames: the face eases before the dissolve) */
export const peakAt = (id: number, t: number) => (id === 3 ? {
  pop: ramp(t, T(BEAT.peak) - 0.01, 0.03), buzz: ((t * FPS) % 2) / 2, settle: ramp(t, T(674), 0.2),
} : { pop: 0, buzz: 0, settle: 0 });
/** shot 4 balanced: calm (0..1 everything settles: the drum's last wobble dies), level (0..1 the spirit level's bubble
 *  drifts to centre: props), wave (molecules above + below wave at each other through the drum) */
export const balAt = (id: number, t: number) => (id === 4 ? {
  calm: ramp(t, T(680), 0.4), level: ramp(t, W.balanced - 0.2, 0.5), wave: ramp(t, W.balanced + 0.2, 0.3),
} : { calm: 0, level: 0, wave: 0 });
/** shot 5 Bologna 1704: doc (the doctor turns to us), pinch (he pinches his own nose), blow (cheeks balloon, face red),
 *  wig (0..1 the wig pops up off his head on the blow, back down crooked on wigDown), bow (a proud bow on "named"),
 *  date (0..1 the date stone glint + the "= 1704" note), invent (eureka finger), nose2 (he pinches the PATIENT's nose),
 *  blow2 (the patient puffs up), pus (0..1 the green blob's flight ear -> book: fx draws it), duck (the doctor ducks as
 *  it flies past), splat (0..1 the splat spreads on the page: props), relief (the patient's ear deflates, bliss),
 *  deadpan (the doctor looks at the splat, then at us) */
export const bolAt = (id: number, t: number) => (id === 5 ? {
  doc: ramp(t, T(BEAT.doc), 0.25), pinch: ramp(t, W.pinch - 0.08, 0.15) * (1 - ramp(t, W.its2 - 0.1, 0.25)),
  blow: ramp(t, W.blow - 0.05, 0.2) * (1 - ramp(t, W.its2 - 0.15, 0.3)),
  wig: ramp(t, W.blow + 0.05, 0.12) * (1 - ramp(t, T(BEAT.wigDown) - 0.1, 0.2)), bow: ramp(t, W.named - 0.1, 0.3) * (1 - ramp(t, W.seventeenohfour - 0.2, 0.3)),
  date: ramp(t, T(BEAT.date) - 0.1, 0.3), invent: ramp(t, W.invented - 0.1, 0.2) * (1 - ramp(t, W.to2 - 0.2, 0.2)),
  nose2: ramp(t, W.to2 - 0.15, 0.2), blow2: ramp(t, W.blow2 - 0.05, 0.15), pus: ramp(t, T(BEAT.pus) - 0.03, T(BEAT.splat - BEAT.pus) + 0.03),
  duck: ramp(t, T(BEAT.pus) - 0.05, 0.1) * (1 - ramp(t, T(BEAT.splat) + 0.15, 0.3)), splat: ramp(t, T(BEAT.splat) - 0.02, 0.1),
  relief: ramp(t, T(BEAT.splat) + 0.05, 0.25), deadpan: ramp(t, W.peoples - 0.1, 0.25),
} : { doc: 0, pinch: 0, blow: 0, wig: 0, bow: 0, date: 0, invent: 0, nose2: 0, blow2: 0, pus: 0, duck: 0, splat: 0, relief: 0, deadpan: 0 });
/** shot 6 the button: attendant (0..1 the flight attendant leans in from the aisle), talk (0..1 envelope of her line:
 *  "Enjoy your flight": mouth flaps on the words), lookDown (BEAN's eyes + head drop to the pudding), slide (0..1 he
 *  slides the cup away with one finger: props moves the cup) */
export const endAt = (id: number, t: number) => (id === 6 ? {
  attendant: ramp(t, T(BEAT.attendant), 0.3), talk: ramp(t, W.enjoy - 0.05, 0.1) * (1 - ramp(t, W.flight + 0.4, 0.15)),
  lookDown: ramp(t, T(BEAT.lookDown), 0.3), slide: ramp(t, T(BEAT.slide), 0.5),
} : { attendant: 0, talk: 0, lookDown: 0, slide: 0 });

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Pl = at(PLANE), Ea = at(EAR), Bo = at(BOLOGNA);
// RULE 2: every move is a glide (CAMS) or a RIDE (Catmull-Rom through several keys, warped to start / end at rest) that
// LANDS before its key word. Key-word frames: ears 9 pop 16 planes 28 | secret 56 tunnel 66 head 88 | ear 142 throat 170 |
// squeezed 228 shut 239 | climbs 290 | outside 323 thinner 342 | eardrum 394 stays 406 put 416 | bulges 469 balloon 492 |
// yawn 527 swallow 548 | snaps 584 open 594 | rushes 621 through 631 | POP 658 (PEAK) | balanced 686 | now 727 weird 737
// part 745 | pinch 798 nose 812 blow 822 | named 857 italian 875 doctor 888 1704 907 | invented 954 | blow2 983 pus 990
// ears2 1014 | enjoy 1035 flight 1048.
/** BEAN's LEFT ear in the cabin (screen right of his face; local to PLANE): the x-ray cutaway centre + the dive target.
 *  cast.ts MUST draw his ear here in shots 1 + 3 (his card yaw is FIXED 0, facing +z, at z 0); fx's cutaway card sits
 *  ~5 cm in front of it (XRAY_D across when fully open). */
export const EAR_L: V3 = [-0.92, 0.98, 0.04];
export const XRAY_D = 0.22;
/** the EARDRUM centre (local to EAR; horizontal membrane, the room's ceiling skylight, seen from BELOW at the end of
 *  portal 0) and its radius. ear.ts MUST put the drum here. */
export const DRUM_L: V3 = [0, 2.6, -0.35];
/** the secret TUNNEL MOUTH centre (local to EAR, on the back wall, facing +z, radius 0.45): the portal 1 out face */
export const DOOR_L: V3 = [1.05, 0.62, -1.78];
/** the 1704 OCULUS centre (local to BOLOGNA, facing +z, radius 0.5): the portal 1 in face */
export const OCULUS_L: V3 = [0, 2.1, -2.95];
/** the green SPLAT centre on the book page (local to BOLOGNA, facing up, ~0.2 m across): the portal 2 out face */
export const SPLAT_L: V3 = [0.08, 0.875, -0.15];
/** the green PUDDING top centre (local to PLANE, facing up, ~0.1 m across): the portal 2 in face */
export const PUDDING_L: V3 = [-1.0, 0.73, 0.42];
export type Path = { k: CK[]; rest: [boolean, boolean] };
const P = (rest: [boolean, boolean], ...k: CK[]): Path => ({ k, rest });
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of the face's
// width, expressed in each face's own basis: r = screen right, u = screen up, n = the face normal toward the camera),
// so the two faces sit at the SAME screen position at the SAME screen size on every frame of the dissolve. A face basis
// lets the two faces point different ways (portal 0: the vertical x-ray cutaway -> the HORIZONTAL eardrum seen from
// below). One glide k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the middle); the outgoing shot
// uses it up to its last rendered frame, the incoming shot from its first.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
const BELOW: Basis = { r: [1, 0, 0], u: [0, 0.174, 0.985], n: [0, -0.985, 0.174] }; // a ceiling face seen from below (10 deg off vertical: no lookAt gimbal)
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
  if (Q.top) { // (qa2) the dolly line swings up to `top` (face basis) as it closes in, ending aimed at the face centre: a
    // near top-down look onto a FLAT face, so the green fills the frame through the dissolve (no faces behind it)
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
// ---- shot 1: the hook (cameras in the legroom space z 0.4..2.3, looking aft) ----
// (cam) BEAN at the window (left), the aisle + the sunlit right-hand seats receding behind him: the honey sun bands lie
// across the aisle + the right seat backs (the sun travels +x / +z from the left windows), so the wide looks down the
// aisle, not into the wall. Still through "ears (9) pop (16) planes (28)"; push in lands (52) before "secret" (56).
const C1wide = (f: number, d = 0) => K(f, Pl(-0.42 - 0.08 * d, 1.38 - 0.06 * d, 2.1 - d), Pl(-0.84, 0.9, -0.8), 54);
const C1ear = (f: number, d = 0) => K(f, Pl(-0.74, 1.06, 1.25 - d), Pl(EAR_L[0] - 0.045, EAR_L[1], EAR_L[2]), 40); // (qa1) aimed a touch toward his face: his far eye was cut by the frame edge (the cutaway sits a little right of centre; the portal keeps it there on both sides)                     // his face + the x-ray cutaway: "secret (56) tunnel (66)" .. "head" (88)
const PORTAL0 = mkPortal(90, 142, 0.4, C1ear(90), { id: 1, c: Pl(EAR_L[0], EAR_L[1], EAR_L[2] + 0.05), w: XRAY_D, b: FRONT }, { id: 2, c: Ea(...DRUM_L), w: 0.5, b: BELOW });
// ---- shot 2: inside the ear (cameras in front of the cutaway, z > -1.5, never in the walls) ----
const C2map = (f: number, d = 0) => K(f, Ea(-0.55, 1.38, 0.95 - d), Ea(-1.0, 1.32, -1.76), 44);           // the YOU ARE HERE map: "throat" (170)
const FALL = P([true, true], portalPose(PORTAL0, "inn", PORTAL0.kEnd, 142), K(154, Ea(-0.25, 1.55, 0.35), Ea(-0.6, 1.6, -1.4), 44), C2map(166)); // from under the drum: tilt down + drift to the map
const C2door = (f: number, d = 0) => K(f, Ea(0.75, 1.05, 1.55 - d), Ea(1.15, 0.72, -1.7), 46);           // the squeezed tunnel mouth + the GUARD: "squeezed (228) shut (239)"
const C2alt = (f: number, d = 0) => K(f, Ea(0.1, 1.62, 1.1 - d), Ea(0.05, 1.66, -1.76), 40);               // the ALTIMETER spinning up: "climbs" (290)
const C2out = (f: number, d = 0) => K(f, Ea(0.2, 3.05, 3.6 - d), Ea(-0.2, 3.25, -0.5), 48);               // the canal above the drum, the outside molecules leaving: "outside (323) thinner (342)"
const C2in = (f: number, d = 0) => K(f, Ea(0.15, 1.25, 3.3 - d), Ea(0, 1.2, -0.6), 50);                   // the inside crowd under the drum: "eardrum (394) stays (406) put (416)"; (qa1) tipped down + wider: the whole crowd + the protest sign sit in frame between the caption band and the bottom edge
const C2bulge = (f: number, d = 0) => K(f, Ea(0.3, 2.3, 5.2 - d), Ea(0, 2.2, -0.5), 50);                  // the whole diorama, the drum domes up: "bulges (469) balloon (492)"
const C2guard = (f: number, d = 0) => K(f, Ea(0.85, 1.15, 2.0 - d), Ea(1.2, 0.85, -1.6), 48);             // the guard + the mouth: "yawn (527) swallow (548) snaps open (584-594)", the crowd streams in (612-624)
// the slide's smooth centreline (== ear.ts tubeAt: a centripetal Catmull-Rom through TUBE_PATH + its extension; local
// copies here because ear.ts imports story.ts). The RUSH ride keys sit ON it, so the camera stays centred in the tube.
const TUBE_L: V3[] = [[1.05, 0.62, -1.78], [1.05, 0.56, -2.3], [1.05, 0.05, -2.75], [1.05, -1.0, -3.2], [1.05, -2.5, -3.6], [1.05, -3.6, -3.85]];
const TUBE_C = new THREE.CatmullRomCurve3(TUBE_L.map((p) => new THREE.Vector3(...Ea(...p))), false, "centripetal");
const TUBE_ARC = (() => { const n = 400, uL = (TUBE_L.length - 2) / (TUBE_L.length - 1), P: THREE.Vector3[] = [], L: number[] = [0];
  for (let i = 0; i <= n; i++) P.push(TUBE_C.getPoint((i / n) * uL));
  for (let i = 1; i <= n; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  return { P, L }; })();
const tube = (u: number): V3 => { const s = u * TUBE_ARC.L[TUBE_ARC.L.length - 1]; let i = 1; while (i < TUBE_ARC.L.length - 1 && TUBE_ARC.L[i] < s) i++;
  const a = TUBE_ARC.P[i - 1], b = TUBE_ARC.P[i], k = (s - TUBE_ARC.L[i - 1]) / Math.max(1e-9, TUBE_ARC.L[i] - TUBE_ARC.L[i - 1]);
  return [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k]; };
const dn = (p: V3, d: number): V3 => [p[0], p[1] - d, p[2]];
const RUSH = P([true, false], C2guard(624, 0.06), K(637, Ea(1.05, 0.64, -1.05), Ea(1.05, 0.6, -2.0), 56),
  K(642, tube(0.0), dn(tube(0.16), 0.08), 60), K(646, tube(0.07), dn(tube(0.24), 0.21), 62), K(650, tube(0.15), dn(tube(0.33), 0.17), 64), K(654, tube(0.24), dn(tube(0.42), 0.17), 66)); // into the mouth + down the slide behind the crowd (centred); (qa1) the lens tips DOWN the slide a little so the WHEEE crowd rides above the caption band
// ---- shot 3: the PEAK (the cabin) ----
const C3 = (f: number, d = 0) => K(f, Pl(-0.99, 1.06, 1.42 - d), Pl(-1.01, 1.0, 0), 44);                  // BEAN's meme face: "pop" (658)
// ---- shot 4: balanced (the ear). It is also the REST pose of portal 1 (k = 1 at 688): the tunnel mouth (lower right)
// stays put on screen and grows as the camera dollies into it.
const C4BAL: CK = K(BEAT.portal1, Ea(0.55, 1.5, 3.4), Ea(0.35, 1.45, -1.0), 50);
const PORTAL1 = mkPortal(BEAT.portal1, 730, 0.1, C4BAL, { id: 4, c: Ea(...DOOR_L), w: 0.9, b: FRONT }, { id: 5, c: Bo(...OCULUS_L), w: 1.0, b: FRONT });
const C4bal = (f: number, k = 1) => portalPose(PORTAL1, "out", k, f);
// ---- shot 5: Bologna 1704 ----
const C5land = (f: number, k = PORTAL1.kEnd) => portalPose(PORTAL1, "inn", k, f);                       // landed (730) on the glowing OCULUS: "Now the WEIRD (737) PART (745)"
const C5doc = (f: number, d = 0) => K(f, Bo(-0.25, 1.55, 1.6 - d), Bo(-0.4, 1.45, -1.2), 44);             // the doctor's demo: "pinch (798) nose (812) blow (822)"
const C5date = (f: number, d = 0) => K(f, Bo(-0.12, 2.25, 1.4 - d), Bo(-0.12, 1.75, -1.8), 50); // (qa2) centred: the "= 1704" note (x 0.62) was cut by the frame edge at 907             // (cam) from above: the MDCCIV stone + the oculus up top, the doctor's bow below (captions low): "named (857) .. Italian (875) .. 1704 (907)"
// the doctor, the patient, the reveal candle AND the book in one frame: "invented (954) .. pus (990)"; also the REST
// pose of portal 2 (the splat sits above the captions).
const C5SPLAT: CK = K(BEAT.portal2, Bo(-0.05, 1.6, 1.75), Bo(0.02, 0.9, -0.6), 52);
const PORTAL2: Portal = { ...mkPortal(BEAT.portal2, 1014, 0.15, C5SPLAT, { id: 5, c: Bo(...SPLAT_L), w: 0.2, b: FRONT }, { id: 6, c: Pl(...PUDDING_L), w: 0.1, b: FRONT }), top: [0, 0.96, 0.28] };
const C5splat = (f: number, k = 1) => portalPose(PORTAL2, "out", k, f);
// ---- shot 6: the button (the cabin) ----
const C6pud = (f: number, k = PORTAL2.kEnd) => ({ ...portalPose(PORTAL2, "inn", k, f), look: Pl(...PUDDING_L) }); // (qa2) look AT the pudding (same view): the pull-up keeps it in frame instead of panning across the empty carpet
const C6end = (f: number, d = 0) => K(f, Pl(-0.52, 1.24, 2.28 - d), Pl(-0.67, 0.98, 0.1), 54);            // BEAN + his pudding (left), the attendant leaning in from the aisle (right), the trolley behind: "Enjoy (1035) your flight (1048)", the look down (1064)
const C6bean = (f: number, d = 0) => K(f, Pl(-0.93, 1.1, 1.3 - d), Pl(-0.98, 0.86, 0.15), 46);           // the button: a slow push onto BEAN's deadpan look down at the pudding (1064) + the slide (1078)
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(34, 0.05), C1ear(52, -0.04), C1ear(90)],
  2: [C2map(166), C2map(192, 0.05), C2door(214), C2door(252, 0.06), C2alt(278), C2alt(300, 0.03), C2out(320), C2out(356, 0.08),
    C2in(374), C2in(428, 0.08), C2bulge(454), C2bulge(508, 0.08), C2guard(522), C2guard(624, 0.06)],
  3: [C3(654), C3(680, 0.05)],
  4: [C4bal(676), C4bal(BEAT.portal1)],
  5: [C5land(730), C5land(758, PORTAL1.kEnd * 0.97), C5doc(790), C5doc(846, 0.06), C5date(868), C5date(934, 0.06), C5splat(952), C5splat(BEAT.portal2)],
  6: [C6pud(1014), C6end(1034), C6end(1049, 0.03), C6bean(1064), C6bean(1096, 0.05)], // (qa2) lands on BEAN by the look down (1064): still camera for the beat
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys) */
// (qa2) the pull-up out of the pudding: rise off the cup with BEAN's deadpan face + the cup in frame, then ease back to
// the wide (a plain glide panned across the empty carpet and lost BEAN off the left edge, 1017-1028)
const PULL = P([true, true], C6pud(1014), K(1024, Pl(-0.88, 1.12, 0.98), Pl(-0.98, 0.86, 0.26), 52), C6end(1034));
export const RIDE: Record<number, Path[]> = { 2: [FALL, RUSH], 6: [PULL] };
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL0, PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.gulp, 0.012], [BEAT.snap, 0.008], [BEAT.peak, 0.02], [BEAT.pus, 0.006]];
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
