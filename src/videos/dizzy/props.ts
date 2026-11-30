// OWNER: agent b (interior). The functional / animated PROPS of every place (pure functions of (id, t); screens redraw on
// change only: props_tex Dyn):
//   ROOM  (shots 1, 3, 6) the swivel OFFICE CHAIR on the rug (props_room.ts; spins on story chairYaw; shot 6 it rolls away
//         after BEAN topples) + the TV (props_tv: asleep's chunky retro TV, "SPIN CHALLENGE" paused game) + console.
//   HQ    (EAR place, shots 2 + 5; props_hq.ts) the operator's switchboard DESK + the two PHONES (red "EARS", blue "EYES";
//         receivers hop when they squawk, curly cords to the held receivers), the big EYES SCREEN (what BEAN sees: the room
//         WHIRLING -> halts on the stop -> still; shot 5: the brain scan (portal 2 landing) -> the stage view), the round
//         SPIN-O-METER (needle = spinoAng), the "EAR CAM" monitor (a live cartoon of the swirling canal; shot 5 "MUTED"), the
//         EAR + EYE jack plugs (shot 5: the EAR plug out, dangling), the dancer-operator's SWIVEL CHAIR (shot 5; hqAt.chair).
//   STAGE (shot 4; props_stage.ts) the BRAIN SCAN lightbox flying in on its wires (scanAt; the "SPIN FEELING" blob shrinks on
//         stageAt.shrink: portal 2 in face), the flown SUN + MOON on wires across the cyc (sunPropAt).
import * as THREE from "three";
import { SHOTS, ROOM, EAR, STAGE, V3, FPS, TV_L, TV_N, CHAIR_L, endAt, chairYaw, hqAt, stageAt, DESK_L, PHONE_EAR_L, PHONE_EYE_L, EYES_L, EYES_W, EYES_H, SPINO_L, SPINO_D, EARCAM_L, EARCAM_W, EARCAM_H, PLUG_EAR_L, PLUG_EYE_L, OPCHAIR_L, SCAN_L, SCAN_W, SCAN_H, SCAN_FROM_Y, SUNTRACK } from "./story";
import { buildTv, TvParts, crtMask, crtSheen } from "./props_tv";
import { Dyn, TVW, TVH, drawDark, drawPause } from "./props_tex";
import { applyDbg } from "./body_kit";
import { OfficeChair } from "./props_room";
import { HqProps, EyesMode } from "./props_hq";
import { StageProps } from "./props_stage";

export type { EyesMode };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the room TV: screen centre (== ROOM + story TV_L), yaw (from story TV_N), screen size; tvMode = what it shows
 *  (a paused game "pause" with a "SPIN CHALLENGE" banner; "dark" off) */
export const TV_AT: V3 = at(ROOM, ...TV_L);
export const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
export const TV_SIZE: [number, number] = [0.62, 0.36];
export type TvMode = "game" | "pause" | "dark";
export const tvMode = (_id: number, _t: number): TvMode => "pause";
/** the game console on the rug (top centre) */
export const CONSOLE_AT: V3 = at(ROOM, 0.3, 0.06, -0.1);
/** the OFFICE CHAIR (floor centre == ROOM + story CHAIR_L, seat top CHAIR_SEAT): chairPose = its yaw (story chairYaw), a
 *  roll-away offset (shot 6 after the topple) and its seat point (BEAN's seat while he sits) */
export const CHAIR_AT: V3 = at(ROOM, ...CHAIR_L);
export const chairPose = (id: number, t: number) => { const s = endAt(id, t).slide; return { yaw: chairYaw(id, t), dx: 0.2 * s, dz: -0.08 * s, seat: at(CHAIR_AT, 0.2 * s, 0.5, -0.08 * s) }; }; // (qa) rolls a little back + right: stays in shot;
/** BRAIN HQ (world): the desk (front-centre floor point; top DESK_TOP up), the two phones' handset rests, the EYES screen
 *  (centre == EAR + story EYES_L, size; facing +z: portal 2 OUT face), the SPIN-O-METER (centre, diameter; spinoAng(id,t)
 *  radians from straight up: -1.2 = "TURNING <-", 0 = "STILL", +1.2 = "-> TURNING"; shot 2 = hqAt.ear, flickering in the
 *  panic; shot 5 lazy "MEH"), the EAR CAM monitor, the jack plugs (plugOut(id,t) 0..1: shot 5 the EAR plug is OUT), the
 *  dancer-operator's swivel chair (floor centre; opChairYaw(id,t) radians) */
