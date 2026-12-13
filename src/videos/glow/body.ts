// OWNER: agent b (interior / props). The GAG MACHINES of "Face Glow", pure functions of (id, t) keyed off story lightsOutAt / turnAt /
// fourAt / mirrorAt / superCamAt / glowAt / cellAt / foodAt. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE BLACKOUT BLIND (HOME, every bedroom shot; WIN_C, WIN_W, WIN_H, BLIND_TOP, BLIND_X, RING_Z, RING_DROP, lightsOutAt): a navy blackout
//     roller blind inside the window reveal of the right-hand wall from a white ROLLER BOX at BLIND_TOP (copy the six FINAL Blind:
//     src/videos/six/body_sx.ts, READ-ONLY): rolled UP (only the roller + a short hem showing) in 1, 3 to 336, 4 after the snap, 5; its
//     weighted bottom BAR at blindAt.bar; a short cord + a big brass PULL RING (~0.09 m across) RING_DROP below the bar at blindAt.ring = THE
//     SCIENTIST's LEFT-hand grip target (332-343: cast reads it: the hand sits ON it; the ring travels down with the bar 336-343). LIGHTS OUT:
//     pulled DOWN 336-343 (it covers the window: the sun strip dies). THE TURN: it SNAPS UP by itself 466-474 (a bounce, the roller SPINS:
//     blindAt.spin, the ring flaps up) = part of THE TURN's visible cause (lightfx's flood follows blindAt.down).
//   THE WALL SWITCH (SWITCH_L; switchAt): a big chunky cartoon toggle on a cream plate (0.12 x 0.18 m: it must read in C3dark), the toggle
//     flips DOWN on 347 (lightsOutAt.sw, 2 frames, a tiny bounce). The scientist's LEFT hand is ON switchAt.C 344-347.
//   THE WALL CLOCK (CLOCK_C, CLOCK_R; clockAt): a big round cream clock with a red rim on the back wall: 12 hour TICKS + the numerals 12, 3,
//     6, 9 and a bold "4" (the only numerals; spelled / drawn crisp), an hour + a minute hand from turnAt.hour (dusk 7:15; THE SPIN 443-466
//     forward: the minute hand whirls, a motion blur fan (no streak lines that read as tubes), stopping EXACTLY on 4:00 at 466 with a DING
//     bounce); a small window under the hands reading "4 PM" (lit + pulsing on fourAt.clockPulse 533; dark / blank before 466). Never in the
//     watermark corner; readable >= 6 % in C4turn, BIG in C4clock.
//   THE CHEVAL MIRROR (MIRROR_L, MIRROR_C, MIRROR_W x MIRROR_H, MIRROR_YAW; mirrorGlassAt): a tall oval mirror on a wooden swing frame +
//     feet; the GLASS is a soft silver-blue reflective look (a gentle gradient + two diagonal sheen bands; NOT a hard light-shaft line) and is
//     drawn SEMI-TRANSPARENT over the cast's mirrored reflection card behind it (cast places BEAN's reflection at story mirrorReflect()).
//   THE GLOW-O-METER (GAUGE_L, GAUGE_C, GAUGE_W x GAUGE_H; gaugeAt, story mirrorAt.gauge / times): a tall cream dial board on a POLE stand
//     (a sign has a pole), shot 3 only: it pops in 222-230 (scale from 0 with an overshoot: never a 1-frame pop) and shrinks away 290-300. On
//     it: a teal "EYE" line near the top with a little cartoon EYE icon (an icon, no word), a red NEEDLE stuck near the BOTTOM (twitching
//     faintly: his glow) with a tiny glowing face icon, and on "thousand" 232 a big up-ARROW grows from the needle to the eye line (times)
//     carrying the label "×1000" (white with a thick ink edge, >= 6 % of the frame height in C3mirror, never covered by BEAN's arm or the
//     magnifier).
//   THE SUPER CAMERA (RIG_L, RIG_LENS, SCREEN_C, SCREEN_W x SCREEN_H, SCREEN_YAW; camRigAt, story superCamAt): a giant boxy cartoon lab
//     camera (slate grey, a big black lens with a teal ring, cooling fins, a little red REC lamp) on a silver TRIPOD, its lens aimed at
//     BEAN's face (RIG_LENS); its BIG BACK SCREEN faces the C3dark camera: dark until 374, then THE FALSE-COLOUR FACE develops 375-384
//     (superCamAt.screen: BEAN's bean-head silhouette (round head, messy hair, nose ball) painted as a glow map: deep purple fc0 background
//     -> blue fc1 -> green fc2 -> yellow fc3 -> white-hot fc4 on the CHEEKS + forehead; scan-line wipe in, never a 1-frame pop; it glows:
//     emissive + bloom), readable >= 10 % of the frame height; on the CLICK 374 a white flash ring on the lens (fx adds the burst). A cable
//     runs from the camera to the scientist's shutter BULB (the bulb itself is cast's: in his RIGHT hand). Shot 3 only.
//   THE FURNACE + THE CONVEYOR + THE LEVER (CELL; FURNACE_L, FURNACE_R, FURNACE_H, FURNACE_MOUTH, CHIMNEY_TOP, BELT_A, BELT_B, BELT_H,
//     LEVER_L, LEVER_LEN; furnaceAt, leverAt, story cellAt / foodAt): a round cast-iron POTBELLY stove with brass bands + rivets + little feet,
//     a round glowing MOUTH hatch (door swung open; the fire inside: emissive, flickering on cellAt.fire, a big puff on the ROAR 119), its
//     CHIMNEY pipe straight up through the dome's roof hatch to CHIMNEY_TOP (a little cowl; the photons are props'); THE CONVEYOR (a teal
//     belt on rollers + legs from BELT_A to the mouth at BELT_B; the belt texture scrolls with cellAt.belt); THE FOOD on it (story foodAt k:
//     a red apple, a golden round bread roll, a yellow cheese wedge, a green pear: chunky + cute; ROUND shapes, no baguettes; hidden once u
//     > 1 (dropped into the fire)); THE LEVER (a red-knobbed iron lever on a brass quadrant beside the furnace: pivot LEVER_L, the grip
//     leverAt.grip = WORKER B's fists; pulled DOWN 106-118 (cellAt.lever)).
// Rules: nothing pops (scale / ease in); text spelled exactly ("×1000", "4 PM" and the clock numerals 12 / 3 / 4 / 6 / 9 are the ONLY marks
// you draw that read as text); nothing in the watermark corner; nothing over faces; hands meet things EXACTLY (shared contract points:
// blindAt.ring, switchAt.C, leverAt.grip; story foodAt for WORKER A's hands); the scientist + the super camera + the gauge exist only in
// shot 3.
// BUILT (agent b): the builders live in body_glhome.ts (blind, switch, clock, mirror, gauge, super camera), body_glcell.ts (furnace,
// conveyor + chute, food, lever) and body_glart.ts (the painted canvases). PROPOSED CONTRACT CHANGES (body-local until the lead merges):
//   CLOCK: built at body_glhome CLK_C = (CLOCK_C x, 1.60, CLOCK_C z), CLK_R 0.25 (story 1.78 / 0.30: the rim peeked under "GLOWING" in
//     C1hook); clockAt.C reports the built centre, clockAt.r the radius, clockAt.flagC the "4 PM" flag's plate centre.
//   SUPER CAMERA: the monitor flips out of the camera's back-left corner; camRigAt.screen = rigFrame.sc (SCREEN_C pushed out along the
//     screen normal until it clears the camera body; a SCREEN_C whose bottom clears the body's top is top-mounted on a post instead);
//     camRigAt.socket = the cable socket for the scientist's shutter-bulb cable (cast).
//   SWITCH: switchAt.C = the toggle's middle (6.5 cm proud of the wall; was the plate centre on the wall), switchAt.plate = SWITCH_L.
import * as THREE from "three";
import {
  SHOTS, HOME, V3, Place, FPS, WIN_C, WIN_H, BLIND_TOP, BLIND_X, RING_Z, RING_DROP, SWITCH_L, CLOCK_C, GAUGE_C, GAUGE_H, RIG_LENS,
  SCREEN_YAW, FURNACE_MOUTH, CHIMNEY_TOP, BELT_A, BELT_B, CELL, LEVER_L, LEVER_LEN, FOOD_KINDS,
  lightsOutAt, turnAt, fourAt, mirrorAt, superCamAt, glowAt, cellAt, foodAt, clamp01, smooth, wob, spring, keys, cyc, cycSin, hash2,
} from "./story";
import { Blind, WallSwitch, WallClock, Mirror, Gauge, SuperCam, CLK_C, CLK_R, rigFrame } from "./body_glhome";
import { Furnace, Conveyor, Lever, foodMesh, MOUTH_IN } from "./body_glcell";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
void CLOCK_C;
// ---------------- CONTRACTS (world metres) ----------------
/** THE BLACKOUT BLIND (every bedroom shot): down (0..1 the window fraction covered = lightsOutAt.blind), bar (world y of its bottom bar),
 *  ring (world: the pull ring's centre = THE SCIENTIST's LEFT-hand grip target), spin (rad, the roller), C (world: the window centre) */
