// OWNER: agent b (interior). THE GAG MACHINES of INSIDE THE EYE (shot 4) (pure functions of (id, t); place = SHOTS[id - 1].place).
// Meshes + canvases: body_egcrowd.ts (THE LIGHT-CATCHER CROWD + the twinkles; drawCatcher is exported so cast's HERO is the SAME drawing)
// and body_eghq.ts (the thermometer, the socket, the optic cable, the monitor screen, the siren, the paint can + labels, the roller).
// Everything in WORLD coordinates. frustumCulled = false. NOTHING pops: every change eases. Every cumulative thing (tline, roll) only GROWS.
// THE RETINA STADIUM:
//   THE LIGHT-CATCHER CROWD (rodSlot): rows of tiny lilac-blue beans in dark-blue beanies holding orange catcher MITTS up, facing the
//     camera, a seeded idle sway; THE WAVE (380-402) rolls across the rows; sparse seeded TWINKLES at the mitts (284-330, a starfield on
//     "own light"), each held a whole 8-frame slot; the neighbours turn to stare at the hero after the flip (474-546); a few yawn (a gag).
//     The hero's slot and a cable AISLE (|x - SOCKET_L x| < 0.15, from the socket back) are left EMPTY.
//   THE THERMOMETER (thermoAt) beside the hero at THERMO_L, in the aisle: a spring pop (445), the red line climbs (447-462, only grows),
//     a hot shiver once it is high; it pops away 516-524.
//   THE SOCKET + THE OPTIC CABLE (cableAt): a brass floor socket at SOCKET_L; a glossy braided blue cable along CABLE_PATH; a bright packet
//     rides it with the spark (548-588) and a warm trail lights up behind it, fading by 600.
// BRAIN HQ:
//   THE MONITOR SCREEN (monitorAt): a bulged CRT glass at MONITOR_L (sets builds the frame): dark + scanlines -> the blip dot (588-596)
//     -> the GREY PAINT rolled on in 3 strokes (650-700, only grows: the lids' fuzz grey).
//   THE ROLLER (rollerAt): parked off-frame left of the monitor (screen-left, by the wall) until 642, lifted to the screen (642-650), its
//     head ON monitorAt().rollerP while rolling (650-700), then held upright beside the brain bean (700-708). The brain bean's hand is
//     ON rollerAt().grip from 642 (held).
//   THE SIREN (sirenAt): a chrome base + a red glass dome with a turning reflector (594-622: a smooth sweeping glow, never a strobe).
//   THE PAINT CAN (canAt): a big generic tin carried in by the scientist (612-636: his hand ON canAt().grip = the handle's wooden grip),
//     set on the desk at CAN_L (636-646, a little hop), the "EIGENGRAU" sticker slapped on its front (662-668, a squash on 665) and the
//     "= OWN GREY" tag under it (702-708). Generic, no logos or brands.
import * as THREE from "three";
import {
  SHOTS, EYE, V3, Place, FPS, THERMO_L, SOCKET_L, MONITOR_L, MONITOR_W, MONITOR_H, SIREN_L, CAN_L, BRAINB_L, HQ_Y,
  SCI_IN_L, SCI_L, CABLE_PATH, along3, eyeAt, smooth, clamp01,
} from "./story";
import { applyDbg, spr } from "./body_kit";
import { Crowd } from "./body_egcrowd";
import { Thermo, socket, Cable, Screen, Siren, Can, CAN, Roller, ROLLER_D, ROLLER_LEN, SCREEN_BULGE } from "./body_eghq";
export { ROWS, PER_ROW, ROD_N, rodSlot, drawCatcher, drawMitt, MITT_AT } from "./body_egcrowd";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add3 = (a: V3, d: V3, k: number): V3 => [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];
// ---------------- CONTRACTS (world metres) ----------------
/** THE THERMOMETER (world): base (soles), top (its tip), line (0..1 the red line), s (pop scale), on */
export const thermoAt = (id: number, t: number): { base: V3; top: V3; line: number; s: number; on: boolean } => {
  const E = eyeAt(id, t), f = t * FPS, base = at(EYE, ...THERMO_L);
  const s = id === 4 && f >= 445 ? Math.min(1.12, spr((f - 445) / FPS, 5.5, 16)) * (f >= 516 ? 1 - smooth((f - 516) / 8) : 1) : 0;
  return { base, top: at(base, 0, 0.39, 0), line: E.tline, s, on: id === 4 && s > 0.01 };
};
/** THE OPTIC CABLE (world): the socket, u (0..1 the glow packet along CABLE_PATH = the spark's progress), on */
export const cableAt = (id: number, t: number): { socket: V3; u: number; on: boolean } => {
  const E = eyeAt(id, t), f = t * FPS;
  return { socket: at(EYE, ...SOCKET_L), u: E.zip, on: id === 4 && f >= 548 && f < 590 };
};
/** the roller's 3 boustrophedon strokes */
const ROWS_M = 3;
/** THE MONITOR (world): c (screen centre), w / h, grey (0..1 the painted fraction: only grows), blip (0..1 the dot of light), rollerP
 *  (world: the roller head ON the screen glass while rolling), on */
