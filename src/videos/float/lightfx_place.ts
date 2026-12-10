// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// Built from lightfx_kit.ts. Guards: BEAN's head (tight), the PUSH timer dial, the lever's PUSH plate, the operator's head, the FOLLOW sign
// (his floating hand); haze is clipped BEHIND the character plane where it can (never a veil over a character); NO dark disc round a head
// (guards only ever subtract light; the one multiply layer is BEAN's soft floor shadow streak, on the floor only).
// TIME: the hall's drifting layers run on a loop- + HOLD-safe clock (hallT): shot 1 f/30, shot 7 (f - 1186)/30 (so 1185 -> 0 is
// continuous), shot 3 FROZEN until 589 (THE HOLD 530-589: nothing moves), shot 5 f/30 (hard cuts on both sides).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { HOME, BRAIN, AUCTION, TIMER_L, LEVER_L, SHOULDER_L, cablePt, smooth, clamp01 } from "./story";
import { HALLD, BRAIND, worldSun } from "./sets_layout";
import { LAMP_BULB, SCONCE_BULB, HWIN, ENDW, FZ, lampAt } from "./sets_hall";
import { LAMPS_VIS, SCREENS_VIS, WORK_BULB, PORT_R, FE } from "./sets_brain";
import { CHAND, CHAND_BULBS, SCONCE_FLAMES, SCONCES_VIS, CHAND_CRYSTALS } from "./sets_auction";
import { headAt, beanAt, handAt } from "./cast";
import { Shaft, Motes, Glows, Pool, ShadePool, Mist } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WH = (p: THREE.Vector3) => V(HOME[0] + p.x, HOME[1] + p.y, HOME[2] + p.z);
const WB = (p: THREE.Vector3) => V(BRAIN[0] + p.x, BRAIN[1] + p.y, BRAIN[2] + p.z);
const WA = (p: THREE.Vector3) => V(AUCTION[0] + p.x, AUCTION[1] + p.y, AUCTION[2] + p.z);
const C = (h: string) => new THREE.Color(h);
const mixC = (a: THREE.Color, b: THREE.Color, k: number) => a.clone().lerp(b, clamp01(k));
/** the hall's loop- + HOLD-safe clock (seconds) */
export const hallT = (id: number, f: number) => (id === 7 ? (f - 1186) / 30 : id === 3 ? Math.max(f, 589) / 30 : f / 30);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
// ============================================================================ THE HALLWAY
/** THE HALLWAY (1, 3, 5, 7): the French window's low raking beam + motes (clipped behind BEAN), the WIN_L sun glow + a soft slab of light
 *  hugging the back wall, the lamp + sconce glows (the lamp dies 900-903, the filament cools), the lamp's floor pool, BEAN's long soft
 *  shadow streak across the sun band (the cards never reach the world shadow map). THE TURN: the beam + glows go deep orange. */