export const blindAt = (id: number, t: number) => {
  const Lo = lightsOutAt(id, t), down = Lo.blind, bar = BLIND_TOP - 0.06 - 0.06 - down * (WIN_H - 0.06);
  return { down, bar, ring: at(HOME, BLIND_X, bar - RING_DROP, RING_Z), spin: Lo.spin, C: at(HOME, ...WIN_C) };
};
/** THE WALL SWITCH: C (world: the chunky toggle's middle, 6.5 cm proud of the wall = the scientist's LEFT fingertips / fist 344-347), plate
 *  (world: the plate centre on the wall = SWITCH_L), on (1 .. 0: flips on 347) */
export const switchAt = (id: number, t: number) => ({ C: at(HOME, SWITCH_L[0] - 0.065, SWITCH_L[1], SWITCH_L[2]), plate: at(HOME, ...SWITCH_L), on: lightsOutAt(id, t).sw });
/** THE WALL CLOCK: C (world: the face centre, AS BUILT), r (its radius), hour (turnAt.hour), hourAng / minAng (rad, clockwise from 12
 *  o'clock AS SEEN FROM THE FRONT), ding (envelope 466), pulse (fourAt.clockPulse 533), pm (0..1 the "4 PM" window lit: from the ding),
 *  flag (0..1.1 the "4 PM" flag sprung up out of the clock's top: 466-476, retracts 560-572), flagC (world: the flag plate's centre) */
