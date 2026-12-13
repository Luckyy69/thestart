// OWNER: agent b (interior / props). The GAG MACHINES of "Earworm", pure functions of (id, t) keyed off story turnAt / endAt / jukeAt /
// chewAt / stageAt / gumAt / notesAt. The spec (the lead's BUILD header, kept):
//   THE PANTRY DOOR + BULB + THE GUM PACK (HOME, shots 1, 3, 5; PANTRY_*, GUM_L, GUM_PACK; pantryAt): the honey-wood door hinged on its RIGHT
//     edge, swinging OUT toward the lens (turnAt.door / endAt.door x PANTRY_OPEN: yanked 352-358 with an overshoot, shut 700-712); a round brass
//     KNOB at pantryAt.handle (BEAN's LEFT-hand grip 349-353); 3 shelves of chunky round things (NO words / logos); THE BULB (dark while shut,
//     lit as it opens); THE GUM PACK (generic mint-green, a white stripe, NO logo) + its treasure glint 358-366; hidden once cast holds it.
//   THE JUKEBOX (HEAD, shot 2; jukeboxAt): record + THE SLICE (hot yellow on "tiny" 127, the rest dims), the tonearm + needle ON the slice
//     (jump-backs with a spring hop), the marquee bar + "99%" (>= 6 % in C2wide) + the red flash 283-330, the speaker pump on the beat.
//   THE REPEAT BUTTON (HEAD; repeatAt): the big red cap tilted toward the lens: "REPEAT" + the loop arrows (lit from 179), sinks 172-179 +
//     sticks, the worker's heave 215-247 (repeatAt.grip).
//   BACKSTAGE (MOUTH, shot 4; stageFloorAt / micAt / curtainAt / hornAt + story gumAt / stageAt): the bouncing floor + lower teeth + footlights,
//     the THIN DARK mic stand + the ROUND ball mic (micAt.head), THE GUM BLOB (ROUND: fall 481-486, hop, SPLAT on the mic 490), the mic bubble
//     552-558 + pop, the side curtain (whips open 538-546), the brass horns.
// Rules: nothing pops (scale / ease in); "REPEAT" + "99%" are the ONLY text marks; nothing in the watermark corner; nothing over faces; hands
// meet things EXACTLY (pantryAt.handle, pantryAt.gum, repeatAt.grip, micAt.head).
// BUILT (agent b): builders in body_ewkitchen.ts (door, shelves, bulb, gum pack), body_ewjuke.ts (jukebox, readout, REPEAT button, cable),
// body_ewstage.ts (floor, teeth, footlights, mic, gum, curtain, horns), canvases in body_ewart.ts, helpers in body_ewkit.ts.
// CONTRACT NOTES for the lead (body-local; story unchanged):
//   pantryAt.handle = the brass knob BALL's centre (z FRONT_Z + 0.085 closed: it stands proud of the door), rotated with the door.
//   jukeboxAt.spin = the record's ACTUAL angle (clockwise rad): it spins freely 103-125, decelerates 125-137 bringing THE SLICE under the
//     fixed needle, then from 137 it turns ONLY the slice's length per 2 beats and WHIPS BACK (4 frames) on every jukeAt jump-back (the
//     first ON "loop" 266): the record-skip loop. The needle stays put and HOPS (jukeboxAt.needle = its tip, hop included).
//   "99%": a big readout plate (1.16 x 0.59 m, text cap ~0.31 m) springs up on chrome stalks out of the arch top (PCT_BASE y 2.02) when the
//     bar stalls (from ~257), flashes red/dim on jukeAt.flash 283-330. jukeboxAt.readout = its plate centre (world). Keep C2wide framing it.
//   REPEAT: the cap tilt is 0.85 rad (= story REPEAT_TILT since the cam pass): the word faces C2button more; repeatAt.C = the cap's actual top centre (it sinks
//     along the tilt axis); grip = the cap's left / right side wall (unchanged x). The column stands under the tilted head (z -0.45).
//   micAt.head includes the stand's lean toward the singer while he tugs (495-526); micAt.lean = that quaternion.
import * as THREE from "three";
import {
  SHOTS, HOME, HEAD, MOUTH, V3, Place, FPS, BEAT_P, PANTRY_HINGE_X, PANTRY_FRONT_Z, PANTRY_OPEN, PANTRY_BULB, GUM_L, RECORD_C, SLICE_A0, SLICE_A1,
  TONEARM_L, PROGRESS_C, SPEAKER_C, REPEAT_C, REPEAT_R, MIC_L, MIC_C, SINGER_L, CURTAIN_X0, CURTAIN_X1, HORN_IN, HORN_OUT, GUM_R,
  turnAt, endAt, jukeAt, stageAt, gumAt, stageLift, clamp01, smooth, keys,
} from "./story";
import { PantryDoor, PantryInside, KNOB_LOCAL } from "./body_ewkitchen";
import { Jukebox, RepeatButton, jukeCable, NEEDLE_PHI, NEEDLE_REST, ARM_HOP, BTN_AXIS, PCT_BASE, PCT_STALK, PCT_H } from "./body_ewjuke";
import { StageFloor, MicStand, Gum, Curtain, Horns, hornMouth } from "./body_ewstage";
import { BAR_CELLS } from "./body_ewart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sub = (a: V3, o: V3): V3 => [a[0] - o[0], a[1] - o[1], a[2] - o[2]];
// ---------------- CONTRACTS (world metres) ----------------
/** THE PANTRY (shots 1, 3, 5): door (0..1.06 the open fraction: turnAt(3) / endAt(5)), doorAng (rad about +y, + = swung out toward the
 *  lens), handle (world: the knob ball's centre, rotated with the door = BEAN's LEFT-hand grip 349-353), bulb (world), glow (0..1 the bulb
 *  on), gum (world: the gum pack's centre on the shelf = BEAN's LEFT-hand grab target 362-368), gumOnShelf (true until turnAt.grab reaches 1:
 *  then the pack is cast's) */
