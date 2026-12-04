// OWNER: agent b (interior). THE MACHINES (pure functions of (id, t); place = SHOTS[id - 1].place):
//   HQ (shot 3):
//   THE CONSOLE (CONSOLE_L, CONSOLE_W x CONSOLE_D, top CONSOLE_Y): copy deja's FINAL console (body_hq.ts: chunky retro desk, toggles,
//     slow frame-pair LEDs) minus its NEW / SEEN IT! buttons (a few generic coloured knobs instead, NO words).
//   THE "LIVE" MONITOR (MONITOR_L, MONITOR_W x MONITOR_H, on the front wall above the console): a chunky CRT wall screen: what BEAN
//     sees: the spotlit stage from the wings + rows of AUDIENCE silhouettes with dozens of little white EYES staring (scary-funny), a
//     red "LIVE" dot + the word "LIVE" (>= 5 % of the frame height in C3hq or left out), soft scanlines (hqAt.live: the eyes blink in
//     slow frame-pair groups, never a strobe). A crisp Dyn canvas (<= 2048), redrawn only when its content changes.
//   THE RUN! LEVER (RUNLEVER_L): a giant hazard-striped plinth (technique: blush's FINAL body_lever.ts: plinth, chrome cheek plates,
//     axle at LEVER_Y, a brass travel quadrant) with a long steel ARM (LEVER_LEN) ending in a big red ball HANDLE; the arm swings about
//     +x from leverAng(0) (up, leaning back) to leverAng(1) (thrown down toward +z) on hqAt.slam (120-127, a bounce at 127-130). On the
//     plinth front a big red sign "RUN!" (white letters, the word >= 7 % of the frame height in C3hq; the arm never covers it). export
//     leverHandle(id, t): the handle centre (the officer's hands grip it: cast).
//   GUT TOWN (shots 2, 5, 6, 8):
//   THE STRESS ALARM BELL (in the tower's belfry at BELL_Y): a big brass bell on a yoke, swinging on bellSwing(id, t) (rings 52-82; the
//     CLAPPER swings the other way), a little "clang" kick of the yoke; THE SIGN on the tower front (BELLSIGN_L, BELLSIGN_W x BELLSIGN_H,
//     facing +z, >= 2 cm off the tower face): red enamel, white "STRESS ALARM" (>= 6 % of the frame height in C2square), a tiny bell
//     icon each side. Fully readable 44-82 (fx's "CLANG!" sits clear of it).
//   THE SUN LAMP (SUNLAMP_L, radius SUNLAMP_R): a giant round warm bulb in a silver reflector dish on a tall curvy pole beyond the
//     rooftops (screen-right): THE TOWN'S SUN: emissive warm (<= 1.2, coloured) on gutAt.lamp (1 in gut; 446-458 dims to a dead grey
//     glass with a filament afterglow: NEVER a one-frame pop). A thick cable droops from it across the rooftops to:
//   THE LIGHT SWITCH (SWITCH_L, the box at SWITCH_Y): a chunky knife-switch box on a post (a sun icon at the top position, a moon icon
//     at the bottom: NO words), its handle swung DOWN by the stomach on gutAt.pull (440-446). export switchHandle(id, t) (cast's hand).
//   THE MANHOLE (GRATE_L, r GRATE_R): a round cast-iron grate flush with the cobbles (>= 3 mm above them), slots that glow CYAN from
//     below on gutAt.grate (450-466) + a cool light column (lightfx); the camera pushes into it 470-486.
//   NERVE (shots 9, 10):
//   THE VAGUS CABLE (story cablePt(u), VAGUS_BASE -> VAGUS_TOP): a thick (0.16 m) braided glowing nerve cable (cyan, a brighter core,
//     little myelin "beads"), plugged into a junction TOWER at its foot (a glowing transformer box) and into the BRAIN's underside; a soft
//     pulse runs UP it while nerveAt.flood (lightfx can add the glow). Chat bubbles (fx) ride beside it: keep 0.35 m either side clear.
//   THE BRAIN BUILDING (BRAIN_L, BRAIN_W x BRAIN_H): a big friendly pink cartoon BRAIN (folds, ink) = Brain HQ seen from outside: a round
//     WINDOW at BRAINWIN_L (lit warm: the officer leans out of it: cast), a tiny antenna, a little doormat-balcony; calm + readable.
//   THE COUNTER (COUNTER_L, COUNTER_W x COUNTER_H, facing +z, on a pole beside the cable): a stadium-scoreboard box, two rows: an UP
//     ARROW + countAt(f).up (the GUT -> BRAIN messages, warm yellow digits) and a DOWN ARROW + countAt(f).down (BRAIN -> GUT, grey); the
//     arrows DRAWN as shapes (no glyphs); digits >= 6 % of the frame height in C10cable; it reads ~80 vs 20 by 700 (the vagus fibre fact).
//     A Dyn canvas redrawn only when a number changes; the digits roll (an eased flip, never a strobe).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
// Builders: body_hq.ts (Console, LiveMonitor, RunLever), body_gut.ts (AlarmBell + sign, SunLamp + cable, LightSwitch, Manhole),
// body_nerve.ts (VagusCable + junction tower, BrainBuilding, Counter), body_art.ts (the painted pictures). Pure functions of (id, t).
import * as THREE from "three";
import { SHOTS, HQ, GUT, NERVE, V3, Place, MONITOR_L, RUNLEVER_L, LEVER_Y, BELLTOWER_L, BELL_Y, SUNLAMP_L, SWITCH_L, SWITCH_Y, GRATE_L, BRAIN_L, BRAINWIN_L, leverHandleL, cablePt } from "./story";
import { applyDbg } from "./body_kit";
import { Console, LiveMonitor, RunLever, MON_GLASS_Z } from "./body_hq";
import { AlarmBell, SunLamp, LightSwitch, Manhole, ALARMSIGN_FACE, switchGripL, GRATE_TOP } from "./body_gut";
import { VagusCable, BrainBuilding, Counter, COUNTER_C, COUNTER_FACE_Z } from "./body_nerve";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the LIVE monitor's centre (world, on its glass) */
export const MONITOR_AT: V3 = at(HQ, MONITOR_L[0], MONITOR_L[1], MON_GLASS_Z);
/** the RUN! lever's pivot (world) + its handle centre at (id, t) (the officer's hands: the red ball, r 0.11) */
export const LEVER_AT: V3 = at(HQ, RUNLEVER_L[0], LEVER_Y, RUNLEVER_L[2]);
export const leverHandle = (id: number, t: number): V3 => at(HQ, ...leverHandleL(id, t));
/** the STRESS ALARM bell's centre (world) + its sign's centre (world, on its face: 3 cm standoffs + the board in front of the tower) */
export const BELL_AT: V3 = at(GUT, BELLTOWER_L[0], BELL_Y, BELLTOWER_L[2]);
export const BELLSIGN_AT: V3 = at(GUT, ...ALARMSIGN_FACE);
/** the SUN LAMP's bulb centre (world) */
export const SUNLAMP_AT: V3 = at(GUT, ...SUNLAMP_L);
/** the light switch box (world, the centre of its face) + its handle's grip (the red ball) at (id, t): the handle swings on an arc
 *  about the face's pivot, from up (ON, 0.23 above the pivot, 0.14 in front) to down (OFF), on gutAt.pull 440-446, then LATCHES down
 *  (the lamp stays off) */
