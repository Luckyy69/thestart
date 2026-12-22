// OWNER: lead. "Parking" (WHY YOU TURN DOWN THE MUSIC to look for a parking spot although you do not park with your ears). THE TWIST: eyes and ears share one limited brain power; a hard
// picture puzzle makes hearing fade ("inattentional deafness": Molloy, Griffiths, Chait & Lavie 2015; Macdonald & Lavie 2011). You are not silly: you are making room to see.
// Bean Stories short, timed to ~/parking-short/voice/words.json (words.ts). TOTAL 818 frames (27.27 s); the mix is exactly MIX_SAMPLES = 1308800 samples at 48 kHz.
//
// THE PICTURE IDEA: MUSIC IS A FROG. A small round green frog dances on a big square boombox on the back seat of BEAN's open mint car. It loses its music at 92, plays and is not heard at
//   440, blasts a whole cinema that never notices at 509, and turns it ALL the way up at 772 (the last laugh = the party of frame 0).
// THE METAPHOR: an EYE sign and an EAR sign on one roof share ONE store of light (`powerAt`). What the eye takes, the ear loses.
// ONE TABLE (the section THE TABLE) drives volume, car, lamps, frog beats, bounces, notes and light, for picture AND sound: `node out/parking/cues.mjs [out.json]` prints it.
//
// PLACES (metres, world; + z = toward the lens): STREET = one block: THE SQUARE (the car row in front of the magenta house, the free gap at x 0, z -3.1), the CANYON (z -1.6 .. 30, hook only) that the hook
//   drives down, THE ROOF (the two signs + the power box on the magenta house, z -6.4). CINE (200,0,0) = the drive-in screen; LOT (200,0,40) = the viewers' cars seen from the screen side.
// SAFETY + the gates G1-G7: /home/user/lookmatch/PARKING_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 818;
export const MIX_SAMPLES = 1308800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): solid from frame 0, gone at 55, before the cut 57; peak width .83 of the frame */
export const HOOK_LINES = ["WHY YOU", "TURN DOWN", "*THE MUSIC*"];
export const HOOK_OUT = 56, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.325, HOOK_SIZE = 132, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [15, 29];
export const CAP_OFF: [number, number] = [0, 57];
/** THE LOOP grid: 818 frames = 56 beats = 14 bars of 4/4 at 123.2 BPM; beat k starts at frame k * BEAT_P (sample round(k * MIX_SAMPLES / 56)) */
export const LOOP_N = 28, BEATS = 56;
export const BEAT_P = TOTAL / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF / WEF = the words) */
export const BEAT = {
  see: 57, brake: 57, turnFrog: WF.turn, down: WF.down, stare: WF.but, ears: WF.ears, silence: 160, creepCut: 172, note1: 196, pop1: 205, moon: WF.now, lift0: 232, lift1: 254,
  eyeOn: WF.eyes, earOn: WF.ears2, box: WF.share, power: WF.power, hard0: WF.eyes2, hard1: WF.hard, dim0: WF.your4, flick: WF.hearing, sleep: WF.fades, mute: 440,
  cine: WF.scientists, lot: WF.people, blast: 509, notice: WF.most, usLook: WF.it, room: WF.so2, park0: WF.youre3, park1: WF.see, end: WF.has, bubble: WF.happened, tell: WF.tell,
  labelsOff: 753, laugh: 757, knob: 772, loopBlink: 798, loopCut: 800, endF: TOTAL,
} as const;

export type Look = "neon" | "moon" | "cine" | "warm";
export type Place = "street" | "cinema";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 57, look: "neon", place: "street", light: "golden" },      // THE HOOK: the bouncing party car comes at us
  { id: 2, a: 57, b: 256, look: "neon", place: "street", light: "golden" },    // the gap -> DOWN -> not with your ears -> the silent creep -> the moon, up to the roofs
  { id: 3, a: 256, b: 477, look: "moon", place: "street", light: "golden" },   // SHARED POWER -> eyes too hard -> the ear falls asleep -> the frog without a sound
  { id: 4, a: 477, b: 617, look: "cine", place: "cinema", light: "golden" },   // THE TEST: the puzzle -> THE BLAST -> nobody notices
  { id: 5, a: 617, b: 698, look: "warm", place: "street", light: "golden" },   // making room -> the perfect park
  { id: 6, a: 698, b: TOTAL, look: "warm", place: "street", light: "golden" }, // HAPPENED TO YOU? -> the last laugh -> THE LOOP (hook run-up from 800)
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["neon", "moon", 217, 236, "street"],        // the clouds open, the round moon comes out: the city turns silver-blue
  ["moon", "warm", 617, 650, "street"],        // (shot 5 finishes the turn: the light flows back)
  ["warm", "neon", BEAT.knob, BEAT.knob + 8, "street"], // full volume: the neon party is back on
];
export const CUTS = [57, 92, 118, 153, 172, 194, 215, 232, 256, 291, 330, 351, 385, 409, 440, 477, 502, 538, 562, 589, 617, 657, 681, 698, 729, 757, 780, 800];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- helpers ----------------
/** eased piecewise keys [frame, ...values] */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
/** an impact SQUASH: -a at f0, springing back through 0 (use as sq: < 0 = squash) */
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.min(1, (f - f0 + 1) / 3) * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-18 .. 57) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const STREET: V3 = [0, 0, 0], CINE: V3 = [200, 0, 0], LOT: V3 = [200, 0, 40];
/** the kerb (pavement top KERB_H behind KERB_Z), the parking bays' centre line, the magenta house's front, its roof */
export const KERB_Z = -4.45, KERB_H = 0.13, BAY_Z = -3.1, FRONT_Z = -6.0, ROOF_Y = 5.4;
/** the parked neighbours (x) round THE GAP (x = 0): 0.22 m of air on each side of BEAN's car */
export const GAP_X = 0, BAY_DX = 1.72, ROW_X = [-5.16, -3.44, -1.72, 1.72, 3.44, 5.16];
/** THE CANYON (hook side only, sets): two rows of house fronts (x = +-CAN_X) from z CAN_Z0 to CAN_Z1, the magenta house with the signs closes the street */
export const CAN_X = 3.3, CAN_Z0 = -1.6, CAN_Z1 = 30;

/** THE CAR (car-local metres: x screen-right when it faces us, y up from the ground, z = its nose): a chubby round-cornered open box */
export const CAR = { W: 1.5, L: 2.2, rim: 0.86, bonnet: 0.8, wheelR: 0.25 } as const;
/** car-local stand points: the drivers' bases (their feet are hidden in the car), the boombox BASE centre on the back seat ledge (+ its size), the frog's base = the boombox top */
export const SEAT_BEAN: V3 = [0.302, 0.1, 0.05], SEAT_PAL: V3 = [-0.302, 0.1, 0.05], BOOM_SIZE: V3 = [1.04, 0.5, 0.32], BOOM: V3 = [0, 1.2, -0.72], FROG_AT: V3 = [0, 1.7, -0.7];
/** the car's stations: waiting beside the gap (57-657), parked in it (681-) */
export const WAIT: V3 = [-0.95, 0, 0.25], PARKED: V3 = [GAP_X, 0, BAY_Z];

/** THE SIGNS + THE BOX on the roof: centre (world), panel size (w, h); in the hook they stand further apart (cheated across a hard cut: the frog dances between them) */
export const SIGN_W = 3.1, SIGN_H = 2.0;
export const SIGN: Record<"eye" | "ear", V3> = { eye: [-1.72, 8.75, -6.35], ear: [1.72, 8.55, -6.35] };
export const SIGN_HOOK: Record<"eye" | "ear", V3> = { eye: [-2.75, 4.15, -4.9], ear: [2.75, 4.15, -4.9] };
export const signScale = (f: number) => (hookSide(f) ? 1.05 : 1);
export const signAt = (who: "eye" | "ear", f: number): V3 => (hookSide(f) ? SIGN_HOOK : SIGN)[who];
export const BOX: V3 = [0, 6.52, -6.1], BOX_SIZE: V3 = [3.3, 1.4, 0.9];