export const pantryAt = (id: number, t: number) => {
  const f = t * FPS, door = id === 3 ? turnAt(id, t).door : id === 5 ? endAt(id, t).door : 0, ang = door * PANTRY_OPEN;
  const [kx, ky, kz] = KNOB_LOCAL, c = Math.cos(ang), s = Math.sin(ang);
  const handle = at(HOME, PANTRY_HINGE_X + kx * c + kz * s, ky, PANTRY_FRONT_Z - kx * s + kz * c);
  return { door, doorAng: ang, handle, bulb: at(HOME, ...PANTRY_BULB), glow: clamp01(door * 2.5), gum: at(HOME, ...GUM_L), gumOnShelf: !(id === 5 || (id === 3 && f >= 368)) };
};

// ---- the record's motion (see the CONTRACT NOTES): free spin -> decelerate onto the slice -> the slice loop with whip-backs ----
const SEG = 2 * BEAT_P, SL = SLICE_A1 - SLICE_A0, LOOP0 = 266 - 4 * SEG;
/** the needle's position along the slice in play order (0 = the slice start, 1 = its end), whipping back over 4 frames at every jump */
const sawN = (f: number) => {
  const k = f - LOOP0, p = ((k % SEG) + SEG) % SEG;
  return p < 4 && f - p >= 142 ? 1 + (4 / SEG - 1) * smooth(p / 4) : p / SEG;
};
const spin0 = (f: number) => (2 * Math.PI * (f - 103)) / SEG;
const thetaLoop = (f: number) => NEEDLE_PHI - SLICE_A1 + SL * sawN(f);
const DEC: [number, number] = [125, 137];
const K_TURNS = (() => { const va = (2 * Math.PI) / SEG, vb = SL / SEG, want = ((va + vb) / 2) * (DEC[1] - DEC[0]), d0 = thetaLoop(DEC[1]) - spin0(DEC[0]); return Math.round((want - d0) / (2 * Math.PI)); })();
/** the record angle (rad, clockwise as seen from the front) */
export const recordTheta = (f: number) => {
  if (f < DEC[0]) return spin0(f);
  if (f >= DEC[1]) return thetaLoop(f) + 2 * Math.PI * K_TURNS;
  const T = DEC[1] - DEC[0], u = (f - DEC[0]) / T, u2 = u * u, u3 = u2 * u;
  const a = spin0(DEC[0]), b = thetaLoop(DEC[1]) + 2 * Math.PI * K_TURNS, va = (2 * Math.PI) / SEG, vb = SL / SEG;
  return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * T * va + (3 * u2 - 2 * u3) * b + (u3 - u2) * T * vb;
};
/** the "99%" readout's pop-up frame: the first frame the bar reaches 0.985 */
const PCT_F0 = (() => { for (let f = 150; f < 330; f++) if (jukeAt(2, f / FPS).progress >= 0.985) return f; return 262; })();
const pctPop = (f: number) => (f < PCT_F0 ? 0 : keys(f, [[PCT_F0, 0], [PCT_F0 + 5, 1.12], [PCT_F0 + 8, 0.97], [PCT_F0 + 11, 1]])[0]);
/** THE JUKEBOX (2): record (world: the disc centre), spin (rad: the record's ACTUAL angle, clockwise), slice / dim (0..1), sliceA (the slice's
 *  angles on the disc, rad from 12 o'clock before the spin), needle (world: the needle tip, fixed but for its hop: ON the slice from 137),
 *  jump (envelope), progress (0.2..0.99), flash (0/1), marquee (world: the bar centre), speaker (world), beat (0..1), readout (world: the
 *  "99%" plate centre), pct (0..1.12 its pop scale) */
