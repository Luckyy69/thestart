// OWNER: agent b (interior). THE MACHINES (pure functions of (id, t); place = SHOTS[id - 1].place). Builders: body_hq.ts (Bellows,
// PunchClock + the SHIFT WHISTLE + the "NOSE / SHIFT" plate, ShiftSign, Pillows, Blinds, LabLever, Neon), body_tilt.ts (the upright
// TimeClocks "OUT" / "IN"), body_art.ts (the painted pictures).
//   NOSE HQ (shots 3, 4, 5, 7, 8):
//   THE TWO BELLOWS (BELLOWS_L / BELLOWS_R, in front of each tunnel mouth): giant leather-and-brass forge bellows, the brass nozzle INTO
//     the tunnel, a wooden grip bar on the INNER side (bellowsHandle = the grip centre). The WORKING side pumps on bellowsStroke (UP / DOWN
//     in the picture plane); hqAt.work hands the motion over 283-300.
//   THE PUNCH CLOCK (CLOCK_L, CLOCK_R): brass case, cream face, 12 bold ticks, 12 / 3 / 6 / 9, the RED SHIFT MARK at 1 o'clock (where
//     clockHands lands as the whistle blows), hands on clockHands. "NOSE / SHIFT" is a brass marquee plate stacked ABOVE the clock
//     (NSPLATE_C: 0.96 x 0.5 m, two lines, cap height ~0.17 m): the wall under the clock is taken by the ON SHIFT sign + the lever.
//     THE SHIFT WHISTLE (WHISTLE_L = its mouth) piped off the clock's shoulder: its valve lever kicks up + it trembles on hqAt.whistle.
//   THE "ON SHIFT" SIGN (SHIFTSIGN_L): a lit green box on two wall brackets that FLAP-FLIPS over its horizontal axle on hqAt.sign
//     (286-294): front = the arrow pointing RIGHT, back = the arrow pointing LEFT (a vertical-axis spin would hit the wall: 0.9 m wide).
//     In the lab (7-8) it stays on LEFT (the left side works).
//   THE PILLOWS (both tunnels; the RIGHT one inflates on hqAt.swell with a squashy overshoot, ~85 % shut, then breathes; swollen in 7-8).
//   THE ROLLER BLINDS (one per gate; drop on hqAt.blinds 480-492, a small landing bounce).
//   THE LAB LEVER (LABLEVER_L pivot): a giant wall KNIFE SWITCH, the blade swinging IN THE PICTURE PLANE on labLeverAng(hqAt.lever); the
//     blade + red ball sit LEVER_DZ (6 cm) in front of the pivot plane (labLeverHandle includes it), a sun icon by the up end, a flask
//     icon by the thrown end, copper jaws at both ends; the plate jolts on the CLUNK (483).
//   THE "SMELL LAB" NEON (NEON_L): dark tubes (unreadable) until hqAt.lab, a frame-PAIR flicker 486-494, then steady cyan + violet halo.
//   THE TILTED NOSE HQ (shot 10): the TOP (RIGHT) bellows tipped in the tilted group, pumping SIDEWAYS on tiltAt.pump (717-);
//     tiltBellowsHandle = its grip (TILT world); the BOTTOM (LEFT) bellows has FALLEN off its mount and lies on the new floor (gravity,
//     and it clears HANG_T: on its mount it would intersect the dangling top worker); the bottom tunnel's pillows sag shut on
//     tiltAt.squash, the top tunnel's deflate on tiltAt.glow; blind housings (rolled up). The wall clock / sign / lever / neon are NOT
//     re-built in the tilted group: the front-wall stack lands at y ~4 right behind the TOP CATWALK deck. PLUS the two UPRIGHT time
//     clocks "OUT" (PUNCH_T) + "IN" (PUNCHTOP_T) with card slots at punchOutSlot / punchInSlot (ka-chunk 682 / 716: the lever drops,
//     the clock shudders).
// Generic, no logos or brands.
import * as THREE from "three";
import {
  SHOTS, HQ, TILT, V3, Place, FPS, BELLOWS_L, BELLOWS_R, CLOCK_L, WHISTLE_L, NEON_L, LABLEVER_L, PUNCH_T, PUNCHTOP_T, GATE_L, GATE_R,
  hqAt, tiltAt, clockHands, labLeverHandleL, inLab, tiltPt,
} from "./story";
import { applyDbg } from "./body_kit";
import { TILTD } from "./sets_layout";
import { Bellows, bellowsGripLocal, PunchClock, ShiftSign, Pillows, Blinds, LabLever, Neon, squashy, LEVER_DZ } from "./body_hq";
import { TimeClock, SLOT_Y, SLOT_DZ } from "./body_tilt";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
export type Side = "L" | "R";
// ---------------- CONTRACTS (world metres) ----------------
/** a bellows' base centre (world, HQ) */
export const BELLOWS_AT = (side: Side): V3 => at(HQ, ...(side === "L" ? BELLOWS_L : BELLOWS_R));
/** the stroke 0..1 of a side's bellows at (id, t) (0 = up, 1 = pressed down): the WORKING side pumps (hqAt.work), the other rests */
export const bellowsStroke = (id: number, t: number, side: Side) => {
  const H = hqAt(id, t), w = (side === "L" ? H.work : 1 - H.work) * Math.max(0, 1 - 3 * H.toLab);   // (merge) the pumping stops as his worker leaves (497+)
  return w * (0.5 - 0.5 * Math.cos(H.pump * Math.PI * 2));
};
/** the pump handle's grip (world, HQ) at (id, t): on the bellows' INNER side, 1.12 m up, pressed down 0.3 m at full stroke */
export const bellowsHandle = (id: number, t: number, side: Side): V3 => at(BELLOWS_AT(side), ...bellowsGripLocal(side, bellowsStroke(id, t, side)));
/** THE TILT: the TOP (RIGHT) bellows' stroke (pumped SIDEWAYS from 717) + its grip (world, TILT): tiltPt of the HQ grip */
export const tiltBellowsStroke = (id: number, t: number) => { const p = tiltAt(id, t).pump; return t * FPS >= 717 ? 0.5 - 0.5 * Math.cos(p * Math.PI * 2) : 0; };
export const tiltBellowsHandle = (id: number, t: number): V3 => {
  const g = bellowsGripLocal("R", tiltBellowsStroke(id, t));
  return at(TILT, ...tiltPt([BELLOWS_R[0] + g[0], BELLOWS_R[1] + g[1], BELLOWS_R[2] + g[2]]));
};
/** the punch clock's centre (world, its face) */
export const CLOCK_AT: V3 = at(HQ, ...CLOCK_L);
/** the shift whistle's mouth (world: fx's steam + TOOT anchor) */
export const WHISTLE_AT: V3 = at(HQ, ...WHISTLE_L);
/** the LAB LEVER pivot (world) + its handle centre at (id, t) (the foreman's hands: the red ball, r 0.072, LEVER_DZ in front of the pivot) */
export const LABLEVER_AT: V3 = at(HQ, ...LABLEVER_L);
export const labLeverHandle = (id: number, t: number): V3 => { const p = labLeverHandleL(id, t); return at(HQ, p[0], p[1], p[2] + LEVER_DZ); };
/** the SMELL LAB neon's centre (world) */
export const NEON_AT: V3 = at(HQ, ...NEON_L);
/** the tilted room's punch clocks' card SLOTS (world, TILT): "OUT" on the floor, "IN" on the top catwalk (the workers' hands) */
export const punchOutSlot: V3 = at(TILT, PUNCH_T[0], PUNCH_T[1] + SLOT_Y, PUNCH_T[2] + SLOT_DZ);
export const punchInSlot: V3 = at(TILT, PUNCHTOP_T[0], PUNCHTOP_T[1] + SLOT_Y, PUNCHTOP_T[2] + SLOT_DZ);

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), hq: new THREE.Group(), bed: new THREE.Group(), tilt: new THREE.Group() };
  private bel: Record<Side, Bellows> = { L: new Bellows("L"), R: new Bellows("R") };
  private clock = new PunchClock(); private sign = new ShiftSign(); private lever = new LabLever(); private neon = new Neon();
  private pil: Record<Side, Pillows> = { L: new Pillows(GATE_L[0]), R: new Pillows(GATE_R[0]) };
  private bl: Blinds[] = [new Blinds(GATE_L[0]), new Blinds(GATE_R[0])];
  // the tilted twins
  private tBelTop = new Bellows("R"); private tBelFallen = new Bellows("L");
  private tPil: Record<Side, Pillows> = { L: new Pillows(GATE_L[0]), R: new Pillows(GATE_R[0]) };
  private outClock = new TimeClock("OUT", PUNCH_T, 682); private inClock = new TimeClock("IN", PUNCHTOP_T, 716);
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    // ---- NOSE HQ ----
    const h = G.hq; h.position.set(...HQ);
    for (const s of ["L", "R"] as Side[]) { const b = this.bel[s]; b.root.position.set(...(s === "L" ? BELLOWS_L : BELLOWS_R)); h.add(b.root, this.pil[s].root); }
    h.add(this.clock.root, this.sign.root, this.lever.root, this.neon.root, ...this.bl.map((b) => b.root));
    // ---- THE TILTED NOSE HQ: the machines in a group rolled like sets' tilted shell + the upright time clocks ----
    const tl = G.tilt; tl.position.set(...TILT);
    const tg = new THREE.Group(); tg.position.set(TILTD.shellPos[0] - TILT[0], TILTD.shellPos[1] - TILT[1], 0); tg.rotation.z = TILTD.roll; tl.add(tg);
    this.tBelTop.root.position.set(...BELLOWS_R); tg.add(this.tBelTop.root, this.tPil.L.root, this.tPil.R.root);
    for (const x of [GATE_L[0], GATE_R[0]]) tg.add(new Blinds(x, false).root);
    // the fallen bottom bellows: lying on its side on the new floor, its grip up, the nozzle still toward the wall
    const fb = this.tBelFallen.root; fb.rotation.set(0, 0.12, Math.PI / 2); fb.position.set(0.47, 0.355, -2.8); tl.add(fb);
    tl.add(this.outClock.root, this.inClock.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") {
      const H = hqAt(id, t), lab = inLab(id);
      for (const s of ["L", "R"] as Side[]) this.bel[s].update(bellowsStroke(id, t, s));
      // the clock: the spin (246-276) on clockHands; in the lab timeline (7-8, later that day) it keeps the post-swap time + creeps on
      const C = clockHands(id, t), creep = lab ? (f - 477) * 0.0015 : 0;
      this.clock.update(lab ? (13 / 12) * Math.PI * 2 + creep / 12 : C.hour, lab ? creep : C.minute, H.whistle, f);
      this.sign.update(lab ? 1 : H.sign);
      this.pil.L.update(0, t); this.pil.R.update(lab ? 1 : squashy(H.swell), t);
      this.bl.forEach((b) => b.update(H.blinds, f));
      this.lever.update(H.lever, f);
      this.neon.update(H.lab, f);
    }
    if (place === "tilt") {
      const T = tiltAt(id, t);
      this.tBelTop.update(tiltBellowsStroke(id, t)); this.tBelFallen.update(0);
      this.tPil.L.update(squashy(T.squash), t); this.tPil.R.update(1 - sm(T.glow * 1.15), t);
      this.outClock.update(T.punchOut, f); this.inClock.update(T.punchIn, f);
    }
  }
}