/** CINEMA: BEAN beside the screen; the screen's centre + size (its picture faces + z) */
export const BEAN_CINE: V3 = at(CINE, -0.33, 0, 0), SCREEN_C: V3 = at(CINE, 0.75, 3.35, -5.2), SCREEN_SIZE: [number, number] = [6.6, 4.3];
/** LOT: three cars [x, y, z, colour]: PAL + ADA in front, BO behind on the left, the FROG's mint car behind on the right (each row stands a step higher) */
export const LOT_CARS: { id: string; p: V3; col: string; sc: number }[] = [
  { id: "front", p: at(LOT, 0, 0, 0), col: "#ff6f5c", sc: 1 }, { id: "bo", p: at(LOT, -1.0, 0.72, -2.35), col: "#ffc23a", sc: 1 }, { id: "mint", p: at(LOT, 0.82, 0.72, -2.35), col: "#5fe0b4", sc: 1 },
];
const lotP = (i: number, q: V3): V3 => at(LOT_CARS[i].p, q[0], q[1], q[2]);

// ================================================================ THE TABLE ================================================================
/** VOLUME: what the boombox is set to, 0 .. 1.3 (notes, frog, bounces, windows follow this) */
export const volAt = (f0: number): number => {
  const f = f0;
  if (hookSide(f)) return 1;
  if (f < BEAT.down) return 1;
  if (f < 256) return k1(f, [[92, 1], [94, 0.05], [118, 0.05], [160, 0.02], [195, 0.02], [197, 0.12], [205, 0.12], [207, 0], [256, 0]]);
  if (f < 477) return k1(f, [[262, 0], [278, 0.06], [284, 0.34], [409, 0.34], [430, 0.34], [436, 1], [477, 1]]);   // (from 436 the frog plays with all its might ... and no sound comes: heardAt)
  if (f < 617) return f < BEAT.blast ? 0.1 : k1(f, [[BEAT.blast, 1.3], [562, 1.15], [589, 0.7], [597, 0.1]]);
  return f < BEAT.knob ? k1(f, [[617, 0.1], [657, 0.12], [681, 0.3], [752, 0.3], [758, 0]]) : k1(f, [[BEAT.knob, 0.6], [BEAT.knob + 3, 1.15], [BEAT.loopCut, 1]]);
};
/** HEARD: how loud WE hear it (the mix), 0 .. 1.3, and BRIGHT 0..1 (1 = the open sound, 0 = deeply low-passed) */
export const heardAt = (f: number): number => (f >= 256 && f < 477 ? k1(f, [[256, 0.03], [277, 0.03], [282, 0.34], [377, 0.32], [385, 0.24], [409, 0.2], [416, 0.12], [430, 0.0], [477, 0.0]]) : f >= 477 && f < 617 ? (f < BEAT.blast ? 0.1 : k1(f, [[509, 1.3], [512, 1.2], [520, 0.24], [562, 0.16], [600, 0.08], [617, 0.1]])) : volAt(f));
export const brightAt = (f: number): number => (hookSide(f) || f < 92 || f >= BEAT.knob ? 1 : f < 256 ? 0.12 : f < 477 ? k1(f, [[277, 0.2], [284, 0.7], [377, 0.65], [409, 0.35], [430, 0]]) : f < 617 ? (f < BEAT.blast ? 0.3 : k1(f, [[509, 1], [512, 0.9], [520, 0.08], [617, 0.1]])) : k1(f, [[617, 0.2], [657, 0.35], [681, 0.75], [757, 0.75]]));
/** THE BEAT PULSE 0..1: a sharp hit on every beat, decaying (the picture's bounce clock) */
export const pulseAt = (f: number) => { const g = loopF(f) / BEAT_P, u = g - Math.floor(g + 1e-6); return Math.exp(-u * 4.2); };
/** the beat hop: one round hop per beat, LANDING on the beat (0 on the beat, 1 in the middle) */
export const beatHop = (f: number) => { const g = loopF(f) / BEAT_P, u = g - Math.floor(g + 1e-6); return Math.sin(Math.PI * u); };
/** the beats (frames) that are played loud enough to bounce something */
export const LOUD_BEATS = Array.from({ length: BEATS }, (_, k) => k * BEAT_P).filter((b) => volAt(b) > 0.5 && !(b > 430 && b < 477) && !(b > 477 && b < 617));

/** THE BLAST: 5 frames BEFORE the word "sound" (514), so the hit is heard alone; [frame, strength] of the blast + its echoes */
export const BLASTS: [number, number][] = [[BEAT.blast, 1], [523, 0.4], [542, 0.4]];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what]: camera bump + car squash + dust / ripples + a thud in the sound */
export type Ev = { f: number; kick: number; id: string };
export const EVENTS: Ev[] = [
  { f: 24, kick: 0.6, id: "puddle" }, { f: 60, kick: 1.1, id: "brake" }, { f: 92, kick: 0.9, id: "down" },
  { f: 176, kick: 0.22, id: "creep" }, { f: 182, kick: 0.22, id: "creep" }, { f: 188, kick: 0.22, id: "creep" }, { f: 205, kick: 0.15, id: "notePop" },
  { f: 263, kick: 0.5, id: "eyeOn" }, { f: 278, kick: 0.5, id: "earOn" }, { f: 330, kick: 0.6, id: "power" }, { f: 432, kick: 0.5, id: "earSleep" },
  { f: 509, kick: 1.6, id: "blast" }, { f: 523, kick: 0.9, id: "blast2" }, { f: 542, kick: 0.9, id: "blast2" }, { f: 681, kick: 0.45, id: "parked" }, { f: 772, kick: 1.4, id: "fullPower" },
];
/** the creep: the car's tiny steps (frame, dz m) */
export const CREEPS: [number, number][] = [[176, -0.09], [182, 0.12], [188, -0.07]];

