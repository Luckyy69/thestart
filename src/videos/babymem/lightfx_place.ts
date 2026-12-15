// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, deterministic, built from
// lightfx_kit.ts + lightfx_bmkit.ts. Rules: every glow / pool / patch / puff is FEATHERED (no hard shaft or laser lines, no beams or cones at
// all); the sun bloom is a DEPTH-TESTED billboard far out on the sun's line (anything nearer hides it); glows fade near a face on screen
// (faceK), inside the watermark corner (cornerK) and under the hook band 0-80 (hookK).
// TIME: THE GARDEN (in THE LOOP) runs on loop-safe clocks only (cyc / cycSin: equal at 0 and 718); the lane / nursery / library on f.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  GARDEN, LANE, NURSERY, LIBRARY, LOOP_N, cyc, cycSin, smooth, BEAN_L, THOUGHT_C, THOUGHT_R, FOG_Z0, FOG_Z1, FIRST_GLOW_C, AGE_SIGNS, AGE_BOARD_Y,
  CAKE_C, CAKE_R, LANE_PATH, WINDOW_C, WINDOW_W, WINDOW_H, NU_BACK_Z, MAT_C, MAT_R, WORKLAMPS, WORKLAMP_Y, UC_C, UC_W, UC_H, UC_Y, NIGHTLIGHT_C,
  CENTER_PLATE_C, CENTER_PLATE_W, CENTER_PLATE_H, SHELF_Z, SHELF_X, LB_BACK_Z, LB_X1, CELL_N, NEURON_N,
  laneAt, libAt, cellPop, cellsAt, centerAt,
} from "./story";
import { Glows, Pool, WallWash } from "./lightfx_kit";
import { LoopMotes, FogBank, Patch, VPool } from "./lightfx_bmkit";
import { headAt } from "./cast";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WG = (x: number, y: number, z: number) => V(GARDEN[0] + x, GARDEN[1] + y, GARDEN[2] + z);
const WL = (x: number, y: number, z: number) => V(LANE[0] + x, LANE[1] + y, LANE[2] + z);
const WN = (x: number, y: number, z: number) => V(NURSERY[0] + x, NURSERY[1] + y, NURSERY[2] + z);
const WB = (x: number, y: number, z: number) => V(LIBRARY[0] + x, LIBRARY[1] + y, LIBRARY[2] + z);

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
/** 0..1 how far a point sits in the hook-text band (top 12-37 %) of the frame while the hook text shows (0-80) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 80) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.2) / 0.1);
};
const safeHead = (id: number, t: number, who?: string) => { try { return headAt(id, t, who as never); } catch { return null; } };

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

// ============================================================================ THE GARDEN (1, 5 = THE LOOP)
/** the low sun's bloom (a hot core, a warm halo, a wide golden haze: hidden behind anything nearer), golden MOTES drifting in the low light
 *  either side of BEAN (never over his face or the "?" puff / static bubble), a soft warm glow on the lawn round his feet. Loop-safe clocks. */
export class GardenFx extends Base {
  private glows: Glows; private motesL: LoopMotes; private motesR: LoopMotes; private feet = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    this.motesR = new LoopMotes(this.root, 70, 4111, WG(0.95, 0.3, -3.0), WG(3.4, 2.6, -0.5));
    this.motesL = new LoopMotes(this.root, 55, 2903, WG(-3.6, 0.3, -3.4), WG(-0.95, 2.4, -0.6));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25), hk = 1 - 0.85 * hookK(cam, sp, f);
    const fk = 1 - 0.7 * faceK(cam, sp, safeHead(id, t), 0.3), br = 1 + 0.04 * cycSin(f, 1);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck * hk * fk * br); g.col(1, C("#ffb860"), 0.34 * K.halo * ck * hk * br); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck * br);
    g.commit(true);
    const Hs = cam.projectionMatrix.elements[5] * 1024 * 0.028, ph = cyc(f, 1 / LOOP_N), col = C("#ffe6a8");
    const hd = safeHead(id, t), head = hd ? V(hd[0], hd[1], hd[2]) : WG(0, 1.32, 0.12);
    this.motesR.look(col, 0.8 * K.motes, ph, Hs, head, 0.45);
    this.motesL.look(col, 0.7 * K.motes, (ph + 0.37) % 1, Hs, WG(THOUGHT_C[0], THOUGHT_C[1], THOUGHT_C[2]), THOUGHT_R + 0.3);
    this.feet.set(WG(BEAN_L[0] + 0.1, 0.012, BEAN_L[2] - 0.25), 1.2, 0.8, C("#ffc070"), 0.07 * K.rim);
  }
}

