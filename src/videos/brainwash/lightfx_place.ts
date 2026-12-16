// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash; Caustics / WallCaus for THE WASH). Rules: every glow / haze is FEATHERED (no hard
// shaft lines, no beam edges); the disc + lamp blooms are DEPTH-TESTED billboards (a head, a wall or a sign simply hides them: never a veil,
// never a dark disc: every layer only ADDS light); the window haze keeps BEAN's face, Brainy's face and the FOLLOW sign CLEAN (per-ray
// guards); nothing in the watermark corner (cornerK) or the hook band 0-75 (hookK).
// TIME: the bedroom is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 807); the bath + the
// cells (hard cuts both sides) run on t.
// Contracts read: story sunAt / lampAt / washAt / throughAt + the place points; sets_room discAt / WIN_RECT / skyGoldAt; sets_bath BULBS /
// bulbK / PORT_Z / RING_C; cast headAt / signAt.
// LEAD PLACEHOLDER: BedFx = the brainfuel living-room golden layers (sun bloom, window spill, feathered haze, motes) re-pointed to the bedroom
// (+ a moon glow); BathFx = the brainfuel cockpit bulbs + ring + a blue night-wash glow on lampAt; CellsFx = motes + a soft aqua pool. BUILD
// per lightfx.ts: the morning light, THE WASH caustics (bath "wash" + cells), the night-wash lamp glows, the stream's glow.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  BEDROOM, BATH, CELLS, LOOP_N, cycSin, smooth, sunAt, lampAt, washAt, throughAt, gapAt, cellC, CELL_COLS, CELL_ROWS,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, BED_X0, BED_X1, BED_Z1,
  BH_CENTER, BH_R, BH_CEIL, BH_WIN_C, BH_WIN_R, TUB_C, TUB_R, CELL_Z, CLOCK_C, CLOCK_R, LAMP_BTN_C,
} from "./story";
import { headAt, signAt } from "./cast";
import { discAt, WIN_RECT, skyGoldAt } from "./sets_room";
import { BULBS, WASH_LAMPS, bulbK, washLampK, PORT_Z, RING_C } from "./sets_bath";
import { Shaft, Motes, Glows, Pool, WallWash, Caustics, WallCaus } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(BEDROOM[0] + x, BEDROOM[1] + y, BEDROOM[2] + z);
const WB = (x: number, y: number, z: number) => V(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const WE = (x: number, y: number, z: number) => V(CELLS[0] + x, CELLS[1] + y, CELLS[2] + z);
/** the room's loop-safe drift clock: one slow sine per loop (equal at 0 and 807) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 777-807 (807 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 777 ? smooth((f - 777) / 30) : 0);
/** 0..1 how far a world point sits in the HOOK band (top ~12-37 % of the frame) of the current frame x hookW */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number, rad = 0.1) => {
  const w = hookW(f);
  if (w <= 0) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1) * w;
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BEDROOM
/** THE BEDROOM (1, 4, 5). dusk (= THE LOOP): THE SUN's warm bloom + a wide soft halo round the painted disc (depth-tested: only through the
 *  pane), a warm feathered spill round the window, a warm FEATHERED haze from the pane toward the lens (guards: BEAN's face, Brainy, the
 *  FOLLOW sign; calmer under the hook text), golden motes, a soft warm pool on the floor in front of the bed. night: a cool moon glow + a
 *  cool window spill. morning: (agent a) pale gold. */