export const monitorAt = (id: number, t: number): { c: V3; w: number; h: number; grey: number; blip: number; rollerP: V3; on: boolean } => {
  const E = eyeAt(id, t), c = at(EYE, ...MONITOR_L), u = E.roll * ROWS_M, r = Math.min(ROWS_M - 1, Math.floor(u)), x = u >= ROWS_M ? 1 : u - r;
  const rollerP = at(c, (-0.5 + (r % 2 ? 1 - x : x)) * MONITOR_W * 0.9, (1 / 3 - r / 3) * MONITOR_H, SCREEN_BULGE * 0.6 + 0.06);
  return { c, w: MONITOR_W, h: MONITOR_H, grey: E.roll, blip: E.blip, rollerP, on: id === 4 };
};
/** THE ROLLER (world): head (the roller's centre), grip (the handle's end: the brain bean's hand), held (0..1: his hand ON the grip),
 *  rolling (0..1), on. Parked by the wall off-frame left (< 642) -> to the screen (642-650) -> rolling (650-700) -> held upright (700-708). */
export const rollerAt = (id: number, t: number): { head: V3; grip: V3; held: number; rolling: number; on: boolean } => {
  const f = t * FPS, M = monitorAt(id, t);
  const parkH = at(EYE, MONITOR_L[0] - MONITOR_W / 2 - 0.36, HQ_Y + 0.74, MONITOR_L[2] + 0.2), parkG = at(EYE, MONITOR_L[0] - MONITOR_W / 2 - 0.46, HQ_Y + 0.03, MONITOR_L[2] + 0.62);
  const holdH = at(EYE, BRAINB_L[0] + 0.34, HQ_Y + 1.22, BRAINB_L[2] + 0.04), holdG = at(holdH, -0.06, -0.8, 0.14);
  const start = monitorAt(id, 650 / FPS).rollerP, end = monitorAt(id, 700 / FPS).rollerP;
  let head: V3, grip: V3;
  if (f < 642) { head = parkH; grip = parkG; }
  else if (f < 650) { const u = smooth((f - 642) / 8); head = lerp3(parkH, start, u); head[1] += 0.12 * Math.sin(Math.PI * u); grip = lerp3(parkG, add3(start, ROLLER_D, ROLLER_LEN), u); }
  else if (f < 700) { head = M.rollerP; grip = add3(head, ROLLER_D, ROLLER_LEN); }
  else { const u = smooth((f - 700) / 8); head = lerp3(end, holdH, u); grip = lerp3(add3(end, ROLLER_D, ROLLER_LEN), holdG, u); }
  return { head, grip, held: id === 4 ? smooth((f - 638) / 4) : 0, rolling: f >= 650 && f < 700 ? 1 : 0, on: id === 4 };
};
/** THE SIREN (world): P (the dome centre), ang (rad, its spin), on (0..1) */
export const sirenAt = (id: number, t: number): { P: V3; ang: number; on: number } => {
  const E = eyeAt(id, t);
  return { P: at(EYE, ...SIREN_L), ang: E.sph, on: E.siren };
};
/** THE PAINT CAN (world): P (its base), grip (the handle's wooden grip: the scientist's carrying hand while carried), carried (true
 *  612-636), label (0..1.1), own (0..1.1), hit (the label slap envelope), on. The tin is r 0.2 x 0.46 m; the grip 0.62 m above P. */