export class HallFx extends Base {
  private beam = new Shaft(this.root, 24); private motes: Motes; private slab = new Shaft(this.root, 18);
  private glows: Glows; private pool = new Pool(this.root); private shade = new ShadePool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beam, 150, 11, 1.0);
    this.glows = new Glows(this.root, [
      { p: WH(LAMP_BULB), s: 0.2 }, { p: WH(LAMP_BULB.clone().add(V(0, 0.06, 0))), s: 0.75, bias: -0.05 },
      { p: WH(SCONCE_BULB), s: 0.15 }, { p: WH(SCONCE_BULB.clone().add(V(0, 0.03, 0))), s: 0.55, bias: -0.04 },
      { p: WH(V(HWIN.x0 + 0.14, HWIN.y1 - 0.28, FZ - 0.12)), s: 0.55, bias: -0.1 },
    ]);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const H = HALLD, T = hallT(id, f), sd = worldSun(id), d = sd.clone().negate(), ss = clamp01(1 - K.lamps);   // ss: 0 hall .. 1 sunset
    const warm = mixC(C("#ffcf8a"), C("#ff7a2e"), ss), soles = beanAt(id, t), head = headAt(id, t);
    // ---- guards: BEAN's head (tight), the timer dial, the FOLLOW sign up in his floating hand (shot 7)
    const hand = handAt(id, t, "L");
    const guards: [number, number, number, number][] = [
      [head[0], head[1], head[2], -0.3], [HOME[0] + TIMER_L[0], TIMER_L[1], TIMER_L[2], -0.32],
      [hand[0], hand[1] + 0.3, hand[2], id === 7 ? -0.45 : 0],
    ];
    // ---- the French window's raking beam: clipped to the band BEHIND BEAN's card (zMax), faded out when he stands back in the doorway
    const ez = (ENDW.z0 + ENDW.z1) / 2, ey = (ENDW.y0 + ENDW.y1) / 2, zMax = soles[2] - HOME[2] - 0.18, zk = smooth((zMax - (FZ + 0.08)) / 0.3);
    this.beam.windows(WH(V(H.x0 + 0.03, ey, ez)), V(0, 0, 1), V(0, 1, 0), ENDW.z1 - ENDW.z0 - 0.06, ENDW.y1 - ENDW.y0 - 0.06, 1, ENDW.z1 - ENDW.z0, d, 8, 0.5);
    this.beam.room([HOME[0] + H.x0, 0, HOME[2] + FZ], [HOME[0] + H.x1, H.ceil, HOME[2] + Math.max(FZ + 0.01, zMax)], [HOME[0], 0, HOME[2]]);
    this.beam.shape([0.22, 0.8], 0.04, 0.12, 0.6); this.beam.guard(guards); this.beam.cyl([]);
    this.beam.look(warm, K.beam * 0.32 * zk, T);
    this.motes.follow(this.beam); this.motes.look(warm, K.motes * 0.55 * zk, T);
    // ---- the soft slab of window light hugging the back wall (behind everything: z < -0.3), stronger at THE TURN
    this.slab.cone(WH(V(H.win[0], H.win[1], FZ + 0.02)), V(0.82, -0.42, 0.22).normalize(), 1.7, 0.42, 0.6, 0.85);
    this.slab.room([HOME[0] + H.x0, 0, HOME[2] + FZ], [HOME[0] + H.x1, H.ceil, HOME[2] - 0.3], [HOME[0], 0, HOME[2]]);
    this.slab.shape([0.35, 1.0], 0.05, 0.1, 0.5); this.slab.guard(guards);
    this.slab.look(warm, K.beam * 0.22 * (0.8 + 0.6 * ss), T);
    // ---- glows: the lamp (dies 900-903; the filament cools orange), the sconce, the window's sun
    const lp = lampAt(id, t), g = this.glows;
    g.col(0, C("#fff0c8"), 1.1 * lp.k); g.col(1, C("#ffb860"), 0.32 * lp.k);
    if (lp.ember > 0.001) g.col(0, C("#ff7a30"), 0.6 * lp.ember);
    const sk = 1 - 0.33 * ss;
    g.col(2, C("#fff0c8"), 0.9 * sk); g.col(3, C("#ffb860"), 0.26 * sk);
    g.col(4, mixC(C("#fff0b0"), C("#ff8a3a"), ss), 0.45 * K.sunGlow);
    g.commit(true);
    // ---- the lamp's warm floor pool, BEAN's long soft shadow streak across the sun band (toward screen-right, away from the low sun)
    this.pool.set(WH(V(H.lamp[0] + 0.05, 0.006, H.lamp[2] + 0.18)), 0.6, 0.45, C("#ffb060"), 0.16 * lp.k);
    const lz = soles[2] - HOME[2], inBand = smooth((lz + 0.3) / 0.25) * (1 - smooth((lz - 2.1) / 0.3)), air = clamp01((soles[1] - 0.02) / 0.25);
    const dl = V(d.x, 0, d.z).normalize();
    this.shade.set(V(soles[0] + dl.x * 0.62, 0.007, soles[2] + dl.z * 0.62), 0.7, 0.16, mixC(C("#6a70b0"), C("#5a4a9a"), ss), 0.42 * inBand * (1 - 0.6 * air));
    this.shade.mesh.rotation.z = -Math.atan2(dl.z, dl.x);
  }
}
// ============================================================================ THE CONTROL ROOM
/** THE CONTROL ROOM (2, 4): the porthole's low-sun shaft + motes across the balcony (guards: the operator's head, the PUSH plate), the
 *  console lamp + screen glows, the nerve glow along the cable, the work lamp's glow + its soft cone of haze in the bay + a pool below. */
