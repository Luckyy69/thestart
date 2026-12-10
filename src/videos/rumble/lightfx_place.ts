// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// GardenFx = the ghost FINAL GardenFx (motes only in FOLLOW 1066-1110: frame 0 / THE PAUSE / 1147 carry none). ArmFx: the skin-window
// shafts + motes, the lantern + window glows, the warm depth haze down the hall. LabFx: the window beam + motes, the lamp / lantern /
// window glows. EarFx: the leak halo round the thumb, the canal haze, the wave glow + the eardrum flash. StageFx: the spot lamp halos + the
// feathered beams (front of the curtain always; behind it only under the rising hem), the footlight + meter-lamp glows, the rock PAR
// beams (slow eased sweeps) + the pyro swell. Guards: never over a face, the RUMBLE lettering, the plaque, the ruler zone / HUM tag, the eardrum, the meter face,
// the FOLLOW sign; NOTHING moving in THE PAUSE (197-309).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { HOME, ARM, LAB, EAR, STAGE, smooth, stageAt, memeAt, canalAt, humAt, SHOTS, canalPt, PLAQUE_L, RULER_L, GUARD_L, HEAR_Y0, RULER_Y0, STAGE_BEAN_L } from "./story";
import { ARMD, LABD, EARD, STAGED, worldSun } from "./sets_layout";
import { ARM_WINS, ARM_LANTERNS } from "./sets_arm";
import { LW, LAB_LAMP, LAB_LANTERN } from "./sets_lab";
import { SPOT_FACES, PARS, FOOTS } from "./sets_stage";
import { Shaft, Motes, Glows } from "./lightfx_kit";

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
const V = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const cl = (x: number) => Math.max(0, Math.min(1, x));

/** THE GARDEN (1, 7): pollen motes beside BEAN, ONLY in FOLLOW (1066-1110, eased in + out: frame 0 / 1147 / THE PAUSE carry none) */
export class GardenFx extends Base {
  private box = new Shaft(this.root); private motes: Motes;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.box, 70, 11, 1.1);
    this.box.windows(V(HOME, 0, 1.3, -2.4), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 1.3, 2.0, 2, 2.8, new THREE.Vector3(0, 0, 1), 2.6, 0.6);
    this.box.room([-50, 0.05, -50], [50, 20, 50], [0, 0, 0]);
    this.box.look(C(0, 0, 0), 0, 0); this.motes.follow(this.box);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const k = id === 7 ? smooth(cl((f - 1066) / 14)) * (1 - smooth(cl((f - 1096) / 14))) : 0;
    this.box.look(C(0, 0, 0), 0, t);
    this.motes.look(C(1.0, 0.86, 0.55), 1.6 * k * K.motes / 0.6, t);
  }
}
/** THE MUSCLE HALL (2): the skin-window shafts slanting across the lanes (feathered), motes in them, the lantern + window glows, the warm
 *  depth haze down the hall (it sells "thousands") */
export class ArmFx extends Base {
  private shafts = new Shaft(this.root, 22); private depth = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    const { hw, ceil, farZ } = ARMD;
    this.motes = new Motes(this.root, this.shafts, 140, 31, 1.2);
    const oc = ARM_WINS.filter((w) => !w.tall);
    this.glows = new Glows(this.root, [
      ...ARM_LANTERNS.map((p) => ({ p: V(ARM, p.x, p.y, p.z), s: 0.55, bias: 0.05 })),
      ...ARM_WINS.map((w) => ({ p: V(ARM, w.c.x, w.c.y, w.c.z).addScaledVector(w.n, 0.05), s: w.tall ? 1.3 : 1.5, bias: 0 })),
    ]);
    // the shafts: one soft oval per oculus bay, entering at the left haunch, travelling with the sun (+x, down 14 deg)
    const z0 = oc.length ? oc[0].c.z : -1.3, z1 = oc.length ? oc[oc.length - 1].c.z : -20, n = Math.max(1, oc.length);
    const pitch = n > 1 ? (z0 - z1) / (n - 1) : 2.6;
    const d = worldSun(2).clone().negate().normalize();
    this.shafts.windows(V(ARM, -hw + 0.4, 2.3, (z0 + z1) / 2), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 0.75, 0.8, n, pitch, d, 9, 0.75);
    this.shafts.room([ARM[0] - hw, 0.02, ARM[2] + farZ], [ARM[0] + hw, ceil, ARM[2] + 4], [ARM[0], 0, 0]);
    this.shafts.shape([0.45, 1.0], 0.12, 0.16, 0.5);
    // the depth haze: the hall's whole cross-section from z -3 to the far wall (it builds with distance)
    this.depth.windows(V(ARM, 0, ceil / 2, -3), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 2 * hw * 1.4, ceil * 1.5, 1, 2 * hw * 1.4, new THREE.Vector3(0, 0, -1), -farZ - 3, 0.6);
    this.depth.room([ARM[0] - hw, 0, ARM[2] + farZ], [ARM[0] + hw, ceil, ARM[2] + 4], [ARM[0], 0, 0]);
    this.depth.shape([0.97, 1.0], 0.55, 0.22, 0.25);
    this.motes.follow(this.shafts);
  }
  update(_id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const col = C(1.0, 0.72, 0.52);
    this.shafts.look(col, 0.55 * K.beam, t);
    this.depth.look(C(1.0, 0.66, 0.6), 0.16 * K.haze / 0.5, t);
    this.motes.look(C(1.0, 0.85, 0.6), 1.0 * K.motes / 0.6, t);
    let i = 0;
    for (; i < ARM_LANTERNS.length; i++) this.glows.col(i, C(1.0, 0.78, 0.45), 0.55 * K.lamps / 0.6);
    for (const w of ARM_WINS) this.glows.col(i++, C(1.0, 0.62, 0.45), (w.tall ? 0.22 : 0.3) * K.beam);
    this.glows.commit(true);
  }
}
/** THE HUM LAB (3): the window's low-sun beam (feathered) + motes, the desk lamp / lantern / window glows. Guards: the plaque, the ruler's
 *  zone + the HUM tag, the guard's face */
