// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts + lightfx_udkit.ts. Rules: every glow / pool / wash is FEATHERED (no hard shaft or laser lines, no beams at all); the sun
// bloom is a DEPTH-TESTED billboard far out on the sun's line (anything nearer hides it); layers only ADD light (never a dark disc); glows
// fade near a face on screen (faceK, against the FLIPPED head: story flipPt), inside the watermark corner (cornerK: projected through the
// rolled camera, so it follows THE ROLL) and under the hook band 0-80 / the loop's landing (hookK).
// TIME: THE PARK (in THE LOOP) runs on loop-safe clocks only (cyc / cycSin: equal at 0 and 679); THE EYE CINEMA + THE STUDY on f.
// THE ROLL: every layer is world-fixed: when the camera rolls the glows, pools + motes simply turn with the room.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  PARK, EYE, STUDY, LOOP_N, cyc, cycSin, smooth, k1, BEAN_L, PUFF_C, PUFF_R, flipPt, V3,
  LENSWIN_C, LENSWIN_R, SCREEN_C, SCREEN_W, SCREEN_H, FLIP_BTN_C, EY_FRONT_Z, screenAt, buttonAt,
  CHANDELIER_C, WINDOW_C, WINDOW_W, WINDOW_H, ST_BACK_Z, ST_CEIL, lampAt,
} from "./story";
import { Glows, Pool, WallWash } from "./lightfx_kit";
import { LoopMotes, RingWash } from "./lightfx_udkit";
import { eyeSconces } from "./sets_eye";
import { headAt, Who } from "./cast";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WE = (x: number, y: number, z: number) => V(EYE[0] + x, EYE[1] + y, EYE[2] + z);
const WS = (x: number, y: number, z: number) => V(STUDY[0] + x, STUDY[1] + y, STUDY[2] + z);
const v3 = (p: V3) => V(p[0], p[1], p[2]);

const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current (rolled) frame */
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
/** 0..1 how far a point sits in the hook-text band (top 12-37 %) of the frame during the hook (0-80) + the loop's landing (662+: equal at 678 / 0) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 80 && f < 662) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.2) / 0.1);
};
/** the head of `who` where it stands ON SCREEN (the flipped world point: cast counter-rotates the upright characters) */
const headW = (id: number, t: number, who: Who) => { const h = headAt(id, t, who); return v3(flipPt(id, t, h)); };
/** the park's loop-safe drift clock: one turn per loop (0..1, equal at 0 and 679) */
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
/** THE PARK (1, 4 = THE LOOP): the low sun's bloom (a hot core, a warm halo, a wide golden haze: hidden behind anything nearer), golden
 *  MOTES drifting in the low light either side of BEAN (never over his face or the "?" puff; never low enough to twinkle in the flipped hook
 *  band), a soft warm glow on the grass round his feet (the bounce off the sunlit lawn). Everything on loop-safe clocks. */
export class ParkFx extends Base {
  private glows: Glows; private motesL: LoopMotes; private motesR: LoopMotes; private feet = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    this.motesR = new LoopMotes(this.root, 60, 4111, WP(0.75, 0.95, -3.4), WP(3.0, 2.7, -0.6));
    this.motesL = new LoopMotes(this.root, 50, 2903, WP(-3.2, 0.95, -3.8), WP(-0.75, 2.6, -0.7));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    // ---- THE SUN: core + halo + a wide golden haze bloom (breathing very gently, loop-safe) ----
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25), hk = 1 - 0.85 * hookK(cam, sp, f);
    const head = headW(id, t, "bean"), fk = 1 - 0.7 * faceK(cam, sp, head, 0.3), br = 1 + 0.04 * cycSin(f, 1);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck * hk * fk * br); g.col(1, C("#ffb860"), 0.34 * K.halo * ck * hk * br); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck * br);
    g.commit(true);
    // ---- golden motes either side of BEAN (guarded off his head + the "?" puff: both where they stand ON SCREEN) ----
    const H = moteSize(cam), ph = loopPh(f), col = C("#ffe6a8"), puff = v3(flipPt(id, t, PUFF_C));
    this.motesR.look(col, 0.8 * K.motes, ph, H, puff, PUFF_R + 0.3);
    this.motesL.look(col, 0.7 * K.motes, (ph + 0.37) % 1, H, head, 0.45);
    // ---- the warm bounce on the lawn round his feet (world-fixed: under the tuft, it turns with the park) ----
    this.feet.set(WP(BEAN_L[0] + 0.1, 0.012, BEAN_L[2] - 0.25), 1.2, 0.8, C("#ffc070"), 0.07 * K.rim);
  }
}

