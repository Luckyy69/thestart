// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash) + lightfx_chkit.ts (PartyLights: THE DISCO BALL's sparkle dots + the four stage
// spots' feathered pools). Rules: every glow / haze / beam / pool is FEATHERED (no hard shaft lines); the sun bloom is a DEPTH-TESTED
// billboard (a head simply hides it: never a veil, never a dark disc: every layer only ADDS light) and fades when the sun sits near a face on
// screen; hazes keep faces, "BEST PART", "DOPAMINE", "BEFORE!" + FOLLOW clean (tight per-ray guards, or the volume ends behind them).
// (started from stare's final lightfx_place: PlazaFx -> RoofFx, BrainFx, LabFx)
// TIME: the rooftop is in THE LOOP: its drift runs on a LOOP-SAFE clock (roofT: one slow sine per loop, equal at 0 and 814); THE REWARD ROOM +
// THE LAB (hard cuts both sides) run on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  ROOF, BRAIN, LAB, LOOP_N, cycSin, smooth, BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, EYE_WIN_C, EYE_WIN_D, SCREEN_C, SCREEN_W, SCREEN_H,
  LAB_X0, LAB_X1, LAB_BACK_Z, LAB_FRONT_Z, LAB_CEIL, LAB_WIN_C, LAB_WIN_W, LAB_WIN_H, BEAN_HEAD, PARAPET_Z, DOME_C, DOME_R, MONITOR_C, BED_C,
  STAGE_SPOTS, FPS, COIN_PILE_C, jackpotAt,
} from "./story";
import { headAt, signAt } from "./cast";
import { screenBodyAt, machineBodyAt, discoAt, scannerAt, beforeBodyAt } from "./body";
import { ROOF_BULBS } from "./sets_roof";
import { BRAIN_SUN_P, BRAIN_SUN_D, BR_DOME_TOP, BR_WALL_TOP, BR_SCONCES } from "./sets_brain";
import { LAB_LAMP, LAB_PANELS, LAB_SUN_P, LAB_SUN_D } from "./sets_lab";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { PartyLights } from "./lightfx_chkit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(ROOF[0] + x, ROOF[1] + y, ROOF[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const WL = (x: number, y: number, z: number) => V(LAB[0] + x, LAB[1] + y, LAB[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the rooftop's loop-safe drift clock: one slow sine per loop (equal at 0 and 814) */
export const roofT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame (glows fade there) */
const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how far a world point sits inside the HOOK-TEXT band (top 10-38 % of the frame) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1);
};
/** 0..1 how near (on screen) a glow at p sits to a face at q (1 = on it: the glow fades, never a halo round a head) */
const faceK = (cam: THREE.Camera, p: THREE.Vector3, q: readonly number[] | null | undefined, rad = 0.25) => {
  if (!q) return 0;
  _pc.copy(p).project(cam); _pd.set(q[0], q[1], q[2]).project(cam);
  if (_pc.z > 1 || _pd.z > 1) return 0;
  const dx = (_pc.x - _pd.x) * (1440 / 2560), dy = _pc.y - _pd.y;
  return 1 - smooth((Math.hypot(dx, dy) - rad * 0.6) / (rad * 0.8));
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE ROOFTOP
/** THE ROOFTOP (1, 5; "golden" = THE LOOP).
 *  THE SUN's BLOOM round the visible disc (a core + a wide soft halo, depth-tested; softer under the hook text 0-75 + at THE LOOP's landing;
 *  it fades when the sun sits behind / beside a face on screen), a FEATHERED golden HAZE in the air over the skyline, drifting in toward the
 *  parapet along the sun and fading out BEHIND it (nothing in front of a face), dust MOTES drifting in the backlight round BEAN + Brainy's
 *  spot (loop-safe), the festoon bulbs' small warm glows (a gentle loop-safe twinkle). */
export class RoofFx extends Base {
  private haze = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 220, 131, 1.0);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 },                                                     // 0, 1 the sun bloom (placed per frame)
      ...ROOF_BULBS.map((p) => ({ p, s: 0.12, bias: 0.05 })),                                                // 2.. the bulb cores
      ...ROOF_BULBS.map((p) => ({ p, s: 0.45, bias: 0.04 })),                                                // .. the bulb halos
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = roofT(f), g = this.glows, nB = ROOF_BULBS.length;
    // the hook guard: softer layers under the hook text in C1hook (0-75 + the push off it) and at THE LOOP's landing (== frame 0)
    const hk = id === 1 ? smooth((f - 64) / 20) : id === 5 ? 1 - smooth((f - 770) / 20) : 1;
    const head = headAt(id, t, "bean"), bHead = id === 5 ? headAt(id, t, "brainy") : null;
    const Dd = 850, sp = cam.position.clone().addScaledVector(sun, Dd);
    g.pos(0, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(5.0))); g.pos(1, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(14)));
    const ck = 1 - cornerK(cam, sp, 0.25), hb = 1 - hookK(cam, sp, 0.15) * (1 - hk);
    const fk = 1 - Math.max(faceK(cam, sp, head, 0.3), faceK(cam, sp, bHead, 0.22));
    g.col(0, C("#fff0c8"), 0.34 * K.halo * (0.5 + 0.5 * hk) * ck * hb * (0.35 + 0.65 * fk)); g.col(1, C("#ff9a60"), 0.22 * K.halo * hk * ck * hb * fk);
    ROOF_BULBS.forEach((p, i) => {
      const c = (1 - cornerK(cam, p, 0.06)) * (1 - hookK(cam, p, 0.05) * (1 - hk)), tw = 0.9 + 0.06 * cycSin(f, 4, i * 0.37) + 0.04 * cycSin(f, 11, i * 0.61);
      g.col(2 + i, C("#fff0c0"), 0.8 * K.bulbs * tw * c); g.col(2 + nB + i, C("#ffb060"), 0.22 * K.bulbs * tw * c);
    });
    g.commit(true);
    // ---- the guards: BEAN's face, Brainy's face, the FOLLOW sign ----
    const sgn = id === 5 ? signAt(id, t) : null;
    const guards: G4[] = [g4(head, -0.3), g4(bHead, -0.24), g4(sgn, -0.5), [0, 0, 0, 0]];
    // ---- THE HAZE: a wide, low, feathered golden band in the air over the skyline (short along the sun: we look THROUGH it toward the sun,
    // so a long volume would saturate into a hard-edged disc), hugging the horizon, far behind the parapet (nothing in front of a face) ----
    const d = V(...sunTravel("roof")), len = 10;
    const c0 = WR(0, 1.0, -40).addScaledVector(d, -len * 0.5);
    this.haze.windows(c0, V(1, 0, 0), V(0, 1, 0), 80, 7, 1, 84, d, len, 1.0);
    this.haze.room([ROOF[0] - 80, ROOF[1] - 12, ROOF[2] - 90], [ROOF[0] + 80, ROOF[1] + 8, ROOF[2] + PARAPET_Z - 6], [ROOF[0], 0, ROOF[2]]);
    this.haze.shape([0.4, 0.98], 0.3, 0.3, 0.35);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffb088"), 0.55 * K.haze * (0.7 + 0.3 * hk), T);
    // ---- MOTES drifting in the backlight round BEAN + Brainy's spot (an invisible box along the sun; loop-safe drift) ----
    this.moteBox.windows(WR(-0.3, 1.45, -0.2).addScaledVector(d, -2.2), V(1, 0, 0), V(0, 1, 0), 3.2, 1.6, 1, 3.2, d, 4.6, 0.7);
    this.moteBox.room([ROOF[0] - 6, ROOF[1] + 0.9, ROOF[2] + PARAPET_Z - 1.5], [ROOF[0] + 4, ROOF[1] + 2.6, ROOF[2] + 2], [ROOF[0], 0, ROOF[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8b8"), 0.8 * K.motes * (0.5 + 0.5 * hk), T);
  }
}

// ============================================================================ THE REWARD ROOM
/** THE REWARD ROOM (2, 4).
 *  reward (154-392, 509-517): the eye windows' FEATHERED sun beams + haze + motes (along the brain sun, high, fading out before the lens) +
 *    soft halos, the painted sun's halo through the right eye, the SONG SCREEN's soft glow on the wall round it (WallWash: mint -> gold as
 *    "BEST PART" blazes) + the BEST PART marker's gold bloom (songAt.hit), the DOPAMINE marquee's warm glow (jackpotAt.lights: chasing ->
 *    BLAZING), a gold shimmer over the coin stream (jackpotAt.pay), the four wall sconces.
 *  THE TURN (509-517, story partyAt + LOOK_RAMPS): THE DISCO BALL's glint + violet halo, its slowly drifting SPARKLE DOTS over the floor + the
 *    walls, the four STAGE SPOTS' soft coloured POOLS (magenta / cyan / amber / violet, slowly sweeping: PartyLights); the reward glows dim
 *    (the beams -> 0.2). */
export class BrainFx extends Base {
  private beams = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private screenWash: WallWash; private coinPool = new Pool(this.root); private party: PartyLights;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 160, 53, 0.9);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WB(c[0], c[1], BR_BACK_Z + 0.06), s: EYE_WIN_D * 1.8, bias: 0.02 })),                    // 0, 1 the eye-window halos
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(7.5)), bias: -0.3 }, // 2 the sun's halo
      { p: WB(0, 0, 0), s: 0.5, bias: -0.05 },                                                                               // 3 the BEST PART bloom
      { p: WB(0, 0, 0), s: 1.2, bias: -0.06 },                                                                               // 4 the marquee glow
      { p: WB(0, 0, 0), s: 0.55, bias: 0.05 },                                                                               // 5 the coin shimmer
      { p: WB(0, 0, 0), s: 0.3, bias: 0.12 }, { p: WB(0, 0, 0), s: 1.3, bias: 0.1 },                                         // 6, 7 the disco ball glint + halo
      ...BR_SCONCES.map((p) => ({ p: WB(p[0], p[1], p[2]), s: 0.22, bias: 0.05 })),                                          // 8.. the sconce cores
      ...BR_SCONCES.map((p) => ({ p: WB(p[0], p[1], p[2]), s: 0.8, bias: 0.04 })),                                           // .. the sconce halos
    ], 0.4, true);
    this.screenWash = new WallWash(this.root, WB(SCREEN_C[0], SCREEN_C[1], BR_BACK_Z + 0.004), V(1, 0, 0), V(0, 1, 0), SCREEN_W + 0.1, SCREEN_H + 0.1, 0.4);
    const yT = BR_WALL_TOP, L = BR_FRONT_Z - BR_BACK_Z;
    this.party = new PartyLights(this.root, [
      { c: WB((BR_X0 + BR_X1) / 2, yT / 2, BR_BACK_Z + 0.014), U: V(1, 0, 0), V: V(0, 1, 0), w: BR_X1 - BR_X0, h: yT },
      { c: WB((BR_X0 + BR_X1) / 2, 0.008, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(1, 0, 0), V: V(0, 0, -1), w: BR_X1 - BR_X0, h: L },
      { c: WB(BR_X0 + 0.03, yT / 2, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(0, 0, 1), V: V(0, 1, 0), w: L, h: yT },
      { c: WB(BR_X1 - 0.03, yT / 2, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(0, 0, -1), V: V(0, 1, 0), w: L, h: yT },
    ], EYE_WIN_C.map((c) => [BRAIN[0] + c[0], BRAIN[1] + c[1], EYE_WIN_D / 2 + 0.12, BRAIN[2] + BR_BACK_Z + 0.014] as [number, number, number, number]));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, S = screenBodyAt(id, t), M = machineBodyAt(id, t), DB = discoAt(id, t), nS = BR_SCONCES.length;
    const bH = headAt(id, t, "brainy"), c0 = id === 4 ? headAt(id, t, "crew0") : null, c1 = id === 4 ? headAt(id, t, "crew1") : null;
    // ---- the eye windows + the painted sun ----
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), 0.12 * K.beams * (1 - cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), 0.34 * K.beams * (1 - cornerK(cam, WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), 0.15)));
    // ---- THE BEST PART bloom (blazes with songAt.hit) ----
    const best = v3(S.best);
    g.pos(3, best); g.col(3, C("#ffd060"), 0.55 * K.screen * S.hit * (1 - faceK(cam, best, bH, 0.2)));
    // ---- the marquee's warm glow (chasing at idle, BLAZING from the jackpot) + the coin shimmer ----
    const mq = v3(M.marquee), chase = 0.85 + 0.15 * Math.sin(t * 9);
    g.pos(4, mq); g.col(4, C("#ffb050"), 0.16 * K.practicals * M.lights * chase * (1 - 0.6 * faceK(cam, mq, bH, 0.25)));
    const ch = v3(M.chute);
    g.pos(5, ch); g.col(5, C("#ffd870"), 0.45 * K.practicals * M.pay * (0.8 + 0.2 * Math.sin(t * 13)) * (1 - faceK(cam, ch, bH, 0.18)));
    this.coinPool.set(WB(COIN_PILE_C[0], 0.012, COIN_PILE_C[2]), 0.55, 0.45, C("#ffc040"), 0.18 * K.practicals * Math.max(M.pay, 0.5 * jackpotAt(id, t).pile));
    // ---- THE DISCO BALL: glint + halo, the sparkle dots + the four stage spots ----
    const on = DB.on * K.disco, bp = v3(DB.C);
    g.pos(6, bp); g.pos(7, bp);
    g.col(6, C("#ffffff"), 0.9 * on * (0.85 + 0.15 * Math.sin(t * 5))); g.col(7, C("#b070ff"), 0.3 * on);
    BR_SCONCES.forEach((p, i) => {
      const w = WB(p[0], p[1], p[2]), c = 1 - cornerK(cam, w, 0.06), k = K.practicals * (1 - 0.45 * K.disco);
      g.col(8 + i, C("#fff0c8"), 0.7 * k * c); g.col(8 + nS + i, C("#ffb070"), 0.16 * k * c);
    });
    g.commit(true);
    this.party.dots(bp, DB.spin * 0.22, 1.6 * on, t);
    const ang = (i: number) => (t - 509 / FPS) * (2 * Math.PI / 3.6) + i * 1.7;
    // the two FRONT spots sweep soft pools over the floor round Brainy + the crew; the two BACK spots wash the back wall either side of the
    // screen + the machine (slow sweeps: ~3.6 s per pass)
    const tgt = [[-0.95, 0, 0.1], [1.05, 0, 0.3], [-1.25, 0.95, BR_BACK_Z], [1.6, 1.0, BR_BACK_Z]];
    const aims = STAGE_SPOTS.map((s, i) => {
      const a = ang(i), T = WB(tgt[i][0] + 0.5 * Math.sin(a), tgt[i][1] + (i > 1 ? 0.35 * Math.cos(a * 0.8) : 0), tgt[i][2] + (i > 1 ? 0 : 0.4 * Math.cos(a * 0.8)));
      return T.sub(WB(s[0], s[1], s[2]));
    });
    const cols = [C("#ff3aa8"), C("#30d8ff"), C("#ffaa30"), C("#9a5aff")];
    this.party.spots(DB.spots.map(v3), aims, cols, 0.8 * on);
    // ---- the song screen's soft glow on the wall round it (mint -> gold as BEST PART blazes) ----
    this.screenWash.look(C("#90e8ff").lerp(C("#ffc860"), S.hit), K.screen * (0.22 + 0.3 * S.hit));
    // ---- the eye-window beams (a pair of soft ovals along the brain sun), high, fading out before the lens ----
    const [A, Bw] = EYE_WIN_C, d = V(...sunTravel("brain"));
    this.beams.windows(WB((A[0] + Bw[0]) / 2, A[1], BR_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, Bw[0] - A[0], d, 5.0, 0.7);
    this.beams.room([BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z - 0.35], [BRAIN[0] + BR_X1, BRAIN[1] + BR_DOME_TOP, BRAIN[2] + BR_FRONT_Z], [BRAIN[0], 0, BRAIN[2]]);
    this.beams.shape([0.3, 0.8], 0.06, 0.2, 0.55);
    this.beams.cyl([]); this.beams.front(0);
    // the WATERMARK guard: an eye window inside the top-left corner loses its haze
    const ek = EYE_WIN_C.map((c) => cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15)), wi = ek[0] >= ek[1] ? 0 : 1, wk = ek[wi], wc = EYE_WIN_C[wi];
    const wg: G4 = wk > 0.01 ? [BRAIN[0] + wc[0], BRAIN[1] + wc[1], BRAIN[2] + BR_BACK_Z + 0.4, -EYE_WIN_D * 1.1 * wk] : [0, 0, 0, 0];
    const bf = id === 4 ? beforeBodyAt(id, t) : null;
    this.beams.guard([g4(bH, -0.22), id === 4 ? g4(c0, -0.18) : g4(S.label, -0.4), id === 4 ? g4(c1, -0.18) : g4(M.marquee, -0.5), bf && bf.sign > 0.01 ? g4(bf.C, -0.45) : wg]);
    this.beams.look(C("#ffd8b8"), 1.3 * K.haze * K.beams * (1 - 0.35 * wk), t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 0.9 * K.motes * K.beams, t);
  }
}

