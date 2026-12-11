// OWNER: agent b (interior / props). The GAG MACHINES of "Home Smell", pure functions of (id, t) keyed off story turnAt / hqAt. BUILT (builders: body_smdoor.ts THE FRONT DOOR + the chime,
// body_smhq.ts the nostril sky, desk, mic, bell + sock, MUTE button; art: body_smart.ts; helpers: body_smgeo.ts). The spec:
//   THE FRONT DOOR (shot 3, HOME; DOOR_Z, DOOR_W, DOOR_H, DOOR_HINGE, DOOR_HANDLE, DOOR_SWING, turnAt): a chunky cartoon front door (teal,
//     raised panels, a brass handle + letterbox (no words), a FROSTED GLASS PANE at the top that glows warm from the sun outside before the
//     turn, the friend's soft silhouette behind it 460-479) filling the opening in the left wall, hinged on its FRONT edge (DOOR_HINGE); the
//     handle turns down with turnAt.handle (474-478); on "Now" 479 it SWINGS INTO THE ROOM to screen-left (doorAt.ang = turnAt.open *
//     DOOR_SWING deg, a small overshoot at 489) = THE TURN's visible cause (lightfx's flood follows doorAt.ang). BEAN's hand is ON doorAt.handle
//     (world, follows the swing) until turnAt.release (483-487): cast reads it. A doorbell button beside the frame (no words); the bell's
//     ring (turnAt.bell 463, 471) = fx vibration lines at doorAt.bellC.
//   THE NOSTRIL WINDOW SKIES (shot 2, NOSE; NOSTRIL_C, NOSTRIL_W, NOSTRIL_H, hqAt.day): each nostril window shows a soft painted SKY (day
//     SM_PAL.daySky -> dusk duskSky -> night nightSky with a few stars, smoothly, by hqWindowAt.day) with a drawn SUN that arcs down + a MOON
//     that arcs up through the days (318-392: three quick days); NEVER a flicker (smooth colour ramps only). The left window is where the
//     wisp floats in (fx flies it; keep the pane NOINK-soft so the wisp reads in front of it).
//   THE NEWS DESK + THE MIC + THE SMELL BELL + THE MUTE BUTTON (shot 2; DESK_*, MIC_L, MIC_HEAD_DY, BELL_*, MUTE_*): a chunky curved PURPLE
//     news desk (a darker top, a little pink "nose" emblem on its front: a drawn shape, NO letters), a retro chrome MIC on a short stand in
//     front of the reporter's mouth (no hand needed), THE SMELL BELL: a big brass alarm bell on a little stand (it SHAKES + rings with
//     hqAt.ding: bellAt.ring; on "mutes" 419 a big striped SOCK drops from above and covers it (hqAt.muffle: bellAt.muffled 0..1, it hangs
//     there, still); THE MUTE BUTTON: a big red DOME cap on a yellow box, the front plate reading EXACTLY "MUTE" (dark ink capitals on cream,
//     MUTE_TEXT_H tall: >= 6 % of the frame height in C2mute, never blocked by the reporter's arm), the cap SQUASHES on the slam (419:
//     muteAt.press) and lights up red after it (muteAt.lit); muteAt.C = the cap top = the reporter's PALM target (cast). A coffee mug + papers
//     on the desk (props').
// Rules: nothing pops (scale / ease in); text spelled exactly ("MUTE" is the only word you draw); nothing in the watermark corner; nothing
// over faces; hands meet things EXACTLY (shared contract points: doorAt.handle, muteAt.C).
import * as THREE from "three";
import {
  SHOTS, HOME, NOSE, V3, Place, FPS, ROOM_X0, DOOR_Z, DOOR_W, DOOR_H, DOOR_HANDLE, DOOR_HINGE, DOOR_SWING, NOSTRIL_C, NOSTRIL_W, NOSTRIL_H,
  MIC_L, MIC_HEAD_DY, BELL_L, BELL_DY, BELL_R, MUTE_L, MUTE_W, MUTE_CAP_DY, MUTE_TEXT_H, DINGS, turnAt, hqAt,
} from "./story";
import { FrontDoor, Chime, LEVER } from "./body_smdoor";
import { NostrilSky, NewsDesk, Mic, SmellBell, MuteButton } from "./body_smhq";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the doorbell CHIME box on the room wall (local to HOME): on the HINGE side of the door, high (clear of BEAN's head at BEAN_DOOR_L;
 *  hidden behind the open leaf after the turn: it only rings before it) */
export const CHIME_L: V3 = [ROOM_X0, 1.72, DOOR_Z + DOOR_W / 2 + 0.26];
/** THE FRONT DOOR (3; closed in 1 + 5, OPEN (open 1) in 4: the meme stands in its sun flood = lightfx's id 4 open/clear 1): open (0..1.05), ang (rad: the leaf's swing into the room), hinge (world), handle (world: the
 *  GRIP point on the brass LEVER = BEAN's hand target until turnAt.release; it follows the lever turning down 474-478 (~3 cm) and the
 *  swing), C (world: the opening's centre on the floor), w, h, bellC (world: the doorbell chime box's centre, for fx's ring lines) */