export class BedFx extends Base {
  private beam = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private beamMotes: Motes;
  private glows: Glows; private sunPool = new Pool(this.root); private winWash: WallWash; private roomWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 80, 211, 0.8);
    this.beamMotes = new Motes(this.root, this.beam, 140, 97, 0.9);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the sun bloom + halo
      { p: V(0, 0, 0), s: 1, bias: -0.2 },                                          // 2 the moon glow
      { p: WR(CLOCK_C[0], CLOCK_C[1] + CLOCK_R + 0.03, CLOCK_C[2] + 0.06), s: 0.5, bias: 0.1 },  // 3 the alarm clock's little warm face glow (night)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT;
    this.winWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.15, y1 - y0 + 0.15, 0.42, 0.03);
    this.roomWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.15, y1 - y0 + 0.15, 1.7, 0.032);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), D = discAt(id, f), S = sunAt(t), up = Math.max(S.up, S.morn), gold = skyGoldAt(id, f);
    const sunK = K.sun * smooth(up / 0.85), mw = smooth(D.mornW), mn = S.moon * K.moon;
    const sp = WR(D.sun.x, D.sun.y, D.sun.z), sk = (1 - cornerK(cam, sp, 0.15)) * D.sunA, mp = WR(D.moon.x, D.moon.y, D.moon.z);
    g.pos(0, sp, D.sunS * 2.6); g.pos(1, sp, D.sunS * (8.5 - 2.5 * mw)); g.pos(2, mp, D.moonS * 5);
    g.col(0, C("#fff2c8").lerp(C("#fffbea"), mw), (0.5 + 0.15 * mw) * sk * K.halo); g.col(1, C("#ffa864").lerp(C("#fff0c8"), mw), 0.26 * sk * K.halo);
    g.col(2, C("#c8d8ff"), 0.34 * mn * (1 - cornerK(cam, mp, 0.15)));
    g.col(3, C("#ffc870"), 0.28 * mn * (1 - cornerK(cam, WR(CLOCK_C[0], CLOCK_C[1], CLOCK_C[2]), 0.1)));
    g.commit(true);
    const hk = 1 - hookK(cam, WR(0.3, 1.95, BR_BACK_Z), f, 0);
    this.winWash.look(C("#9ab0ff").lerp(C("#ffbc78").lerp(C("#fff2d0"), mw), gold), (0.12 * (1 - gold) * K.pools + 0.5 * sunK + 0.2 * mn) * (1 - 0.35 * (1 - hk)));
    this.roomWash.look(C("#ffb850").lerp(C("#fff0c8"), mw), 0.5 * sunK);
    const [x0, x1, y0, y1, wz] = WIN_RECT;
    const wcen = WR((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, wz - 0.12), d = V(0.1, -0.5, 1).normalize();
    this.beam.windows(wcen, V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.9, (y1 - y0) * 0.95, 1, x1 - x0, d, 2.9, 0.95);
    this.beam.room([BEDROOM[0] + BR_X0, BEDROOM[1] + 0.02, BEDROOM[2] + BR_BACK_Z + 0.02], [BEDROOM[0] + BR_X1, BEDROOM[1] + BR_CEIL, BEDROOM[2] + BR_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.beam.shape([0.3, 1.0], 0.08, 0.16, 0.5);
    this.beam.cyl([]); this.beam.front(0);
    this.beam.guard([g4(headAt(id, t, "bean"), -0.3), g4(headAt(id, t, "brainy"), -0.2), g4(signAt(id, t), -0.36), [0, 0, 0, 0]]);
    const bk = 1 - 0.6 * hookW(f);
    // the window haze: warm gold at dusk, pale cream-gold in the morning, a faint cool MOONLIGHT haze at night
    this.beam.look(C("#ffc890").lerp(C("#fff2d4"), mw).lerp(C("#a8c0ff"), mn), (2.4 * sunK * (1 - 0.3 * mw) + 1.1 * mn) * bk, T);
    this.beamMotes.follow(this.beam); this.beamMotes.look(C("#fff0c8").lerp(C("#d8e4ff"), mn), (1.0 * sunK + 0.5 * mn) * K.motes * bk, T);
    this.sunPool.set(WR((BED_X0 + BED_X1) / 2 + 0.6, 0.004, BED_Z1 + 1.1), 0.6, 0.75, C("#ffb878").lerp(C("#fff0d0"), mw).lerp(C("#9ab4ff"), mn), 0.22 * sunK + 0.12 * mn);
    this.moteBox.windows(WR(-0.3, 1.0, 0.2), V(1, 0, 0), V(0, 1, 0), 2.2, 0.7, 1, 2.2, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([BEDROOM[0] + BR_X0, BEDROOM[1] + 0.3, BEDROOM[2] + BR_BACK_Z], [BEDROOM[0] + BR_X1, BEDROOM[1] + 1.25, BEDROOM[2] + BR_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8c0").lerp(C("#c8d8ff"), 1 - gold), 0.4 * K.motes * bk, T);
  }
}

// ============================================================================ THE BATH
/** a WallCaus bent onto a vertical CYLINDER section (centre cx / cz world, radius r, theta th0 .. th0 + thl (Cylinder convention), y0..y1):
 *  the caustic shimmer follows the curved tiles (no flat card cutting through the wall) */
const curvedCaus = (parent: THREE.Object3D, cx: number, cz: number, r: number, th0: number, thl: number, y0: number, y1: number) => {
  const w = r * thl, h = y1 - y0, c = new WallCaus(parent, V(cx, (y0 + y1) / 2, cz), V(1, 0, 0), V(0, 1, 0), w, h);
  c.mesh.geometry = new THREE.CylinderGeometry(r, r, h, 96, 1, true, th0, thl);
  c.mesh.matrix.makeTranslation(cx, (y0 + y1) / 2, cz); c.mesh.matrixWorldNeedsUpdate = true;
  return c;
};
/** THE BATH (2): "bath": the warm globes' round glows (sets_bath bulbK), the skylight's soft glow, the porthole's warm spill, a warm floor
 *  pool, warm motes. THE LAMP BUTTON 244 ("bath" -> "wash" 240-252): the blue NIGHT-WASH globes' glows CLICK ON with washLampK (lampAt.on +
 *  its overshoot), the warm glows dim to an ember, soft rippling aqua CAUSTICS climb the curved tiles + spread over the floor round the tub
 *  (washAt.glow x flow), the motes turn cool. Nothing in the watermark corner (cornerK). */
export class BathFx extends Base {
  private glows: Glows; private winWash: WallWash; private floorPool = new Pool(this.root); private washPool = new Pool(this.root);
  private moteBox = new Shaft(this.root, 4); private motes: Motes; private floorCaus = new Caustics(this.root, 64); private wallCaus: WallCaus;
  private nB: number; private nW: number;
  constructor() {
    super();
    this.nB = BULBS.length; this.nW = WASH_LAMPS.length;
    this.glows = new Glows(this.root, [
      ...BULBS.map((p) => ({ p: WB(p.x, p.y, p.z), s: 0.5, bias: 0.13 })),         // 0.. the warm globes
      ...WASH_LAMPS.map((p) => ({ p: WB(p.x, p.y, p.z), s: 1.05, bias: 0.17 })),    // nB.. the night-wash globes
      { p: WB(...RING_C), s: 1.0, bias: -0.02 },                                    // nB + nW the skylight
      { p: WB(LAMP_BTN_C[0], LAMP_BTN_C[1] + 0.04, LAMP_BTN_C[2]), s: 0.7, bias: 0.2 },  // nB + nW + 1 THE LAMP BUTTON's glow (lit on 244)
    ], 0.35, true);
    this.winWash = new WallWash(this.root, WB(BH_WIN_C[0], BH_WIN_C[1], BH_WIN_C[2] - 0.02 + PORT_Z - 0.1), V(1, 0, 0), V(0, 1, 0), 2 * BH_WIN_R + 0.2, 2 * BH_WIN_R + 0.2, 0.35, 0);
    this.moteBox.windows(WB(0, 1.5, BH_CENTER[2] - 1.2), V(1, 0, 0), V(0, 1, 0), 3.2, 2.2, 1, 3.2, V(0, 0, 1), 2.6, 0.7);
    this.moteBox.room([BATH[0] - BH_R, BATH[1] + 0.3, BATH[2] + BH_CENTER[2] - BH_R], [BATH[0] + BH_R, BATH[1] + BH_CEIL - 0.2, BATH[2] + BH_CENTER[2] + BH_R], [BATH[0], 0, BATH[2]]);
    this.motes = new Motes(this.root, this.moteBox, 70, 313, 0.7);
    this.wallCaus = curvedCaus(this.root, BATH[0] + BH_CENTER[0], BATH[2] + BH_CENTER[2], BH_R - 0.012, Math.PI * 0.45, Math.PI * 1.1, 0.12, 1.95);
    this.floorCaus.place(WB(TUB_C[0] + 0.25, 0.012, TUB_C[2] - 0.2), 2.0, 2.4);
  }
  update(_id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, nB = this.nB, nW = this.nW, on = Math.max(0, lampAt(t).on), Wa = washAt(t), on1 = Math.min(1, on);
    BULBS.forEach((p, i) => { const k = bulbK(i, t) * (1 - cornerK(cam, WB(p.x, p.y, p.z), 0.04)); g.col(i, C("#ffd890"), 0.36 * k * (1 - 0.55 * on1) * K.practicals); });
    WASH_LAMPS.forEach((p, i) => { const k = washLampK(i, t) * (1 - cornerK(cam, WB(p.x, p.y, p.z), 0.05)); g.col(nB + i, C("#4ad8ff"), 0.95 * k); });
    g.col(nB + nW, C("#fff0c8").lerp(C("#a8e8ff"), on1), 0.24 * (1 - cornerK(cam, WB(...RING_C), 0.12)) * K.practicals);
    g.col(nB + nW + 1, C("#6ae8ff"), 0.55 * on);
    g.commit(true);
    this.winWash.look(C("#ffa878"), 0.28 * (1 - 0.6 * on1));
    this.floorPool.set(WB(BH_CENTER[0], 0.006, BH_CENTER[2] + 0.4), 1.6, 1.3, C("#ffd8a0").lerp(C("#8ad8ff"), on1), 0.1 * K.practicals);
    this.washPool.set(WB(TUB_C[0], 0.01, TUB_C[2]), TUB_R * 1.7, TUB_R * 1.5, C("#7ae0ff"), (0.12 + 0.2 * on1) * Wa.glow * Wa.flow);
    // THE WASH caustics: a faint warm shimmer while the bath runs, the cool aqua ripples once the night-wash is on
    const ck = Wa.flow * (0.12 + 0.5 * on1);
    this.wallCaus.look(C("#ffe8c0").lerp(C("#8af0ff"), on1), 0.5 * ck, t);
    this.floorCaus.look(C("#ffe8c0").lerp(C("#8af0ff"), on1), 0.6 * ck, t);
    this.moteBox.look(OFF, 0, t); this.motes.follow(this.moteBox); this.motes.look(C("#fff0d8").lerp(C("#c8f0ff"), on1), 0.4 * K.motes, t);
  }
}

// ============================================================================ THE CELLS
/** THE CELLS (3): the night-wash glow: soft aqua GAP GLOWS behind every crossing of the channels (they brighten as the gaps open, gapAt.gap,
 *  and as the wash pours through, throughAt.flow: light through the gaps), slow aqua caustics on the floor, a soft aqua pool
 *  under the garden, slow cool motes. Never over a cell's face (the glows sit BEHIND the cell wall: only the gaps show them). */
export class CellsFx extends Base {
  private pool = new Pool(this.root); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  private floorCaus = new Caustics(this.root, 64); private gp: THREE.Vector3[] = [];
  constructor() {
    super();
    this.moteBox.windows(WE(0, 1.8, CELL_Z + 1.2), V(1, 0, 0), V(0, 1, 0), 4.5, 3.2, 1, 4.5, V(0, 0, 1), 2.6, 0.7);
    this.moteBox.room([CELLS[0] - 5, CELLS[1] + 0.2, CELLS[2] + CELL_Z - 0.2], [CELLS[0] + 5, CELLS[1] + 5, CELLS[2] + 4.6], [CELLS[0], 0, CELLS[2]]);
    this.motes = new Motes(this.root, this.moteBox, 70, 517, 0.7);
    for (let i = 0; i < CELL_COLS - 1; i++) for (let j = 0; j < CELL_ROWS - 1; j++) {
      const a = cellC(i, j, 1), b = cellC(i + 1, j + 1, 1);
      this.gp.push(WE((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, CELL_Z - 0.35));
    }
    this.glows = new Glows(this.root, this.gp.map((p) => ({ p, s: 0.9, bias: 0 })), 0.35, true);
    this.floorCaus.place(WE(0, 0.012, CELL_Z + 0.4), 3.6, 1.3);
  }
  update(_id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const Th = throughAt(t), G = gapAt(t);
    const gk = 0.16 + 0.42 * G.gap + 0.18 * Th.flow;
    this.gp.forEach((p, i) => this.glows.col(i, C("#7ae8ff"), gk * (0.85 + 0.15 * Math.sin(t * 1.4 + i * 1.9)) * (1 - cornerK(cam, p, 0.1))));
    this.glows.commit(true);
    this.floorCaus.look(C("#8af0ff"), (0.35 + 0.3 * Th.flow) * K.show, t);
    this.pool.set(WE(0, 0.01, CELL_Z + 0.9), 3.2, 1.0, C("#7ae0ff"), (0.1 + 0.15 * Th.flow) * K.pools);
    this.moteBox.look(OFF, 0, t); this.motes.follow(this.moteBox); this.motes.look(C("#c8f0ff"), 0.45 * K.motes, t);
  }
}