/** THE CAR at frame f (mint car; street shots): base (world, on the ground), yaw / pitch (nose down +) / roll (rad), hop (m), sq (squash < 0), speed (m / frame, + = forward) */
export type CarState = { p: V3; yaw: number; pitch: number; roll: number; hop: number; sq: number; speed: number };
export const HOOK_V = 0.11, HOOK_Z = 11;
export const carAt = (f: number): CarState => {
  const o: CarState = { p: [0, 0, 0], yaw: 0, pitch: 0, roll: 0, hop: 0, sq: 0, speed: 0 }, v = volAt(f), loud = v > 0.5 && !(f >= 256 && f < 617);
  if (hookSide(f)) { const w = clockOf(f); o.p = [0.16 * cycSin(f, 0.25), 0, HOOK_Z + HOOK_V * w]; o.speed = HOOK_V; o.yaw = 0.07 * cycSin(f, 0.25, 0.25); }
  else if (f < BEAT.park0) {
    const u = clamp01((f - 57) / 9), e = 1 - Math.pow(1 - u, 2.4); let dz = -0.62 * (1 - e);
    for (const [f0, d] of CREEPS) { dz += d * smooth((f - f0) / 3); o.pitch += Math.sign(d) * -0.035 * win(f, f0, f0 + 6, 1.5, 4); }
    o.p = at(WAIT, 0, 0, dz); o.speed = f < 66 ? 0.12 * (1 - u) : 0; o.pitch += f >= 57 ? 0.11 * Math.exp(-Math.max(0, f - 61) / 4) * Math.cos(Math.max(0, f - 61) * 0.62) * smooth((f - 57) / 4) : 0;   // (everything tips forward)
  } else if (f < BEAT.park1) {
    const u = (f - BEAT.park0) / (BEAT.park1 - BEAT.park0), x = glide(u * 1.45), z = glide((u - 0.1) / 0.9);   // ONE smooth S: sideways first, then straight back into the gap
    o.p = [WAIT[0] + (PARKED[0] - WAIT[0]) * x, 0, WAIT[2] - 0.04 + (PARKED[2] - WAIT[2] + 0.04) * z]; o.yaw = -0.3 * Math.pow(Math.sin(Math.PI * clamp01(u * 1.2)), 2); o.roll = 0.03 * Math.sin(2 * Math.PI * clamp01(u * 1.2)); o.speed = -0.13 * Math.sin(Math.PI * u);
  } else { o.p = [...PARKED]; const d = f - BEAT.park1; o.pitch = d < 24 ? -0.05 * Math.exp(-d / 4) * Math.cos(d * 0.7) : 0; o.sq = 0.8 * jolt(f, BEAT.park1, 0.07, 4); o.hop = d > 4 && d < 13 ? 0.05 * Math.sin(((d - 4) / 9) * Math.PI) : 0; }
  if (loud) { o.hop += 0.055 * v * beatHop(f); o.sq -= 0.05 * v * pulseAt(f); o.roll += 0.022 * v * cycSin(f, 0.5); }
  if (hookSide(f)) o.sq += jolt(clockOf(f), 24, 0.07); if (f >= 57 && f < 92) o.sq += jolt(f, 60, 0.07);
  if (f >= BEAT.knob && f < BEAT.loopCut) { const d = f - BEAT.knob; o.hop += d < 9 ? 0.2 * Math.sin((d / 9) * Math.PI) : 0; o.sq += jolt(f, BEAT.knob + 9, 0.1); }   // the parked car HOPS
  return o;
};
/** car-local -> world at frame f */
export const carPoint = (f: number, q: V3): V3 => { const c = carAt(f), a = Math.cos(c.yaw), b = Math.sin(c.yaw), y = q[1] * (1 + c.sq) + c.hop; return [c.p[0] + q[0] * a + q[2] * b, c.p[1] + y - c.pitch * q[2] + c.roll * -q[0], c.p[2] - q[0] * b + q[2] * a + c.pitch * q[1] * 0.6]; };
/** a LOT car's blast hop: everything is blown FORWARD at BLASTS (+ two smaller shoves) and rocks back */
export const lotCarAt = (i: number, f: number): CarState => {
  const o: CarState = { p: [...LOT_CARS[i].p], yaw: 0, pitch: 0, roll: 0, hop: 0, sq: 0, speed: 0 }, lag = i === 0 ? 1.5 : 0;
  for (const [e, a] of BLASTS) { const d = f - e - lag; if (d < 0) continue; o.hop += d < 8 ? 0.1 * a * Math.sin((d / 8) * Math.PI) : 0; o.pitch += 0.1 * a * smooth(d / 2) * Math.exp(-d / 6) * Math.cos(d * 0.4); o.p[2] += 0.1 * a * smooth(d / 5); o.sq += jolt(f, e + lag + 8, 0.05 * a); }
  if (i === 2 && f >= BEAT.blast && f < 589) o.hop += 0.03 * beatHop(f); return o;
};
export const lotPoint = (i: number, f: number, q: V3): V3 => { const c = lotCarAt(i, f); return [c.p[0] + q[0], c.p[1] + q[1] * (1 + c.sq) + c.hop - c.pitch * q[2], c.p[2] + q[2] + c.pitch * q[1] * 0.6]; };

/** (in the box the golden store lies on the side it FEEDS: left = under the eye) THE SHARED POWER: k -1 (all light on the EAR side) .. +1 (all on the EYE side) = where the golden store lies in the box; eye + ear = the lamps' power 0..1 (.5 + .5 = the whole store);
 *  sleep 0..1 = the ear sign's eyelid-like droop (props), pop = a flash on switching on */
export type Power = { k: number; eye: number; ear: number; store: number; sleep: number; popEye: number; popEar: number };
export const powerAt = (f: number): Power => {
  let k = 0, on = 1, onE = 1, onA = 1;
  if (!hookSide(f)) {
    if (f < 256) on = 1 - smooth((f - 219) / 14);                                 // (the moon takes over: both signs go dark before we reach them)
    else if (f < 477) { onE = smooth((f - 262) / 2.5); onA = smooth((f - 277) / 2.5); k = k1(f, [[299, 0], [311, 0.62], [317, 0.62], [329, -0.62], [333, -0.5], [345, 0], [357, 0.05], [364, 0.3], [371, 0.36], [379, 0.55], [387, 0.72], [409, 0.72], [418, 0.82], [432, 1]]); }
    else if (f < 698) k = k1(f, [[617, 0], [626, 0], [648, 0.8], [681, 0.8], [698, 0.3]]);
    else k = k1(f, [[698, 0.3], [712, 0]]);
  }
  const fl = f >= 414 && f < 434 ? 0.5 + 0.5 * Math.sin(f * 2.1) * Math.sin(f * 1.27) : 1, eye = 0.5 + 0.5 * k, ear = (0.5 - 0.5 * k) * fl;
  return { k, eye: on * onE * eye, ear: on * onA * ear, store: on * Math.max(onE, onA), sleep: f >= 256 && f < 477 ? smooth((f - 428) / 8) : 0, popEye: f >= 256 ? Math.exp(-Math.max(0, f - 263) / 3) * (f >= 262 && f < 290 ? 1 : 0) : 0, popEar: f >= 277 && f < 300 ? Math.exp(-Math.max(0, f - 278) / 3) : 0 };
};
/** THE CITY LIGHT: L / R = the windows on the eye / ear side (1 = normal), extra = the windows that are normally dark (all on at 772), pulse = the beat flicker, moon 0..1 */
export const cityAt = (f: number): { L: number; R: number; extra: number; pulse: number; moon: number; clouds: number } => {
  const v = volAt(f), pulse = (hookSide(f) || f < 92 || f >= BEAT.knob ? v : 0) * pulseAt(f), quiet = f >= 256 && f < 477 ? smooth((f - 409) / 27) : f >= 617 && f < 657 ? 0.4 * (1 - smooth((f - 640) / 16)) : 0;
  const moon = f >= 215 && f < 477 ? smooth((f - 217) / 15) : f >= 617 && f < 800 ? 0.75 : 0;
  return { L: 1 + (f >= 351 && f < 477 ? 0.25 * smooth((f - 362) / 23) : 0), R: 1 - 0.86 * quiet, extra: f >= BEAT.knob && f < BEAT.loopCut ? smooth((f - BEAT.knob) / 3) : hookSide(f) ? 0.55 : 0, pulse, moon, clouds: f < 215 || hookSide(f) ? 0 : smooth((f - 216) / 22) };
};

