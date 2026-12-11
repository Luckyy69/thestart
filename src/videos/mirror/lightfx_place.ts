// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// Built from lightfx_kit.ts. Guards only ever SUBTRACT light (no dark disc round a head); every haze layer is feathered (no hard shaft lines).
// TIME: the bathroom's drifting layers run on a LOOP-SAFE clock (bathT: one slow sine per loop, equal at 0 and 1076); the booth (shot 3, not
// in the loop, hard cuts both sides) runs on t.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { BATH, BOOTH, LOOP_N, cycSin, clamp01 } from "./story";
import { BATHD, BOOTHD, worldSun } from "./sets_layout";
import { BWIN, BULBS_ROOM, BULBS_CAM, CEIL_LAMP, SCONCE } from "./sets_bath";
import { CONSOLE_LAMPS, PENDANTS, PORT_SKY } from "./sets_booth";
import { projectorAt, switchAt, clockHandAt } from "./body";
import { headAt, signAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WH = (p: THREE.Vector3) => V(BATH[0] + p.x, BATH[1] + p.y, BATH[2] + p.z);
const WB = (p: THREE.Vector3) => V(BOOTH[0] + p.x, BOOTH[1] + p.y, BOOTH[2] + p.z);
const C = (h: string) => new THREE.Color(h);
/** the bathroom's loop-safe drift clock: one slow sine per loop, equal at 0 and 1076 */
export const bathT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
// ============================================================================ THE BATHROOM
/** THE BATHROOM (1, 2, 4, 5, 6): the frosted window's sun glow + a feathered warm haze slab raking forward from it (guarded round BEAN's
 *  head + the FOLLOW sign, hidden behind his body), the vanity bulb halos (both faces), the ceiling lamp + the hall sconce halos, a low
 *  STEAM mist drifting over the floor (loop-safe), a warm pool on the floor under the mirror. */
export class BathFx extends Base {
  private beam = new Shaft(this.root, 22);
  private glows: Glows; private steam: Mist; private pool = new Pool(this.root);
  private nB = BULBS_ROOM.length + BULBS_CAM.length;
  constructor() {
    super();
    const wc = (BWIN.x0 + BWIN.x1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2, D = BATHD;
    this.glows = new Glows(this.root, [
      ...[...BULBS_ROOM, ...BULBS_CAM].map((p) => ({ p: WH(p), s: 0.15 })),
      { p: WH(V(wc + 0.04, wy - 0.06, D.backZ - 0.1)), s: 0.5, bias: -0.05 },   // the sun through the frost
      { p: WH(V(wc, wy, D.backZ - 0.1)), s: 1.3, bias: -0.1 },                  // the window's wide warm bloom
      { p: WH(CEIL_LAMP), s: 0.5, bias: -0.03 },
      { p: WH(SCONCE), s: 0.32, bias: -0.03 },
    ]);
    this.steam = new Mist(this.root, WH(V(0, 0, (D.backZ + D.mirrorZ) / 2)), D.x1 - D.x0, D.mirrorZ - D.backZ, 0.08, 0.55, 3);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const D = BATHD, T = bathT(f), d = worldSun(id).clone().negate(), warm = C("#ffcf8a");
    const head = headAt(id, t), sg = signAt(id, t);
    const guards: [number, number, number, number][] = [[head[0], head[1], head[2], -0.32]];
    if (sg) guards.push([sg[0], sg[1], sg[2], -0.4]);
    // ---- the window's haze slab: from the glass forward into the room (feathered, low, hidden behind BEAN's body)
    const wc = (BWIN.x0 + BWIN.x1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2;
    this.beam.windows(WH(V(wc, wy, D.backZ - 0.05)), V(1, 0, 0), V(0, 1, 0), BWIN.x1 - BWIN.x0 - 0.04, BWIN.y1 - BWIN.y0 - 0.04, 1, BWIN.x1 - BWIN.x0, d, 3.0, 0.75);
    this.beam.room([BATH[0] + D.x0, 0, BATH[2] + D.backZ], [BATH[0] + D.x1, D.ceil, BATH[2] + D.mirrorZ - 0.05], [BATH[0], 0, BATH[2]]);
    this.beam.shape([0.25, 0.9], 0.06, 0.12, 0.55); this.beam.guard(guards);
    this.beam.cyl([[head[0], head[2], 0.3, head[1] + 0.25]]); this.beam.front(0.15);
    this.beam.look(warm, K.haze * 1.0, T);
    // ---- glows: the bulbs (steady), the window sun + bloom, the ceiling lamp, the hall sconce
    const g = this.glows, bulb = C("#ffe0a0");
    for (let i = 0; i < this.nB; i++) g.col(i, bulb, 0.55 * K.bulbs);
    g.col(this.nB, C("#fff4d8"), 0.7 * K.sunGlow); g.col(this.nB + 1, C("#ffb870"), 0.22 * K.sunGlow);
    g.col(this.nB + 2, C("#ffe8c0"), 0.38 * K.bulbs); g.col(this.nB + 3, C("#ffd090"), 0.5 * K.bulbs);
    g.commit(true);
    // ---- low steam over the floor (a soft hole round BEAN), the warm pool on the floor under the mirror
    this.steam.holes([[head[0], head[2], 0.45]]);
    this.steam.look(C("#e8eeff"), K.steam * 0.14, T);
    this.pool.set(WH(V(D.mirrorX, 0.006, D.mirrorZ - 0.35)), 0.9, 0.35, C("#ffb060"), 0.1 * K.bulbs);
  }
}
// ============================================================================ THE BOOTH
/** THE BOOTH (3): the porthole's low-sun haze + motes (guarded: the operator, the editor, the ON | OFF plate, the clock face), the console
 *  lamp + pendant glows; THE TURN (projectorAt.on from 644 = the burst; the look ramp 644-662): the projector lamp's hot lens core + a soft
 *  warm halo, a FEATHERED cone of warm haze from the lens toward the eye-window (fading out before the glass; the window guarded), dust
 *  motes drifting in it. */
export class BoothFx extends Base {
  private port = new Shaft(this.root, 20); private pMotes: Motes; private cone = new Shaft(this.root, 24); private cMotes: Motes;
  private glows: Glows; private nP = PENDANTS.length;
  constructor() {
    super();
    this.pMotes = new Motes(this.root, this.port, 60, 5, 0.8);
    this.cMotes = new Motes(this.root, this.cone, 140, 9, 0.9);
    this.glows = new Glows(this.root, [
      ...CONSOLE_LAMPS.map((l) => ({ p: WB(l.p), s: 0.1 })),
      ...PENDANTS.map((p) => ({ p: WB(p.clone().add(V(0, -0.02, 0))), s: 0.42, bias: -0.03 })),
      { p: WB(PORT_SKY.clone().add(V(0, 0, 0.1))), s: 0.85, bias: -0.05 },
      { p: V(0, -99, 0), s: 0.16 }, { p: V(0, -99, 0), s: 0.7, bias: -0.05 },   // the lens core + halo (placed per frame)
      { p: V(0, -99, 0), s: 0.5, bias: 0.6 }, { p: V(0, -99, 0), s: 0.3, bias: 0.4 },   // (QA2 A3) THE BURST flare (644-652: seen from C3turn) + the lamp-house glow
    ]);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const D = BOOTHD, d = worldSun(id).clone().negate(), P = projectorAt(id, t), on = clamp01(P.on);
    const op = headAt(id, t, "operator"), ed = headAt(id, t, "editor"), sw = switchAt(id, t).grip, ck = clockHandAt(id, t).C;
    const eye = WB(V(D.eye[0], D.eye[1], D.backZ));
    const guards: [number, number, number, number][] = [[op[0], op[1], op[2], -0.22], [ed[0], ed[1], ed[2], -0.24], [sw[0], sw[1] - 0.2, sw[2], -0.3], [ck[0], ck[1], ck[2], -0.36]];
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[BOOTH[0] + D.x0, 0, BOOTH[2] + D.backZ], [BOOTH[0] + D.x1, D.ceil, BOOTH[2] + D.frontZ], [BOOTH[0], 0, BOOTH[2]]];
    // ---- the porthole's low-sun haze (soft, short)
    this.port.cone(WB(V(D.port[0], D.port[1], D.backZ + 0.02)), d, 2.6, D.portR * 0.9, D.portR * 1.5, 0.8);
    this.port.room(...room); this.port.shape([0.35, 0.95], 0.04, 0.12, 0.55); this.port.guard(guards);
    this.port.look(C("#ffc890"), K.haze * 0.32 * (1 - 0.4 * K.beam), t);
    this.pMotes.follow(this.port); this.pMotes.look(C("#ffd8a8"), K.motes * 0.4, t);
    // ---- THE PROJECTOR's soft cone (from 644): lens -> the eye-window, fading out before the glass
    const lens = V(...P.lens), dir = eye.clone().sub(lens), len = dir.length(); dir.normalize();
    this.cone.cone(lens.clone().addScaledVector(dir, 0.05), dir, len, 0.07, 0.72, 0.9);
    this.cone.room(...room); this.cone.shape([0.62, 0.97], 0.05, 0.16, 0.5);
    this.cone.guard([[eye.x, eye.y, eye.z, -0.62], guards[0], guards[1], guards[2]]);
    this.cone.look(C("#ffd898"), K.beam * on * 0.55, t);
    this.cMotes.follow(this.cone); this.cMotes.look(C("#fff0c8"), K.beam * on * 0.7, t);
    // ---- glows: console lamps, pendants, the porthole sun, THE LAMP (bursts with projectorAt.on, incl. its 1.25 overshoot)
    const g = this.glows;
    let i = 0;
    for (const l of CONSOLE_LAMPS) g.col(i++, C(l.c), 0.5 * K.lamps);
    for (let k = 0; k < this.nP; k++) g.col(i++, C("#ffe0a0"), 0.55 * K.lamps);
    g.col(i++, C("#fff0c8"), 0.45 * K.sunGlow);
    const core = lens.clone().addScaledVector(dir, 0.02);
    g.pos(i, core); g.col(i++, C("#fffbe8"), 1.2 * P.on);
    g.pos(i, core); g.col(i++, C("#ffb860"), 0.4 * P.on * (0.5 + 0.5 * K.beam));
    // (QA2 A3) THE BURST: a big hot flare at the lens (biased toward the lens so the projector body never hides it) + the lamp house glowing
    const hot = Math.max(0, P.on - 1) * 4, f0 = t * 30, fl = f0 >= 644 ? Math.exp(-Math.max(0, f0 - 646) / 4) * Math.min(1, (f0 - 643) / 2) : 0;
    g.pos(i, core, 0.5 + 1.0 * fl); g.col(i++, C("#fff4d8"), 1.4 * fl + 0.12 * hot);
    const house = V(...P.lens).addScaledVector(dir, -0.75).add(V(0, 0.05, 0));
    g.pos(i, house, 0.3 + 0.25 * fl); g.col(i++, C("#ffb050"), 0.35 * on + 0.5 * fl);
    g.commit(true);
  }
}
