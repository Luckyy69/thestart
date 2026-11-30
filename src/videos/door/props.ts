// OWNER: agent b (interior). The story's DOORS + the TV: (shot 1, the house) the SMUG DOOR (props_door.ts): the hall door
// standing open flat against the hall back wall whose two upper panels are its EYES and the brass letterbox its MOUTH: a plain
// door until it wakes on "It's not you", SMIRKS on "It's the door", WINKS on "door" (112); (shot 4, the lab) the DOOR FRAME that
// DROPS into lane B on "Add a door" (labDoorY: from out of frame above to the floor, a squash + wobble on landing) + the two
// SPOONS on the pedestals (lane A's is hidden when the bean grabs it); (shot 5, the living room) the TV (props_tv.ts) and its
// GAME SCREEN (props_game.ts): a pixel-art side-scroller on a 186 x 108 cell grid; BEAN's little pixel hero walks right to a
// pixel DOOR (centred EXACTLY on story GDOOR_L, GDOOR_W wide), steps through it on "door" (984; turnAt.hero / thru), then the
// pixel door grows a smug pixel face and WINKS (turnAt.gface / gwink, 1056). Pure functions of (id, t); screens redraw on change.
import * as THREE from "three";
import { SHOTS, ROOM, HOUSE, LAB, V3, FPS, BEAT, TV_L, TV_N, GDOOR_L, DOOR_HINGE_L, DOOR_W, DOOR_H, DOOR_FACE_L, LAB_DOOR_L, LAB_DOOR_W, LAB_DOOR_H, hookAt, labAt, turnAt } from "./story";
import { SPOON_PADS } from "./sets_layout";
import { buildTv, TvParts } from "./props_tv";
import { GameScreen, crtMask, crtSheen, CELL, GROUND } from "./props_game";
import { applyDbg } from "./edit_kit";
import { SmugDoor, LabDoor, Spoon, smugState } from "./props_door";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the SMUG DOOR (shot 1): hinge foot (== HOUSE + story DOOR_HINGE_L), width, height, its face centre (== HOUSE + story
 *  DOOR_FACE_L, facing +z when open); doorAng(id,t) = rotation about the hinge (0 = open flat against the hall back wall,
 *  facing +z; PI/2 = shut across the doorway); doorFace(id,t) = its expression */
export const DOOR_HINGE_AT: V3 = at(HOUSE, ...DOOR_HINGE_L);
export const DOOR_SIZE: [number, number] = [DOOR_W, DOOR_H];
export const DOOR_FACE_AT: V3 = at(HOUSE, ...DOOR_FACE_L);
export const doorAng = (_id: number, _t: number) => 0;
export type DoorFace = "asleep" | "awake" | "smirk" | "wink";
export const doorFace = (id: number, t: number): DoorFace => {
  const h = hookAt(id, t);
  return h.wink > 0.5 ? "wink" : h.smirk > 0.5 ? "smirk" : h.huh > 0.3 ? "awake" : "asleep";
};
/** the lab DOOR FRAME (shot 4): floor centre (== LAB + story LAB_DOOR_L), opening size, labDoorY(id,t) = its height
 *  above the floor (high out of frame before "Add a door", 0 once landed) */
export const LAB_DOOR_AT: V3 = at(LAB, ...LAB_DOOR_L);
export const LAB_DOOR_SIZE: [number, number] = [LAB_DOOR_W, LAB_DOOR_H];
export const labDoorY = (id: number, t: number) => (id === 4 ? 3.2 * (1 - labAt(id, t).drop) : 3.2);
/** the room TV: screen centre (== ROOM + story TV_L), yaw (from story TV_N), screen size; tvMode = what it shows; the
 *  pixel DOOR on the game screen (== ROOM + story GDOOR_L, GDOOR_W wide, facing TV_N); heroUV(id,t) = the pixel hero's
 *  feet on the screen (metres from the screen centre along story TV_R / up) */
export const TV_AT: V3 = at(ROOM, ...TV_L);
export const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
export const TV_SIZE: [number, number] = [0.62, 0.36];
export type TvMode = "game" | "dark";
export const tvMode = (_id: number, _t: number): TvMode => "game";
export const GDOOR_AT: V3 = at(ROOM, ...GDOOR_L);
export const heroUV = (id: number, t: number): [number, number] => [-0.24 + (0.17 + 0.24) * turnAt(id, t).hero, -(GROUND - 54) * CELL];
/** (addition) the game console on the rug (top centre) */
export const CONSOLE_AT: V3 = at(ROOM, 0.3, 0.06, -0.1);

