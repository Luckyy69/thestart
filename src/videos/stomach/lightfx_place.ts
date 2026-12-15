// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts + lightfx_smkit.ts. Rules: every glow / pool / wash is FEATHERED (no hard shaft or laser lines, no beams at all); the sun
// bloom is a DEPTH-TESTED billboard far out on the sun's line (anything nearer hides it); layers only ADD light (never a dark disc); glows
// fade near a face on screen (faceK), inside the watermark corner (cornerK) and under the hook band 0-80 (hookK).
// TIME: THE PICNIC (in THE LOOP) runs on loop-safe clocks only (cyc / cycSin: equal at 0 and 687); THE STOMACH (not in the loop) on f.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  PARK, STOMACH, LOOP_N, cyc, cycSin, k1, smooth, LOOK_RAMPS, BEAN_L, THOUGHT_C, THOUGHT_R,
  acidAt, gaugeAt, bigPlateAt, warnAt, POOL_C, POOL_W, POOL_D, RIM_H, ACID_Y, LAMP_C, BIG_PLATE_C, BIG_PLATE_W, BIG_PLATE_H,
  WARN_C, WARN_R, ACID_PLATE_C, ACID_PLATE_W, ACID_PLATE_H, MON_C, MON_W, MON_YAW, SM_BACK_Z, WALK_Z1, TILE_W,
} from "./story";
import { Glows, Pool, WallWash } from "./lightfx_kit";
import { LoopMotes, UpGlow } from "./lightfx_smkit";
import { headAt } from "./cast";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WS = (x: number, y: number, z: number) => V(STOMACH[0] + x, STOMACH[1] + y, STOMACH[2] + z);

const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how near (on screen) a glow at p sits to a face at q (1 = on it: the glow fades, never a halo round a head) */
const faceK = (cam: THREE.Camera, p: THREE.Vector3, q: readonly number[] | null | undefined, rad = 0.25) => {
  if (!q) return 0;
  _pc.copy(p).project(cam); _pd.set(q[0], q[1], q[2]).project(cam);
  if (_pc.z > 1 || _pd.z > 1) return 0;
  const dx = (_pc.x - _pd.x) * (1440 / 2560), dy = _pc.y - _pd.y;
  return 1 - smooth((Math.hypot(dx, dy) - rad * 0.6) / (rad * 0.8));
};
/** 0..1 how far a point sits in the hook-text band (top 12-37 %) of the frame during the hook (0-80; the loop's landing 676+) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 80 && f < 676) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.2) / 0.1);
};
/** the picnic's loop-safe drift clock: one turn per loop (0..1, equal at 0 and 687) */
const loopPh = (f: number) => cyc(f, 1 / LOOP_N);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
const SUN_D = 600;
const placeSun = (g: Glows, i: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, deg: number[]) => {
  const p = cam.position.clone().addScaledVector(sun, SUN_D);
  deg.forEach((d, k) => g.pos(i + k, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(d))));
  return p;
};

// ============================================================================ THE PICNIC
/** THE PICNIC (1, 5 = THE LOOP): the low sun's bloom (a hot core, a warm halo, a wide golden haze: hidden behind anything nearer), golden
 *  MOTES drifting in the low light either side of BEAN (never over his face or the thought bubble), a soft warm glow on the grass round his
 *  feet (the bounce off the sunlit lawn). Everything on loop-safe clocks. */
