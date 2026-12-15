// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts + lightfx_bnkit.ts. Rules: every glow / pool / wash is FEATHERED (no hard shaft or laser lines, no beams, no cones); the sun
// bloom is a DEPTH-TESTED billboard far out on the sun's line (anything nearer hides it); layers only ADD light (never a dark disc); glows
// fade near a face on screen (faceK), inside the watermark corner (cornerK) and in the hook band 0-78 / the loop's landing (hookK).
// TIME: THE PARK (in THE LOOP) runs on loop-safe clocks only (cyc / cycSin: equal at 0 and 663); THE BONE SITE + THE PLAN CORNER on f.
// Contracts read: story aliveAt (via body brickBodyAt), dayAt (via body windowBodyAt), floodAt (via body floodBodyAt: its lens centre), the
// positions (BRICK_C, SUNWIN_C / SUNWIN_R, WORK_LAMPS, PLAN_C, YEARS_C, XRAY_C), cast headAt (the face guards).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  PARK, BONE, LOOP_N, cyc, cycSin, smooth, BEAN_L, PUFF_C, PUFF_R, V3,
  SUNWIN_C, SUNWIN_R, WORK_LAMPS, BN_BACK_Z, BN_X0, PLAN_C, PLAN_W, PLAN_H, YEARS_C, YEARS_W, YEARS_H, XRAY_C, XRAY_W, XRAY_H,
} from "./story";
import { Glows, Pool, WallWash } from "./lightfx_kit";
import { LoopMotes, RingWash } from "./lightfx_bnkit";
import { brickBodyAt, windowBodyAt, floodBodyAt } from "./body";
import { headAt, Who } from "./cast";
import { lampShown } from "./sets_bone";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WB = (x: number, y: number, z: number) => V(BONE[0] + x, BONE[1] + y, BONE[2] + z);
const v3 = (p: V3) => V(p[0], p[1], p[2]);

const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how near (on screen) a glow at p sits to a face at q (1 = on it: the glow fades, never a halo round a head) */
const faceK = (cam: THREE.Camera, p: THREE.Vector3, q: THREE.Vector3 | null, rad = 0.25) => {
  if (!q) return 0;
  _pc.copy(p).project(cam); _pd.copy(q).project(cam);
  if (_pc.z > 1 || _pd.z > 1) return 0;
  const dx = (_pc.x - _pd.x) * (1440 / 2560), dy = _pc.y - _pd.y;
  return 1 - smooth((Math.hypot(dx, dy) - rad * 0.6) / (rad * 0.8));
};
/** 0..1 how far a point sits in the hook-text band (top 12-34 %) of the frame during the hook (0-78) + the loop's landing (650+) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 78 && f < 650) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.24) / 0.1);
};
const headW = (id: number, t: number, who: Who) => v3(headAt(id, t, who));
/** the park's loop-safe drift clock: one turn per loop (0..1, equal at 0 and 663) */
const loopPh = (f: number) => cyc(f, 1 / LOOP_N);
/** a mote size (px at 1 m) that scales with the frame */
const moteSize = (cam: THREE.PerspectiveCamera, k = 0.028) => cam.projectionMatrix.elements[5] * 1024 * k;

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

// ============================================================================ THE PARK
/** THE PARK (1, 4 = THE LOOP): the low sun's bloom (a hot core, a warm halo, a wide golden haze: hidden behind anything nearer; dimmed in the
 *  hook band 0-78 + the loop's landing, off BEAN's face), golden MOTES drifting either side of BEAN (never over his face or the "?" puff), a
 *  soft warm bounce on the lawn round his feet, THE LIVING BONE BRICK's warm "alive" bloom on its plinth (aliveAt.glow 128-150: a soft round
 *  bloom, no rays). Everything but the brick on loop-safe clocks. */