export const clockAt = (id: number, t: number) => {
  const Tn = turnAt(id, t), h = Tn.hour, f = t * FPS;
  const flag = id === 4 && f >= 466 ? Math.max(0, spring(f, 466, 0.5, 4)) * (1 - smooth((f - 560) / 12)) : 0;
  return {
    C: at(HOME, ...CLK_C), r: CLK_R, hour: h, hourAng: (2 * Math.PI * (h % 12)) / 12, minAng: 2 * Math.PI * (h % 1), ding: Tn.ding, pulse: fourAt(id, t).clockPulse,
    pm: id === 4 ? clamp01((f - 466) / 6) : 0, flag, flagC: at(HOME, CLK_C[0], CLK_C[1] + CLK_R * 1.14 + 0.12 + 0.15, CLK_C[2] + 0.03),
  };
};
/** THE CHEVAL MIRROR's glass: C (world: the glass centre), yaw (rad about +y: the glass normal = (sin yaw, 0, cos yaw)), w / h */
export const mirrorGlassAt = (_id: number, _t: number) => ({ C: at(HOME, -0.66, 1.12, 0.5), yaw: 0.75, w: 0.55, h: 1.3 });
/** THE GLOW-O-METER (3): pop (0..1.1 the board's scale = mirrorAt.gauge), C (world: the board centre), needle (world: the needle tip, near
 *  the bottom), eye (world: the EYE line's centre near the top), times (0..1 the arrow + "×1000" growing), label (world: the label centre,
 *  between needle + eye) */