export const DESK_AT: V3 = at(EAR, ...DESK_L);
export const PHONE_EAR_AT: V3 = at(EAR, ...PHONE_EAR_L);
export const PHONE_EYE_AT: V3 = at(EAR, ...PHONE_EYE_L);
export const EYES_AT: V3 = at(EAR, ...EYES_L);
export const EYES_SIZE: [number, number] = [EYES_W, EYES_H];
/** what the EYES screen shows: shot 2 BEAN's view of the room WHIRLING (hqAt.whirl > 0.02) then "still"; shot 5 the brain
 *  "scan" (exactly the stage scan's final picture, so the portal 2 dissolve matches) until 1084, then "stage" (the dancer's view) */
export const eyesMode = (id: number, t: number): EyesMode => (id === 5 ? (t * FPS < 1084 ? "scan" : "stage") : hqAt(id, t).whirl > 0.02 ? "whirl" : "still");
export const SPINO_AT: V3 = at(EAR, ...SPINO_L);
export const SPINO_SIZE = SPINO_D;
export const spinoAng = (id: number, t: number) => { const h = hqAt(id, t); return id === 5 ? 0.15 * Math.sin(t * 1.3) : 1.2 * Math.max(-1, Math.min(1, h.ear + 0.35 * h.panic * Math.sin(t * 23))); };
export const EARCAM_AT: V3 = at(EAR, ...EARCAM_L);
export const EARCAM_SIZE: [number, number] = [EARCAM_W, EARCAM_H];
export const PLUG_EAR_AT: V3 = at(EAR, ...PLUG_EAR_L);
export const PLUG_EYE_AT: V3 = at(EAR, ...PLUG_EYE_L);
export const plugOut = (id: number, _t: number) => (id === 5 ? 1 : 0);
export const OPCHAIR_AT: V3 = at(EAR, ...OPCHAIR_L);
export const opChairYaw = (id: number, t: number) => 2 * Math.PI * hqAt(id, t).chair;
/** the STAGE: the BRAIN SCAN lightbox (its landed centre == STAGE + story SCAN_L; scanAt(id,t) = its centre now (flying in
 *  on stageAt.drop from SCAN_FROM_Y), size SCAN_SIZE, facing +z: portal 2 IN face), the flown sun + moon (sunPropAt: centres) */
export const SCAN_AT: V3 = at(STAGE, ...SCAN_L);
export const SCAN_SIZE: [number, number] = [SCAN_W, SCAN_H];
export const scanAt = (id: number, t: number): V3 => { const d = stageAt(id, t).drop; return at(STAGE, SCAN_L[0], SCAN_FROM_Y + (SCAN_L[1] - SCAN_FROM_Y) * d, SCAN_L[2]); };
export const sunPropAt = (id: number, t: number) => {
  const d = stageAt(id, t).day, S = SUNTRACK, arc = (u: number): V3 => at(STAGE, S.x0 + (S.x1 - S.x0) * u, S.y + 0.8 * Math.sin(Math.PI * u), S.z);
  return { sun: arc(Math.min(1, d * 2)), moon: arc(Math.max(0, d * 2 - 1)), sunOn: d > 0 && d < 0.5 ? 1 : 0, moonOn: d >= 0.5 && d < 1 ? 1 : 0 };
};

export class Props {
  root = new THREE.Group();
  private room = new THREE.Group();
  private screen = new Dyn(TVW, TVH); private tv: TvParts;
  private chair = new OfficeChair(); private hq = new HqProps(); private stage = new StageProps();
  constructor() {
    this.root.add(this.room, this.hq.root, this.stage.root);
    this.tv = buildTv(this.room, TV_AT, TV_YAW, TV_SIZE, this.screen.tex, crtMask(), crtSheen(), CONSOLE_AT);
    this.room.add(this.chair.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    this.room.visible = place === "room"; this.hq.root.visible = place === "ear"; this.stage.root.visible = place === "stage";
    if (this.room.visible) {
      const m = tvMode(id, t), dim = id === 6 ? 0.5 : 1, blink = Math.floor(f / 15) % 2;
      this.screen.set(`${m}|${m === "pause" ? blink : 0}|${dim}`, (g) => (m === "dark" ? drawDark(g) : drawPause(g, blink, dim)));
      const c = chairPose(id, t); this.chair.update(id, t, [CHAIR_AT[0] + c.dx, CHAIR_AT[1], CHAIR_AT[2] + c.dz], c.yaw);
    }
    if (this.hq.root.visible) this.hq.update(id, t, f);
    if (this.stage.root.visible) this.stage.update(id, t, f);
    void this.tv; void EYES_H;
  }
}