// ============================================================================ MEMORY LANE (2)
/** THE FOG BANK over AGE 0-2 (FOG_Z0..FOG_Z1): soft round pearly puffs, thin at AGE 0 (readable through a light veil), deeper over AGE 1 +
 *  2 (still readable: the boards keep a guard), gone before AGE 3 (clear sun: fully guarded) + the cake bubble; drifting slowly
 *  (laneAt.drift). THE PARTING (laneAt.part 164-196): the puffs along the path thin out toward THE FIRST-MEMORY GLOW (laneAt.glow) at
 *  FIRST_GLOW_C, which hands over to AGE 3's clear sun as the camera glides there (fades 180-200). The low sun's bloom ahead, warm motes, a
 *  warm sun pool round AGE 3. */
export class LaneFx extends Base {
  private glows: Glows; private fog: FogBank; private motes: LoopMotes; private sunPool = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 },
      { p: WL(FIRST_GLOW_C[0], FIRST_GLOW_C[1], FIRST_GLOW_C[2]), s: 1.1 }, { p: WL(FIRST_GLOW_C[0], FIRST_GLOW_C[1] - 0.1, FIRST_GLOW_C[2]), s: 3.4 }], 0.5, true);
    // the bank: a billowy layer whose TOP rises with depth (0.75 m at AGE 0's post -> 1.75 m over AGE 2: the boards sink into it one by
    // one), a few soft high wisps over AGE 1-2, nothing past FOG_Z1 (AGE 3 stands in clear sun)
    const topY = (z: number) => 0.75 + 1.0 * smooth((FOG_Z0 - z) / (FOG_Z0 - FOG_Z1));
    this.fog = new FogBank(this.root, 170, 1688, (r) => {
      const z = FOG_Z0 + 0.3 - r() * (FOG_Z0 - FOG_Z1 + 0.1), x = -2.9 + r() * 5.6, wisp = r() < 0.14;
      if (wisp) { const sz = 1.3 + 0.8 * r(); return [LANE[0] + x, topY(z) + 0.1 + 0.5 * r(), LANE[2] + z - 1.5 * r(), sz, 0.1 + 0.1 * r()]; }
      const sz = 0.65 + 0.55 * r() + 0.25 * smooth((FOG_Z0 - z) / 5), y = topY(z) - sz * 0.32 - 0.55 * r() * r();
      return [LANE[0] + x, Math.max(sz * 0.2, y), LANE[2] + z, sz, (0.2 + 0.32 * r()) * (0.55 + 0.45 * smooth((FOG_Z0 - z) / 4.5)) * (1 - smooth((FOG_Z1 + 0.9 - z) / 1.0))];
    });
    this.motes = new LoopMotes(this.root, 60, 7717, WL(-1.6, 0.4, -8.5), WL(2.0, 2.4, -2.0));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, A = laneAt(id, t);
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck); g.col(1, C("#ffb860"), 0.34 * K.halo * ck); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck);
    const gl = A.glow * (1 - smooth((f - 182) / 18)), gp = WL(FIRST_GLOW_C[0], FIRST_GLOW_C[1], FIRST_GLOW_C[2]);
    const gk = gl * (1 - cornerK(cam, gp, 0.2));
    g.col(3, C("#fff2c0"), 1.2 * gk); g.col(4, C("#ffc870"), 0.62 * gk);   // (QA B5) the first-memory glow 2x+
    g.commit(true);
    // ---- THE FOG BANK ----
    const p0 = LANE_PATH[1];
    this.fog.part(LANE[0] + p0[0], LANE[2] + p0[2], (FIRST_GLOW_C[0] - p0[0]) / (p0[2] - FIRST_GLOW_C[2]), 0.75, 0.85 * A.part);
    const B = (i: number) => WL(AGE_SIGNS[i][0], AGE_BOARD_Y, AGE_SIGNS[i][2]);
    const P = (p: THREE.Vector3) => { _pc.copy(p).project(cam); return _pc; };
    // guards: the nearest fogged boards keep a thin veil (readable), AGE 3 + the cake bubble stay fully clear
    const fogged = [0, 1, 2].map((i) => ({ i, z: P(B(i)).z })).filter((q) => q.z < 1).slice(0, 2);
    // (QA B5) AGE 1 / 2 stay VEILED (a soft puff layer in front, the words still readable), AGE 0 nearly clear
    const G: [THREE.Vector3, number, number][] = fogged.map((q) => [B(q.i), 0.16, q.i === 0 ? 0.75 : 0.42]);
    G.push([WL((AGE_SIGNS[3][0] + CAKE_C[0]) / 2, (AGE_BOARD_Y + CAKE_C[1]) / 2, AGE_SIGNS[3][2]), 0.3 + CAKE_R * 0.2, 1]);
    this.fog.guards(G);
    this.fog.look(1.05 * A.fog * K.fog, A.drift, C("#fff6ea"), C("#e6e2f2"));
    // ---- motes + AGE 3's warm sun pool ----
    const Hs = cam.projectionMatrix.elements[5] * 1024 * 0.026;
    this.motes.look(C("#ffe6a8"), 0.6 * K.motes, (f / 300) % 1, Hs);
    this.sunPool.set(WL(AGE_SIGNS[3][0] + 0.4, 0.02, AGE_SIGNS[3][2] - 0.2), 1.7, 1.2, C("#ffc070"), 0.12 * K.rim);
  }
}

