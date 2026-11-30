// OWNER: agent b (interior). (the room, shots 1 / 3 / 6) the TV (props_tv.ts: asleep's chunky retro TV) showing BEAN's
// game (props_tex.ts drawGame: SOCK QUEST; paused "BRB: SNACK" after he jumps up; dark-ish at dusk) + the console;
// (the sky, shot 5) the generic cartoon fighter JET (no insignia, no real type: a chunky toy-like jet, ink-lined, a bubble
// CANOPY, wing stripes in our own colours) + its COCKPIT (seat, side sticks, the HUD glass = the portal 2 landing, the G
// METER on the HUD reading story turnAt.g, a dashboard of dials) + the toilet gag props (see the brief).
// Pure functions of (id, t); screens redraw on change only (props_tex Dyn).
// LEAD PLACEHOLDER: the room TV is the real asleep TV (game screen); the jet + cockpit are grey boxes + labels.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { SHOTS, ROOM, SKY, V3, FPS, BEAT, TV_L, TV_N, HUD_L, HUD_W, PILOT_L, turnAt } from "./story";
import { buildTv, TvParts, crtMask, crtSheen } from "./props_tv";
import { Dyn, TVW, TVH, drawGame, drawDark, drawPause } from "./props_tex";
import { JetProp } from "./props_jet";
import { applyDbg } from "./body_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the room TV: screen centre (== ROOM + story TV_L), yaw (from story TV_N), screen size; tvMode = what it shows
 *  ("game" while he plays, "pause" after he jumps up: a "BRB: SNACK" pause screen, "dark" off) */
export const TV_AT: V3 = at(ROOM, ...TV_L);
export const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
export const TV_SIZE: [number, number] = [0.62, 0.36];
export type TvMode = "game" | "pause" | "dark";
export const tvMode = (id: number, t: number): TvMode => (id === 1 && t * FPS < BEAT.jump + 4 ? "game" : id === 6 ? "pause" : "pause");
/** the game console on the rug (top centre) */
export const CONSOLE_AT: V3 = at(ROOM, 0.3, 0.06, -0.1);
/** the JET (world): the cockpit origin (== SKY), nose / tail z, span (story JET); the pilot's seat (== SKY + story PILOT_L);
 *  the HUD glass (centre == SKY + story HUD_L, HUD_W wide x 0.7 HUD_W tall, facing +z toward the pilot: portal 2 in face);
 *  jetRoll(id,t) = the jet's own bank (radians, about z: small; the cameras roll for the big turn) */
export const JET_AT: V3 = SKY;
export const SEAT_AT: V3 = at(SKY, ...PILOT_L);
export const HUD_AT: V3 = at(SKY, ...HUD_L);
export const HUD_SIZE: [number, number] = [HUD_W, HUD_W * 0.7];
export const jetRoll = (id: number, t: number) => -0.12 * turnAt(id, t).bank;

const label = (key: string, text: string, bg: string, fg: string, w = 512, h = 160) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = fg; g.font = `bold ${Math.round(Math.min(h * 0.36, (w * 1.6) / Math.max(4, text.length)))}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h / 2 + 4);
});
const mat = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const box = (g: THREE.Object3D, c: string, cx: number, cy: number, cz: number, w: number, h: number, d: number) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(cx, cy, cz); m.castShadow = m.receiveShadow = true; g.add(m); return m;
};

export class Props {
  root = new THREE.Group();
  private room = new THREE.Group(); private sky = new THREE.Group(); private jet: JetProp;
  private screen = new Dyn(TVW, TVH); private tv: TvParts;
  constructor() {
    this.root.add(this.room, this.sky);
    this.tv = buildTv(this.room, TV_AT, TV_YAW, TV_SIZE, this.screen.tex, crtMask(), crtSheen(), CONSOLE_AT);
    // the generic cartoon jet + cockpit (props_jet.ts), fixed at the SKY origin flying -z
    this.jet = new JetProp(); this.jet.root.position.set(...JET_AT); this.sky.add(this.jet.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    this.room.visible = place === "room"; this.sky.visible = place === "sky";
    if (place === "room") {
      const m = tvMode(id, t), v = Math.floor(f / 4) % 3, dim = id === 6 ? 0.5 : 1, blink = Math.floor(f / 15) % 2;
      this.screen.set(`${m}|${m === "game" ? v : m === "pause" ? blink : 0}|${dim}`, (g) => (m === "dark" ? drawDark(g) : m === "pause" ? drawPause(g, blink, dim) : drawGame(g, v, 1)));
    }
    if (place === "sky") { this.jet.root.rotation.z = jetRoll(id, t); this.jet.update(id, t); }
  }
}