export class ParkFx extends Base {
  private glows: Glows; private motesL: LoopMotes; private motesR: LoopMotes; private feet = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    this.motesR = new LoopMotes(this.root, 70, 4111, WP(0.95, 0.3, -3.2), WP(3.2, 2.6, -0.5));
    this.motesL = new LoopMotes(this.root, 55, 2903, WP(-3.4, 0.3, -3.6), WP(-0.95, 2.4, -0.6));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    // ---- THE SUN: core + halo + a wide golden haze bloom (breathing very gently, loop-safe) ----
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25), hk = 1 - 0.85 * hookK(cam, sp, f);
    const fk = 1 - 0.7 * faceK(cam, sp, headAt(id, t), 0.3), br = 1 + 0.04 * cycSin(f, 1);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck * hk * fk * br); g.col(1, C("#ffb860"), 0.34 * K.halo * ck * hk * br); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck * br);
    g.commit(true);
    // ---- golden motes either side of BEAN (guarded off his head + the thought bubble) ----
    const H = cam.projectionMatrix.elements[5] * 1024 * 0.028, ph = loopPh(f), col = C("#ffe6a8");
    const hd = headAt(id, t), head = V(hd[0], hd[1], hd[2]);
    this.motesR.look(col, 0.8 * K.motes, ph, H, WP(THOUGHT_C[0], THOUGHT_C[1], THOUGHT_C[2]), THOUGHT_R + 0.25);
    this.motesL.look(col, 0.7 * K.motes, (ph + 0.37) % 1, H, head, 0.45);
    // ---- the warm bounce on the lawn round his feet ----
    this.feet.set(WP(BEAN_L[0] + 0.1, 0.012, BEAN_L[2] - 0.25), 1.2, 0.8, C("#ffc070"), 0.07 * K.rim);
  }
}

// ============================================================================ THE STOMACH
/** the lamp's brightness dip on the turn (one soft dip 3 frames into each amber ramp: 335, 580; never a strobe) */
const dipAt = (f: number) => {
  let d = 0;
  for (const r of LOOK_RAMPS) if (r[1] === "warning") d = Math.max(d, k1(f, [[r[2] + 1, 0], [r[2] + 3, 1], [r[2] + 5, 0]]));
  return d;
};
const mixC = (a: THREE.Color, b: THREE.Color, k: number) => a.clone().lerp(b, Math.max(0, Math.min(1, k)));
/** THE STOMACH (2-4).
 *  THE BIG LAMP: a round feathered bloom on its bulb (core + halo; warm white -> AMBER with warnAt.lamp, one soft brightness DIP on the
 *    turn), a feathered round POOL of its light on the acid + the walkway (never a cone or a shaft), a soft wash on the upper wall round the
 *    big plate (zero ON the plate: its letters stay crisp) that turns amber on the turn.
 *  THE ACID: a lime UP-GLOW rising off the pool onto the lining wall (brick, frame, lower tiles; the characters stand in front of it), a
 *    soft lime spill on the rim top round the surface (acidAt.glow x churn).
 *  The practicals: the big plate's rim-bulb glow (bigPlateAt.glow), the "ACID" plate's halo (gaugeAt.lit), the "!" gauge's red glow (amber
 *  + its bang), the monitor screen's soft blue halo (shot 2).
 *  THE TURN's amber flood: a big warm amber pool on the floor + the walkway, the lime glow a touch stronger. */