export class ParkFx extends Base {
  private glows: Glows; private brick: Glows; private motesL: LoopMotes; private motesR: LoopMotes; private feet = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    const bp = brickBodyAt(1, 0).C;
    this.brick = new Glows(this.root, [{ p: v3(bp), s: 0.42, bias: 0.2 }, { p: v3(bp), s: 1.1, bias: 0.12 }], 0.3, true);
    this.motesR = new LoopMotes(this.root, 60, 4111, WP(0.75, 0.95, -3.4), WP(3.0, 2.6, -0.8));
    this.motesL = new LoopMotes(this.root, 50, 2903, WP(-3.2, 0.95, -3.8), WP(-0.95, 2.5, -0.9));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    // ---- THE SUN: core + halo + a wide golden haze bloom (breathing very gently, loop-safe) ----
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25), hk = 1 - 0.7 * hookK(cam, sp, f);
    const head = headW(id, t, "bean"), fk = 1 - 0.7 * faceK(cam, sp, head, 0.3), br = 1 + 0.04 * cycSin(f, 1);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck * hk * fk * br); g.col(1, C("#ffb860"), 0.34 * K.halo * ck * hk * br); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck * br);
    g.commit(true);
    // ---- THE LIVING BONE BRICK's warm bloom (shot 1 only; aliveAt.glow, breathing with it) ----
    const A = brickBodyAt(id, t), bk = id === 1 ? A.glow * (1 + 0.08 * A.breath) : 0;
    const bp = v3(A.C), bck = 1 - cornerK(cam, bp, 0.15);
    this.brick.col(0, C("#fff2c0"), 0.85 * bk * bck); this.brick.col(1, C("#ffc070"), 0.38 * bk * bck);
    this.brick.commit(bk > 0.003);
    // ---- golden motes either side of BEAN (guarded off his head + the "?" puff) ----
    const H = moteSize(cam), ph = loopPh(f), col = C("#ffe6a8"), puff = WP(PUFF_C[0], PUFF_C[1], PUFF_C[2]);
    this.motesR.look(col, 0.8 * K.motes, ph, H, puff, PUFF_R + 0.3);
    this.motesL.look(col, 0.7 * K.motes, (ph + 0.37) % 1, H, head, 0.45);
    // ---- the warm bounce on the lawn round his feet ----
    this.feet.set(WP(BEAN_L[0] + 0.1, 0.012, BEAN_L[2] - 0.25), 1.2, 0.8, C("#ffc070"), 0.07 * K.rim);
  }
}

// ============================================================================ THE BONE SITE + THE PLAN CORNER
const DAY = C("#ffd890"), NIGHT = C("#8aa4ff"), _c = new THREE.Color();
/** THE BONE SITE (2) + THE PLAN CORNER (3).
 *  THE SUN WINDOW (2): a warm RING WASH on the bricks round its frame (zero on the opening: body's sky disc stays crisp), sliding from a warm
 *    daylight gold to a cool moon-blue with dayAt.night (dayAt eases every swoop: each colour held >= 4 frames), dimming a little at night; a
 *    soft daylight POOL on the planks in front of the walls of bricks.
 *  THE WORK LAMPS (2; dimmer in 3): small warm blooms on their bulbs + a warm spill on the bricks round each (steady).
 *  Brick-dust MOTES drifting slowly in the warm light (cool + few in 3).
 *  THE SITE FLOODLIGHT (3; floodAt via body floodBodyAt: on 0.4 on the cut frame 367, the clunk overshoot 1.3 at 369, settled 373 = the LOOK
 *    ramp 367-375): a core + halo + wide soft bloom on its lens (guarded off the chiefs' faces), a warm-white WASH on the wall round the
 *    RENOVATION PLAN board (zero ON the board: the header stays crisp) + a soft POOL on the planks in front of it.
 *  THE YEARS COUNTER's backlight (floodAt.counter): a warm halo tucked behind the counter (the box hides its middle: a soft rim glow).
 *  THE X-RAY POSTER: a soft blue glow round it (stronger in the "dim" night, gentle once the floodlight is on). */