export const SWITCH_AT: V3 = at(GUT, SWITCH_L[0], SWITCH_Y, SWITCH_L[2] + 0.22);
export const switchHandle = (id: number, t: number): V3 => at(GUT, ...switchGripL(id, t));
/** the manhole grate's centre (world, its top) */
export const GRATE_AT: V3 = at(GUT, GRATE_L[0], GRATE_TOP, GRATE_L[2]);
/** a point a fraction u up the VAGUS cable (world) */
export const cableAt = (u: number): V3 => at(NERVE, ...cablePt(u));
/** the brain building's centre, its window (the officer), the counter's face centre (world) */
export const BRAIN_AT: V3 = at(NERVE, ...BRAIN_L);
export const BRAINWIN_AT: V3 = at(NERVE, ...BRAINWIN_L);
export const COUNTER_AT: V3 = at(NERVE, COUNTER_C[0], COUNTER_C[1], COUNTER_FACE_Z);

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { back: new THREE.Group(), hq: new THREE.Group(), gut: new THREE.Group(), nerve: new THREE.Group() };
  private console = new Console(); private monitor = new LiveMonitor(); private lever = new RunLever();
  private bell = new AlarmBell(); private lamp = new SunLamp(); private sw = new LightSwitch(); private grate = new Manhole();
  private cable = new VagusCable(); private brain = new BrainBuilding(); private counter = new Counter();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.hq.position.set(...HQ); G.gut.position.set(...GUT); G.nerve.position.set(...NERVE);
    G.hq.add(this.console.root, this.monitor.root, this.lever.root);
    G.gut.add(this.bell.root, this.lamp.root, this.sw.root, this.grate.root);
    G.nerve.add(this.cable.root, this.brain.root, this.counter.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") { this.console.update(id, t, f); this.monitor.update(id, t, f); this.lever.update(id, t); }
    if (place === "gut") { this.bell.update(id, t); this.lamp.update(id, t); this.sw.update(id, t); this.grate.update(id, t); }
    if (place === "nerve") { this.cable.update(id, t); this.brain.update(f); this.counter.update(id, t, f); }
  }
}
