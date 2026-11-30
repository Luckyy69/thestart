// OWNER: agent b (interior). The BODY CITY's big props (shots 2 + 4; local to BODY, shell = sets BODYD): the LEG POOL (a
// municipal water park "LEGS": tiled basin, glossy blood-red water, the "1 LITER" jug gauge, the round life-ring plaque
// "LEGS" = the portal 0 landing RING_AT), the WATER SLIDE (an open yellow switchback half-pipe from the heart deck into the
// pool: slideAt), the two VEIN PIPES (veinAt; deformable translucent pipes, squeeze waves + brass clamp rings on neckAt.veins),
// the HEART PUMP (a heart-shaped enamel tank + the big CRANK the worker turns; TURBO: steam, shake, blur, the BPM dial), the
// RETURNS inlet (a manifold bell + a conveyor: beltAt), the NECK's velvet-rope GATE + the round PRESSURE GAUGE (needle =
// neckAt.gauge; portal 1 landing), the TUBE ELEVATOR (a clear pneumatic tube from the pool up to BRAIN HQ: tubeAt; a bellows
// pump at its foot, a piston under the cells, a ding bell). Modules: body_pool / body_heart / body_pipes / body_neck (+ body_mat,
// body_tex). Story state: bodyAt (pool, splash, crank, ret) + neckAt (gauge, alarm, turbo, crank, bpm, veins, shoot).
import * as THREE from "three";
import { SHOTS, BODY, V3, POOL, RING_L, HEART_L, HEART_W, CRANK_L, INLET_L, GATE_L, GAUGE_L, TUBE_X, TUBE_Y0, TUBE_Y1, TUBE_Z, TUBE_R, bodyAt, neckAt } from "./story";
import { PoolProp, buildSlide, poolRise, SLIDE_CURVE, SLIDE_R as SLIDE_RAD, SPLASH_L } from "./body_pool";
import { HeartProp, CRANK_RADIUS, beltAt as beltLocal, heartBeat as hb } from "./body_heart";
import { VeinProp, TubeProp, veinPos, squeezeK, VEIN_R2 } from "./body_pipes";
import { NeckProp, needleRad } from "./body_neck";
import { applyDbg } from "./body_kit";
/** temporary: hide the placeholder pool deck slab (sets) so the basin shows in stills. MUST be false. */
const DEBUG_HIDE_DECK = false as boolean;

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the LEG POOL (world): basin x/z span, the water surface y, the deep floor y; poolLevel(id,t) = the water's rise
 *  (metres above POOL.water - 0.3: 0 empty-ish -> 0.3 at "1 LITER") */
export const POOL_AT = { x0: BODY[0] + POOL.x0, x1: BODY[0] + POOL.x1, z0: BODY[2] + POOL.z0, z1: BODY[2] + POOL.z1, water: BODY[1] + POOL.water, deep: BODY[1] + POOL.deep };
export const poolLevel = (id: number, t: number) => poolRise(id, t);
/** the "LEGS" life-ring sign (centre == BODY + story RING_L, RING_D across, facing +z): portal 0 in face */
export const RING_AT: V3 = at(BODY, ...RING_L);
/** the WATER SLIDE centreline (world), s 0..1 by arc length: from its boarding platform on the heart deck (left) down a yellow
 *  switchback behind the tube elevator, out over the pool, ending horizontal (+x) at the water. The red-cell guys (cast) ride it
 *  (121-175): the point is the axis of the half-pipe + 0.06 (a card centred there sits in the trough). SLIDE_R = trough radius. */
export const slideAt = (s: number): V3 => { const p = SLIDE_CURVE.getPointAt(Math.max(0, Math.min(1, s))); return [BODY[0] + p.x, BODY[1] + p.y + 0.06, BODY[2] + p.z]; };
export const SLIDE_R = SLIDE_RAD;
/** the cannonball splash centre (world, on the water at "legs", 169) */
export const SPLASH_AT: V3 = at(BODY, ...SPLASH_L);
/** the two VEIN PIPES (centre lines, world): i 0/1, s 0..1 (arc length) bottom (the pool's right end) -> top (vein 0 ends in the
 *  RETURNS manifold, vein 1 runs along the manifold to the bell); radius VEIN_RADIUS; squeezeAt(id,t,s) = the radius multiplier
 *  (1 normal, ~0.55 squeezed: waves run up, brass rings clamp: "veins tighten") */
