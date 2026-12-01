// OWNER: agent b (interior). The functional / animated PROPS of every place (pure functions of (id, t); screens redraw on
// change only: props_tex Dyn):
//   BUS   (shots 1, 3) the hanging GRAB STRAPS on the two ceiling rails (STRAP_X, from row 3 back: the aisle cameras travel over
//         rows 0-2): they sway with the drive and swing forward (+z) on the stopping lurch (strapSwing); handles stay above y 1.8.
//   HEAD  BRAIN HQ (shot 2; props_hq.ts): the DESK ("COOLING" lamp bank red -> blue), the big red YAWN LEVER (leverAng), the
//         desk FAN (fanAng; limp -> streaming ribbon), the BRAIN TEMP gauge (thermoAng; portal 1 OUT face; the dial picture
//         lives in props_draw drawThermoFace + drawThermoCore so fx's forehead x-ray can match it exactly), the EYES screen
//         (eyesMode), the HQ RADIATOR (floods from the inlet on coolAt.flood, then frosts), the TEMP CHART, the MEMO tube end.
//   ROOM  (shot 4) the TV (props_tv: a "YAWN CHALLENGE" pause screen, dimmed at dusk) + the DOG BED (a round plush bed: a
//         bolster rim high at the back, LOW (<= 0.135 m) at the front so the dog's chin reads, a bone-print cushion).
import * as THREE from "three";
import {
  SHOTS, ROOM, HEAD, BUS, V3, TV_L, TV_N, DOG_L, DOGBED_R, DESK_L, LEVER_L, FAN_L, EYES_L, EYES_W, EYES_H, THERMO_L, THERMO_D,
  RAD_L, RAD_W, RAD_H, CHART_L, CHART_W, CHART_H, MEMO_L, coolAt, busAt,
} from "./story";
import { buildTv, TvParts, crtMask, crtSheen } from "./props_tv";
import { Dyn, TVW, TVH, drawDark, drawPause } from "./props_tex";
import { applyDbg, TAU, hash } from "./body_kit";
import { Batch, tmat, cylY, boxG } from "./body_mat";
import { BUSD } from "./sets_layout";
import { HqProps, LEVER_LEN } from "./props_hq";
import { bonePrintTex, fleeceTex } from "./props_draw";
import { rep } from "../bridge/paint";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the room TV: screen centre (== ROOM + story TV_L), yaw (from story TV_N), screen size; tvMode = what it shows
 *  ("pause" a paused "YAWN CHALLENGE" game; "dark" off) */
export const TV_AT: V3 = at(ROOM, ...TV_L);
export const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
export const TV_SIZE: [number, number] = [0.62, 0.36];
export type TvMode = "game" | "pause" | "dark";
export const tvMode = (_id: number, _t: number): TvMode => "pause";
/** the game console on the rug (top centre) */
export const CONSOLE_AT: V3 = at(ROOM, 0.3, 0.06, -0.1);
/** the DOG BED (floor centre == ROOM + story DOG_L, radius DOGBED_R) */
export const DOGBED_AT: V3 = at(ROOM, ...DOG_L);
/** BRAIN HQ (world): the desk (front-centre floor point; top DESK_TOP up), the YAWN lever's pivot + its angle (leverAng:
 *  radians from upright toward the camera, coolAt.lever; the red ball centre = leverBall), the fan (its base on the desk;
 *  fanAng = rotor angle), the EYES screen (centre == HEAD + story EYES_L, size; facing +z), the BRAIN TEMP gauge (face centre
 *  == HEAD + story THERMO_L, diameter; facing +z: portal 1 OUT face; thermoAng(id,t) = needle radians from straight up:
 *  +1.2 = HOT (right, red), -1.2 = COOL (left, blue)), the HQ RADIATOR (centre, size; its inlet = body.ts pipeAt(1)), the
 *  TEMP CHART monitor, the MEMO tube mouth (facing +z) */
export const DESK_AT: V3 = at(HEAD, ...DESK_L);
export const LEVER_AT: V3 = at(HEAD, ...LEVER_L);
export const leverAng = (id: number, t: number) => 1.1 * coolAt(id, t).lever;
/** the lever's red ball centre (world) at (id, t): for the operator's yanking hand */
export const leverBall = (id: number, t: number): V3 => { const a = leverAng(id, t); return [LEVER_AT[0], LEVER_AT[1] + LEVER_LEN * Math.cos(a), LEVER_AT[2] + LEVER_LEN * Math.sin(a)]; };
export const FAN_AT: V3 = at(HEAD, ...FAN_L);
export const fanAng = (id: number, t: number) => 2 * Math.PI * coolAt(id, t).fan;
export const EYES_AT: V3 = at(HEAD, ...EYES_L);
export const EYES_SIZE: [number, number] = [EYES_W, EYES_H];
export type EyesMode = "bus" | "squint" | "blur";
/** what the EYES screen shows: BEAN's view of the bus ("bus"), squinting through the yawn while the jaw is open ("squint"),
 *  watery-eyed as the jaw closes ("blur") */
export const eyesMode = (id: number, t: number): EyesMode => { const C = coolAt(id, t), f = t * 30; return C.jaw > 0.2 && f < 466 ? "squint" : C.jaw > 0.05 && f >= 466 ? "blur" : "bus"; };
export const THERMO_AT: V3 = at(HEAD, ...THERMO_L);
export const THERMO_SIZE = THERMO_D;
export const thermoAng = (id: number, t: number) => 1.2 * Math.max(-1, Math.min(1.08, coolAt(id, t).temp));
export const RAD_AT: V3 = at(HEAD, ...RAD_L);
export const RAD_SIZE: [number, number] = [RAD_W, RAD_H];
export const CHART_AT: V3 = at(HEAD, ...CHART_L);
export const CHART_SIZE: [number, number] = [CHART_W, CHART_H];
export const MEMO_AT: V3 = at(HEAD, ...MEMO_L);
/** BUS: the grab-strap rails (local x of the two ceiling rails) + the strap swing angle at (id, t) (radians about x: + =
 *  toward the front (+z); the brake lurch swings them forward) */