const T = (f: number) => f / FPS;

export class Props {
  root = new THREE.Group();
  private house = new THREE.Group(); private lab = new THREE.Group(); private room = new THREE.Group();
  private smug = new SmugDoor(); private labDoor = new LabDoor(LAB_DOOR_SIZE[0], LAB_DOOR_SIZE[1]); private spoons: THREE.Group[] = [];
  private game = new GameScreen(); private tv: TvParts;
  constructor() {
    this.root.add(this.house, this.lab, this.room);
    this.smug.root.position.set(...DOOR_HINGE_AT); this.house.add(this.smug.root);
    this.labDoor.root.position.set(...LAB_DOOR_AT); this.lab.add(this.labDoor.root);
    for (const p of SPOON_PADS) { const s = new Spoon(); s.root.position.set(LAB[0] + p[0], LAB[1] + p[1] + 0.02, LAB[2] + p[2]); s.root.rotation.y = 0.15; this.lab.add(s.root); this.spoons.push(s.root); }
    this.tv = buildTv(this.room, TV_AT, TV_YAW, TV_SIZE, this.game.tex, crtMask(), crtSheen(), CONSOLE_AT);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    this.house.visible = place === "house"; this.lab.visible = place === "lab"; this.room.visible = place === "room";
    if (place === "house") {
      const S = smugState(t), face = doorFace(id, t);
      this.smug.set(S.mode === "off" ? "off" : face === "wink" ? "wink" : face === "smirk" || hookAt(id, t).smirk > 0.5 ? "smirk" : "awake", S.lid, S.look);
    }
    if (place === "lab") {
      const L = labAt(id, t);
      const dy = labDoorY(id, t), tau = t - T(BEAT.drop);
      this.labDoor.root.position.y = LAB_DOOR_AT[1] + dy;
      const sq = id === 4 && tau > 0 ? 0.05 * Math.exp(-tau * 9) * Math.cos(tau * 34) : 0;            // 5 % squash on landing, a wobble
      this.labDoor.root.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
      this.labDoor.root.rotation.z = id === 4 && tau > 0 ? 0.03 * Math.exp(-tau * 7) * Math.sin(tau * 30) : 0;
      this.labDoor.update(t);
      this.labDoor.root.visible = dy < 3.1;
      if (this.spoons[0]) this.spoons[0].visible = L.gotA < 0.35;
    }
    if (place === "room") {
      const T5 = turnAt(id, t), u = heroUV(id, t)[0], moving = T5.hero > 0.001 && T5.hero < 0.999;
      const thru = T5.thru <= 0 ? 0 : Math.min(9, Math.max(1, Math.ceil(T5.thru * 9))), popF = Math.max(0, f - (BEAT.gdoor + 2));
      const bub = f < BEAT.gdoor + 2 ? 1 : popF < 2 ? 2 : popF < 4 ? 3 : popF < 6 ? 4 : 5;
      const tw = T(BEAT.gwink);
      const gface = t < tw - 0.4 ? 0 : Math.min(4, 1 + Math.floor(((t - (tw - 0.4)) / 0.3) * 3.99));
      this.game.set({
        hx: Math.round(93 + u / CELL), frame: moving ? Math.floor(f / 5) % 2 : 0, moving, bub, thru, gface: T5.thru >= 0.999 ? gface : 0,
        wink: T5.gwink > 0.5 ? 1 : 0, glance: t > T(BEAT.side) - 0.05 ? -1 : 0, cloud: Math.floor(f / 6), coin: Math.floor(f / 5) % 4, score: 420 + (T5.hero > 0.99 ? 100 : 0),
      });
      const pw = 0.85 + 0.15 * Math.sin(t * 3);
      this.tv.consoleRing.color.setRGB(0.1 + 0.15 * pw, 0.15 + 0.85 * pw, 0.2 + 1.1 * pw); this.tv.ringMat.color.setRGB(2.2, 0.4, 0.3);
    }
  }
}