/** (QA-B 7) the can + its label + tag are drawn 1.3x (the label reads >= 6 % of the frame in C4can) */
export const CAN_S = 1.3;
export const canAt = (id: number, t: number): { P: V3; grip: V3; carried: boolean; label: number; own: number; hit: number; on: boolean } => {
  const E = eyeAt(id, t), desk = at(EYE, ...CAN_L), walk = lerp3(at(EYE, ...SCI_IN_L), at(EYE, ...SCI_L), E.sci);
  const carriedP = at(walk, 0.32, 0.12, 0.14), P = lerp3(carriedP, desk, E.can);
  P[1] += 0.12 * Math.sin(Math.PI * clamp01(E.can));
  return { P, grip: at(P, 0, CAN.grip * CAN_S, 0), carried: E.can < 1, label: E.label, own: E.own, hit: E.labelHit, on: id === 4 && E.sci > 0.001 };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), lids: new THREE.Group(), eye: new THREE.Group() };
  private crowd = new Crowd(); private thermo = new Thermo(); private cable = new Cable(); private screen = new Screen(MONITOR_W, MONITOR_H, ROWS_M);
  private siren = new Siren(); private can = new Can(); private roller = new Roller();
  private q = new THREE.Quaternion(); private v0 = new THREE.Vector3(...ROLLER_D); private v1 = new THREE.Vector3(); private cd = new THREE.Vector3();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.eye.add(this.crowd.mesh, this.crowd.stars, this.thermo.root, this.cable.mesh, this.cable.glow, this.screen.mesh, this.siren.root, this.can.root, this.roller.root);
    const so = socket(); so.position.set(...at(EYE, ...SOCKET_L)); G.eye.add(so);
    this.thermo.root.position.set(...at(EYE, ...THERMO_L));
    this.screen.mesh.position.set(...at(EYE, MONITOR_L[0], MONITOR_L[1], MONITOR_L[2] + 0.01));
    this.siren.root.position.set(...at(EYE, SIREN_L[0], SIREN_L[1] - 0.07, SIREN_L[2]));
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (id !== 4) return;
    const E = eyeAt(id, t);
    this.crowd.update(id, t, cam);
    // THE THERMOMETER: faces the camera (yaw), pops on a spring about its foot, shivers hot
    const Th = thermoAt(id, t), tr = this.thermo.root; tr.visible = Th.on;
    if (Th.on) {
      tr.rotation.y = Math.atan2(cam.position.x - Th.base[0], cam.position.z - Th.base[2]) * 0.85; tr.scale.setScalar(Math.max(0.01, Th.s) * 0.8); // (QA C21) 20 % smaller: off the neighbour's mitt
      this.thermo.body.rotation.z = 0.05 * Math.sin(f * 1.25) * clamp01((Th.line - 0.65) / 0.35) * (f < 505 ? 1 : 1 - smooth((f - 505) / 10));
      this.thermo.set(Th.line);
    }
    // THE CABLE: the packet + the trail
    const Cb = cableAt(id, t), u = (Cb.u - 0.06) / 0.94, s = u * this.cable.L;
    const head = Cb.on ? smooth((f - 549) / 3) * (1 - smooth((f - 586) / 4)) : 0, trail = f >= 548 ? smooth((f - 550) / 4) * (1 - smooth((f - 588) / 12)) : 0;
    this.cable.set(u > 0 ? s : -5, head * (u > 0 ? 1 : 0), trail, along3(CABLE_PATH, clamp01(u)));
    // THE MONITOR + THE ROLLER
    const Mo = monitorAt(id, t); this.screen.set(Mo.blip, Mo.grey);
    const R = rollerAt(id, t); this.roller.root.position.set(...R.head);
    this.v1.set(R.grip[0] - R.head[0], R.grip[1] - R.head[1], R.grip[2] - R.head[2]).normalize(); this.q.setFromUnitVectors(this.v0, this.v1); this.roller.root.quaternion.copy(this.q);
    // THE SIREN
    const S = sirenAt(id, t); cam.getWorldDirection(this.cd); this.siren.set(S.on, S.ang, this.cd);
    // THE CAN
    const C = canAt(id, t), cr = this.can.root; cr.visible = C.on; cr.position.set(...C.P); cr.scale.setScalar(CAN_S);
    cr.rotation.z = C.carried ? 0.07 * Math.sin(f * 0.42) * (1 - E.can) : 0;
    this.can.body.scale.set(1 + 0.05 * C.hit, 1 - 0.08 * C.hit, 1 + 0.05 * C.hit);
    const L = this.can.label; L.visible = C.label > 0.01; L.scale.setScalar(Math.max(0.01, C.label)); L.position.z = CAN.r + 0.016 + 0.28 * (1 - Math.min(1, C.label));
    const O = this.can.own; O.visible = C.own > 0.01; O.scale.setScalar(Math.max(0.01, C.own));
  }
}