export const doorAt = (id: number, t: number) => {
  const T3 = turnAt(id, t), o = id === 4 ? 1 : T3.open, ang = (o * DOOR_SWING * Math.PI) / 180, f = t * FPS;
  const lv = LEVER.drop * T3.handle * (1 - sm01((f - 484) / 6));               // the lever angle (as body draws it)
  // the grip in door-local coords (hinge origin, leaf along -z, room face +x): the rose + the lever turned down by lv
  const hx = LEVER.x, hy = DOOR_HANDLE[1] - LEVER.len * Math.sin(lv), hz = LEVER.rz + LEVER.len * Math.cos(lv);
  const c = Math.cos(ang), s = Math.sin(ang);
  // rotating the leaf INTO the room (+x) about the hinge's vertical axis: (x, z) -> (x c - z s, x s + z c)
  const handle = at(HOME, DOOR_HINGE[0] + hx * c - hz * s, hy, DOOR_HINGE[2] + hx * s + hz * c);
  return { open: o, ang, hinge: at(HOME, ...DOOR_HINGE), handle, C: at(HOME, ROOM_X0, 0, DOOR_Z), w: DOOR_W, h: DOOR_H, bellC: at(HOME, CHIME_L[0] + 0.05, CHIME_L[1], CHIME_L[2]) };
};
const sm01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** THE NOSTRIL WINDOW SKIES (2): day (0 = full day .. 1 = deep night: = hqAt.day), sunArc / moonArc (0..1 positions along their arcs) */
export const hqWindowAt = (id: number, t: number) => {
  const d = hqAt(id, t).day;
  return { day: d, sunArc: 1 - d, moonArc: d, C: NOSTRIL_C.map((c) => at(NOSE, ...c)) as V3[], w: NOSTRIL_W, h: NOSTRIL_H };
};
/** THE MUTE BUTTON (2): C (world: the cap top = the reporter's PALM target; it sinks with the squash), press (0..1 the cap squashed),
 *  lit (0..1 the cap glows red after the slam), plate (world: the "MUTE" plate centre, for guards) */
export const muteAt = (id: number, t: number) => {
  const H = hqAt(id, t), f = t * FPS, press = Math.min(1, H.slam * 2);
  return { C: at(NOSE, MUTE_L[0], MUTE_L[1] + MUTE_CAP_DY - 0.024 * press, MUTE_L[2]), press, lit: id === 2 && f >= 419 ? Math.min(1, (f - 419) / 3) : 0,
    plate: at(NOSE, MUTE_L[0], MUTE_L[1] + MUTE_TEXT_H / 2 + 0.004, MUTE_L[2] + 0.125) };
};
/** THE SMELL BELL (2): C (world: the dome centre), ring (0..1 the shake + ring = hqAt.ding, 0 once muffled), muffled (0..1 the sock over
 *  it = hqAt.muffle), r */
export const bellAt = (id: number, t: number) => {
  const H = hqAt(id, t);
  return { C: at(NOSE, BELL_L[0], BELL_L[1] + BELL_DY, BELL_L[2]), ring: H.ding * (1 - H.muffle), muffled: H.muffle, r: BELL_R };
};
/** THE MIC (2): head (world: the capsule centre, in front of the reporter's mouth) */
export const micAt = (_id: number, _t: number) => ({ head: at(NOSE, MIC_L[0], MIC_L[1] + MIC_HEAD_DY, MIC_L[2]) });

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), nose: new THREE.Group() };
  private door = new FrontDoor(); private chime = new Chime();
  private sky = new NostrilSky(); private bell = new SmellBell(); private mute = new MuteButton();
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    const h = this.groups.home, n = this.groups.nose;
    h.position.set(...HOME); n.position.set(...NOSE);
    this.door.root.position.set(...DOOR_HINGE); h.add(this.door.root);
    this.chime.root.position.set(...CHIME_L); h.add(this.chime.root);
    n.add(this.sky.root, new NewsDesk().root, new Mic().root, this.bell.root, this.mute.root);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") {
      const T3 = turnAt(id, t);
      this.door.update(id, f, doorAt(id, t).ang, T3.handle);
      this.chime.update(T3.bell, f);
    } else {
      const M = muteAt(id, t), Bl = bellAt(id, t);
      this.sky.update(f);
      this.bell.update(f, Bl.ring, DINGS.map((d) => d[0]), id === 2 && f >= 419 ? f - 419 : -1);
      this.mute.update(M.press, M.lit);
    }
  }
}
void MUTE_W;