// ============================================================================ THE NURSERY (3)
/** the window's FEATHERED SUN PATCH on the floor (the window projected along the sun: a soft 4-pane shape, never a shaft) + a soft warm
 *  wash on the playmat's sunny front, a warm spill on the wall round the window (zero on the window: the view stays crisp), the painted sun's
 *  bloom seen through the glass, dust motes drifting in the sunny air (never over baby BEAN's face). */
export class NurseryFx extends Base {
  private patch: Patch; private mat = new Pool(this.root); private wash: WallWash; private glows: Glows; private motes: LoopMotes;
  constructor() {
    super();
    this.patch = new Patch(this.root, 0.2, 0.06);
    const T = sunTravel("nursery"), wx0 = WINDOW_C[0] - WINDOW_W / 2, wx1 = WINDOW_C[0] + WINDOW_W / 2, wy0 = WINDOW_C[1] - WINDOW_H / 2, wy1 = WINDOW_C[1] + WINDOW_H / 2;
    const hit = (x: number, y: number) => { const k = (y - 0.004) / -T[1]; return WN(x + T[0] * k, 0.004, NU_BACK_Z + T[2] * k); };
    this.patch.corners([hit(wx0, wy0), hit(wx1, wy0), hit(wx1, wy1), hit(wx0, wy1)]);
    this.wash = new WallWash(this.root, WN(WINDOW_C[0], WINDOW_C[1], NU_BACK_Z + 0.06), V(1, 0, 0), V(0, 1, 0), WINDOW_W + 0.2, WINDOW_H + 0.2, 0.5);
    this.glows = new Glows(this.root, [{ p: WN(WINDOW_C[0] + 0.55, WINDOW_C[1] + 0.22, NU_BACK_Z - 0.88), s: 0.6 }, { p: WN(WINDOW_C[0] + 0.55, WINDOW_C[1] + 0.22, NU_BACK_Z - 0.88), s: 1.6 }], 0.5, true);
    this.motes = new LoopMotes(this.root, 60, 3131, WN(-1.2, 0.4, -2.3), WN(1.6, 2.1, 0.8));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const warm = C("#ffc27a");
    this.patch.look(warm, 0.42 * K.patches);
    this.mat.set(WN(MAT_C[0] - 0.1, 0.05, MAT_C[2] + MAT_R * 0.45), MAT_R * 0.75, MAT_R * 0.45, warm, 0.1 * K.patches);
    this.wash.look(C("#ffd09a"), 0.14 * K.patches * (1 - cornerK(cam, WN(WINDOW_C[0], WINDOW_C[1], NU_BACK_Z), 0.3)));
    const g = this.glows; g.col(0, C("#fff4d8"), 0.5 * K.patches); g.col(1, C("#ffbf80"), 0.25 * K.patches); g.commit(true);
    const hd = safeHead(id, t, "baby"), head = hd ? V(hd[0], hd[1], hd[2]) : null;
    const Hs = cam.projectionMatrix.elements[5] * 1024 * 0.022;
    this.motes.look(C("#ffe8b0"), 0.55 * K.motes, (f / 240) % 1, Hs, head ?? undefined, 0.3);
  }
}