// ---------------- THE MUSIC NOTES (visible volume): car-local paths behind the heads, never in front of a person ----------------
export type Note = { i: number; f0: number; life: number; sd: -1 | 1; kind: "note" | "two" | "sq"; col: string; s: number; where: "car" | "lot"; a: number; r: number; tiny?: boolean };
export const NOTE_COL = ["#ffd23a", "#ff4fa0", "#36e0e8", "#8dff5a", "#ff8a3a", "#b98aff"];
const mkNote = (i: number, f0: number, where: Note["where"], big = 1, o: Partial<Note> = {}): Note => ({ i, f0, life: 24 + 12 * hash2(i, 1), sd: i % 2 ? 1 : -1, kind: i % 3 === 2 ? "sq" : i % 5 === 1 ? "two" : "note", col: NOTE_COL[(i * 5 + (i >> 2)) % 6], s: big * (i % 3 === 2 ? 0.13 : 0.26 + 0.14 * hash2(i, 2)), where, a: 0.12 + 0.95 * hash2(i, 3), r: 0.4 + 0.75 * hash2(i, 4), ...o });
/** hook clock: a note every 2.4 frames from -44 to 91 (clock w; the ones after 57 on the plain clock) */
export const NOTES: Note[] = [
  ...Array.from({ length: 58 }, (_, i) => mkNote(i, -46 + i * 2.4, "car")),
  mkNote(80, 196, "car", 0.62, { kind: "note", life: 40, sd: 1, col: "#ffd23a", a: 0.9, r: 0.3, tiny: true }),
  ...Array.from({ length: 56 }, (_, i) => mkNote(100 + i, BEAT.blast + (i < 24 ? i * 0.2 : 5 + (i - 24) * 1.5), "lot", 1.25, { life: 26 + 14 * hash2(i, 5), r: 0.5 + 2.3 * hash2(i, 6), a: 0.05 + 1.35 * hash2(i, 7) })),
  ...Array.from({ length: 24 }, (_, i) => mkNote(200 + i, BEAT.knob + (i < 12 ? i * 0.3 : 4 + (i - 12) * 1.7), "car", 1.1)),
];
export type NState = { on: boolean; p: V3; s: number; rz: number; drop: number };
const NOFF: NState = { on: false, p: [0, -9, 0], s: 0, rz: 0, drop: 0 };
export const noteAt = (n: Note, f0: number): NState => {
  const hk = hookSide(f0), f = clockOf(f0); if (n.where === "lot" ? shotAt(f0).id !== 4 : shotAt(f0).place !== "street") return NOFF;
  if (n.f0 < 100 && f >= 122) return NOFF; if (n.f0 >= BEAT.knob && hk) return NOFF; if (f < n.f0) return NOFF;
  const drop = n.f0 < 92 && f0 >= 92 && f0 < 122 ? f0 - 92 : 0, g = (drop ? 92 : f) - n.f0, u = g / n.life; if (u >= 1) return NOFF;
  const org = (q: V3): V3 => (n.where === "lot" ? lotPoint(2, f0, q) : carPoint(drop ? 92 : f0, q));
  if (n.tiny) { if (f >= BEAT.pop1) return NOFF; const k = smooth(g / 4); return { on: true, p: org([0.34 * 1 + 0.02 * g * 0.3, FROG_AT[1] + 0.12 + 0.02 * g, FROG_AT[2] + 0.05]), s: n.s * k, rz: 0.2 * Math.sin(g * 0.6), drop: 0 }; }
  // burst: out of the speaker, up in a round arc, floating, wobbling
  const e = 1 - Math.pow(1 - u, n.where === "lot" || n.f0 >= BEAT.knob ? 5.5 : 2.2), x = n.sd * (0.5 + n.r * Math.cos(n.a) * e), y = BOOM[1] + 0.3 + n.r * Math.sin(n.a) * e + 0.35 * u, z = BOOM[2] - 0.12 - 0.7 * e * hash2(n.i, 8), wob = 0.06 * Math.sin(f * 0.35 + n.i);
  const p = org([x + wob, y, z]); let s = n.s * smooth(g / 4) * (1 - smooth((u - 0.72) / 0.28)), rz = 0.35 * Math.sin(f * 0.22 + n.i * 2);
  if (drop) { // THE LEAVES: they lose their lift at 92 and swing down to the ground on both sides
    const D = 12 + 9 * hash2(n.i, 9), d = clamp01(drop / D), y0 = p[1], yG = 0.06; p[1] = y0 + (yG - y0) * Math.pow(d, 1.7); p[0] += n.sd * 0.25 * d + 0.16 * Math.sin(d * 9 + n.i) * (1 - d); rz = 0.7 * Math.sin(d * 9 + n.i) * (1 - d) + 1.35 * n.sd * smooth(d); s = Math.max(s, n.s * 0.75) * (1 - smooth((drop - 23) / 5));
    if (Math.abs(p[0] - WAIT[0]) < 0.34) p[0] = WAIT[0] + n.sd * 0.34;
  }
  return { on: s > 0.01, p, s, rz, drop };
};

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Who = "bean" | "pal" | "ada" | "bo" | "frog";
export type Costume = "bean" | "labcoat" | "pal" | "ada" | "bo" | "frog";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
/** on; p = base (world); car = sits in a car (the arms hang down inside it: no hands, no legs drawn); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right);
 *  turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut); look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush;
 *  happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); arm, armUp (m, standing only); worry (px); ear 0..1 (BEAN's ears wiggle out); blow 0..1 (hair blown forward);
 *  THE FROG also: sulk 0..1 (offended: flat, cheeks out) */
export type Pose = { on: boolean; car: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; arm: number; armUp: number; worry: number; ear: number; blow: number; sulk: number; costume: Costume };
const P0 = (who: Who, p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, car: who !== "frog", p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, arm: 0, armUp: 0, worry: 0, ear: 0, blow: 0, sulk: 0, costume: who, ...o });
const OFF: Pose = { ...P0("bean", [0, -50, 0]), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.65 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 3.2) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) - 0.75 * sq * (1 - smooth((f - f0 + 1) / 3.6)) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.3], [1, -0.65], [2, -0.9], [3, -0.55], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const hop = (o: Pose, f: number, f0: number, h?: number, n?: number, an?: number, sq?: number) => { const q = hopA(f, f0, h, n, an, sq); o.hop += q.y; o.sq += q.sq; };
/** the eyes run ahead of the head by 2 frames */
const lead = (T: (f: number) => number, f: number, k = 1.9) => Math.max(-1, Math.min(1, k * T(f + 2)));

/** the party groove (vol > .5): head bob on the beat, sway on the half beat; ph = 0 / 1 (opposite sway), a = size */
const groove = (o: Pose, f: number, ph: number, a = 1) => { const v = Math.min(1, volAt(f)), s = cycSin(f, 0.5, ph * 0.5); o.hop += 0.03 * a * v * beatHop(f + 1.5); o.sq -= 0.045 * a * v * pulseAt(f - 1); o.lean += 0.012 * a * v * s; o.tilt += 0.12 * a * v * cycSin(f, 0.5, ph * 0.5 - 0.07); o.bend += 0.014 * a * v * s; };