export const gaugeAt = (id: number, t: number) => {
  const M = mirrorAt(id, t), C = at(HOME, ...GAUGE_C), n = at(C, 0, -GAUGE_H * 0.38, 0.02), e = at(C, 0, GAUGE_H * 0.4, 0.02);
  return { pop: M.gauge, C, needle: n, eye: e, times: M.times, label: at(C, 0, 0.02, 0.06) };
};
/** THE SUPER CAMERA (3): lens (world), screen (world: the flip-out monitor's centre), yaw (the screen's facing), on (0..1 the false-colour
 *  image = superCamAt.screen), glow (its brightness), flash (envelope 374), socket (world: the cable socket on the camera's right side) */
export const camRigAt = (id: number, t: number) => {
  const S = superCamAt(id, t);
  return { lens: at(HOME, ...RIG_LENS), screen: at(HOME, ...rigFrame.sc), yaw: SCREEN_YAW, on: S.screen, glow: 0.6 + 0.4 * glowAt(id, t).face, flash: S.click, socket: at(HOME, ...rigFrame.socket) };
};
/** THE FURNACE (2): mouth (world: the glowing hatch centre), fire (cellAt.fire), roar (envelope 119), chimney (world: CHIMNEY_TOP: the photon
 *  source) */
export const furnaceAt = (id: number, t: number) => { const C = cellAt(id, t); return { mouth: at(CELL, ...FURNACE_MOUTH), fire: C.fire, roar: C.roar, chimney: at(CELL, ...CHIMNEY_TOP) }; };
/** THE LEVER (2): ang (rad: 0 = up, + = pulled toward the lens), grip (world: the T-handle's centre = WORKER B's fists) */
export const leverAt = (id: number, t: number) => {
  const ang = -0.35 + 1.15 * cellAt(id, t).lever;
  return { ang, grip: at(CELL, LEVER_L[0], LEVER_L[1] + LEVER_LEN * Math.cos(ang), LEVER_L[2] + LEVER_LEN * Math.sin(ang)) as V3 };
};
/** where body DRAWS food item k (world) + its scale: story foodAt on the belt; over the last stretch (u 0.86 .. 1) it HOPS off the belt end
 *  over the chute into the mouth (an arc, shrinking a touch as it enters; hidden behind the fire once u > 1); it scales in at the belt's
 *  start (u -0.06 .. 0) instead of popping */