export class StomachFx extends Base {
  private glows: Glows; private poolAcid = new Pool(this.root); private poolWalk = new Pool(this.root); private poolFloor = new Pool(this.root);
  private wallWash: WallWash; private rimWash: WallWash; private up: UpGlow;
  constructor() {
    super();
    const bulb = WS(LAMP_C[0], LAMP_C[1] - 0.12, LAMP_C[2]);
    const pl = WS(ACID_PLATE_C[0], ACID_PLATE_C[1], ACID_PLATE_C[2] - 0.06);
    const mon = WS(MON_C[0] + Math.sin(MON_YAW) * 0.12, MON_C[1], MON_C[2] - Math.cos(MON_YAW) * 0.12);
    this.glows = new Glows(this.root, [
      { p: bulb, s: 0.42, bias: 0.25 }, { p: bulb, s: 1.15, bias: 0.2 },                         // 0, 1 THE LAMP core + halo
      { p: pl, s: ACID_PLATE_W * 1.9, bias: -0.02 },                                                // 2 the "ACID" plate halo (tucked behind)
      { p: WS(WARN_C[0], WARN_C[1], WARN_C[2] - 0.02), s: WARN_R * 3.4, bias: -0.03 },               // 3 the "!" gauge's red glow
      { p: mon, s: MON_W * 2.0, bias: -0.05 },                                                      // 4 the monitor halo
    ], 0.5, true);
    this.wallWash = new WallWash(this.root, WS(BIG_PLATE_C[0], BIG_PLATE_C[1], SM_BACK_Z + 0.02), V(1, 0, 0), V(0, 1, 0), BIG_PLATE_W + 0.06, BIG_PLATE_H + 0.06, 0.55);
    this.rimWash = new WallWash(this.root, WS(POOL_C[0], RIM_H + 0.012, POOL_C[2]), V(1, 0, 0), V(0, 0, -1), POOL_W, POOL_D, 0.16, 0);
    this.up = new UpGlow(this.root, WS(0, 0.02, SM_BACK_Z), V(1, 0, 0), V(0, 0, 1), TILE_W + 2.4, 1.7, 0.13);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, Wn = warnAt(id, t), A = acidAt(id, t), G = gaugeAt(id, t) as { lit?: number }, BP = bigPlateAt(id, t);
    const amb = Wn.lamp;   // the lamp's amber follows warnAt exactly (== LOOK_RAMPS)
    const dip = 1 - 0.5 * dipAt(f);
    const white = C("#fff2dc"), amber = C("#ffa238"), lampC = mixC(white, amber, amb);
    // ---- THE LAMP bloom (core + halo; guarded off faces + the watermark corner) ----
    const bulb = WS(LAMP_C[0], LAMP_C[1] - 0.12, LAMP_C[2]), lk = K.lamp * dip * (1 - cornerK(cam, bulb, 0.12));
    const tf = 1 - 0.7 * Math.max(faceK(cam, bulb, headAt(id, t, "tummy"), 0.22), id === 2 && t * 30 < 70 ? hookK(cam, bulb, f) : 0);
    g.col(0, mixC(C("#fffaf0"), C("#ffc070"), amb), 0.85 * lk * tf); g.col(1, lampC, 0.4 * lk * tf);
    // ---- practicals ----
    const pl = WS(ACID_PLATE_C[0], ACID_PLATE_C[1], ACID_PLATE_C[2]);
    g.col(2, C("#d8ff80"), 0.22 * (G.lit ?? 0) * K.practicals * (1 - cornerK(cam, pl, 0.15)) * (1 - 0.8 * hookK(cam, pl, f)));
    const wp = WS(WARN_C[0], WARN_C[1], WARN_C[2]);
    g.col(3, C("#ff4a3a"), (0.3 * amb + 0.25 * Wn.bang) * K.practicals * (1 - cornerK(cam, wp, 0.12)));
    const mp = WS(MON_C[0], MON_C[1], MON_C[2]);
    g.col(4, C("#7ab8ff"), id === 2 ? 0.16 * K.practicals * (1 - cornerK(cam, mp, 0.15)) * (1 - 0.6 * faceK(cam, mp, headAt(id, t, "tummy"), 0.2)) : 0);
    g.commit(true);
    // ---- THE LAMP's light pool (on the acid + the walkway) + THE TURN's amber floor flood ----
    this.poolAcid.set(WS(LAMP_C[0], ACID_Y + 0.02, LAMP_C[2]), 1.6, 0.95, lampC, (0.16 + 0.06 * amb) * K.pools * dip);
    this.poolWalk.set(WS(LAMP_C[0], 0.02, (SM_BACK_Z + WALK_Z1) / 2), 1.9, 0.5, lampC, (0.1 + 0.05 * amb) * K.pools * dip);
    this.poolFloor.set(WS(0, 0.006, 2.2), 3.4, 2.6, amber, 0.11 * amb * K.pools * dip);
    // ---- the wash round the big plate: its rim bulbs (warm) + the amber flood (zero ON the plate) ----
    this.wallWash.look(mixC(C("#ffe0a8"), amber, amb), (0.12 * BP.glow + 0.16 * amb) * K.practicals * dip);
    // ---- THE ACID's lime up-glow (wall) + rim spill ----
    const ak = A.glow * (0.75 + 0.35 * A.churn) * (1 + 0.15 * amb) * K.acid;
    this.up.look(C("#b8ff5a"), 0.13 * ak);
    this.rimWash.look(C("#c8ff6a"), 0.28 * ak);
  }
}