export class BoneFx extends Base {
  private glows: Glows; private ring: RingWash; private winPool = new Pool(this.root); private motes: LoopMotes;
  private plan: WallWash; private planPool = new Pool(this.root); private xray: WallWash;
  constructor() {
    super();
    const fh = floodBodyAt(3, 0).head;
    const items = [
      ...WORK_LAMPS.map(([x, y, z]) => ({ p: WB(x, y - 0.01, z + 0.04), s: 0.34, bias: 0.06 })),                    // 0, 1 the bulbs
      ...WORK_LAMPS.map(([x, y, z]) => ({ p: WB(x, y + 0.05, z - 0.08), s: 1.1, bias: 0.0 })),                      // 2, 3 the spill on the bricks
      { p: v3(fh), s: 0.5, bias: 0.4 },                                                                            // 4 the floodlight core
      { p: v3(fh), s: 1.5, bias: 0.6 },                                                                             // 5 its halo
      { p: v3(fh), s: 3.4, bias: 0.7 },   // qa fix: pulled in front of the chief's card (no depth seam)                                                                            // 6 its wide soft bloom
      { p: WB(BN_X0 + 0.03, YEARS_C[1], YEARS_C[2]), s: Math.max(YEARS_W, YEARS_H) * 1.9, bias: -0.02 },            // 7 the counter's backlight
      { p: WB(BN_X0 + 0.03, XRAY_C[1], XRAY_C[2]), s: Math.max(XRAY_W, XRAY_H) * 1.7, bias: -0.02 },                // 8 the poster's blue glow
    ];
    this.glows = new Glows(this.root, items, 0.4, true);
    this.ring = new RingWash(this.root, WB(SUNWIN_C[0], SUNWIN_C[1], BN_BACK_Z), V(0, 0, 1), SUNWIN_R + 0.26, 0.6);
    this.motes = new LoopMotes(this.root, 70, 7717, WB(-2.8, 0.7, -2.6), WB(2.8, 2.9, 3.4));
    this.plan = new WallWash(this.root, WB(BN_X0 + 0.01, PLAN_C[1], PLAN_C[2]), V(0, 0, -1), V(0, 1, 0), PLAN_W + 0.06, PLAN_H + 0.06, 0.55);
    this.xray = new WallWash(this.root, WB(BN_X0 + 0.01, XRAY_C[1], XRAY_C[2]), V(0, 0, -1), V(0, 1, 0), XRAY_W + 0.02, XRAY_H + 0.02, 0.32);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, site = id === 2;
    // ---- the work lamps (steady warm; guarded off the corner) ----
    WORK_LAMPS.forEach(([x, y, z], i) => {
      const p = WB(x, y, z), ck = lampShown[i] ? 1 - cornerK(cam, p, 0.12) : 0;
      g.col(i, C("#fff0c8"), 0.6 * K.practicals * ck); g.col(2 + i, C("#ffb870"), 0.16 * K.practicals * ck);
    });
    // ---- THE SUN WINDOW (2) ----
    const Wd = windowBodyAt(id, t), night = site ? Wd.night : 1;
    _c.copy(DAY).lerp(NIGHT, night);
    const wp = WB(SUNWIN_C[0], SUNWIN_C[1], SUNWIN_C[2]);
    this.ring.look(_c, (0.34 - 0.14 * night) * K.window * (1 - 0.6 * cornerK(cam, wp, 0.4)));
    this.winPool.set(WB(0, 0.012, -0.55), 2.3, 1.2, _c, (0.1 - 0.05 * night) * K.window);
    // ---- THE SITE FLOODLIGHT (3) ----
    const Fl = floodBodyAt(id, t), on = id === 3 ? Fl.on : 0, hum = 1 + 0.02 * Fl.buzz;
    const fp = v3(Fl.head), fck = 1 - cornerK(cam, fp, 0.2);
    const fk = 1 - 0.85 * Math.max(faceK(cam, fp, headW(id, t, "cm"), 0.3), faceK(cam, fp, headW(id, t, "cb"), 0.3));
    g.col(4, C("#fffaf0"), 0.95 * on * hum * fck * fk); g.col(5, C("#fff0c8"), 0.42 * on * hum * fck * fk); g.col(6, C("#ffe0a8"), 0.16 * on * hum * fck);
    const lit = Math.min(1, on);
    this.plan.look(C("#fff2d8"), 0.3 * lit * K.flood * hum);
    this.planPool.set(WB(PLAN_C[0] + 0.9, 0.012, PLAN_C[2]), 1.3, 1.5, C("#fff0d0"), 0.12 * lit * K.flood);
    // the counter's backlight + the poster's blue glow
    const ctr = id === 3 ? Fl.counter : 0;
    g.col(7, C("#ffe8b0"), 0.3 * ctr * (1 - cornerK(cam, WB(BN_X0, YEARS_C[1], YEARS_C[2]), 0.2)));
    const xk = id === 3 ? 0.18 + 0.14 * K.night : 0;
    g.col(8, C("#8ad8ff"), 0.4 * xk * (1 - cornerK(cam, WB(BN_X0, XRAY_C[1], XRAY_C[2]), 0.3)));
    this.xray.look(C("#8ad8ff"), 0.6 * xk);
    g.commit(true);
    // ---- motes: warm brick dust in the site, a few cool night motes in the plan corner ----
    const mc = site ? C("#ffe2a0") : C("#c8d8ff");
    this.motes.look(mc, (site ? 0.6 : 0.35) * K.motes, f / 340, moteSize(cam, 0.022));
  }
}