export class LabFx extends Base {
  private beam = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    const { backZ: BZ, hw, ceil, win } = LABD;
    this.motes = new Motes(this.root, this.beam, 90, 17);
    this.glows = new Glows(this.root, [
      { p: V(LAB, LAB_LAMP.x, LAB_LAMP.y + 0.01, LAB_LAMP.z), s: 0.32, bias: 0.03 },
      { p: V(LAB, LAB_LANTERN.x, LAB_LANTERN.y, LAB_LANTERN.z), s: 0.36, bias: 0.04 },
      { p: V(LAB, win[0], (LW.y0 + LW.y1) / 2, BZ + 0.02), s: 1.5, bias: -0.02 },
    ]);
    this.beam.room([LAB[0] - hw, 0.02, BZ + 0.01], [LAB[0] + hw, ceil, 3.4], [LAB[0], 0, 0]);
    this.beam.shape([0.5, 1.0], 0.06, 0.18, 0.45);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const { backZ: BZ, win } = LABD, d = worldSun(id).clone().negate().normalize(), h = LW.y1 - LW.y0, pl = humAt(id, t).plaque;
    this.beam.windows(V(LAB, win[0], LW.y0 + h / 2, BZ + 0.03), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 2 * LW.hw * 0.92, h * 0.92, 1, 2 * LW.hw, d, 6, 0.72);
    this.beam.guard([[LAB[0] + PLAQUE_L[0], PLAQUE_L[1], PLAQUE_L[2], -0.36], [LAB[0] + RULER_L[0], (HEAR_Y0 + RULER_Y0) / 2 + 0.3, RULER_L[2], -0.55], [LAB[0] + GUARD_L[0], 1.0, GUARD_L[2], -0.3]]);
    this.motes.follow(this.beam);
    const col = C(1.0, 0.8, 0.52);
    this.beam.look(col, 1.6 * K.beam, t); this.motes.look(col, 1.0 * K.motes / 0.5, t);
    this.glows.col(0, C(1.0, 0.82, 0.55), 0.8 * K.lamps);
    this.glows.col(1, C(1.0, 0.74, 0.4), 0.55 * K.lamps);
    this.glows.col(2, C(1.0, 0.84, 0.6), (0.32 + 0.0 * pl) * K.beam);
    this.glows.commit(true);
  }
}
/** THE EAR CANAL (4): the warm halo leaking round the thumb plug (the visible source), a soft haze up the canal (falling into blue shade),
 *  the wave's warm glow travelling up (canalAt.wave) + a soft flash on the eardrum (hit 746). Feathered; the eardrum face guarded. */
