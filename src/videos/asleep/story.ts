// "Off and On Again" (why your foot falls asleep): Bean Stories short #21, timed to ~/asleep-short/voice/words.json (102
// words, voice "Liam", last word ends 34.82 s, voice.wav 35.02 s = 1051 frames). TOTAL 1086 frames = voice + ~1.2 s (the
// reboot-chime button).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("When your foot falls asleep, it's not really
// asleep. You squished a cable."), climbs to ONE twist: the tingling isn't damage, it's your nerve REBOOTING... deadpan
// IT-support button: "Have you tried turning it off and on again?" 2 CAMERA very few cuts: travel, LAND, then the key
// word is said while still; continuous moves, RIDEs and portal transitions. 3 LIGHT low sun, long shadows, blue shade,
// haze; the light CHANGES when the story turns. 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: ONE hard
// cut (shot 3, "Pins and needles!", cut 786, face fully on 789, "Pins" 790).
// Facts (SCRIPT.md): a foot "falls asleep" when a nerve (e.g. the common peroneal / sciatic) is compressed by sitting on
// the leg; pressure + the reduced blood supply to the nerve itself block conduction, so feeling and position sense fade.
// On release the recovering fibres fire spontaneous, abnormal (ectopic) bursts -> the brain reads them as tingling "pins
// and needles". Brief positional paresthesia is harmless and fades within minutes as normal conduction returns.
// Watermark + captions on (Asleep.tsx). World units metres. PLACES (each its own world offset):
//   ROOM  (0,0,0)     a cosy LIVING ROOM at GOLDEN HOUR (shots 1, 3, 5). Floor y 0. The back wall (front face z -2.0)
//                    holds the WINDOW with venetian BLINDS behind-left of BEAN (centre (-0.55,1.35,-2.0), 1.4 x 1.2): the
//                    low sun pours through the slats from BEHIND-LEFT (a backlight): long STRIPED shadows run TOWARD
//                    the camera across the rug. A SOFA against the back wall (x -1.0..+1.0, z -1.95..-1.15, seat y
//                    0.42). The RUG in front. BEAN sits ON THE FLOOR on the rug, leaning back on the sofa, SITTING ON
//                    HIS LEG (seat BEAN_SIT_L (-0.25,0,-0.75), card yaw FIXED 0, facing +z), gaming; his sleepy left
//                    FOOT (its own card) sticks out from under him at FOOT_L (screen right of his body). The TV on a
//                    low stand front-right, cheated toward the camera (screen centre TV_L, normal TV_N). The cameras
//                    stand in FRONT, z 0.3..3.5, looking -z = THE CAMERA SPACE, keep it empty (the room's front is an
//                    open cutaway). Shots 3 + 5: BEAN STANDS on one leg (soles BEAN_UP_L) holding the sleepy foot up
//                    (FOOT_UP_L).
//   LINE  (1000,0,0)  INSIDE THE LEG: "the line": a sunny cartoon landscape of soft peach-pink MUSCLE meadows (fibre
//                    furrows along x) where the NERVE is a thick glowing CABLE (r 0.13) lying on little trestles like a
//                    garden hose, from FOOT HQ (a little red-brick sorting office, front face z -0.3, round sign
//                    SIGN_L) on the left, through the SQUEEZE point (SQUEEZE_L, where the giant BUTT lands), then up a
//                    long hill to BRAIN HQ on the hilltop far behind (a pink brain-shaped dome building whose front is
//                    cut away). Ground y 0 round the squeeze; the camera space in front (z 0.8..4.5, x -3..2) stays
//                    clear. BRAIN HQ room (local B = LINE + BRAIN_O): floor y 0, x -2..+2, back wall face z -1.5, open
//                    front z +1.5, ceiling y 3.0; on the back wall the body-map CHALKBOARD (left), the switchboard
//                    LAMP BOARD (centre, the FOOT lamp FOOT_LAMP_L) and the big brain TV above it (SCREEN_L). Cameras for
//                    the HQ stand at B z 1.8..4.5 (the hill plateau extends to B z +5).
//   IT    (3000,0,0)  THE IT HELP DESK inside the nerve (THE TURN: cool evening blue + monitor glow). Floor y 0, x -2..+2,
//                    back wall face z -1.6, ceiling 2.6, open front. The nerve CABLE runs across the back wall (y 2.05).
//                    The big WALL SCREEN (back wall centre) shows the LOADING SPINNER at SPIN_L (portal 1 landing) and
//                    the "REBOOTING..." progress bar under it; the round FOOT POWER button at POWER_L beside it (portal
//                    2 out face). The help DESK + the IT guy right of centre; server racks on the left. Cameras at z
//                    0.4..3.2.
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1086;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const LINE: V3 = [1000, 0, 0];
export const IT: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  game: 0,                           // 0-25 BEAN on the floor, gaming hard (tongue out, controller clacking), golden stripes through the blinds
  asleep: fr(W.asleep),              // 27: landed on the FOOT: it wears a SLEEP MASK, a "Z" floats up
  snore: fr(W.asleep2),              // 59: the foot SNORES (a snot bubble swells + pops, a tiny nightcap?)
  squish: fr(W.squished),            // 87: the round X-RAY circle opens over his tucked leg: the nerve CABLE flattened like a stepped-on garden hose
  cable: fr(W.cable),                // 100: the cable label pings; portal 0 starts 102 (push INTO the x-ray circle)
  land: 124,                         // 124 landed on the round FOOT HQ sign inside the leg ("nerves" 130)
  wires: fr(W.wires),                // 142: pulled back: FOOT HQ + the glowing cable running off across the meadow
  messages: fr(W.messages),          // 167: little MESSENGER guys (envelopes on roller skates) pop out of FOOT HQ and hop onto the cable
  ride: 176,                         // 176-208 the camera RIDES with the lead messenger along the cable
  brain: fr(W.brain),                // 212: looking up the line at BRAIN HQ on the hill (its sign lights, ding)
  sit: fr(W.sit),                    // 244: a GIANT shadow falls over the meadow (the messengers look up)
  long: fr(W.long),                  // 269: the gigantic denim BUTT hovers in the sky, lowering
  crush: fr(W.crush),                // 293: SQUISH: the butt sits on the cable, flattens it (dust, poles wobble)
  wire: fr(W.wire),                  // 304: still on the flattened wire (downstream it goes dark)
  stop: fr(W.stop),                  // 344: the messengers JAM up behind the butt (honk honk, the cable bulges like a kinked hose)
  fly1: 362,                         // 362-402 fly up the dark cable to BRAIN HQ
  nothing: fr(W.nothing),            // 417: BRAIN HQ: the FOOT lamp is dark, silence: a TUMBLEWEED rolls across the switchboard room
  knows: fr(W.knows),                // 464: an operator squints at the body-map chalkboard
  foot: fr(W.foot3),                 // 485: ...and ERASES the foot off the body map (a "MISSING: FOOT" poster on the wall)
  fly2: 494,                         // 494-520 fly back down the hill to the squeeze
  up: fr(W.up2),                     // 523: "stand up": the butt LIFTS off into the sky
  gone: fr(W.gone),                  // 557: the cable SPRINGS back round (BOING), the glow floods back
  freaks: fr(W.freaks),              // 588: the nerve FREAKS OUT: it thrashes like a released garden hose, sparks
  random: fr(W.random),              // 643: random signals: the messengers are flung every which way, wrong notes ("FOOT IS A BANANA?")
  all: fr(W.all),                    // 678: ALL at once: a stampede of messengers rides up the line (the camera rides with them 680-728)
  static: fr(W.static),              // 749: BRAIN HQ: every lamp flashing, notes everywhere, the brain TV = pure STATIC
  peak: fr(W.pins) - 4,              // 786: HARD CUT to the living room: BEAN on one leg, MEME face, his foot a sparking PINCUSHION
  peakFace: fr(W.pins) - 1,          // 789: the meme face fully on (THE PEAK FRAME); "Pins" 790
  hop: fr(W.and3),                   // 801-840 he HOPS on one leg ("needles" 805)
  turn: fr(W.now),                   // 848: THE TURN: "Now the weird part": the light drops to cool evening blue, BEAN freezes mid-wobble
  weird: fr(W.weird),                // 857: still on the foot; the x-ray circle opens on it (858-866); portal 1 starts 862
  tingling: fr(W.tingling),          // 905: the IT HELP DESK inside the nerve: the IT guy, the cable fizzing with tidy little tingles
  damage: fr(W.damage),              // 924: the diagnostic monitor: "DAMAGE: NONE ✓"
  rebooting: fr(W.rebooting),        // 963: the big wall bar "REBOOTING... 37%" (the IT guy sips his coffee)
  portal2: 980,                      // 980-1004 push INTO the round FOOT POWER button -> (dissolve 985-999) -> the power logo on the foot's sleep mask
  call: fr(W.have2),                 // 998: in the room: the TV shows the IT guy on a video call, deadpan
  off: fr(W.off),                    // 1023: "off": CLICK, the room lights (and the TV, and the foot's LED) go OFF
  on: fr(W.on2),                     // 1031: "on": CLICK, back ON, warm
  again: fr(W.again),                // 1035: "again?": the foot BOOTS: startup CHIME (1038), mask flips up, eyes open
  wiggle: 1046,                      // 1046-1075 the foot stretches + wiggles its toes; BEAN stares at it, deadpan
  thumbs: 1060,                      // 1060: BEAN gives the TV a slow thumbs-up; the IT guy raises his mug
  cont: 1068,                        // 1068: the TV pops back to the game: "CONTINUE? > YES"; hold to the end
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the PEAK punch (one decaying flash, no strobe)