export const FOOD_N = 7;
export const foodDrawAt = (id: number, t: number, k: number) => {
  const Fd = foodAt(id, t, k), U0 = 0.86;
  if (Fd.u < 0 || Fd.u > 1) return { P: Fd.P, s: 0, spin: 0 };                 // u < 0: still in WORKER A's hands (the carry; cast draws it)
  if (Fd.u <= U0) return { P: Fd.P, s: 1, spin: 0 };
  const s = (Fd.u - U0) / (1 - U0), A = foodAt(id, t, k).P, P0: V3 = [CELL[0] + BELT_A[0] + (BELT_B[0] - BELT_A[0]) * U0, A[1], CELL[2] + BELT_A[2] + (BELT_B[2] - BELT_A[2]) * U0];
  const e = smooth(s);
  return { P: [P0[0] + (MOUTH_IN[0] - P0[0]) * e, P0[1] + (MOUTH_IN[1] - P0[1]) * e + 0.16 * Math.sin(Math.PI * Math.min(1, s * 1.1)), P0[2] + (MOUTH_IN[2] - P0[2]) * e] as V3, s: 1 - 0.35 * smooth((s - 0.7) / 0.3), spin: -2.4 * e };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), cell: new THREE.Group() };
  private blind = new Blind(); private sw = new WallSwitch(); private clock = new WallClock(); private mirror = new Mirror(); private gauge = new Gauge(); private rig = new SuperCam();
  private furnace = new Furnace(); private belt = new Conveyor(); private lever = new Lever(); private food: THREE.Group[] = [];
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    this.groups.home.add(this.blind.root, this.sw.root, this.clock.root, this.mirror.root, this.gauge.root, this.rig.root);
    this.groups.cell.add(this.furnace.root, this.belt.root, this.lever.root);
    for (let k = 0; k < FOOD_N; k++) { const m = foodMesh(FOOD_KINDS[k % FOOD_KINDS.length]); this.groups.cell.add(m); this.food.push(m); }
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") {
      // the blind (+ its ring's little swing: a flap up on the snap, a faint loop-safe sway on holds, still while the scientist holds it)
      const Bl = blindAt(id, t), held = id === 3 && f >= 330 && f < 346;
      const swing = id === 4 && f >= 466 ? -1.1 * Math.sin(Math.PI * clamp01((f - 466) / 10)) * (1 - clamp01((f - 476) / 20)) + 0.12 * wob(f, 476, 1, 10) * Math.sin((f - 476) * 0.6)
        : held ? 0 : 0.035 * cycSin(f, 1, 0.2) * (id === 3 ? 1 - smooth((f - 322) / 8) : 1);
      this.blind.update({ down: Bl.down, bar: Bl.bar, ring: Bl.ring, spin: Bl.spin, cord: [BLIND_X, Bl.bar - 0.02, RING_Z], swing });
      const S = switchAt(id, t); this.sw.update(S.on, id === 3 && f >= 348 ? 0.18 * wob(f, 348, 1, 3) * Math.cos((f - 348) * 1.6) : 0);
      // the clock: hands from turnAt; the second hand ticks 24x per loop (loop-safe) and whirls with the spin; blur from the hands' speed
      const Ck = clockAt(id, t), h0 = turnAt(id, (f - 0.5) / FPS).hour, h1 = turnAt(id, (f + 0.5) / FPS).hour;
      const hourW = ((h1 - h0) * 2 * Math.PI) / 12, minW = (h1 - h0) * 2 * Math.PI;
      const secAng = (2 * Math.PI * Math.floor(cyc(f, 1 / 9) * 24 + 1e-6)) / 24 + (Ck.hour - turnAt(id, 0).hour) * 2 * Math.PI * 7;
      this.clock.update({ hourAng: Ck.hourAng, minAng: Ck.minAng, secAng, hourW, minW, ding: Ck.ding, dingT: f - 466, pulse: Ck.pulse, pm: Ck.pm, flag: Ck.flag });
      // the gauge (3): the label pops on "thousand" (overshoot), the needle twitches with his (weak) glow
      const G = gaugeAt(id, t), lab = id === 3 && f >= 225 ? keys(f, [[225, 0], [229, 1.12], [232, 0.97], [235, 1]])[0] : 0;   // QA fix A3: whole ON "thousand" 232
      const tw = 0.006 * Math.sin(f * 1.9) + 0.004 * Math.sin(f * 4.3 + 1) - 0.01 * mirrorAt(id, t).deflate;
      this.gauge.update(G.pop, G.times, lab, tw);
      // the super camera (3 only)
      this.rig.root.visible = id === 3;
      if (id === 3) { const R = camRigAt(id, t); this.rig.update(R.on, R.glow, R.flash, 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(f * 0.21)) * (f >= 300 ? 1 : 0.6)); }
    }
    if (place === "cell") {
      const Fu = furnaceAt(id, t), Cl = cellAt(id, t), flick = 0.6 * Math.sin(f * 0.9 + 1.3 * Math.sin(f * 0.37)) + 0.4 * (hash2(Math.floor(f / 2), 3) * 2 - 1);
      this.furnace.update(Fu.fire, Fu.roar, flick);
      this.belt.update(Cl.belt);
      this.lever.update(leverAt(id, t).ang);
      this.food.forEach((m, k) => { const D = foodDrawAt(id, t, k); m.visible = D.s > 0.004; m.position.set(...D.P); m.scale.setScalar(Math.max(0.001, D.s)); m.rotation.set(0, 0.6 * k, D.spin); });
    }
  }
}