export class EarFx extends Base {
  private haze = new Shaft(this.root, 20); private glows: Glows;
  constructor() {
    super();
    const o = canalPt(0.2), dr = EARD.drum, m = canalPt(0.32);
    this.glows = new Glows(this.root, [
      { p: V(EAR, o[0], o[1], 0.15), s: 1.5, bias: 0 },             // the sun's halo round the thumb root
      { p: V(EAR, m[0], m[1], 0.12), s: 0.9, bias: 0 },             // the leak at the mouth (round the plug's rim)
      { p: V(EAR, 0, 0, 0.12), s: 0.6, bias: 0 },                   // the travelling wave glow (moved per frame)
      { p: V(EAR, dr[0], dr[1], 0.1), s: 1.1, bias: 0 },            // the eardrum flash
    ]);
    const a = canalPt(0.25), b = canalPt(1), d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0), len = d.length(); d.normalize();
    this.haze.cone(V(EAR, a[0], a[1], -0.05), d, len, 0.34, 0.3, 0.85);
    this.haze.room([EAR[0] - 3, -2, -0.5], [EAR[0] + 3, 5, 0.3], [EAR[0], 0, 0]);
    this.haze.shape([0.35, 1.0], 0.1, 0.16, 0.35);
    this.haze.guard([[EAR[0] + dr[0], dr[1], 0, -EARD.drumR]]);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const st = canalAt(id, t), plug = Math.min(1, st.plug);
    this.haze.look(C(1.0, 0.7, 0.5), 0.9 * K.haze / 0.5 * (0.75 + 0.25 * plug), t);
    // the leak: bright before the plug, a tighter rim once the thumb corks in (eased, never a pop)
    this.glows.col(0, C(1.0, 0.8, 0.5), 0.7 * K.beam);
    this.glows.col(1, C(1.0, 0.72, 0.45), (0.55 - 0.2 * plug) * K.beam);
    const w = canalPt(0.18 + 0.82 * st.wave), on = st.wave > 0 && st.wave < 1 ? Math.sin(Math.PI * st.wave) : 0;
    this.glows.pos(2, V(EAR, w[0], w[1], 0.12));
    this.glows.col(2, C(1.0, 0.55, 0.25), 0.5 * on);
    this.glows.col(3, C(1.0, 0.78, 0.6), 0.5 * st.hit + 0.04 * st.drum);
    this.glows.commit(true);
    void f;
  }
}
/** THE STAGE (5, 6): the spot lamp halos + the feathered beams (THE TURN: they clunk on with stageAt.spot), the footlight + meter-lamp
 *  glows, the hush (the side beams dim with their lamps), the meme's rock blaze (magenta + cyan PAR beams sweeping slowly, the pyro swell).
 *  BEAN's face + the meter face are guarded. */