export const STRAP_X: [number, number] = [-0.42, 0.42];
export const strapSwing = (id: number, t: number) => { const b = busAt(id, t); return 0.05 * b.speed * Math.sin(t * 2.3) + 0.35 * b.brake; };

/** the dog bed's bolster rim: a ring tube round the bed, thick + high at the back, thin + low at the front (theta 0 = +z) */
const rimGeo = (R0: number) => {
  const N = 96, M = 20, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * TAU, w = 0.5 - 0.5 * Math.cos(th), r = 0.064 + 0.045 * w, rr = R0 + 0.01 * w, cx = Math.sin(th) * rr, cz = Math.cos(th) * rr, nx = Math.sin(th), nz = Math.cos(th), cy = r * 1.05;
    for (let j = 0; j <= M; j++) {
      const ph = (j / M) * TAU, c = Math.cos(ph), s = Math.sin(ph), puff = 1 + 0.06 * Math.sin(th * 12) * Math.max(0, s);
      pos.push(cx + nx * c * r * puff, cy + s * r * 1.08 * puff, cz + nz * c * r * puff); uv.push((i / N) * 10, j / M);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};

export class Props {
  root = new THREE.Group();
  private room = new THREE.Group(); private hqG: HqProps; private bus = new THREE.Group();
  private screen = new Dyn(TVW, TVH); private tv: TvParts;
  private straps: { g: THREE.Group; ph: number }[] = [];
  constructor() {
    this.hqG = new HqProps({ DESK: DESK_AT, LEVER: LEVER_AT, FAN: FAN_AT, EYES: EYES_AT, THERMO: THERMO_AT, RAD: RAD_AT, CHART: CHART_AT, MEMO: MEMO_AT });
    this.root.add(this.room, this.hqG.root, this.bus);
    this.tv = buildTv(this.room, TV_AT, TV_YAW, TV_SIZE, this.screen.tex, crtMask(), crtSheen(), CONSOLE_AT);
    // ---- the DOG BED ----
    const bed = new THREE.Group(), R0 = DOGBED_R - 0.1;
    const rim = new THREE.Mesh(rimGeo(R0), tmat(rep(fleeceTex("rim", "#d8703e"), 1, 1), "matte", 0.22)); rim.castShadow = rim.receiveShadow = true; bed.add(rim);
    const Bb = new Batch(0.22);
    Bb.add(cylY(R0 + 0.04, 0.03, 0, 0.015, 0, 64), "#a84e2a", "matte");
    Bb.add(new THREE.TorusGeometry(R0 - 0.02, 0.026, 10, 64).rotateX(Math.PI / 2).translate(0, 0.046, 0), "#4a78c8", "matte");
    Bb.build(bed);
    const cushion = new THREE.Mesh(new THREE.CylinderGeometry(R0 - 0.02, R0 - 0.01, 0.042, 64), [tmat(rep(fleeceTex("cush", "#4a78c8"), 2, 1), "matte", 0.22), tmat(bonePrintTex(), "matte", 0.24), tmat(bonePrintTex(), "matte", 0.24)]);
    cushion.position.y = 0.051; cushion.receiveShadow = true; bed.add(cushion);
    bed.position.set(DOGBED_AT[0], DOGBED_AT[1], DOGBED_AT[2]); this.room.add(bed);
    // ---- BUS: grab straps on the two ceiling rails ----
    for (const x of STRAP_X) for (let z = 1.0 - 3 * 0.95, k = 0; z > BUSD.rearZ + 1; z -= 0.95, k++) {   // none over rows 0-2: the cameras travel there
      const g = new THREE.Group(), B = new Batch(0.3);
      B.add(boxG(0.05, 0.05, 0.07, 0, -0.02, 0), "#cfd4de", "chrome");
      B.add(boxG(0.032, 0.24, 0.008, 0, -0.16, 0), "#e8dcc0", "matte");
      B.add(boxG(0.04, 0.05, 0.014, 0, -0.28, 0), "#cfd4de", "chrome");
      const loop = new THREE.TorusGeometry(0.058, 0.014, 8, 28); loop.scale(1, 1.15, 1).rotateY(Math.PI / 2).translate(0, -0.36, 0); B.add(loop, "#ffd23a", "gloss");
      B.build(g); g.position.set(BUS[0] + x, BUSD.ceilY - 0.05, BUS[2] + z); this.bus.add(g); this.straps.push({ g, ph: hash(k, x) * TAU });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    this.room.visible = place === "room"; this.hqG.root.visible = place === "head" && cam.position.y > 4.6; this.bus.visible = place === "bus";
    if (this.room.visible) {
      const m = tvMode(id, t), blink = Math.floor(f / 15) % 2;
      this.screen.set(`${m}|${m === "pause" ? blink : 0}`, (g) => (m === "dark" ? drawDark(g) : drawPause(g, blink, 0.6)));
    }
    if (this.hqG.root.visible) this.hqG.update(id, t, f, leverAng(id, t), fanAng(id, t), thermoAng(id, t), eyesMode(id, t));
    if (this.bus.visible) {
      const a = strapSwing(id, t), b = busAt(id, t);
      for (const s of this.straps) { s.g.rotation.x = -(a + 0.035 * b.speed * Math.sin(t * 2.9 + s.ph)); s.g.rotation.z = 0.02 * b.speed * Math.sin(t * 1.7 + s.ph * 1.3); }
    }
    void this.tv;
  }
}
