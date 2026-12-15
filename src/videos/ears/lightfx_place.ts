// OWNER: agent a (sets + looks). The per-place visible light (spec: lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts (Glows, Pool, WallWash, Motes; a Shaft only as an INVISIBLE mote volume: no beam is ever drawn). Rules: every glow is
// FEATHERED (no hard edges, no shaft lines); the disc + lamp blooms are DEPTH-TESTED billboards (a head, a wall or a card hides them: never
// a veil, never a dark disc: every layer only ADDS light); nothing in the watermark corner (cornerK) and calmer under the hook text (hookW).
// TIME: the bathroom is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 729); the clinic +
//   the porch (hard cuts both sides) run on t.
//   BathFx   "golden": THE SUN's warm bloom + a wide soft halo round the painted disc (only through the pane), a warm feathered spill round
//            the window + a wide warm glow on the back wall, a soft warm haze glow in front of the window, a warm pool on the floor where the
//            window patch lands (toward the lens), golden motes drifting in the window light, the mirrored half-room's soft warm window glow,
//            and ON "ears" 8 a faint warm SHEEN sweeping across the mirror's top (4-16: never over a face).
//   ClinicFx "clinicDim" -> "clinic": the switch puck's tiny pilot glow (lampAt.press) and ON 226 THE EXAM LAMP CLICKS ON (lampAt.on with its
//            overshoot): the dome's warm core + a big soft halo, a warm scallop on the back wall + a wide warm wash, a warm pool on the
//            cabinet top + a wide one on the floor round the doctor + the measure spot (NO beam, NO cone); the evening window's cool lilac
//            spill (fkAt.dusk); slow warm motes in the lamp light.
//   PorchFx  "porchDay" -> "sunset": a soft halo + a warm horizon glow round world's SUN DISC (depth-tested at the sky: the house hides it),
//            growing warmer + wider as the sun sinks (THE YEARS FLY BY); a long warm pool along the deck front at sunset; THE MEME's breeze
//            (flapAt.breeze 508-566): golden motes drifting through the porch light.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  BATH, CLINIC, PORCH, LOOP_N, SHOTS, SUN_FROM, camAt, cycSin, smooth, k1, lampAt, flapAt, sunAt,
  BA_X0, BA_X1, BA_BACK_Z, BA_FRONT_Z, BA_CEIL, MIRROR_C, MIRROR_W, MIRROR_H, WINDOW_C, WINDOW_W, WINDOW_H,
  CL_X0, CL_X1, CL_BACK_Z, CL_FRONT_Z, CL_CEIL, EXAM_LAMP_C, SWITCH_C, CABINET_C, CABINET_TOP, DOC_O, QUEUE, CL_WINDOW_C, CL_WINDOW_W, CL_WINDOW_H,
  ROCKER_C, PO_EDGE_Z,
} from "./story";
import { BA_SUN, MIRROR_ROOM } from "./sets_bath";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WB = (x: number, y: number, z: number) => V(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const WC = (x: number, y: number, z: number) => V(CLINIC[0] + x, CLINIC[1] + y, CLINIC[2] + z);
const WP = (x: number, y: number, z: number) => V(PORCH[0] + x, PORCH[1] + y, PORCH[2] + z);
/** the bathroom's loop-safe drift clock: one slow sine per loop (equal at 0 and 729) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
const OFF = C("#000000");
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 76; back up over the loop tail 699-729 (729 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 14) : f >= 699 ? smooth((f - 699) / 30) : 0);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BATHROOM
export class BathFx extends Base {
  private glows: Glows; private floorPool = new Pool(this.root);
  private winWash: WallWash; private roomWash: WallWash; private ceilWash: WallWash; private mirWash: WallWash;
  private moteBox = new Shaft(this.root, 4); private motes: Motes;
  constructor() {
    super();
    const sp = WB(BA_SUN.p.x, BA_SUN.p.y, BA_SUN.p.z);
    this.glows = new Glows(this.root, [
      { p: sp, s: BA_SUN.s * 2.4, bias: -0.2 }, { p: sp, s: BA_SUN.s * 8, bias: -0.2 },                  // 0, 1 the sun bloom + halo (through the pane)
      { p: WB(WINDOW_C[0] - 0.05, WINDOW_C[1] - 0.12, BA_BACK_Z + 0.25), s: 1.1, bias: 0 },              // 2 the soft warm haze in front of the window
      { p: WB(MIRROR_C[0], MIRROR_C[1], BA_BACK_Z + 0.03), s: 0.5, bias: 0 },                             // 3 THE MIRROR SHEEN (moves on "ears" 8)
    ], 0.35, true);
    const wx0 = WINDOW_C[0] - WINDOW_W / 2, wx1 = WINDOW_C[0] + WINDOW_W / 2, wy0 = WINDOW_C[1] - WINDOW_H / 2, wy1 = WINDOW_C[1] + WINDOW_H / 2;
    const wc = WB((wx0 + wx1) / 2, (wy0 + wy1) / 2, BA_BACK_Z);
    this.winWash = new WallWash(this.root, wc, V(1, 0, 0), V(0, 1, 0), WINDOW_W + 0.14, WINDOW_H + 0.12, 0.32, 0.03);
    this.roomWash = new WallWash(this.root, wc, V(1, 0, 0), V(0, 1, 0), WINDOW_W + 0.14, WINDOW_H + 0.12, 1.2, 0.032);
    this.ceilWash = new WallWash(this.root, WB(0.9, BA_CEIL, BA_BACK_Z + 0.4), V(1, 0, 0), V(0, 0, 1), 0.02, 0.02, 1.0, 0.012);
    const M = MIRROR_ROOM;
    this.mirWash = new WallWash(this.root, WB(M.x1 - 0.3, 1.62, M.z1), V(1, 0, 0), V(0, 1, 0), 0.06, 0.2, 0.3, 0.01);
    // the mote volume = the sun's light through the pane (from the back, screen-right, down toward the lens): motes glow inside it only
    const el = (30 * Math.PI) / 180, b = (295 * Math.PI) / 180, d = V(-Math.cos(b) * Math.cos(el), -Math.sin(el), -Math.sin(b) * Math.cos(el)).normalize();
    this.moteBox.windows(WB((wx0 + wx1) / 2, (wy0 + wy1) / 2, BA_BACK_Z - 0.05), V(1, 0, 0), V(0, 1, 0), WINDOW_W * 0.95, WINDOW_H * 0.95, 1, WINDOW_W, d, 2.8, 0.7);
    this.moteBox.room([BATH[0] + BA_X0, BATH[1] + 0.05, BATH[2] + BA_BACK_Z + 0.02], [BATH[0] + BA_X1, BATH[1] + BA_CEIL, BATH[2] + BA_FRONT_Z], [BATH[0], 0, BATH[2]]);
    this.motes = new Motes(this.root, this.moteBox, 120, 211, 0.9);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), hk = hookW(f), sunK = K.sun;
    // THE SUN's bloom + halo (depth-tested: the wall hides them outside the pane)
    const sp = WB(BA_SUN.p.x, BA_SUN.p.y, BA_SUN.p.z), sk = (1 - cornerK(cam, sp, 0.15)) * sunK;
    g.col(0, C("#fff2c8"), 0.5 * sk * K.halo); g.col(1, C("#ffa864"), 0.24 * sk * K.halo);
    // the warm haze glow in front of the window (calmer under the hook text)
    g.col(2, C("#ffb878"), 0.16 * K.haze * (1 - 0.45 * hk));
    // THE MIRROR SHEEN on "ears" 8: sweeps along the mirror's TOP (above the reflection's face), 4-16 (0 at 0 and 729)
    const u = k1(f, [[4, 0], [16, 1]]), sh = f < 216 ? Math.sin(Math.PI * u) : 0;
    g.pos(3, WB(MIRROR_C[0] - MIRROR_W * 0.42 + MIRROR_W * 0.84 * u, MIRROR_C[1] + MIRROR_H * 0.36 - 0.06 * u, BA_BACK_Z + 0.03), 0.42);
    g.col(3, C("#fff4dc"), 0.28 * sh * sh);
    g.commit(true);
    // the spill round the window + the wide warm wall glow + a warm touch on the ceiling
    this.winWash.look(C("#ffbc78"), 0.5 * sunK * (1 - 0.3 * hk));
    this.roomWash.look(C("#ffb060"), 0.3 * sunK * (1 - 0.35 * hk));
    this.ceilWash.look(C("#ffc078"), 0.18 * sunK);
    this.mirWash.look(C("#ffc078"), 0.4 * sunK);
    // the warm pool where the window patch lands on the floor (toward the lens)
    this.floorPool.set(WB(0.05, 0.005, 1.15), 0.7, 0.85, C("#ffb070"), 0.2 * K.pools);
    // golden motes in the window light (loop-safe)
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#fff0c8"), 1.1 * K.motes * (1 - 0.4 * hk), T);
  }
}

// ============================================================================ THE CLINIC
export class ClinicFx extends Base {
  private glows: Glows; private cabPool = new Pool(this.root); private floorPool = new Pool(this.root);
  private lampWash: WallWash; private lampWide: WallWash; private winWash: WallWash;
  private moteBox = new Shaft(this.root, 4); private motes: Motes;
  constructor() {
    super();
    const lp = WC(...EXAM_LAMP_C);
    this.glows = new Glows(this.root, [
      { p: lp, s: 0.36, bias: 0.06 }, { p: lp, s: 1.5, bias: -0.1 },                                   // 0, 1 the lamp core + halo
      { p: WC(SWITCH_C[0], SWITCH_C[1] + 0.025, SWITCH_C[2]), s: 0.09, bias: 0.02 },                     // 2 the puck's pilot glow
    ], 0.35, true);
    this.lampWash = new WallWash(this.root, WC(EXAM_LAMP_C[0], EXAM_LAMP_C[1] + 0.05, CL_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.25, 0.08, 0.6, 0.03);
    this.lampWide = new WallWash(this.root, WC(EXAM_LAMP_C[0] + 0.3, EXAM_LAMP_C[1], CL_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.3, 0.1, 1.8, 0.032);
    const cx0 = CL_WINDOW_C[0] - CL_WINDOW_W / 2, cx1 = CL_WINDOW_C[0] + CL_WINDOW_W / 2;
    this.winWash = new WallWash(this.root, WC((cx0 + cx1) / 2, CL_WINDOW_C[1], CL_BACK_Z), V(1, 0, 0), V(0, 1, 0), CL_WINDOW_W + 0.14, CL_WINDOW_H + 0.12, 0.4, 0.03);
    this.moteBox.windows(WC(EXAM_LAMP_C[0] + 0.5, 1.0, -1.0), V(1, 0, 0), V(0, 1, 0), 1.6, 0.9, 1, 1.6, V(0, 0, 1), 1.6, 0.7);
    this.moteBox.room([CLINIC[0] + CL_X0, CLINIC[1] + 0.3, CLINIC[2] + CL_BACK_Z], [CLINIC[0] + CL_X1, CLINIC[1] + CL_CEIL - 0.3, CLINIC[2] + CL_FRONT_Z], [CLINIC[0], 0, CLINIC[2]]);
    this.motes = new Motes(this.root, this.moteBox, 60, 313, 0.7);
  }
  update(_id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const L = lampAt(t), on = Math.max(0, L.on), g = this.glows;
    const lp = WC(...EXAM_LAMP_C), lk = on * (1 - cornerK(cam, lp, 0.12));
    g.col(0, C("#fff4d0"), 0.75 * lk); g.col(1, C("#ffc070"), 0.32 * lk);
    g.col(2, C("#ffe08a"), (0.22 + 0.3 * L.press) * (1 - 0.6 * Math.min(1, on)));
    g.commit(true);
    this.lampWash.look(C("#ffc878"), 0.45 * lk); this.lampWide.look(C("#ffb868"), 0.28 * on);
    this.cabPool.set(WC(CABINET_C[0], CABINET_TOP + 0.004, CABINET_C[2] + 0.04), 0.3, 0.22, C("#ffd090"), 0.3 * on);
    this.floorPool.set(WC((DOC_O[0] + QUEUE[0][0]) / 2 - 0.1, 0.005, (DOC_O[2] + QUEUE[0][2]) / 2 + 0.2), 1.25, 0.8, C("#ffc078"), 0.18 * on);
    this.winWash.look(C("#a898e8"), 0.32 * K.dusk);
    this.moteBox.look(OFF, 0, t); this.motes.follow(this.moteBox); this.motes.look(C("#ffe8c0"), 0.5 * on * K.motes, t);
  }
}

// ============================================================================ THE PORCH
/** world's sun-disc direction for shot id (the same frozen camera-relative formula as world.ts relDir) */
const discDir = (id0: number, azDeg: number, elDeg: number) => {
  const id = SUN_FROM[id0] ?? id0, s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
  const az = THREE.MathUtils.degToRad(azDeg), el = THREE.MathUtils.degToRad(elDeg);
  const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
  return V(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
};
export class PorchFx extends Base {
  private glows: Glows; private deckPool = new Pool(this.root);
  private moteBox = new Shaft(this.root, 4); private motes: Motes;
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, 0, 0), s: 1, bias: 0 }, { p: V(0, 0, 0), s: 1, bias: 0 }], 0.35, true);  // 0 the disc halo, 1 the horizon glow
    this.moteBox.windows(WP(ROCKER_C[0] + 0.3, 1.4, ROCKER_C[2] - 0.6), V(1, 0, 0), V(0, 1, 0), 3.2, 2.0, 1, 3.2, V(0, 0, 1), 1.8, 0.7);
    this.moteBox.room([PORCH[0] - 3, PORCH[1] + 0.2, PORCH[2] - 1.2], [PORCH[0] + 3, PORCH[1] + 2.5, PORCH[2] + 1.6], [PORCH[0], 0, PORCH[2]]);
    this.motes = new Motes(this.root, this.moteBox, 90, 517, 1.0);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, set = smooth(sunAt(t).porch), D = 700;
    const dir = discDir(id, look.discAz, look.discEl), p = cam.position.clone().addScaledVector(dir, D);
    const tan = (deg: number) => 2 * D * Math.tan(THREE.MathUtils.degToRad(deg));
    const ck = 1 - cornerK(cam, p, 0.2);
    g.pos(0, p, tan(7 + 3 * set)); g.col(0, C("#fff0c0").lerp(C("#ffb070"), set), (0.22 + 0.16 * set) * K.halo * look.sunDisc * ck);
    const ph = cam.position.clone().addScaledVector(V(dir.x, 0.02, dir.z).normalize(), D);
    g.pos(1, ph, tan(22 + 10 * set)); g.col(1, C("#ffd0a0").lerp(C("#ff9a6a"), set), 0.16 * K.haze * set * ck);
    g.commit(true);
    this.deckPool.set(WP(0.2, 0.006, PO_EDGE_Z - 0.35), 1.7, 0.4, C("#ffb070"), 0.1 * K.pools * set);
    const br = flapAt(t).breeze;
    this.moteBox.look(OFF, 0, t * (1 + 1.5 * br)); this.motes.follow(this.moteBox);
    this.motes.look(C("#fff0c8"), (0.25 * K.motes + 0.9 * br) * (0.6 + 0.4 * set), t * (1 + 1.5 * br));
  }
}