export type Look = "room" | "line" | "crush" | "brain" | "static" | "peak" | "dusk" | "it" | "off" | "home";
export type Place = "room" | "line" | "it";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 114, look: "room", place: "room", light: "golden" },   // HOOK (golden-hour living room): "When your foot falls asleep" (0-35) push from BEAN gaming to his FOOT in a sleep mask; "it's not really asleep" (39-75) it snores; "You squished a cable" (81-110) the X-RAY circle: a flattened cable under his thigh; PORTAL 0: push into it
  { id: 2, a: 114, b: 786, look: "line", place: "line", light: "golden" }, // INSIDE THE LEG (one continuous place): FOOT HQ, "nerves are wires" (124-155), messengers ride the cable "from your foot up to your brain" (156-236, RIDE); the giant BUTT "Sit on your leg too long, and you crush the wire" (244-320, LOOK line -> crush); the JAM "The messages stop" (326-360); fly to BRAIN HQ (LOOK crush -> brain): "Your brain gets... nothing" (370-445) tumbleweed; "you don't have a foot" (447-500) erased off the body map; fly back: "Then you stand up" (504-530) the butt lifts (LOOK -> crush -> line); "The pressure's gone, and the nerve freaks out" (541-615) BOING + the thrashing cable; "It fires random signals, all at once" (625-700) chaos, the stampede RIDE up the hill; "Your brain gets pure static" (722-760, LOOK line -> static)
  { id: 3, a: 786, b: 876, look: "peak", place: "room", light: "day" },    // THE PEAK (ONE HARD CUT, the room): "Pins and needles!" (790-830) MEME face, the PINCUSHION foot sparking, he hops; THE TURN "Now the weird part" (848-875) the light drops to evening blue (LOOK peak -> dusk); PORTAL 1: push into the x-ray circle on his foot
  { id: 4, a: 876, b: 992, look: "it", place: "it", light: "golden" },     // THE IT HELP DESK (cool blue): out of the loading SPINNER: "That tingling isn't damage" (898-940) "DAMAGE: NONE ✓"; "It's your nerve rebooting" (945-995) "REBOOTING... 37%"; PORTAL 2: push into the FOOT POWER button
  { id: 5, a: 992, b: 1086, look: "dusk", place: "room", light: "golden" }, // THE BUTTON (the room at dusk): out of the power logo on the foot's sleep mask; the TV: the IT guy on a video call, deadpan: "Have you tried turning it off (1023: lights OFF) and on (1031: ON, warm) again?" (998-1045); the foot BOOTS (chime 1038), wiggles its toes; BEAN thumbs-up; "CONTINUE?"; hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 12, 4: 14, 5: 14 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["line", "crush", 242, 262, "line"],     // "Sit on your leg": the giant butt's shadow falls (cool, dim, blue)
  ["crush", "brain", 386, 404, "line"],    // flying into BRAIN HQ: a quiet, stale office light, the FOOT lamp dark
  ["brain", "crush", 496, 512, "line"],    // flying back down into the butt's shadow
  ["crush", "line", 524, 548, "line"],     // "stand up": the butt lifts, the sun floods back
  ["line", "static", 712, 734, "line"],    // into BRAIN HQ with the stampede: chaos light (flicker magenta / cyan)
  ["peak", "dusk", 844, 858, "room"],      // THE TURN "Now the weird part": the sun drops, cool evening blue
  ["dusk", "off", 1023, 1026, "room"],     // "off": the lights go out
  ["off", "home", 1031, 1035, "room"],     // "on": back on, WARM (lamp + a last ember of sunset): the foot is back online
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1 };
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
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** shot 1 hook: game (0..1 BEAN's gaming intensity: tongue out, thumbs mashing; eases as the camera leaves him), zzz
 *  (0..1 the foot's sleep: the mask, a slow breathing bob + floating "Z"s), snore (0..1 the big SNORE: a snot bubble
 *  swells to "asleep." and pops at its end), glance (BEAN glances down at the foot, puzzled, in the pause 70-84), xray
 *  (0..1 the round X-ray circle opens over his tucked leg: the portal 0 out face), flat (0..1 inside the circle the cable
 *  squashes flat under his thigh, on "squished") */
export const hookAt = (id: number, t: number) => (id === 1 ? {
  game: 1 - 0.6 * ramp(t, T(70), 0.4), zzz: 1, snore: ramp(t, W.really - 0.1, W.asleep2 + 0.2 - W.really) * (1 - ramp(t, W.asleep2 + 0.45, 0.12)),
  glance: ramp(t, T(70), 0.25), xray: ramp(t, W.squished - 0.12, 0.25), flat: ramp(t, W.squished, 0.3),
} : { game: 0, zzz: 0, snore: 0, glance: 0, xray: 0, flat: 0 });
/** shot 2 the LINE (FOOT HQ, the cable, the butt): msgs (0..1 the messengers pop out of FOOT HQ + hop onto the cable),
 *  ride (0..1 the lead messenger's trip from FOOT HQ to BRAIN HQ), shadow (0..1 the giant shadow), butt (0..1 the BUTT's
 *  descent: 0 high in the sky .. 1 sitting on the cable; falls back 1 -> 0 on lift), squish (0..1 the cable flattened
 *  under it: interior squish()), jam (0..1 the messengers piling up behind it), honk (0/1 two-drawing honk pulses),
 *  lift (0..1 the butt rises off: "stand up"), spring (0..1 the cable springs back round: BOING, with overshoot done by
 *  interior), freak (0..1 the thrashing amplitude: a released garden hose), random (0..1 the messengers flung about,
 *  random sparks), stampede (0..1 the big wave riding up the hill to BRAIN HQ) */
export const lineAt = (id: number, t: number) => (id === 2 ? {
  msgs: ramp(t, W.carrying - 0.1, W.messages + 0.2 - W.carrying), ride: ramp(t, T(BEAT.ride), T(BEAT.brain + 18 - BEAT.ride)),
  shadow: ramp(t, W.sit - 0.15, W.long - W.sit) * (1 - ramp(t, W.up2 - 0.1, 0.5)),
  butt: ramp(t, W.sit, W.crush - W.sit) * (1 - ramp(t, W.stand, W.pressures - W.stand)), squish: ramp(t, W.crush - 0.05, 0.12) * (1 - ramp(t, W.gone - 0.15, 0.15)),
  jam: ramp(t, W.the2, W.stop + 0.3 - W.the2) * (1 - ramp(t, W.it2 - 0.1, 0.3)), honk: beat2(t, W.stop - 0.2, W.your6, 3),
  lift: ramp(t, W.stand, W.pressures - W.stand), spring: ramp(t, W.gone - 0.15, 0.3),
  freak: ramp(t, W.nerve - 0.1, W.freaks + 0.1 - W.nerve) * (1 - 0.6 * ramp(t, W.your7, 0.6)), random: ramp(t, W.it2 - 0.1, W.random - W.it2) * (1 - ramp(t, W.your7, 0.5)),
  stampede: ramp(t, W.all - 0.1, T(728) - W.all + 0.1),
} : { msgs: 0, ride: 0, shadow: 0, butt: 0, squish: 0, jam: 0, honk: 0, lift: 0, spring: 0, freak: 0, random: 0, stampede: 0 });
/** shot 2 BRAIN HQ: dark (0..1 the FOOT lamp goes dark: dark from the crush on), wait (0..1 the operators wait on a
 *  silent line, tapping headsets "hello?"), tumble (0..1 a TUMBLEWEED rolls across the room, left -> right, on
 *  "nothing"), squint (an operator squints at the body map), erase (0..1 he ERASES the foot off the chalkboard; the
 *  "MISSING: FOOT" poster), lurch (0..1 "stand up": the whole HQ lurches up like an elevator, coffee cups jump: seen
 *  in the background as we fly away), chaos (0..1 every lamp flashing, notes raining, operators buried), static (0..1
 *  the brain TV goes to static) */
export const brainAt = (id: number, t: number) => (id === 2 ? {
  dark: ramp(t, W.crush + 0.2, 0.3) * (1 - ramp(t, W.gone, 0.2)), wait: ramp(t, W.gets - 0.1, 0.3) * (1 - ramp(t, W.as - 0.1, 0.3)),
  tumble: clamp01((t - (W.gets + 0.3)) / (W.as + 0.4 - W.gets - 0.3)), squint: ramp(t, W.it - 0.1, 0.3), erase: ramp(t, W.dont - 0.1, W.foot3 + 0.25 - W.dont),
  lurch: ramp(t, W.stand, 0.3) * (1 - ramp(t, W.up2 + 0.1, 0.4)), chaos: ramp(t, W.all, 0.6), static: ramp(t, W.pure - 0.1, 0.25),
} : { dark: 0, wait: 0, tumble: 0, squint: 0, erase: 0, lurch: 0, chaos: 0, static: 0 });
/** shot 3 PEAK + the turn: pop (0..1 the meme face on: instant), buzz (a 0..1 sawtooth at 15 Hz for the two-drawing
 *  jitter), hop (0..1 hop phase: |sin| hop height factor while hopping, 0 otherwise), settle (the meme eases into a
 *  wobbly "ow ow ow" grimace), turn (0..1 THE TURN: the light drops, BEAN freezes, eyes slide to camera), xray (0..1 the
 *  x-ray circle opens on his foot: the portal 1 out face) */
export const peakAt = (id: number, t: number) => (id === 3 ? {
  pop: ramp(t, T(BEAT.peak) - 0.01, 0.03), buzz: ((t * FPS) % 2) / 2,
  hop: t >= T(BEAT.hop) && t < T(840) ? Math.abs(Math.sin((t - T(BEAT.hop)) * Math.PI * 3)) : 0, settle: ramp(t, T(826), 0.3),
  turn: ramp(t, W.now - 0.1, 0.3), xray: ramp(t, T(858), T(8)),
} : { pop: 0, buzz: 0, hop: 0, settle: 0, turn: 0, xray: 0 });
/** shot 4 the IT HELP DESK: spin (0..1 the loading spinner turning: angle = t), tingle (0..1 tidy little tingles fizz
 *  along the cable on the back wall), diag (0..1 the diagnostic monitor flips to "DAMAGE: NONE ✓"), bar (0..1 the
 *  REBOOTING progress: 0.37 on "rebooting", creeping to ~0.5), sip (the IT guy sips his coffee), reach (0..1 his hand
 *  drifts to the FOOT POWER button) */
export const itAt = (id: number, t: number) => (id === 4 ? {
  spin: 1, tingle: ramp(t, W.tingling - 0.1, 0.3), diag: ramp(t, W.damage - 0.12, 0.15),
  bar: 0.04 + 0.33 * ramp(t, W.its2, W.rebooting - W.its2) + 0.13 * ramp(t, W.rebooting + 0.1, 1.0), sip: ramp(t, W.rebooting + 0.2, 0.3) * (1 - ramp(t, W.rebooting + 0.9, 0.3)),
  reach: ramp(t, T(970), T(14)),
} : { spin: 0, tingle: 0, diag: 0, bar: 0, sip: 0, reach: 0 });
/** shot 5 the button: call (0..1 the TV shows the IT guy's video call), talk (0/1 his mouth while a word of the line is
 *  spoken: derive the flap from WORDS in cast), off (0..1 the lights go out on "off"), on (0..1 back on on "on"),
 *  boot (0..1 the foot boots: mask flips up, eyes open, a "✓ READY" pop), wiggle (0..1 the toe-wiggle phase), stare (BEAN
 *  stares at his foot, deadpan), thumbs (0..1 his thumbs-up; the IT guy's mug raise), cont (0..1 the TV back to the game:
 *  "CONTINUE?") */
export const endAt = (id: number, t: number) => (id === 5 ? {
  call: ramp(t, T(BEAT.call) - 0.2, 0.2) * (1 - ramp(t, T(BEAT.cont), 0.15)), off: ramp(t, W.off, 0.08) * (1 - ramp(t, W.on2, 0.1)), on: ramp(t, W.on2, 0.1),
  boot: ramp(t, W.again + 0.05, 0.35), wiggle: ramp(t, T(BEAT.wiggle), 0.3), stare: ramp(t, W.again, 0.2) * (1 - ramp(t, T(BEAT.thumbs) - 0.1, 0.2)),
  thumbs: ramp(t, T(BEAT.thumbs) - 0.12, 0.25), cont: ramp(t, T(BEAT.cont), 0.15),
} : { call: 0, off: 0, on: 0, boot: 0, wiggle: 0, stare: 0, thumbs: 0, cont: 0 });

// ---------------- contract points (local to their place) ----------------
/** BEAN sitting on the rug in the hook (seat point under his card, local to ROOM; card yaw FIXED 0) and standing on one
 *  leg in shots 3 + 5 (soles); his sleepy FOOT card centre in the hook (sticking out from under him, screen right) and
 *  held up in shots 3 + 5 */
export const BEAN_SIT_L: V3 = [-0.25, 0, -0.75];
export const BEAN_UP_L: V3 = [-0.18, 0, -0.62];
export const FOOT_L: V3 = [-0.02, 0.09, -0.5]; // (cam pass) 14 cm left: the toes cleared the TV stand
export const FOOT_UP_L: V3 = [0.1, 0.45, -0.44];
/** the round X-RAY circle over his tucked leg (fx card, facing +z, XRAY_D across): portal 0 out face; and over his foot in
 *  shot 3 (XRAY2_L, XRAY2_D): portal 1 out face */
export const XRAY_L: V3 = [-0.12, 0.2, -0.48];
export const XRAY_D = 0.3;
/** (QA2) shot 3 only: the held pincushion foot sits FOOT3_DX left of FOOT_UP_L so its toes clear the TV case (which cut
 *  them 830-870) and the right frame edge at the peak (789); x-ray circle 2 moves with it */
export const FOOT3_DX = -0.09;
export const XRAY2_L: V3 = [0.1 + FOOT3_DX, 0.45, -0.36];
export const XRAY2_D = 0.2;
/** the round POWER logo on the foot's sleep mask in shot 5 (cast MUST draw it here, MASK_D across): portal 2 in face */
export const MASK_L: V3 = [0.1, 0.49, -0.42];
export const MASK_D = 0.06;
/** the TV (screen centre, local to ROOM; unit normal: cheated toward the camera, a little toward BEAN) */
export const TV_L: V3 = [0.6, 0.62, -0.32];
export const TV_N: V3 = [-0.38, 0, 0.925];
/** the round FOOT HQ sign (local to LINE, facing +z, SIGN_D across): portal 0 in face */
export const SIGN_L: V3 = [-3.4, 1.5, -0.27];
export const SIGN_D = 0.44;
/** the SQUEEZE point (local to LINE: the cable's centre under the butt) */
export const SQUEEZE_L: V3 = [0, 0.32, 0.1];
/** BRAIN HQ's origin (local to LINE: room floor centre). B-local: x -2..2, back wall face z -1.5, open front z +1.5 */
export const BRAIN_O: V3 = [7.0, 2.9, -8.5];
export const FOOT_LAMP_B: V3 = [-0.4, 1.1, -1.46];
/** IT room (local to IT): the loading SPINNER on the wall screen (portal 1 in face, SPIN_D across) and the round FOOT
 *  POWER button beside the screen (portal 2 out face, POWER_D across), both facing +z */
export const SPIN_L: V3 = [0, 1.62, -1.57];
export const SPIN_D = 0.28;
export const POWER_L: V3 = [0.95, 1.35, -1.57];
export const POWER_D = 0.18;

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Li = at(LINE), It = at(IT);
const B = (x: number, y: number, z: number): V3 => Li(BRAIN_O[0] + x, BRAIN_O[1] + y, BRAIN_O[2] + z);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: asleep 27 asleep 59 |
// squished 87 cable 100 | nerves 130 wires 142 | messages 167 | brain 212 | sit 244 long 269 | crush 293 wire 304 | stop 344 |
// nothing 417 | foot 485 | up 523 | gone 557 | freaks 588 | random 643 signals 656 | all 678 once 688 | static 749 |
// PINS 790 (PEAK) needles 805 | now 848 weird 857 | tingling 905 damage 924 | rebooting 963 | off 1023 on 1031 again 1035.
export type Path = { k: CK[]; rest: [boolean, boolean] };
const P = (rest: [boolean, boolean], ...k: CK[]): Path => ({ k, rest });
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of the face's
// width, expressed in each face's own basis: r = screen right, u = screen up, n = the face normal toward the camera),
// so the two faces sit at the SAME screen position at the SAME screen size on every frame of the dissolve. One glide
// k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the middle); the outgoing shot uses it up to its
// last rendered frame, the incoming shot from its first.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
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
// ---- shot 1: the hook (cameras in front of BEAN, z 0.3..3.5, looking -z) ----
const C1wide = (f: number, d = 0) => K(f, Ro(0.15 - 0.05 * d, 1.05 - 0.1 * d, 2.7 - d), Ro(0.05, 0.6, -0.8), 50);   // BEAN gaming on the rug, sofa + blinds behind, the TV right: "When your foot..."
const C1foot = (f: number, d = 0) => K(f, Ro(0.05, 0.42, 1.05 - d), Ro(0.0, 0.38, -0.6), 50);                       // the masked FOOT (bottom) + BEAN's game face (top): "asleep (27) .. asleep (59)"
const C1xray = (f: number) => K(f, Ro(-0.08, 0.34, 0.52), Ro(...XRAY_L), 48);                                         // the x-ray circle over his tucked leg: "squished (87) a cable (100)"
const PORTAL0 = mkPortal(102, 124, 0.4, C1xray(102), { id: 1, c: Ro(...XRAY_L), w: XRAY_D, b: FRONT }, { id: 2, c: Li(...SIGN_L), w: SIGN_D, b: FRONT });
// ---- shot 2: the line (FOOT HQ left, the squeeze centre, BRAIN HQ up the hill behind-right) ----
const C2hq = (f: number, d = 0) => K(f, Li(-2.2 + 0.2 * d, 1.1, 2.6 - 0.3 * d), Li(-2.5, 0.7, -0.4), 52);            // FOOT HQ + the cable leaving it: "wires (142) .. messages (167)"
const C2brain = (f: number, d = 0) => K(f, Li(0.4, 1.0 + 0.05 * d, 2.2 - 0.2 * d), Li(4.6, 2.6, -7.0), 46);           // up the line at BRAIN HQ on the hill: "brain" (212)
const C2sign = (f: number, d = 0) => K(f, Li(3.8 - 0.1 * d, 0.4, 1.0 + 0.1 * d), Li(0.3, 1.7, -1.0), 62);              // (cam) low from the right, along the cable: "PLEASE DO NOT SIT ON THE NERVE" in the foreground, the BUTT descending: "sit (244) .. long (269)"
const C2crush = (f: number, d = 0) => K(f, Li(-0.25 + 0.05 * d, 0.45, 8.2 - 0.25 * d), Li(-0.1, 1.35, 0), 50);       // (cam) pulled WAY back: the whole butt squashing the cable, the kink, the messengers left: "crush (293) the wire (304)"
const C2jam = (f: number, d = 0) => K(f, Li(-2.6 + 0.1 * d, 0.9, 2.2 - 0.1 * d), Li(-1.4, 0.5, 0.0), 50);            // (cam) the JAM against the butt's cheek: "stop" (344)
const C2board = (f: number, d = 0) => K(f, B(0, 1.5, 3.6 - 0.3 * d), B(0, 1.35, -1.5), 54);                          // BRAIN HQ: the switchboard, the dark FOOT lamp, tumbleweed: "nothing" (417)
const C2chart = (f: number, d = 0) => K(f, B(-0.9, 1.5, 2.2 - 0.15 * d), B(-1.25, 1.45, -1.5), 50);                  // the body-map chalkboard: "foot" (485) erased
const C2lift = (f: number, d = 0) => K(f, Li(-0.2, 0.5, 8.0 - 0.2 * d), Li(-0.1, 1.45, 0), 50);                      // (cam) the crush framing again: the butt lifts off: "up" (523)
const C2gone = (f: number, d = 0) => K(f, Li(-0.9 - 0.1 * d, 1.1, 3.4 - 0.1 * d), Li(0.1, 0.4, 0), 54);               // (cam) in on the squeeze: the cable springs back, BOING, the sign rattles: "gone" (557)
const C2freak = (f: number, d = 0) => K(f, Li(-3.2 + 0.15 * d, 1.4, 1.8 - 0.1 * d), Li(0.4, 0.45, -0.2), 56);       // (cam) along the cable from the FOOT HQ side: it thrashes toward us: "freaks" (588)
const C2rand = (f: number, d = 0) => K(f, Li(-2.9 + 0.1 * d, 1.35, 1.9 - 0.1 * d), Li(0.0, 0.7, 0.0), 56);           // (cam) the flung messengers + notes, BRAIN HQ up the hill: "random (643) signals (656)"
const C2static = (f: number, d = 0) => K(f, B(0.1, 1.55, 3.2 - 0.25 * d), B(0.1, 1.6, -1.5), 54);                    // BRAIN HQ in chaos, the static TV: "static" (749)
const RIDE1 = P([true, true], C2hq(176, 1), K(192, Li(-0.8, 0.85, 1.6), Li(0.6, 0.6, -0.2), 50), C2brain(208));                          // with the lead messenger along the cable
// (qa1) + the 383 key: the flight swung within ~0.4 m of the giant's striped tee at 382-385 (a full-frame stripe wall); now it
// passes ~3 m in front of the giant and on round its right side
const RIDE2 = P([true, true], C2jam(362, 1), K(376, Li(-4.0, 3.0, 4.0), Li(3.0, 3.0, -6.0), 54), K(383, Li(2.7, 3.8, 3.1), Li(5.6, 3.9, -6.5), 53), K(390, Li(4.0, 4.3, -1.8), Li(7.0, 4.3, -9.0), 52), C2board(402)); // (cam) up + over the butt, up the dark line to BRAIN HQ
const RIDE1b = P([true, true], C2brain(236, 1), K(245, Li(2.4, 1.3, 2.4), Li(1.2, 1.3, -1.0), 58), C2sign(254));                     // (cam) over the shrubs round to the sign
const RIDE3 = P([true, true], C2chart(490, 1), K(501, Li(4.2, 3.6, 1.2), Li(0.0, 2.0, 0.0), 52), K(512, Li(0.8, 2.4, 7.6), Li(-0.1, 1.3, 0), 50), C2lift(521)); // (cam) out of HQ, down the hill, back to the crush framing
const RIDE4 = P([true, true], C2rand(680, 1), K(694, Li(-0.6, 1.3, 1.6), Li(3.0, 1.6, -3.0), 52), K(710, Li(4.0, 3.1, -1.2), Li(6.6, 4.2, -8.0), 52), C2static(728)); // the stampede up the hill
// ---- shot 3: the PEAK + THE TURN (the room) ----
const C3meme = (f: number, d = 0) => K(f, Ro(-0.12, 1.0, 1.0 - d), Ro(-0.22, 0.97, -0.62), 56);                       // BEAN on one leg, MEME face + the pincushion foot: "Pins" (790)
const C3hop = (f: number, d = 0) => K(f, Ro(0.05, 0.95, 2.1 - d), Ro(-0.05, 0.75, -0.6), 54);                        // full body, hopping: "needles" (805)
const C3foot = (f: number) => K(f, Ro(0.12, 0.62, 0.62), Ro(...XRAY2_L), 52);                                         // the foot (+ BEAN frozen above) as the light turns: "weird" (857)
const PORTAL1 = mkPortal(862, 890, 0.3, C3foot(862), { id: 3, c: Ro(...XRAY2_L), w: XRAY2_D, b: FRONT }, { id: 4, c: It(...SPIN_L), w: SPIN_D, b: FRONT });
// ---- shot 4: the IT help desk ----
const C4cable = (f: number) => K(f, It(0.0, 1.72, 0.95), It(0.0, 1.78, -1.57), 54);                                   // (cam) the wall screen + the cable above it, fizzing: "tingling" (905)
const C4desk = (f: number, d = 0) => K(f, It(0.6 - 0.05 * d, 1.3, 1.8 - 0.1 * d), It(1.02, 1.0, -0.9), 54);           // (cam) the IT guy + the diagnostic monitor: "damage" (924)                  // the help desk, the IT guy, the wall screen + the cable: "tingling (905) .. damage (924)"
const C4bar = (f: number, d = 0) => K(f, It(-0.05, 1.4, 1.5 - 0.1 * d), It(0, 1.3, -1.57), 50);                      // the progress bar: "rebooting" (963)
const C4pow = (f: number) => K(f, It(0.75, 1.38, 0.9), It(...POWER_L), 50);                                           // turn onto the FOOT POWER button (portal 2 rest pose)
const PORTAL2 = mkPortal(BEAT.portal2, 1004, 0.15, C4pow(BEAT.portal2), { id: 4, c: It(...POWER_L), w: POWER_D, b: FRONT }, { id: 5, c: Ro(...MASK_L), w: MASK_D, b: FRONT });
// ---- shot 5: the button (the room at dusk) ----
const C5two = (f: number, d = 0) => K(f, Ro(0.25, 0.95, 2.0 - 0.12 * d), Ro(0.2, 0.8, -0.5), 52);                    // BEAN holding his foot + the TV with the IT guy: "off (1023) and on (1031) again (1035)"
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(6, 0.02), C1foot(25), C1foot(70, 0.04), C1xray(86), C1xray(102)],
  2: [portalPose(PORTAL0, "inn", PORTAL0.kEnd, 124), portalPose(PORTAL0, "inn", PORTAL0.kEnd, 128), C2hq(141), C2hq(176, 1), C2brain(208), C2brain(236, 1),
    C2sign(254), C2sign(272, 1), C2crush(290), C2crush(320, 1), C2jam(338), C2jam(362, 1), C2board(402), C2board(440, 1), C2chart(462), C2chart(490, 1),
    C2lift(521), C2lift(531, 0.2), C2gone(550), C2gone(564, 1), C2freak(584), C2freak(615, 1), C2rand(632), C2rand(680, 1), C2static(728), C2static(786, 1)],
  3: [C3meme(786), C3meme(800, 0.03), C3hop(822), C3hop(836, 0.02), C3foot(850), C3foot(862)],
  4: [portalPose(PORTAL1, "inn", PORTAL1.kEnd, 890), portalPose(PORTAL1, "inn", PORTAL1.kEnd, 893), C4cable(902), C4cable(908), C4desk(921), C4desk(942, 1), C4bar(956), C4bar(966, 0.5), C4pow(BEAT.portal2)],
  5: [portalPose(PORTAL2, "inn", PORTAL2.kEnd, 1004), portalPose(PORTAL2, "inn", PORTAL2.kEnd, 1006), C5two(1020), C5two(1086, 1)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys) */
export const RIDE: Record<number, Path[]> = { 2: [RIDE1, RIDE1b, RIDE2, RIDE3, RIDE4] };
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL0, PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.crush, 0.014], [BEAT.gone, 0.008], [BEAT.freaks, 0.01], [BEAT.peak, 0.02], [BEAT.off, 0.004]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1];
  if (f >= Bk.f) return { pos: Bk.pos, look: Bk.look, fov: Bk.fov, roll: Bk.roll ?? 0 };
  const Tn = Bk.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk.pos, Bk.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1], Tn = Bk.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  // the peak hop: a small deterministic bounce of the look point with BEAN's hops (shot 3)
  const hp = peakAt(id, f / FPS).hop;
  if (hp > 0) c.look = [c.look[0], c.look[1] + 0.012 * hp, c.look[2]];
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
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