export class BrainFx extends Base {
  private port = new Shaft(this.root, 22); private motes: Motes; private cone = new Shaft(this.root, 16);
  private glows: Glows; private nerve: Glows; private pool = new Pool(this.root);
  private nLamp = LAMPS_VIS.length; private nScr = SCREENS_VIS.length;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.port, 90, 5, 0.9);
    this.glows = new Glows(this.root, [
      ...LAMPS_VIS.map((p) => ({ p: WB(p), s: 0.17 })),
      ...SCREENS_VIS.map((p) => ({ p: WB(p), s: 0.32, bias: -0.02 })),
      { p: WB(WORK_BULB), s: 0.22 }, { p: WB(WORK_BULB.clone().add(V(0, -0.04, 0))), s: 0.7, bias: -0.05 },
    ]);
    this.nerve = new Glows(this.root, Array.from({ length: 18 }, (_, i) => { const c = cablePt((i + 0.5) / 18); return { p: WB(V(c[0], c[1], c[2])), s: 0.13 }; }));
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const D = BRAIND, d = worldSun(id).clone().negate(), op = headAt(id, t, "operator"), warm = C("#ffd29a");
    const guards: [number, number, number, number][] = [[op[0], op[1], op[2], -0.2], [BRAIN[0] + LEVER_L[0], 0.2, LEVER_L[2] + 0.12, -0.26]];
    // ---- the porthole shaft (clipped to the balcony room)
    this.port.cone(WB(V(D.port[0], D.port[1], D.backZ + 0.03)), d, 3.6, PORT_R * 0.95, PORT_R * 1.3, 0.7);
    this.port.room([BRAIN[0] + D.x0, 0, D.backZ], [BRAIN[0] + D.edgeX, D.ceil, FE], [BRAIN[0], 0, 0]);
    this.port.shape([0.5, 1.0], 0.03, 0.14, 0.55); this.port.guard(guards);
    this.port.cyl([[op[0], op[2], 0.2, op[1] + 0.25]]);
    this.port.look(warm, K.beam * 0.4, t);
    this.motes.follow(this.port); this.motes.look(warm, K.motes * 0.6, t);
    // ---- the work lamp's cone of warm haze down onto the shoulder (in the pit)
    const sh = V(SHOULDER_L[0], SHOULDER_L[1], SHOULDER_L[2]), sdir = sh.clone().sub(WORK_BULB).normalize();
    this.cone.cone(WB(WORK_BULB.clone().addScaledVector(sdir, 0.08)), sdir, 1.5, 0.14, 0.6, 0.85);
    this.cone.room([BRAIN[0] + D.edgeX, D.bayY, D.backZ], [BRAIN[0] + D.bayX1, -0.25, D.frontZ], [BRAIN[0], 0, 0]);
    this.cone.shape([0.45, 1.0], 0.05, 0.1, 0.5); this.cone.guard([]);
    this.cone.look(C("#ffc078"), K.haze * 0.3, t);
    // ---- glows: console lamps (steady), screens (soft teal), the work lamp
    const g = this.glows;
    for (let i = 0; i < this.nLamp; i++) g.col(i, C("#ffc870"), 0.55 * K.lamps);
    for (let i = 0; i < this.nScr; i++) g.col(this.nLamp + i, C("#5ae8c8"), 0.16 * K.lamps);
    const w = this.nLamp + this.nScr;
    g.col(w, C("#fff0c8"), 1.0); g.col(w + 1, C("#ffb060"), 0.28);
    g.commit(true);
    // ---- the nerve's soft glow along the cable (under body's pulses: steady, faint)
    for (let i = 0; i < this.nerve.n; i++) this.nerve.col(i, C("#9af0ff"), 0.1 * K.nerve);
    this.nerve.commit(K.nerve > 0.01);
    this.pool.set(WB(V(sh.x, D.bayY + 0.006, sh.z + 0.25)), 0.95, 0.75, C("#ffb060"), 0.12 * K.haze);
  }
}
// ============================================================================ THE AUCTION ROOM
/** THE AUCTION ROOM (6): the chandelier's candle glows + a soft halo + slow crystal glints, the sconce flames + halos, a high gold haze
 *  under the ceiling (a hole round the giraffe's head). */
export class AuctionFx extends Base {
  private glows: Glows; private mist: Mist; private nB = CHAND_BULBS.length; private nC = CHAND_CRYSTALS.length; private nF = SCONCE_FLAMES.length;
  constructor() {
    super();
    this.glows = new Glows(this.root, [
      ...CHAND_BULBS.map((p) => ({ p: WA(p.clone().add(V(0, 0.09, 0))), s: 0.11 })),
      ...CHAND_CRYSTALS.map((p) => ({ p: WA(p), s: 0.09 })),
      ...SCONCE_FLAMES.map((p) => ({ p: WA(p), s: 0.09 })),
      ...SCONCES_VIS.map((p) => ({ p: WA(p.clone().add(V(0, 0.08, 0))), s: 0.6, bias: -0.05 })),
      { p: WA(CHAND), s: 1.6, bias: -0.3 },
    ]);
    this.mist = new Mist(this.root, WA(V(0, 0, 0.6)), 7.2, 10.4, 4.35, 5.2, 3);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, flame = C("#ffe0a0");
    let i = 0;
    for (let k = 0; k < this.nB; k++) g.col(i++, flame, 0.9 * K.lamps);
    for (let k = 0; k < this.nC; k++) g.col(i++, C("#f4f8ff"), 0.35 * K.spots * (0.5 + 0.5 * Math.sin(t * 1.7 + k * 2.3)) ** 2);
    for (let k = 0; k < this.nF; k++) g.col(i++, flame, 0.8 * K.lamps);
    for (let k = 0; k < SCONCES_VIS.length; k++) g.col(i++, C("#ffb050"), 0.24 * K.lamps);
    g.col(i, C("#ffc060"), 0.22 * K.lamps);
    g.commit(true);
    const gh = headAt(id, t, "giraffe");
    this.mist.holes([[gh[0], gh[2], 0.9]]);
    this.mist.look(C("#ffc870"), K.haze * 0.22, t);
  }
}