// ============================================================================ THE LAB
/** THE LAB (3; "lab").
 *  the two tall windows' FEATHERED warm beams + haze + motes (high, along the lab sun, fading out before the lens), long warm POOLS on the
 *  floor in front of each window toward the lens, the painted sun's halo (left window), the ceiling panels' + the wall lamp's soft glows,
 *  THE SCANNER's teal glow (a halo over the dome top + a teal pool on the floor under it, lit ON "scanned" 408 with scanAt.on, breathing
 *  with the sweep; never over BEAN's face), THE MONITOR's soft gold rim glow (scanAt.brain). Guards: BEAN's face under the dome, the
 *  scientist's face. */
export class LabFx extends Base {
  private beams = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private pools = [new Pool(this.root), new Pool(this.root)]; private domePool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 150, 71, 0.85);
    this.glows = new Glows(this.root, [
      { p: WL(LAB_SUN_P.x, LAB_SUN_P.y, LAB_SUN_P.z), s: 2 * LAB_SUN_D * Math.tan(THREE.MathUtils.degToRad(7)), bias: -0.3 },  // 0 the sun's halo
      { p: WL(...LAB_LAMP), s: 0.26, bias: 0.06 }, { p: WL(...LAB_LAMP), s: 0.9, bias: 0.04 },                              // 1, 2 the wall lamp
      { p: WL(DOME_C[0], DOME_C[1] + DOME_R * 0.75, DOME_C[2]), s: 1.1, bias: -0.25 },                                     // 3 the dome's teal halo
      { p: WL(MONITOR_C[0], MONITOR_C[1], MONITOR_C[2]), s: 1.3, bias: -0.12 },                                            // 4 the monitor's rim glow
      ...LAB_PANELS.map((p) => ({ p: WL(p[0], p[1] - 0.05, p[2]), s: 1.2, bias: 0.02 })),                                    // 5.. the ceiling panels
    ], 0.4, true);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, SC = scannerAt(id, t), face = headAt(id, t, "beanLie"), sci = headAt(id, t, "scientist");
    g.col(0, C("#ffc080"), 0.3 * K.beams * (1 - cornerK(cam, WL(LAB_SUN_P.x, LAB_SUN_P.y, LAB_SUN_P.z), 0.15)));
    const lk = 1 - cornerK(cam, WL(...LAB_LAMP), 0.06);
    g.col(1, C("#fff4d8"), 0.75 * K.practicals * lk); g.col(2, C("#ffd8a0"), 0.18 * K.practicals * lk);
    const dp = WL(DOME_C[0], DOME_C[1] + DOME_R * 0.75, DOME_C[2]);
    g.col(3, C("#40f0e0"), 0.3 * K.practicals * SC.on * (0.8 + 0.2 * SC.sweep) * (1 - faceK(cam, dp, face, 0.22)));
    const mp = WL(MONITOR_C[0], MONITOR_C[1], MONITOR_C[2]);
    g.col(4, C("#ffc870"), 0.2 * K.practicals * (0.3 + 0.7 * SC.brain) * (1 - faceK(cam, mp, sci, 0.2)));
    LAB_PANELS.forEach((p, i) => g.col(5 + i, C("#f4f8ff"), 0.07 * K.practicals * (1 - cornerK(cam, WL(p[0], p[1], p[2]), 0.2))));
    g.commit(true);
    this.domePool.set(WL((DOME_C[0] + BED_C[0]) / 2 + 0.3, 0.012, DOME_C[2]), 0.9, 0.6, C("#40e8d8"), 0.12 * K.practicals * SC.on);
    // ---- the long warm floor pools in front of each window, toward the lens ----
    const d = V(...sunTravel("lab")), dh = V(d.x, 0, d.z).normalize();
    LAB_WIN_C.forEach((c, i) => {
      const pc = WL(c[0], 0.012, LAB_BACK_Z).addScaledVector(dh, 1.9);
      this.pools[i].set(pc, LAB_WIN_W * 0.55, 1.9, C("#ffc888"), 0.16 * K.beams);
      this.pools[i].mesh.rotation.z = Math.atan2(dh.x, dh.z);
    });
    // ---- the window beams (two soft tall ovals along the lab sun), fading out before the lens ----
    const [A, Bw] = LAB_WIN_C;
    this.beams.windows(WL((A[0] + Bw[0]) / 2, A[1], LAB_BACK_Z - 0.2), V(1, 0, 0), V(0, 1, 0), LAB_WIN_W * 0.85, LAB_WIN_H * 0.85, 2, Bw[0] - A[0], d, 5.5, 0.7);
    this.beams.room([LAB[0] + LAB_X0, LAB[1] + 0.02, LAB[2] + LAB_BACK_Z - 0.25], [LAB[0] + LAB_X1, LAB[1] + LAB_CEIL, LAB[2] + LAB_FRONT_Z], [LAB[0], 0, LAB[2]]);
    this.beams.shape([0.25, 0.75], 0.06, 0.18, 0.5);
    this.beams.cyl([]); this.beams.front(0);
    this.beams.guard([g4(face, -0.22), g4(sci, -0.22), g4(SC.monitor, -0.45), [0, 0, 0, 0]]);
    this.beams.look(C("#ffd8b0"), 1.1 * K.haze * K.beams, t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 0.8 * K.motes * K.beams, t);
  }
}