export const jukeboxAt = (id: number, t: number) => {
  const f = t * FPS, J = jukeAt(id, t), rec = at(HEAD, ...RECORD_C), a = ARM_HOP * J.jump;
  const vx = NEEDLE_REST[0] - TONEARM_L[0], vy = NEEDLE_REST[1] - TONEARM_L[1];
  const needle = at(HEAD, TONEARM_L[0] + vx * Math.cos(a) - vy * Math.sin(a), TONEARM_L[1] + vx * Math.sin(a) + vy * Math.cos(a), NEEDLE_REST[2] + 0.025 * J.jump);
  const pct = id === 2 ? pctPop(f) : 0;
  return {
    record: rec, spin: id === 2 ? recordTheta(f) : 0, slice: J.slice, dim: J.dim, sliceA: [SLICE_A0, SLICE_A1] as [number, number], needle, jump: J.jump,
    progress: J.progress, flash: J.flash, marquee: at(HEAD, ...PROGRESS_C), speaker: at(HEAD, ...SPEAKER_C), beat: J.beat,
    readout: at(HEAD, PCT_BASE[0], PCT_BASE[1] + (PCT_STALK + PCT_H / 2) * pct, PCT_BASE[2] + 0.04), pct,
  };
};
/** THE REPEAT BUTTON (2): C (world: the cap's top centre, sunk along the tilt axis by press - capUp), press (0..1), lit (0..1), grip ([R, L]
 *  world: the WORKER's two hand targets on the cap's side wall, at its left + right extremes as seen from the lens), capUp (0..0.35) */
export const repeatAt = (id: number, t: number) => {
  const J = jukeAt(id, t), sink = 0.06 * J.press - 0.1 * J.capUp;
  const C = at(HEAD, REPEAT_C[0] - BTN_AXIS[0] * sink, REPEAT_C[1] - BTN_AXIS[1] * sink, REPEAT_C[2] - BTN_AXIS[2] * sink);
  const side = (sx: number): V3 => [C[0] + sx * REPEAT_R * 0.97, C[1] - BTN_AXIS[1] * 0.035, C[2] - BTN_AXIS[2] * 0.035 + 0.01];
  return { C, press: J.press, lit: J.lit, capUp: J.capUp, sink, grip: [side(-1), side(1)] as [V3, V3] };
};
/** THE STAGE FLOOR (4): lift (metres = story stageLift: the floor, the lower teeth, the footlights, the mic stand, the singer + the gum ride it) */
export const stageFloorAt = (id: number, t: number) => ({ lift: stageLift(id, t) });
const UP = new THREE.Vector3(0, 1, 0);
const LEAN_DIR = new THREE.Vector3(SINGER_L[0] - MIC_L[0], 0, SINGER_L[2] - MIC_L[2]).normalize();
const LEAN_AXIS = new THREE.Vector3().crossVectors(UP, LEAN_DIR).normalize();
/** THE MIC (4): head (world: the ball's centre = the singer's two hands + the gum splat target; includes the lean), foot (world), lean (the
 *  stand's tip quaternion about its foot), gummed (0..1 = stageAt.splat), bubble (0..1 the pink bubble 552-558), popB (envelope 558) */