// ============================================================================ THE MEMORY LIBRARY (4)
/** "dim" (360-371): the moon NIGHT-LIGHT's soft warm glow (+ a pool on the floor and a spill on the side wall); THE TURN 371 (libAt.lamps:
 *  ON at 371, one dip 372, full 373): THE WORK-LAMPS' soft round BLOOMS on their heads + FEATHERED warm POOLS on the shelves, the upper
 *  back wall + the rug (never cones / shafts); the UC sign's bulb halo (libAt.uc + the chase), THE CELLS' soft round glows (cellPop) + a
 *  gentle overall lift on "so fast" (cellsAt.density), "MEMORY CENTER"'s bulb halo (centerAt.glow 539-545). Faces + labels stay clean. */
export class LibraryFx extends Base {
  private glows: Glows; private cells: Glows;
  private shelfPool: VPool[]; private wallPool: VPool; private rugPools = [new Pool(this.root), new Pool(this.root)]; private nightFloor = new Pool(this.root);
  private nightWall: VPool; private ucWash: WallWash; private plateWash: WallWash; private cellLift: VPool; private moonWash: WallWash[];
  constructor() {
    super();
    const heads = WORKLAMPS.map((p) => WB(p[0], WORKLAMP_Y, p[2]));
    const nl = WB(NIGHTLIGHT_C[0], NIGHTLIGHT_C[1] + 0.18, NIGHTLIGHT_C[2]);
    this.glows = new Glows(this.root, [
      { p: heads[0], s: 0.6, bias: 0.3 }, { p: heads[0], s: 2.0, bias: 0.25 }, { p: heads[1], s: 0.6, bias: 0.3 }, { p: heads[1], s: 2.0, bias: 0.25 },   // 0-3 the lamps
      { p: nl, s: 0.36, bias: 0.05 }, { p: nl, s: 1.1, bias: 0 },                                                                                         // 4-5 the night-light
    ], 0.5, true);
    this.cells = new Glows(this.root, Array.from({ length: CELL_N }, () => ({ p: V(0, -99, 0), s: 0.3, bias: -0.04 })), 0.4, true);
    const zs = SHELF_Z + 0.07;
    this.shelfPool = [new VPool(this.root, WB(SHELF_X[0] + 0.5, 1.45, zs), V(1, 0, 0), V(0, 1, 0), 1.55, 1.15, 0), new VPool(this.root, WB(SHELF_X[2] - 0.5, 1.45, zs), V(1, 0, 0), V(0, 1, 0), 1.55, 1.15, 0)];
    this.wallPool = new VPool(this.root, WB(0, 3.0, LB_BACK_Z + 0.02), V(1, 0, 0), V(0, 1, 0), 3.2, 1.0, 0);
    this.cellLift = new VPool(this.root, WB(0, 1.6, zs + 0.01), V(1, 0, 0), V(0, 1, 0), 2.8, 1.4, 0);
    this.nightWall = new VPool(this.root, WB(LB_X1 - 0.02, 1.25, NIGHTLIGHT_C[2]), V(0, 0, 1), V(0, 1, 0), 0.9, 0.75, 0);
    this.ucWash = new WallWash(this.root, WB(UC_C[0], UC_Y, UC_C[2] - 0.04), V(1, 0, 0), V(0, 1, 0), UC_W + 0.06, UC_H + 0.06, 0.28);
    this.moonWash = [SHELF_X[0], SHELF_X[2]].map((x) => new WallWash(this.root, WB(x, 3.62, LB_BACK_Z + 0.013), V(1, 0, 0), V(0, 1, 0), 0.62, 0.62, 0.4));
    this.plateWash = new WallWash(this.root, WB(CENTER_PLATE_C[0], CENTER_PLATE_C[1], LB_BACK_Z + 0.015), V(1, 0, 0), V(0, 1, 0), CENTER_PLATE_W + 0.04, CENTER_PLATE_H + 0.04, 0.35);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const Lb = libAt(id, t), L = Lb.lamps, hum = 1 + 0.025 * Math.sin(f * 0.21), g = this.glows;
    const lampC = C("#fff2d6"), lampW = C("#ffc880");
    const heads = WORKLAMPS.map((p) => WB(p[0], WORKLAMP_Y, p[2]));
    // (QA A3) a BRIGHT bulb bloom + a wide soft warm halo, with a flash ON 371 (the clunk)
    heads.forEach((h, i) => { const ck = (1 - cornerK(cam, h, 0.12)) * (1 + 0.5 * Lb.clunk); g.col(2 * i, lampC, 1.5 * L * hum * ck); g.col(2 * i + 1, lampW, 0.55 * L * hum * ck); });
    const nl = WB(NIGHTLIGHT_C[0], NIGHTLIGHT_C[1] + 0.18, NIGHTLIGHT_C[2]), nk = Lb.night * Math.max(K.night, 0.35) * (1 - cornerK(cam, nl, 0.12));
    g.col(4, C("#fff4cc"), 0.55 * nk); g.col(5, C("#ffd890"), 0.3 * nk);
    g.commit(true);
    // ---- the lamps' feathered pools (shelves, upper wall, rug) ----
    // (ON 371 the pools burst on with the lamps (+ the 372 dip) while the room's look is still dim, then settle as the look takes over)
    const kick = 1 + 1.1 * (1 - K.lamps);
    for (const p of this.shelfPool) p.look(lampW, 0.15 * L * hum * kick);
    this.wallPool.look(C("#ffd8a0"), 0.09 * L * hum * kick);
    this.rugPools[0].set(WB(-1.5, 0.014, -1.1), 1.5, 1.1, lampW, 0.14 * L * hum * kick);
    this.rugPools[1].set(WB(1.5, 0.014, -1.0), 1.5, 1.1, lampW, 0.14 * L * hum * kick);
    // the round windows' cool MOONLIGHT spill (the dim room's visible source in the wide; fades as the lamps take over)
    for (const w of this.moonWash) w.look(C("#a8b8ff"), 0.2 * Math.max(0, 1 - 0.75 * L) * (1 - K.lamps * 0.6));
    // ---- the night-light (sleepy warm, dimming as the lamps take over) ----
    this.nightFloor.set(WB(NIGHTLIGHT_C[0] - 0.3, 0.014, NIGHTLIGHT_C[2]), 0.9, 0.8, C("#ffd890"), 0.12 * nk);
    this.nightWall.look(C("#ffe0a0"), 0.14 * nk);
    // ---- the UC sign's bulb halo (a slow chase shimmer), "MEMORY CENTER"'s bulbs ----
    const ch = 0.88 + 0.12 * Math.sin(Lb.chase * 1.3);
    this.ucWash.look(C("#ffd070"), 0.3 * Lb.uc * ch * K.practicals);
    const cg = centerAt(id, t).glow;
    this.plateWash.look(C("#ffe0a0"), 0.28 * cg * K.practicals);
    // ---- THE CELLS: a soft round glow per popped cell (fades near a worker's face) + the "so fast" lift ----
    const hues = [C("#9ef0ff"), C("#ffe27a"), C("#ffa8e0"), C("#b8ff9a")];
    const faces = Array.from({ length: NEURON_N }, (_, i) => safeHead(id, t, "n" + i));
    for (let i = 0; i < CELL_N; i++) {
      const P = cellPop(i, id, t);
      if (!P.on) { this.cells.col(i, hues[0], 0); continue; }
      const p = V(P.pos[0], P.pos[1], P.pos[2]);
      let fk = 0; for (const q of faces) fk = Math.max(fk, faceK(cam, p, q, 0.16));
      this.cells.pos(i, p, 0.34 * Math.max(0.2, P.s));
      this.cells.col(i, hues[P.hue % 4], (0.32 + 0.08 * P.twinkle + 0.25 * P.ring) * K.cells * (1 - 0.85 * fk) * (1 - cornerK(cam, p, 0.05)));
    }
    this.cells.commit(true);
    this.cellLift.look(C("#c8f0ff"), 0.07 * cellsAt(id, t).density * K.cells);
  }
}