export const veinAt = (i: number, s: number): V3 => { const p = veinPos(i, s); return [BODY[0] + p.x, BODY[1] + p.y, BODY[2] + p.z]; };
export const VEIN_RADIUS = VEIN_R2;
export const squeezeAt = (id: number, t: number, s: number) => squeezeK(neckAt(id, t).veins, t, s);
/** the HEART PUMP (centre == BODY + story HEART_L, width), the crank hub (== BODY + story CRANK_L; crankAng(id,t) radians:
 *  the worker's hands are on the handle at crankHand(id,t)), the RETURNS inlet (== BODY + story INLET_L); heartBeat(id,t) 0..1 =
 *  the pump's lub-dub squish (for fx / light pulses); beltAt(s) = the RETURNS conveyor (world, s 0..1 from the bell to the pump) */
export const HEART_AT: V3 = at(BODY, ...HEART_L);
export const HEART_SIZE = HEART_W;
export const CRANK_AT: V3 = at(BODY, ...CRANK_L);
export const CRANK_R = CRANK_RADIUS;
export const crankAng = (id: number, t: number) => Math.PI * 2 * (id === 2 ? bodyAt(id, t).crank : neckAt(id, t).crank);
export const crankHand = (id: number, t: number): V3 => { const a = crankAng(id, t); return [CRANK_AT[0] + Math.cos(a) * CRANK_R, CRANK_AT[1] + Math.sin(a) * CRANK_R, CRANK_AT[2] + 0.12]; };
export const INLET_AT: V3 = at(BODY, ...INLET_L);
export const heartBeat = hb;
export const beltAt = (s: number): V3 => { const p = beltLocal(s); return [BODY[0] + p.x, BODY[1] + p.y + 0.04, BODY[2] + p.z]; };
/** the NECK: the velvet-rope gate (floor centre == BODY + story GATE_L; two brass posts 1.0 apart along x), the PRESSURE
 *  GAUGE (centre == BODY + story GAUGE_L, GAUGE_D across, facing +z: portal 1 in face; needleAng(id,t): -2.2 (DROP) ..
 *  +0.6 (OK) rad from straight up, from story neckAt.gauge) */
export const GATE_AT: V3 = at(BODY, ...GATE_L);
export const GAUGE_AT: V3 = at(BODY, ...GAUGE_L);
export const needleAng = (id: number, t: number) => needleRad(neckAt(id, t).gauge);
/** the TUBE ELEVATOR centreline (world), s 0..1: bottom (y TUBE_Y0) -> top (BRAIN HQ floor, y TUBE_Y1); radius TUBE_R. The
 *  red-cell guys rocket up it on neckAt.shoot (cast places them; the piston under them is ours) */
export const tubeAt = (s: number): V3 => at(BODY, TUBE_X, TUBE_Y0 + (TUBE_Y1 - TUBE_Y0) * Math.max(0, Math.min(1, s)), TUBE_Z);
export const TUBE_RADIUS = TUBE_R;

export class Body {
  root = new THREE.Group();
  private pool = new PoolProp(); private heart = new HeartProp(); private veins = new VeinProp(); private tube = new TubeProp(); private neck = new NeckProp();
  constructor() {
    this.root.position.set(...BODY);
    buildSlide(this.pool.root);
    this.root.add(this.pool.root, this.heart.root, this.veins.root, this.tube.root, this.neck.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "body";
    if (!this.root.visible) return;
    if (DEBUG_HIDE_DECK && this.root.parent) this.root.parent.traverse((o) => { const m = o as THREE.Mesh; const gp = m.geometry as THREE.BoxGeometry | undefined; if (gp?.type === "BoxGeometry" && gp.parameters.height === 1 && Math.abs(m.position.y + 0.5) < 0.01) m.visible = false; });
    this.pool.update(id, t, f); this.heart.update(id, t); this.veins.update(id, t); this.tube.update(id, t); this.neck.update(id, t);
  }
}