/** THE FROG on the boombox, all film long */
const frogAct = (f: number): Pose => {
  const id = shotAt(f).id, w = clockOf(f), hk = hookSide(f);
  if (id === 4) {
    if (f < 502) return OFF;
    const o = P0("frog", lotPoint(2, f, FROG_AT)), T = (x: number) => mv(x, 0, [[590, 6, -0.7], [597, 6, 0.5], [603, 7, 0]]);
    if (f < BEAT.blast) { o.sq = -0.2 * smooth((f - 502) / 6); o.lidL = o.lidR = 0; o.wide = 0.6; o.brow = 8; o.mouth = "purse"; o.mk = 1; }   // (a deep breath, one naughty look at us)
    else if (f < 589) { const s = cycSin(f, 1); o.happy = f < 566 ? 1 : 0; o.mouth = "grin"; o.mk = 1; o.hop = 0.2 * win(f, 509, 521, 5, 6) + 0.12 * beatHop(f); o.sq = -0.12 * pulseAt(f) + 0.1 * win(f, 509, 517, 2, 5); o.lean = 0.16 * s; o.tilt = 0.12 * s; if (f >= 566) { o.wide = 0.8; o.mouth = "o"; o.mk = 0.3; } }
    else { o.turn = T(f); o.look = [lead(T, f), f < 603 ? 0.35 : 0.03]; o.wide = k1(f, [[589, 1], [600, 0.8], [605, 0.2]]); o.mouth = f < 603 ? "o" : "flat"; o.mk = 0.3; o.sq = k1(f, [[589, 0], [597, 0], [604, -0.09]]); const b = Math.max(0.42 * smooth((f - 602) / 4), lidEnv(f, 609, 2, 2, 2)); o.lidL = o.lidR = b; o.sulk = 0.8 * smooth((f - 602) / 5); }
    return o;
  }
  const o = P0("frog", carPoint(f, FROG_AT));
  if (hk || f < BEAT.down) {   // THE DANCE: eyes shut with joy, the whole round body
    o.happy = 1; o.mouth = "grin"; o.mk = 1; o.blush = 1; o.hop = 0.1 * beatHop(f); o.sq = -0.15 * pulseAt(f) + 0.06 * beatHop(f); o.lean = 0.17 * cycSin(f, 0.5); o.tilt = 0.14 * cycSin(f, 0.5, -0.08); o.turn = 0.4 * cycSin(f, 0.25);
    if (!hk && f > 86) { const k = smooth((f - 86) / 4); o.lean *= 1 - k; o.tilt *= 1 - k; }
  } else if (f < 118) {        // SHOCK: frozen in mid-dance; the eyes follow the falling notes; a slow, deeply offended look
    const T = (x: number) => mv(x, 0, [[98, 4, -0.5], [104, 4, 0.5], [110, 5, 0, 0.05, 0.05]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[92, 0], [97, 0.2], [108, 0.7], [112, 0.03]])]; o.wide = k1(f, [[92, 1], [109, 1], [113, 0.25]]); o.mouth = f < 110 ? "o" : "frown"; o.mk = f < 110 ? 0.7 : 1; o.sq = 0.12 * win(f, 92, 100, 1, 6) + k1(f, [[108, 0], [113, -0.1]]); o.brow = k1(f, [[92, 16], [108, 14], [113, -10]]); o.sulk = smooth((f - 109) / 4); o.lidL = o.lidR = 0.3 * smooth((f - 110) / 3);
  } else if (f < 256) {        // SULKING; one hopeful tiny note (196) that BEAN's look pops (205)
    const hp = win(f, 194, 206, 2, 1), T = (x: number) => mv(x, -0.35, [[153, 5, 0.3], [172, 5, 0], [204, 4, -0.5], [210, 4, 0], [219, 6, 0.15]]); o.turn = T(f); o.look = [lead(T, f), f > 219 ? -0.7 : 0.05]; o.sulk = f < 215 ? 1 - hp : 0.3; o.mouth = hp > 0.3 ? "smile" : f >= 205 && f < 210 ? "o" : "frown"; o.mk = 0.8; o.brow = -8 + 16 * hp + (f > 217 ? 14 : 0); o.lidL = o.lidR = f < 215 ? 0.34 * (1 - hp) : 0; o.happy = win(f, 197, 204); o.sq = -0.08 + 0.1 * hp + jolt(f, 205, 0.12); o.lean = 0.12 * hp * Math.sin((f - 196) * 0.7); o.wide = Math.max(win(f, 205, 212, 1, 4), f > 219 ? 0.7 : 0);
  } else if (f < 477) {
    if (f < BEAT.mute) { o.look = [0, -0.6]; o.pitch = -0.4; o.wide = 0.5; o.sq = 0.02 * cycSin(f, 1); }
    else {                      // IT PLAYS WITH ALL ITS MIGHT ... AND NOTHING COMES OUT: one eye opens; the frog looks at the box; the box; at us
      const T = (x: number) => mv(x, 0, [[461, 5, 0.35], [468, 5, 0]]), d = 1 - smooth((f - 451) / 3); o.happy = f < 452 ? 1 : 0; o.mouth = f < 452 ? "grin" : f < 468 ? "o" : "flat"; o.mk = f < 452 ? 1 : 0.4; o.hop = 0.1 * beatHop(f) * d; o.sq = (-0.15 * pulseAt(f) + 0.06 * beatHop(f)) * d; o.lean = 0.17 * cycSin(f, 0.5) * d; o.tilt = 0.14 * cycSin(f, 0.5, -0.08) * d; o.lidL = f >= 452 && f < 456 ? 0.9 : 0; o.wide = f < 452 ? 0 : k1(f, [[452, 0.8], [470, 0.4]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[455, 0.03], [458, 0.95], [467, 0.95], [470, 0.03]])]; o.pitch = k1(f, [[455, 0], [459, 0.8], [467, 0.8], [471, 0]]); hop(o, f, 462, 0.06, 5, 2, 0.16); o.brow = f > 452 ? 8 : 0; }
  } else if (f < BEAT.laugh) { const T = (x: number) => mv(x, 0.4, [[640, 6, -0.4], [657, 6, 0], [700, 6, 0.4], [716, 6, -0.4], [736, 6, 0.3], [750, 5, -0.4]]); o.turn = T(f); o.look = [lead(T, f), 0.1]; const s = f < 657 ? 0.8 : f < 681 ? 0.2 : 0.35; o.sulk = s; o.lidL = o.lidR = 0.3 * s; o.mouth = f >= 657 && f < 698 ? "smile" : "flat"; o.mk = 0.4; o.wide = win(f, 658, 690, 4, 6) * 0.6; o.sq = -0.05 * s + jolt(f, 682, 0.08); o.lean = o.turn * 0.04; }
  else {                        // THE LAST LAUGH: silence. The eyes slide to us ... a wicked smile ... crouch ... STOMP on the box 772: ALL THE WAY UP
    const T = (x: number) => mv(x, -0.4, [[760, 6, 0, 0.05, 0.04]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.wide = f < BEAT.knob ? 0.45 : 0; o.lidL = o.lidR = f < BEAT.knob ? k1(f, [[757, 0.35], [766, 0.35], [770, 0.1]]) : 0; o.mouth = f < 763 ? "flat" : "grin"; o.mk = f < 763 ? 0.4 : f < 772 ? 0.6 : 1; o.bR = 14 * win(f, 764, 772, 2, 1);
    if (f < BEAT.knob) hop(o, f, 767, 0.17, 5, 4, 0.18); else { const v = 1; o.happy = 1; o.blush = 1; const k = smooth((f - 774) / 4); o.hop = 0.13 * v * beatHop(f) * k; o.sq = -0.17 * pulseAt(f) * k + jolt(f, 772, 0.2) + 0.06 * beatHop(f) * k; o.lean = 0.19 * cycSin(f, 0.5) * k; o.tilt = 0.14 * cycSin(f, 0.5, -0.08) * k; o.turn = 0; }
  }
  return o;
};
const partyBoys = (who: "bean" | "pal", f: number): Pose => { const b = who === "bean", w = clockOf(f), o = P0(who, carPoint(f, b ? SEAT_BEAN : SEAT_PAL)); groove(o, f, b ? 0 : 1); o.mouth = "grin"; o.mk = 1; o.blush = 0.9; o.turn = (b ? -0.12 : 0.12) + 0.14 * cycSin(f, 0.25, b ? 0 : 0.5); o.happy = b ? Math.max(win(w, 4, 15), win(w, -14, -6)) : Math.max(win(w, 24, 38), win(w, -6, 2)); o.brow = 6; o.sq += jolt(w, 25, 0.06); o.wide = 0.15 * win(w, 23, 34); if (b) { o.wide = Math.max(o.wide, 0.7 * win(w, 40, 90, 6, 1)); o.look = [k1(w, [[38, 0], [43, 0.6], [57, 0.6]]), 0.05]; } return o; };
const boys = (who: "bean" | "pal", f: number): Pose => {
  const b = who === "bean", L = b ? 0 : 2; if (f >= 92 && f < 118) return OFF;   // (the frog's single)
  const o = P0(who, carPoint(f, b ? SEAT_BEAN : SEAT_PAL));
  if (f < 118) {
    // 57 SEEN: thrown forward by the brake, eyes huge on the gap (behind on the right); 68 he turns round to the frog, a big serious face
    const T = (x: number) => (b ? mv(x, 0.2, [[57, 5, 0.6], [68, 7, -0.62]]) : mv(x, 0, [[61, 6, 0.55], [80, 6, 0.3]])); o.turn = T(f); o.look = [lead(T, f), b && f > 72 ? -0.3 : 0.05]; o.wide = b ? k1(f, [[57, 0.8], [68, 0.8], [76, 0.25]]) : 0.5; o.brow = b ? k1(f, [[57, 14], [68, 12], [77, -14]]) : 10; o.mouth = b ? (f < 70 ? "o" : "flat") : "o"; o.mk = b && f >= 70 ? 1 : 0.3; o.sq = 0.06 * win(f, 57, 62) + jolt(f, 62 + L, 0.1); o.pitch = 0.5 * win(f, 58, 68, 3, 5); o.bend = 0.03 * o.turn; o.lean = b ? k1(f, [[70, 0], [80, -0.05]]) : 0; o.hop += 0.025 * volAt(f) * beatHop(f) * (b ? 0.2 : 1);
  } else if (f < 215) {
    if (b) { // THE STARE: huge eyes, purse, he leans over the wheel; 153 the ears wiggle ONCE; the creep; 203 one look pops the note
      const T = (x: number) => mv(x, 0.3, [[118, 6, 0.42], [153, 4, 0], [173, 5, 0.3], [179, 4, -0.3], [185, 4, 0.3], [200, 4, -0.62, 0.1, 0.05], [210, 5, 0.3]]); o.turn = T(f); o.look = [f >= 172 && f < 194 ? lead(T, f) : f < 153 ? 0.35 : f < 172 ? 0 : lead(T, f), f < 153 ? 0.1 : f >= 200 && f < 210 ? -0.4 : 0.03]; o.wide = f >= 200 && f < 210 ? 0.3 : 1; o.brow = k1(f, [[118, -4], [126, -9], [150, -9], [154, 14], [168, 8], [174, -8], [200, -8], [203, -15], [212, -6]]); o.mouth = f >= 153 && f < 172 ? "flat" : "purse"; o.mk = 0.8; o.lean = k1(f, [[118, 0], [128, 0.035], [150, 0.035]]); o.neck = 0.02 * win(f, 120, 152, 6, 3); o.ear = f >= 154 && f < 170 ? Math.abs(Math.sin(((f - 154) / 16) * Math.PI * 3)) * (1 - 0.5 * (f - 154) / 16) : 0; o.blush = 0.85; for (const [c] of CREEPS) o.sq += jolt(f, c + 1, 0.05); }
    else { // PAL: BEAN's ears? the car? us?
      const T = (x: number) => mv(x, 0.2, [[119, 5, 0.4], [132, 5, -0.35], [142, 5, 0], [173, 5, 0.5], [190, 5, 0], [203, 4, 0.5]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[119, 0], [124, 0.05], [131, 0.05], [134, 0.8], [140, 0.8], [143, 0.03]])]; o.tilt = k1(f, [[118, 0], [124, -0.08], [132, 0.05], [143, 0.12], [172, 0]]); o.brow = 5; o.bL = 12 * win(f, 142, 153, 3, 1); o.bR = 12 * win(f, 121, 132, 3, 2); o.mouth = f < 142 ? "smile" : "crook"; o.mk = 0.4; for (const [c] of CREEPS) o.sq += jolt(f, c + 2, 0.06); o.wide = f >= 172 ? 0.5 : 0.1; if (f >= 153 && f < 172) o.on = false; }
  } else if (f < 256) { const T = (x: number) => mv(x, b ? 0.3 : -0.2, [[217 + L, 6, 0]]); o.turn = T(f); o.look = [0, k1(f, [[216, 0.03], [220 + L, -0.9]])]; o.pitch = k1(f, [[217, 0], [226 + L, -0.9]]); o.wide = 0.6; o.mouth = "o"; o.mk = 0.2; o.brow = 12; o.neck = 0.015; }
  else if (f < 477) {
    if (f >= 351 && !b) return OFF; if ((f >= 291 && f < 351) || f >= 409) return OFF;
    if (f < 291) { // the EYE sign lights up: his eyes flash wide; the EAR sign: his ears wiggle
      const T = (x: number) => mv(x, 0, [[263 + L, 5, -0.3], [278 + L, 5, 0.3]]); o.turn = T(f); o.look = [lead(T, f), -0.7]; o.pitch = -0.6; o.wide = k1(f, [[256, 0.2], [262, 0.2], [265, 1], [276, 0.8], [291, 0.6]]); o.sq = jolt(f, 263 + L, 0.05) + jolt(f, 278 + L, 0.05); o.ear = b ? win(f, 277, 291, 2, 3) * Math.abs(Math.sin((f - 277) * 0.7)) : 0; o.mouth = f < 278 ? "smile" : "grin"; o.mk = 0.6; o.brow = 9; }
    else { // EYES TOO HARD: they grow, he trembles with effort, rosy cheeks
      const k = k1(f, [[354, 0.3], [364, 0.6], [378, 0.8], [386, 1]]); o.wide = 1; o.brow = -4 - 12 * k; o.mouth = "purse"; o.mk = 1; o.blush = 0.6 + 0.4 * k; o.lean = 0.012 * k * Math.sin(f * 1.9); o.sq = -0.03 * k + jolt(f, 370, 0.05) + jolt(f, 377, 0.05) + jolt(f, 385, 0.04); o.shrug = 0.025 * k; o.look = [0.25 * Math.sin(f * 0.21), 0.06]; o.neck = 0.02 * k; }
  } else if (f < 698) { // MAKING ROOM: calm; the light flows back; the perfect glide; a small proud bounce
    const T = (x: number) => mv(x, 0, [[619 + L, 6, b ? -0.3 : 0.35], [633 + L, 6, 0], [657, 6, 0.45], [672, 6, -0.15], [683 + L, 5, b ? -0.35 : 0.35]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 657 ? "smile" : f < 681 ? (b ? "purse" : "o") : "grin"; o.mk = f < 657 ? 0.7 : f < 681 ? 0.3 : 1; o.wide = k1(f, [[617, 0.1], [655, 0.1], [660, 0.7], [680, 0.7], [684, 0.1]]); o.brow = 5; o.happy = win(f, 686 + L, 696 + L); o.sq = 0.02 * win(f, 622, 634, 5, 5) + jolt(f, 681, 0.05); o.lean = k1(f, [[657, 0], [665, 0.05], [676, -0.03], [683, 0]]); o.bend = -0.4 * o.lean; hop(o, f, 684 + L, 0.035, 7, 4, 0.07); o.blush = 0.9;
  } else {
    const s = b ? -1 : 1, T = (x: number) => mv(x, 0.35 * s, [[701 + L, 5, 0], [719 + L, 5, 0.3 * s], [729 + L, 5, 0], [746 + L, 5, 0.35 * s], [758 + L, 5, 0], [774 + L, 4, 0.5 * s], [782 + L, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 757 ? "grin" : f < 772 ? "smile" : f < 780 ? "o" : "grin"; o.mk = f < 757 ? 1 : f < 772 ? 0.4 : 0.8; o.blush = 0.95; o.brow = k1(f, [[698, 5], [708, 9], [730, 5], [736, 10], [757, 5], [772, 5], [774, 16], [784, 7]]);
    if (f < 757) { hop(o, f, 706 + L, 0.035, 8, 4, 0.065); hop(o, f, 734 + L, 0.035, 8, 4, 0.065); o.happy = Math.max(win(f, 708 + L, 717 + L), win(f, 736 + L, 745 + L)); o.tilt = s * k1(f, [[698, 0], [710, -0.07], [722, 0.03], [737, -0.06], [750, 0]]); }
    else if (f < BEAT.knob) { const c = 0.85 * win(f, 759 + L, 773, 2, 1); o.lidL = o.lidR = c; o.sq = 0.012 * Math.sin((f - 757) * 0.3); }   // (eyes shut, enjoying the silence)
    else { hop(o, f, 773, 0.06, 9, 1, 0.12); o.wide = win(f, 772, 784, 1, 4); o.shrug = 0.03 * win(f, 772, 784, 1, 5); if (f > 782) { groove(o, f, b ? 0 : 1); o.happy = win(f, 785 + L, 797); } o.blow = win(f, 772, 792, 1.5, 8); }
  }
  return o;
};
const cineAct = (who: Who, f: number): Pose => {
  if (who === "bean") {
    if (f >= 502) return OFF; const o = P0("bean", BEAN_CINE, { car: false, costume: "labcoat" }), T = (x: number) => mv(x, 0, [[484, 6, 0.55], [494, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[482, 0.03], [486, -0.4], [492, -0.4], [496, 0.03]])]; o.mouth = "grin"; o.mk = 0.9; o.brow = k1(f, [[477, 6], [486, 12], [496, 4]]); hop(o, f, 480, 0.03, 7, 3, 0.055); hop(o, f, 492, 0.02, 6, 3, 0.03); o.happy = win(f, 495, 502, 2, 0.5); o.tilt = k1(f, [[477, -0.05], [487, 0.07], [498, -0.04]]); o.arm = 0.02 * win(f, 480, 490); o.armUp = 0.04 * win(f, 480, 490); return o;
  }
  if (f < 502 || (f >= 538 && f < 562) || f >= 589) return OFF;
  const i = who === "bo" ? 1 : 0, o = P0(who, lotPoint(i, f, who === "bo" ? [0, 0.1, 0.05] : who === "pal" ? SEAT_PAL : SEAT_BEAN)), L = who === "pal" ? 0 : who === "ada" ? 2 : 1;
  // THEY STARE at the puzzle (at us): eyes huge, hair and all blown forward, not one of them notices
  const T = (x: number) => mv(x, 0, [[504 + L, 6, who === "pal" ? 0.2 : -0.2], [568 + 3 * L, 7, who === "pal" ? -0.22 : 0.2]]); o.turn = T(f); o.look = [0.6 * Math.sin(f * 0.16 + L * 2), 0.25 * Math.sin(f * 0.11 + L)]; o.wide = 1; o.mouth = who === "bo" ? "o" : "flat"; o.mk = 0.2; o.brow = who === "ada" ? 8 : -3; o.tilt = 0.05 * Math.sin(f * 0.09 + L * 2); o.neck = 0.012;
  for (const [e, a] of BLASTS) { o.sq += 0.8 * jolt(f, e + 1.5, 0.08 * a); o.blow = Math.max(o.blow, a * win(f, e + 1, e + 26, 2, 20)); }
  if (f >= 562) o.blow = 0.55 + 0.45 * Math.sin(f * 0.8 + L) ; o.pitch = 0.25 * win(f, 510, 519, 2, 6); if (who === "bo" && f >= 562) return OFF; return o;
};
const BL: Record<Who, number[]> = { bean: [20, 50, 66, 88, 152, 168, 197, 222, 259, 275, 288, 484, 499, 619, 640, 655, 682, 700, 726, 748], pal: [10, 45, 79, 131, 141, 188, 262, 281, 621, 647, 672, 706, 727, 750], ada: [], bo: [], frog: [114, 136, 149, 180, 192, 212, 230, 459, 473, 594, 625, 650, 690, 706, 722, 741, 763] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id; let o: Pose;
  if (who === "frog") o = frogAct(f); else if (id === 4) o = cineAct(who, f); else if (who === "ada" || who === "bo") o = OFF; else o = hookSide(f) ? partyBoys(who, f) : boys(who, f);
  if (!o.on) return o;
  const lb = (b: number) => { o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); };
  if (hookSide(f) && who !== "frog") lb(lidEnv(wrapF(f), wrapF(BEAT.loopBlink), 2, 2, 2));
  if (o.happy < 0.1) for (const p of BL[who]) lb(lidEnv(f, p));
  o.sq += 0.007 * cycSin(f, 1, who === "bean" ? 0 : who === "frog" ? 0.7 : 0.4); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id === 4 ? ["bean", "pal", "ada", "bo", "frog"] : ["bean", "pal", "frog"]);
export const seatAt = (who: Who, id: number): V3 => { const f = SHOTS[id - 1].a; return id === 4 ? (who === "frog" ? lotP(2, FROG_AT) : who === "bean" ? BEAN_CINE : who === "bo" ? lotP(1, [0, 0.1, 0.05]) : lotP(0, who === "pal" ? SEAT_PAL : SEAT_BEAN)) : carPoint(f, who === "frog" ? FROG_AT : who === "pal" ? SEAT_PAL : SEAT_BEAN); };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 702, WF.happened, 749, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 729, WF.tell, 750, 4), bob: f > 737 && f < 755 ? Math.abs(Math.sin(((f - 737) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const PK_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", puff: "#e9e2ff", puffDk: "#a99ae0", puffHi: "#ffffff", plaster: "#ffc83a", plasterHi: "#ffe28a",
  // city
  road: "#2b2a63", roadHi: "#4a3f95", puddle: "#5a6af0", kerb: "#8a7ae0", pave: "#5a4fb4", blueWall: "#2f46c8", magWall: "#d43a98", turqWall: "#14a3b4", violWall: "#6a3cc4", trim: "#ffe3b8", win: "#ffd074", winHot: "#ffb03a", winDark: "#2a2a70", lantern: "#ff7a3a", lantern2: "#ffd23a", awnA: "#ff4f7a", awnB: "#fff0d8", roof: "#3a2a8c",
  // car, boombox
  mint: "#62e6b8", mintDk: "#2aa88a", mintHi: "#b8ffe4", seat: "#ff8a5c", seatDk: "#d8603c", chrome: "#eef2ff", tyre: "#2a2348", lamp: "#fff0b0", boom: "#ff4f7a", boomDk: "#b82a5c", boomPanel: "#3a2a7a", speaker: "#ffd23a", speakerDk: "#ef8a1e",
  // signs
  eyeNeon: "#3affea", eyeIris: "#3a9aff", earNeon: "#ffb52a", earIn: "#ffe27a", panel: "#241a5a", panelRim: "#6a5ae0", gold: "#ffc83a", goldHi: "#fff2b0", box: "#7a5cff", boxDk: "#4a34b8",
  // frog
  frog: "#7be03a", frogDk: "#3fa82a", frogBelly: "#e6ffb0", frogBlush: "#ff9a6a",
  star: "#fff3c8", moon: "#fff1cc",
  // overlays
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH, so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "rise" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const SQ = (x = 0): V3 => at(WAIT, x, 0.1, 0.05), FG: V3 = at(WAIT, FROG_AT[0], FROG_AT[1], FROG_AT[2]), PK = (x = 0): V3 => at(PARKED, x, 0.1, 0.05), LF = (x: number): V3 => at(LOT, x, 0.1, 0.05), LG = lotP(2, FROG_AT);
/** the roof group's middle (between the signs and the box) */
const RF = (x: number, y: number): V3 => [x, y, -6.35];
/** THE HOOK camera rides with the car (keys on the wrapped clock, car at the origin) */
const HOOK_CAM: CK[] = [FR(-18, [0, 0.1, 0.05], 1.36, 0.66, 56, 5, { cy: 1.64 }), FR(24, [0, 0.1, 0.05], 1.32, 0.665, 56, 1, { cy: 1.62, ease: "push" }), FR(57, [0, 0.1, 0.05], 1.29, 0.665, 56, -3, { cy: 1.6, ease: "push" })];
/** THE LIFT: from the car up over the awnings to the roofs */
export const LIFT: [number, number] = [BEAT.lift0, BEAT.lift1];
export const CAMS: Record<number, CK[]> = {
  2: [FR(57, SQ(), 1.42, 0.62, 48, 15, { cy: 1.75, roll: 0.03 }), FR(92, SQ(), 1.36, 0.62, 48, 9, { cy: 1.8 }),                         // the gap over their shoulder, the frog between them
    FR(92, FG, 1.36, 0.485, 40, -12, { hy: 0.12, cy: 0.42 }), FR(118, FG, 1.2, 0.47, 40, -5, { hy: 0.12, cy: 0.36, ease: "push" }),              // THE FROG, the notes fall
    FR(118, SQ(0.03), 1.38, 0.6, 58, 18, { cy: 1.68 }), FR(153, SQ(0.03), 1.35, 0.6, 58, 15, { cy: 1.66 }),                                // BEAN near, PAL behind him
    FR(153, SQ(0.25), 0.98, 0.585, 40, 1.5, { cy: 1.62 }), FR(172, SQ(0.25), 0.94, 0.585, 40, 0, { cy: 1.62, ease: "push" }),                                         // the ears
    FR(172, SQ(), 1.46, 0.42, 44, -8, { cy: 0.95 }), FR(194, SQ(), 1.42, 0.42, 44, -5, { cy: 0.95 }),                                      // the whole car creeps
    FR(194, SQ(), 1.5, 0.63, 44, -24, { cy: 2.05 }), FR(215, SQ(), 1.44, 0.63, 44, -21, { cy: 2.05 }),                                    // one tiny note
    FR(215, SQ(), 1.46, 0.63, 76, 9, { cy: 1.06 }), FR(232, SQ(), 1.44, 0.63, 76, 6, { cy: 1.04 }), FR(232, RF(0, 0), 7.3, 0.5, 46, 9, { hy: 6.9, cy: 6.0 }), FR(254, RF(0, 0), 8.4, 0.52, 46, 4, { hy: 8.0, cy: 7.4, ease: "rise" }), FR(256, RF(0, 0), 8.3, 0.52, 46, 4, { hy: 8.0, cy: 7.4 })],
  3: [FR(256, SQ(), 1.52, 0.63, 72, 3, { cy: 1.02 }), FR(291, SQ(), 1.48, 0.63, 72, 0, { cy: 1.0 }),                                     // two faces under the two signs
    FR(291, RF(0, 0), 7.5, 0.64, 50, 12, { hy: 6.4, cy: 5.7 }), FR(330, RF(0, 0), 7.1, 0.65, 50, -4, { hy: 6.4, cy: 5.9, ease: "push" }),
    FR(330, RF(0, 0), 4.2, 0.64, 40, 4, { hy: 6.5, cy: 6.2 }), FR(351, RF(0, 0), 3.95, 0.645, 40, 1, { hy: 6.5, cy: 6.2, ease: "push" }),   // "power!": the light jar alone      // the box between them
    FR(351, SQ(0.3), 1.08, 0.6, 76, -6, { cy: 1.02 }), FR(385, SQ(0.29), 0.92, 0.58, 76, -1, { cy: 1.05, ease: "push" }),
    FR(385, SQ(0.285), 0.65, 0.525, 40, 0, { cy: 1.3 }), FR(409, SQ(0.283), 0.62, 0.52, 40, 0, { cy: 1.3, ease: "push" }),   // "hard": eyes, cheeks, nothing else                     // BEAN's face under the growing EYE
    FR(409, RF(-0.3, 0), 7.9, 0.42, 48, -10, { hy: 8.2, cy: 6.6 }), FR(440, RF(-0.25, 0), 7.5, 0.42, 48, -5, { hy: 8.2, cy: 6.8, ease: "push" }),   // the ear side falls asleep
    FR(440, FG, 1.3, 0.55, 40, 12, { hy: 0.12, cy: 0.25 }), FR(477, FG, 1.14, 0.54, 40, 6, { hy: 0.12, cy: 0.25, ease: "push" })],
  4: [FR(477, at(BEAN_CINE, 0.13, 0, 0), 1.08, 0.585, 66, -5, { cy: 1.5 }), FR(502, at(BEAN_CINE, 0.13, 0, 0), 1.02, 0.58, 66, 0, { cy: 1.5 }),
    FR(502, LF(-0.05), 1.64, 0.63, 50, -4, { cy: 1.75 }), FR(538, LF(-0.05), 1.62, 0.63, 50, 0, { cy: 1.75 }),                                       // the rows of staring faces, the frog over them
    FR(538, LG, 1.5, 0.51, 46, -16, { hy: 0.15, cy: 0.1 }), FR(562, LG, 1.4, 0.495, 46, -8, { hy: 0.15, cy: 0.1 }),                          // full blast
    FR(562, LF(-0.04), 1.42, 0.6, 44, -5, { cy: 1.32 }), FR(589, LF(-0.04), 1.38, 0.6, 44, -8, { cy: 1.32 }),                                       // nobody notices
    FR(589, LG, 1.12, 0.43, 38, 10, { hy: 0.15, cy: 0.35 }), FR(617, LG, 0.98, 0.42, 38, 5, { hy: 0.15, cy: 0.3, ease: "push" })],
  5: [FR(617, SQ(), 1.5, 0.63, 78, -10, { cy: 1.16 }), FR(657, SQ(), 1.46, 0.63, 78, -4, { cy: 1.16 }),
    FR(657, [-0.35, 0.1, -1.4], 2.8, 0.54, 46, -12, { cy: 2.3 }), FR(681, [-0.05, 0.1, -2.7], 2.3, 0.53, 46, -4, { cy: 2.1, ease: "push" }),  // THE GLIDE (the one wide)
    FR(681, PK(0.1), 2.15, 0.41, 50, 24, { cy: 2.1 }), FR(698, PK(0.1), 2.0, 0.42, 50, 20, { cy: 2.1 })],
  6: [FR(698, PK(), 1.5, 0.63, 44, -9, { cy: 1.8 }), FR(729, PK(), 1.48, 0.63, 44, -5, { cy: 1.8 }),
    FR(729, PK(), 1.42, 0.62, 52, 13, { cy: 1.7 }), FR(757, PK(), 1.4, 0.62, 52, 9, { cy: 1.7 }),
    FR(757, PK(), 1.38, 0.69, 24, -9, { cy: 1.75 }), FR(780, PK(), 1.34, 0.69, 24, -6, { cy: 1.75, ease: "push" }),                         // THE LAST LAUGH: the frog over two peaceful faces; we SEE him land on the box (772) and both faces fly open, big, before the wide
    FR(780, PK(), 1.46, 0.67, 88, 5, { cy: 1.06 }), FR(800, PK(), 1.52, 0.67, 88, 1, { cy: 1.06 })],
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - A.f, u = (f - A.f) / n, g = Z.ease === "rise" ? 1 - Math.pow(1 - u, 2.2) : Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(A.look, Z.look, g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
export const camAt = (id: number, f: number): Cam => {
  const hk = id === 1 || (id === 6 && f >= BEAT.loopCut); let c = hk ? camKey(HOOK_CAM, clockOf(f)) : camKey(CAMS[id], f);
  if (hk) { const z = HOOK_Z + HOOK_V * clockOf(f), x = 0.9 * carAt(f).p[0]; c = { ...c, pos: at(c.pos, x, 0, z), look: at(c.look, x, 0, z) }; }
  const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = (e.f < 57 ? (hookSide(f) ? wrapF(f) : -1) : f) - e.f; if (d >= 0 && d < 10 && (e.f < 57 || shotAt(e.f).id === id)) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  return s ? { ...c, look: at(c.look, 0, -s * dist, 0), pos: at(c.pos, 0, -s * dist * 0.35, 0) } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing; the signs stay readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const t = f / FPS; if ((f >= LIFT[0] && f < 256) || (f >= 291 && f < 351) || (f >= 409 && f < 440)) return { cInf: 0, focus: BOX };
  const w: Who = (f >= 92 && f < 118) || (f >= 440 && f < 477) || (f >= 538 && f < 562) || f >= 589 && f < 617 ? "frog" : f >= 502 && f < 589 ? "pal" : "bean", o = poseAt(w, t), focus = o.on ? at(o.p, 0, w === "frog" ? 0.2 : HEAD_Y, 0) : carPoint(f, [0, 1.4, 0]);
  return { cInf: f >= 118 && f < 172 ? 0.012 : w === "frog" ? 0.01 : f >= 256 && f < 477 ? 0.002 : 0.006, focus };
};