export const micAt = (id: number, t: number) => {
  const f = t * FPS, L = stageLift(id, t), S = stageAt(id, t), h = MIC_C[1] - MIC_L[1];
  const amt = 0.045 * S.tug * (0.75 + 0.25 * Math.sin((f - 495) * 0.55));
  const lean = new THREE.Quaternion().setFromAxisAngle(LEAN_AXIS, amt / h);
  const top = new THREE.Vector3(MIC_C[0] - MIC_L[0], h, MIC_C[2] - MIC_L[2]).applyQuaternion(lean);
  const foot = at(MOUTH, MIC_L[0], MIC_L[1] + L, MIC_L[2]);
  return { head: at(foot, top.x, top.y, top.z), foot, lean, gummed: S.splat, bubble: S.bubble, popB: S.popB };
};
/** THE SIDE CURTAIN (4): open (0..1), edge (world x of its leading edge: the curtain covers [edge, CURTAIN_X1]) */
export const curtainAt = (id: number, t: number) => {
  const o = stageAt(id, t).curtain;
  return { open: o, edge: MOUTH[0] + CURTAIN_X0 + (CURTAIN_X1 - CURTAIN_X0) * o };
};
/** THE HORNS (4): inBell / outBell (world: the bell mouths: the notes come DOWN out of inBell, go UP into outBell) */
export const hornAt = (_id: number, _t: number) => ({ inBell: at(MOUTH, ...hornMouth(HORN_IN)), outBell: at(MOUTH, ...hornMouth(HORN_OUT)) });
/** THE MIC BUBBLE's direction out of the gummed mic (toward the lens + screen-left: away from the singer's face) + its max radius */
const BUB_DIR = new THREE.Vector3(-0.45, 0.3, 0.85).normalize(), BUB_R = 0.14;
/** (QA B12) the bubble grows OUT OF the mic ball: its centre offset along the facing is at most one radius */
const bubbleC = (head: V3, r: number): V3 => { const d = 0.04 + 0.6 * r; return [head[0] + BUB_DIR.x * d, head[1] + BUB_DIR.y * d, head[2] + BUB_DIR.z * d]; };
/** THE GUM as DRAWN (world): the falling ball (GUM_DRAW_R == story GUM_R 0.11 since the cam pass), the splat on the mic, the bubble, the pop */
export const GUM_DRAW_R = 0.11;
export const gumDrawAt = (id: number, t: number) => {
  const f = t * FPS, G = gumAt(id, t), M = micAt(id, t), L = stageLift(id, t), dr = GUM_R - GUM_DRAW_R;
  let ball = { on: false, P: G.P, r: GUM_DRAW_R, sq: 0 };
  if (id === 4 && f >= 481 && f < 490) {
    const drop = f < 486, u = drop ? (f - 481) / 5 : (f - 486) / 4;
    const y = drop ? G.P[1] - dr * u + L * u * u : G.P[1] - dr * (1 - u);
    ball = { on: true, P: [G.P[0], y, G.P[2]], r: GUM_DRAW_R, sq: G.squash };
  }
  const k = id === 4 && f >= 490 ? 0.35 + 0.65 * G.squash : 0;
  const bR = BUB_R * M.bubble, popK = id === 4 && f >= 558 ? (f - 558) / 7 : 0;
  return {
    ball, splat: { k, head: M.head, sag: 0.018 * smooth((f - 494) / 50) + 0.012 * smooth((f - 560) / 25), slap: M.popB },
    bubble: { r: bR, C: bubbleC(M.head, bR) }, pop: { k: popK, C: bubbleC(M.head, BUB_R), r0: BUB_R * 0.8 },
  };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), head: new THREE.Group(), mouth: new THREE.Group() };
  private door = new PantryDoor(); private inside = new PantryInside();
  private juke = new Jukebox(); private btn = new RepeatButton();
  private floor = new StageFloor(); private mic = new MicStand(); private gum = new Gum(); private curtain = new Curtain(); private horns = new Horns();
  constructor() {
    for (const [k, g] of Object.entries(this.groups)) { this.root.add(g); g.position.set(...(k === "home" ? HOME : k === "head" ? HEAD : MOUTH)); }
    this.groups.home.add(this.door.root, this.inside.root);
    this.groups.head.add(this.juke.root, this.btn.root, jukeCable());
    this.groups.mouth.add(this.floor.root, this.mic.root, this.gum.root, this.curtain.root, this.horns.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") {
      const P = pantryAt(id, t);
      this.door.update(P.doorAng);
      const gl = (f0: number, d: number) => (id === 3 && f >= f0 && f < f0 + d ? Math.sin((Math.PI * (f - f0)) / d) : 0);
      this.inside.update(P.glow, P.gumOnShelf, [gl(358, 8), gl(361, 7)], f * 0.09);
    }
    if (place === "head") {
      const J = jukeAt(id, t), JB = jukeboxAt(id, t);
      this.juke.update({
        theta: JB.spin, slice: J.slice, dim: J.dim, jump: J.jump, beat: J.beat, lit: Math.floor(J.progress * smooth((f - 150) / 20) * BAR_CELLS + 1e-6), red: f >= 283 && J.flash === 1,
        pct: JB.pct, pctState: f < 283 ? 0 : J.flash ? 1 : 2, f,
      });
      const R = repeatAt(id, t);
      this.btn.update({ sink: R.sink, lit: Math.max(J.lit, smooth((f - 176.5) / 2.5)), stuck: J.stuck, tug: J.tug, beat: J.beat, f });
    }
    if (place === "mouth") {
      const L = stageLift(id, t); this.floor.update(L, f);
      const M = micAt(id, t); this.mic.update(sub(M.foot, MOUTH), M.lean);
      const G = gumDrawAt(id, t), loc = (p: V3) => sub(p, MOUTH);
      this.gum.update({ ball: { ...G.ball, P: loc(G.ball.P) }, splat: { ...G.splat, head: loc(G.splat.head) }, bubble: { r: G.bubble.r, C: loc(G.bubble.C) }, pop: { ...G.pop, C: loc(G.pop.C) } });
      const C0 = curtainAt(id, t), C1 = curtainAt(id, (f - 1) / FPS);
      this.curtain.update(C0.edge - MOUTH[0], C0.edge - C1.edge, f);
    }
  }
}
