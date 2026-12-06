// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things HELD in hands are CAST's (BEAN's flashlight, the hair dryer, the
// blob's marshmallow stick + its "FAT" name tag on a string, the workers' clipboards): props never float near a hand.
//   THE BEDROOM (shots 1-7, 10):
//   THE BED side-on against the back wall (BED_C, BED_W x BED_D, mattress top BED_Y: a cosy wooden bed, a patchwork DUVET whose front
//     edge DRAPES down to ~0.1 m off the floor (the droplets slide down it: a smooth drape, no frills on the path), THE PILLOW at
//     PILLOW_L (screen-right head end)); keep the space in front of BEAN's sleeping face (HEADLIE_L / MOUTHLIE_L, 0.5 m toward the
//     camera) + along CONGA_PATH clear. The duvet OVER the sleeping BEAN is cast's (it is part of his lying drawing).
//   THE CURTAINS (on a rail at CURTAIN_Y over the window): two cosy star-print curtains (navy + little gold stars, a soft lining), on
//     story curtainOpen(id, t): 0 = closed (they meet over the window centre with a thin GAP: the dawn sliver comes through it), 1 =
//     flung open (bunched at the rail ends, the window fully clear). THE TURN (466-474): each curtain's inner edge travels WITH BEAN's
//     hand (curtainEdge: cast puts his hands there): a big side-to-side swish IN THE PICTURE PLANE, the fabric swinging + settling (a
//     small overshoot 472-476). Fully cover the window hole when closed (no sun leak except the gap).
//   THE BEDSIDE TABLE (NIGHTSTAND_L, top NIGHTSTAND_Y) + a warm LAMP (on at night + dawn, off in the morning) + THE ALARM CLOCK (ALARM_L:
//     a cute twin-bell clock facing the camera, its hands on alarmHours(id, t): 22:30 at bedtime, 7:00 at dawn, SPINNING through the
//     night in the time-lapse 395-440 (sleepAt.clock), 7:05 at the turn); slippers, a teddy, a glass of water.
//   Dressing: a toy shelf, a little desk, a laundry basket; the floor in front of the bed CLEAR (the runner dashes along it; BEAN walks
//     to SEARCH_L; the jar + its ladder stand there in 4-6).
//   THE FAT LAB (shots 8, 9): THE LAB TABLE (TABLE_L, TABLE_W x TABLE_D, top TABLE_Y: a sturdy steel lab table with a white top, the blob
//     sits on it; NOTHING on it in front of the blob except the campfire tray (body)), lab benches along the walls with beakers + flasks
//     + a microscope + a notepad (squiggles), a coat rack, two stools; a little fire extinguisher by the table (red, generic: a sight gag
//     for the campfire). Never between the camera and the blob / the workers / the trios' path (TRIO_PATH).
//   THE GYM (shot 11): THE SIGN (GYMSIGN_L, GYMSIGN_W x GYMSIGN_H: a big painted wall sign "GYM", bold friendly letters, a little drawn
//     dumbbell: generic, no chain's look; >= 6 % of the frame height in C11gym) + THE BANNER: a cream cloth banner rolled up ABOVE the
//     sign until gymAt(id, t).banner (806-822), then it UNROLLS DOWN over the sign (its top corners carried by little CO2 trios: cast;
//     bannerCorners), reading in three lines "FANCY" / "BREATHING" / "CLUB" (each line >= 6 % of the frame height in C11gym, BREATHING the
//     biggest; fully inside the frame; NOT readable before 806: rolled up). Dressing: a dumbbell rack, gym balls, a rolled mat stack, a
//     punch bag, a water cooler, a wall clock (all generic, no brands).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face. No z-fighting (sign faces
// >= 1 cm off their boards).
// BUILT (agent b): props_bed.ts (BedProps, Curtains, Nightstand), props_lab.ts (LabProps), props_gym.ts (GymSign, Banner, GymDress); the
// pictures in body_art.ts.
import * as THREE from "three";
import {
  SHOTS, BED, LAB, GYM, V3, Place, BED_C, BED_Y, PILLOW_L, WINDOW_L, WINDOW_W, ALARM_L, TABLE_L, TABLE_Y, GYMSIGN_L, GYMSIGN_W, GYMSIGN_H,
  curtainOpen, sleepAt, gymAt, inSleep, inBedtime, turnAt, FPS,
} from "./story";
import { BedProps, Curtains, Nightstand, CLOCK, LAMP, RAIL } from "./props_bed";
import { LabProps } from "./props_lab";
import { GymSign, Banner, GymDress, BANNER_W } from "./props_gym";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the bed's mattress top centre + the pillow (world) */
export const BED_AT: V3 = at(BED, BED_C[0], BED_Y, BED_C[2]);
export const PILLOW_AT: V3 = at(BED, ...PILLOW_L);
/** a curtain's INNER edge at BEAN's hand height (world) at (id, t): side -1 = the screen-left curtain, +1 = the screen-right one (THE
 *  TURN: BEAN's hands grip these points; closed = near the window centre, open = out at the rail ends) */