export class StageFx extends Base {
  private front: Shaft[] = []; private back: Shaft[] = []; private pars: Shaft[] = []; private glows: Glows; private motes: Motes;
  constructor() {
    super();
    for (let i = 0; i < 3; i++) { this.front.push(new Shaft(this.root, 18)); this.back.push(new Shaft(this.root, 18)); }
    for (let i = 0; i < PARS.length; i++) this.pars.push(new Shaft(this.root, 16));
    this.motes = new Motes(this.root, this.front[1], 90, 41);
    const M = STAGED.meter;
    this.glows = new Glows(this.root, [
      ...SPOT_FACES.map((F) => ({ p: V(STAGE, F.c.x, F.c.y, F.c.z).addScaledVector(F.d, 0.04), s: 0.9, bias: 0.05 })),
      ...FOOTS.map((p) => ({ p: V(STAGE, p.x, p.y, p.z), s: 0.22, bias: 0.03 })),
      { p: V(STAGE, M[0], M[1] + STAGED.meterH / 2 + 0.08, M[2] + 0.05), s: 0.5, bias: 0.06 },
      ...PARS.map((P) => ({ p: V(STAGE, P.c.x, P.c.y, P.c.z), s: 0.7, bias: 0.05 })),
      // (QA-B fix 4) the three spot POOLS on the closed curtain: a warm-white additive pool where each beam axis meets the cloth (reads as
      // light, never a red stain); they go with the curtain as it rises
      ...SPOT_FACES.map((F) => { const tc = (F.c.z - STAGED.curtainZ) / Math.max(0.05, -F.d.z), q = F.c.clone().addScaledVector(F.d, tc); return { p: V(STAGE, q.x, q.y, q.z + 0.12), s: 1.6, bias: 0.04 }; }),
    ]);
    const { hw, backZ, edgeZ, curtainZ } = STAGED;
    SPOT_FACES.forEach((F, i) => {
      const tgt = V(STAGE, STAGE_BEAN_L[0] + (i - 1) * 0.0, 0, STAGE_BEAN_L[2]), c = V(STAGE, F.c.x, F.c.y, F.c.z), len = c.distanceTo(tgt) + 0.3;
      for (const s of [this.front[i], this.back[i]]) { s.cone(c, F.d, len, 0.12, len * Math.tan(0.22), 0.85); s.shape([0.7, 1.0], 0.08, 0.2, 0.4); }
      this.front[i].room([STAGE[0] - hw, 0.01, STAGE[2] + curtainZ + 0.04], [STAGE[0] + hw, 6, STAGE[2] + edgeZ + 1.5], [STAGE[0], 0, 0]);
    });
    // (QA-B fix 1 + 6) the rock PAR beams stop BEHIND BEAN (z < -0.2): they fan out above his head, never across him (no guard hole)
    this.pars.forEach((s) => { s.room([STAGE[0] - hw, 0.01, STAGE[2] + backZ + 0.1], [STAGE[0] + hw, 6, STAGE[2] - 0.2], [STAGE[0], 0, 0]); s.shape([0.3, 0.75], 0.06, 0.18, 0.45); });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const st = stageAt(id, t), me = memeAt(id, t), rock = SHOTS[id - 1].look === "rock";
    const sp: number[] = id === 5 ? st.spot : [1, 1, 1], up = id === 5 ? st.curtain : 1, pyro = rock ? me.pyro : 0;
    const { hw, backZ, curtainZ, proscH } = STAGED, hem = (proscH + 0.75) * up;
    const hushK = id === 5 ? smooth((f - 925) / 25) : 0;
    const M = STAGED.meter;
    // (QA-B fix 1 + 6) NO head guard any more (its hard hole showed the dark backdrop as a disc round his head): instead, once the curtain is
    // up, every spot beam FADES OUT along its length ABOVE his head (the cone reads from the lamp, the light lands as the floor pool + his key),
    // so no haze ever veils BEAN; the meter face keeps its tight guard
    const guards: [number, number, number, number][] = [[STAGE[0] + M[0], M[1], M[2], -0.5]];
    const fa = 0.7 + (0.26 - 0.7) * up, fb = 1.0 + (0.54 - 1.0) * up;
    SPOT_FACES.forEach((_, i) => {
      const k = Math.max(0, sp[i]);
      const col = rock ? (i === 1 ? C(1.0, 0.92, 0.75) : i === 0 ? C(1.0, 0.35, 0.85) : C(0.35, 0.85, 1.0)) : i === 1 ? C(1.0, 0.86, 0.62).lerp(C(0.85, 0.9, 1.0), hushK) : C(1.0, 0.84, 0.58);
      const kb = 0.75 * k * (K.haze / 0.5) * (1 + 0.5 * pyro) * (1 + 0.7 * (1 - up) + 0.3 * up);
      this.front[i].guard(guards); this.back[i].guard(guards);
      this.front[i].shape([fa, fb], 0.08, 0.2, 0.4); this.back[i].shape([0.26, 0.54], 0.08, 0.2, 0.4);
      this.front[i].look(col, kb, t);
      // behind the curtain: only the part under the rising hem (none while it is down)
      this.back[i].room([STAGE[0] - hw, 0.01, STAGE[2] + backZ + 0.1], [STAGE[0] + hw, Math.max(0.02, hem - 0.05), STAGE[2] + curtainZ - 0.04], [STAGE[0], 0, 0]);
      this.back[i].look(col, up > 0.01 ? kb : 0, t);
      this.glows.col(i, col, 0.9 * k);
    });
    this.motes.follow(this.front[1]); this.motes.look(C(1.0, 0.9, 0.7), 0.8 * K.motes * Math.max(0, sp[1]), t);
    let gi = 3;
    for (let j = 0; j < FOOTS.length; j++) this.glows.col(gi++, C(1.0, 0.78, 0.45), 0.35 * K.lamps * (1 - 0.7 * hushK));
    this.glows.col(gi++, C(1.0, 0.15, 0.1), 0.9 * st.red);
    // the rock PAR beams: each sweeps on its own slow eased sine (shot 6 only)
    PARS.forEach((P, i) => {
      const ph = (f - 999) / 37 * Math.PI * 2 + i * 1.3, sw = 0.16 * Math.sin(ph), d = P.d.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), sw).normalize();
      const c = V(STAGE, P.c.x, P.c.y, P.c.z), col = P.k ? C(0.3, 0.85, 1.0) : C(1.0, 0.3, 0.85);
      this.pars[i].cone(c, d, 5.5, 0.08, 0.9, 0.85); this.pars[i].guard(guards);
      this.pars[i].look(col, rock ? (0.55 + 0.4 * pyro) * K.rock : 0, t);
      this.glows.col(gi++, col, rock ? 0.8 + 0.5 * pyro : 0);
    });
    // the curtain pools: on with their lamps, gone as the hem lifts past them (776-790)
    SPOT_FACES.forEach((F, i) => {
      const tc = (F.c.z - STAGED.curtainZ) / Math.max(0.05, -F.d.z), q = F.c.clone().addScaledVector(F.d, tc), hemY = (STAGED.proscH + 0.75) * up;
      const k = id === 5 ? Math.max(0, sp[i]) * (1 - smooth((hemY - q.y + 0.6) / 0.9)) : 0;
      this.glows.pos(gi, V(STAGE, q.x, q.y, q.z + 0.12));
      this.glows.col(gi++, C(1.0, 0.92, 0.78), 0.8 * k);
    });
    this.glows.commit(true);
  }
}