// ============================================================================ THE EYE CINEMA
/** THE EYE CINEMA (2).
 *  THE LENS WINDOW: a warm golden RING WASH on the velvet round its ring (zero on the glass: the park view stays crisp) + golden motes
 *    drifting from the window toward the screen (a soft column of sparkle, never a cone or a shaft) + a soft warm pool on the floor in front
 *    of the stage where that light lands.
 *  THE SCREEN: a soft wash round it on the curtains + the pelmet (zero ON the picture), breathing up with screenAt.on and the ta-da glow.
 *  The SHELL SCONCES: small warm blooms on their bulbs + a warm spill on the velvet above each.
 *  THE FLIP BUTTON: a red glow (buttonAt.glow), guarded off Brainy's face. */
export class EyeFx extends Base {
  private glows: Glows; private ring: RingWash; private scr: WallWash; private stage = new Pool(this.root); private motes: LoopMotes;
  private nS: number;
  constructor() {
    super();
    const sc = eyeSconces();
    this.nS = sc.length;
    const items = [
      ...sc.map(([x, y, z]) => ({ p: WE(x + (x < 0 ? 0.1 : -0.1), y, z), s: 0.36, bias: 0.05 })),          // 0..n-1 the bulbs
      ...sc.map(([x, y, z]) => ({ p: WE(x + (x < 0 ? 0.03 : -0.03), y + 0.3, z), s: 0.9, bias: 0.0 })),    // n..2n-1 the spill on the wall
      { p: WE(FLIP_BTN_C[0], FLIP_BTN_C[1] + 0.06, FLIP_BTN_C[2]), s: 0.5, bias: 0.05 },                        // 2n the FLIP button
    ];
    this.glows = new Glows(this.root, items, 0.4, true);
    this.ring = new RingWash(this.root, WE(LENSWIN_C[0], LENSWIN_C[1], EY_FRONT_Z), V(0, 0, -1), LENSWIN_R + 0.06, 0.55);
    this.scr = new WallWash(this.root, WE(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 0.02), V(1, 0, 0), V(0, 1, 0), SCREEN_W + 0.1, SCREEN_H + 0.1, 0.45);
    this.motes = new LoopMotes(this.root, 70, 7717, WE(-0.9, 1.05, -2.6), WE(0.9, 2.55, 2.6));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, n = this.nS, S = screenAt(id, t), Bt = buttonAt(id, t), head = headW(id, t, "brainy");
    // ---- the sconces (steady warm, guarded off the corner + Brainy's face) ----
    eyeSconces().forEach(([x, y, z], i) => {
      const p = WE(x, y, z), ck = 1 - cornerK(cam, p, 0.1), fk = 1 - 0.8 * faceK(cam, p, head, 0.22);
      g.col(i, C("#fff0c8"), 0.55 * K.practicals * ck * fk); g.col(n + i, C("#ffb870"), 0.14 * K.practicals * ck * fk);
    });
    // ---- THE FLIP button's red glow ----
    const bp = WE(FLIP_BTN_C[0], FLIP_BTN_C[1], FLIP_BTN_C[2]);
    g.col(2 * n, C("#ff5a4a"), (0.06 + 0.4 * Bt.glow) * K.practicals * (1 - cornerK(cam, bp, 0.1)) * (1 - 0.85 * faceK(cam, bp, head, 0.2)));
    g.commit(true);
    // ---- THE LENS WINDOW: the ring wash on the velvet + the motes + the stage pool ----
    const lp = WE(LENSWIN_C[0], LENSWIN_C[1], LENSWIN_C[2]);
    this.ring.look(C("#ffc878"), 0.42 * K.lens * (1 - 0.6 * cornerK(cam, lp, 0.4)));
    this.motes.look(C("#ffe2a0"), 0.75 * K.motes, f / 340, moteSize(cam, 0.024), head, 0.42);
    this.stage.set(WE(0, 0.008, -2.55), 1.5, 0.7, C("#ffc070"), 0.1 * K.pools);
    // ---- THE SCREEN's soft wash on the curtains + the pelmet (zero on the picture) ----
    const sg = S.on * (0.7 + 0.3 * k1(f, [[92, 0], [104, 1]])) + 0.5 * S.glow;
    this.scr.look(C("#fff0d0"), 0.16 * sg * K.practicals);
  }
}