export const curtainEdge = (id: number, t: number, side: -1 | 1): V3 => {
  // (QA fix B9) at dawn (shot 3) the closed curtains meet LEFT of the window centre with a wider gap: the warm dawn sliver is IN the
  // match-cut frame (above the display) and its shaft crosses the rug in the search frame
  // (QA fix B11) THE TURN starts with his hands already ON the closed curtains' inner edges just behind his shoulders (never clasped)
  const o = curtainOpen(id, t), gap = id === 3 ? 0.05 : id === 7 ? 0.32 : 0.03, xOpen = WINDOW_W / 2 + 0.12, cx = id === 3 ? -0.36 : 0;
  return at(BED, WINDOW_L[0] + cx + side * (gap + (xOpen - gap) * o), BED_Y + 1.0, RAIL.z + 0.02);
};
/** the alarm clock face centre (world) + the time it shows (hours, 0..24) at (id, t) */
export const ALARM_AT: V3 = at(BED, ALARM_L[0], CLOCK.y, CLOCK.faceZ);
export const alarmHours = (id: number, t: number) => (inBedtime(id) ? 22.5 : id === 3 ? 7.0 : inSleep(id) ? sleepAt(id, t).clock % 24 : 7.08);
/** the bedside lamp's bulb (world) + on (0..1) at (id, t) */
export const LAMP_AT: V3 = at(BED, LAMP.x, LAMP.bulbY, LAMP.z);
export const lampOn = (id: number, _t: number) => (id === 7 || id === 10 ? 0 : 1);
/** the lab table top centre (world) */
export const TABLE_AT: V3 = at(LAB, TABLE_L[0], TABLE_Y, TABLE_L[2]);
/** the gym sign's face centre (world) + the banner's two TOP corners (world) at (id, t): rolled up above the sign until 806, then
 *  carried down / unrolled over it (the CO2 trios hold these corners) */
export const GYMSIGN_AT: V3 = at(GYM, ...GYMSIGN_L);
export const bannerCorners = (id: number, t: number): [V3, V3] => {
  const b = gymAt(id, t).banner, y = GYMSIGN_L[1] + GYMSIGN_H / 2 + 0.05;
  return [at(GYM, GYMSIGN_L[0] - BANNER_W / 2, y + 0.25 * (1 - b), GYMSIGN_L[2] + 0.06), at(GYM, GYMSIGN_L[0] + BANNER_W / 2, y + 0.25 * (1 - b), GYMSIGN_L[2] + 0.06)];
};
/** the banner's unrolled fraction 0..1 at (id, t) */
export const bannerDrop = (id: number, t: number) => gymAt(id, t).banner;

/** the curtains' hem swing in THE TURN (x, + = toward the panel's outer end): it lags the hand while the fling runs, then settles */
const hemLag = (id: number, t: number) => {
  if (id !== 7) return 0;
  const dt = 3 / FPS, v = curtainOpen(id, t) - curtainOpen(id, t - dt), f = t * FPS;
  const settle = f > 472 ? 0.07 * Math.sin((f - 472) * 0.75) * Math.exp(-(f - 472) / 6) : 0;
  return -0.45 * v + settle;
};
export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bed: new THREE.Group(), lab: new THREE.Group(), gym: new THREE.Group() };
  private bed = new BedProps(); private curt = new Curtains(); private stand = new Nightstand(); private banner = new Banner();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.bed.position.set(...BED); G.lab.position.set(...LAB); G.gym.position.set(...GYM);
    G.bed.add(this.bed.root, this.curt.root, this.stand.root);
    G.lab.add(new LabProps().root);
    G.gym.add(new GymSign().root, this.banner.root, new GymDress().root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "bed") {
      this.bed.update(id <= 6);
      this.curt.update(curtainEdge(id, t, -1)[0] - BED[0], curtainEdge(id, t, 1)[0] - BED[0], hemLag(id, t));
      this.stand.update(alarmHours(id, t), lampOn(id, t));
    } else if (place === "gym") {
      const [c0] = bannerCorners(id, t);
      this.banner.update(c0[1] - GYM[1], c0[2] - GYM[2], bannerDrop(id, t), t);
    }
  }
}