// ============================================================================ THE STUDY
/** THE STUDY (3).
 *  THE GAS CHANDELIER (lampAt.flare + flutter; == LOOK_RAMPS 249-257): tiny blue pilot blooms at dusk -> the warm WHOOMPH bloom ON 249 (the
 *    overshoot at 251) -> a steady warm glow with a gentle flutter: a core + a halo + a wide soft bloom (guarded off the scientist's face).
 *  Its light: a soft warm pool on the CEILING round the rosette (the ceiling becomes "the floor" after THE ROLL: the pool sits under his
 *    feet then), a big soft warm pool on the rug + the boards.
 *  THE WINDOW: a soft violet dusk spill on the wallpaper round its frame (strong at dusk, gentler once the lamp is lit).
 *  Warm dust motes in the lamplight (guarded off his head). */
export class StudyFx extends Base {
  private glows: Glows; private ceil = new Pool(this.root); private floor = new Pool(this.root); private win: WallWash; private motes: LoopMotes;
  constructor() {
    super();
    const ch = CHANDELIER_C;
    this.glows = new Glows(this.root, [
      { p: WS(ch[0], ch[1] - 0.12, ch[2]), s: 0.6, bias: 0.3 },      // 0 core (on lampBodyAt's flame ring)
      { p: WS(ch[0], ch[1] - 0.12, ch[2]), s: 1.6, bias: 0.25 },     // 1 halo
      { p: WS(ch[0], ch[1] - 0.12, ch[2]), s: 3.6, bias: 0.2 },      // 2 wide bloom
      { p: WS(ch[0], ch[1] - 0.12, ch[2]), s: 0.32, bias: 0.3 },     // 3 the blue pilot
    ], 0.5, true);
    this.ceil.mesh.rotation.x = Math.PI / 2;                          // faces DOWN (the ceiling)
    this.win = new WallWash(this.root, WS(WINDOW_C[0], WINDOW_C[1], ST_BACK_Z + 0.01), V(1, 0, 0), V(0, 1, 0), WINDOW_W + 0.1, WINDOW_H + 0.1, 0.5);
    this.motes = new LoopMotes(this.root, 70, 5303, WS(-2.2, 0.6, -2.6), WS(1.8, 2.7, 1.2));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, L = lampAt(id, t), head = headW(id, t, "sci");
    const lit = Math.max(0, Math.min(1.3, (L.flare - 0.15) / 0.85)) * smooth(f - 248) * (1 + 0.7 * k1(f, [[248, 0], [249, 1], [255, 0]]));   // (fix B9) fully ON 249   // 0 dusk .. 1 lit (1.3 at the whoomph)
    const fl = 1 + 0.05 * L.flutter * Math.min(1, lit);
    const cp = WS(CHANDELIER_C[0], CHANDELIER_C[1] - 0.12, CHANDELIER_C[2]);
    const ck = 1 - cornerK(cam, cp, 0.2), fk = 1 - 0.75 * faceK(cam, cp, head, 0.3);
    // (lampAt drives the bloom directly, NOT K.lamp: the LOOK ramp starts at 0 ON 249, the whoomph must already show ON 249)
    g.col(0, C("#fff4d8"), 1.0 * lit * fl * ck * fk); g.col(1, C("#ffc070"), 0.5 * lit * fl * ck * fk); g.col(2, C("#ff9a50"), 0.2 * lit * fl * ck);
    g.col(3, C("#7ab0ff"), 0.45 * (1 - Math.min(1, lit)) * ck * fk);
    g.commit(true);
    // ---- the chandelier's light pools: the ceiling round the rosette + the rug / boards ----
    this.ceil.set(WS(CHANDELIER_C[0], ST_CEIL - 0.01, CHANDELIER_C[2]), 1.4, 1.4, C("#ffc888"), 0.2 * lit * fl);
    this.floor.set(WS(CHANDELIER_C[0] + 0.5, 0.012, CHANDELIER_C[2] + 0.7), 2.4, 1.8, C("#ffb870"), 0.1 * lit * fl);
    // ---- the window's dusk spill ----
    const wp = WS(WINDOW_C[0], WINDOW_C[1], WINDOW_C[2]);
    this.win.look(C("#a890ff"), (0.18 * K.dusk + 0.09 * K.lamp) * (1 - cornerK(cam, wp, 0.3)));
    // ---- warm motes in the lamplight ----
    this.motes.look(C("#ffe0a8"), 0.55 * K.motes * Math.min(1, 0.3 + lit), f / 340, moteSize(cam, 0.022), head, 0.45);
  }
}
