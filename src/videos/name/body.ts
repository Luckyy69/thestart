// OWNER: agent b (interior / props). The GAG MACHINES of "Name Gone", pure functions of (id, t) keyed off story servingAt / doorAt / trayAt /
// spotAt / savedAt / nameBubbleAt. The spec (the lead's BUILD header, kept):
//   THE PARTY (YARD; shots 1, 3, 5; all loop-safe: still):
//     THE GRILL (GRILL_C, GRILL_R, GRILL_H; grillAt): a round black kettle grill on 3 short legs, the lid tilted open, round burger PATTIES +
//       round veg on the grate (NO sausages / hot dogs / corn cobs), a warm ember glow; fx draws its ROUND smoke puffs.
//     THE STRING-LIGHT BULBS (stringBulbsAt): round warm-white bulbs every ~0.35 m hanging on sets' YARD_WIRES (steady, no flicker).
//     THE PICNIC TABLE (PICNIC_C): a wooden table + benches, a red-white gingham cloth, paper cups, a round cake, a bowl of chips, plates.
//   THE REHEARSAL ROOM (HEAD; shots 2 + 4): THE DRESSING MIRROR (mirrorAt), THE "NOW SERVING" SIGN on its POLE (serveSignAt: rolling amber
//     blur -> DING flips 314 / 326 -> "YOU" pops ON 326), THE TICKET DISPENSER (ticketAt), THE EAR DOOR (earDoorAt: shudders on the bonk 197,
//     BURSTS open 541), THE MAIL SLOT (its flap kicks 204-212), THE "UNREAD" TRAY (trayFaceAt: the label, dust, a cobweb), THE FILING
//     CABINET (cabinetAt: the drawer opens 541-545, SLAMS 555-557, the "SAVED ✓" stamp ON 556), THE WORK LAMP (on / off; the pull chain
//     jerks ON 391) + THE SPOTLIGHT on its ceiling rail (lampsAt: the lens goes hot ON 392 with a recoil kick).
// Rules: nothing pops (scale / ease in); text spelled exactly ("NOW SERVING", "YOU", "UNREAD", "SAVED ✓" are the ONLY marks that read as
// text; the check is drawn, never a font glyph); nothing in the watermark corner; nothing over faces; hands meet things EXACTLY.
// BUILT (agent b): body_nm.ts (the machines), body_nmart.ts (canvases), body_nmkit.ts (helpers); props.ts / props_nm.ts (the dressing).
// CONTRACT NOTES for the lead (story.ts unchanged; every value below is read through these exports):
//   stringBulbsAt  = the bulb CENTRES resampled every 0.35 m along YARD_WIRES, 0.075 m under the wire (sets: keep YARD_WIRES static; a
//                    swaying wire would leave the bulbs behind).
//   mirrorAt.bulbs = 14 bulbs: 5 per side + 4 across the top, 0.07 m in front of the glass plane. The glass is PLAIN (cast draws the
//                    reflection: never mirror the cue-card words, blank them or draw them unflipped).
//   serveSignAt.window = the number window centre (SERVE_C + (0, -0.108, 0.056)); "YOU" fills ~0.67 x 0.26 m of it (>= 6 % in C2deli).
//   trayFaceAt.label = the "UNREAD" plate centre (0.62 x 0.23 m, ink caps ~0.15 m): it hangs UNDER the tray's front rim, and the whole
//                    tray is yawed 0.32 rad (18 deg) toward the room's front so the plate faces the C2mail camera; labelN = its normal.
//   cabinetAt.stamp = the stamp centre ON the top drawer front (0.5 x 0.2 m, 7 deg tilt) at drawer y + 0.045 (the pull is below it).
//   earDoorAt     = the leaf is a ROUND hatch of d EAR_DOOR_D - 0.04, hinged at its +z edge (the pivot is (EAR_DOOR_C x - 0.04, y, z + r)).
import * as THREE from "three";
import {
  SHOTS, YARD, HEAD, V3, Place, GRILL_C, GRILL_R, GRILL_H, PICNIC_C, MIRROR_C, MIRROR_W, MIRROR_H, SERVE_C, SERVE_W, SERVE_H, SERVE_POLE_L,
  TICKET_C, EAR_DOOR_C, EAR_DOOR_D, EAR_WIN_C, EAR_WIN_R, MAIL_SLOT_C, TRAY_C, TRAY_W, CABINET_L, CABINET_W, CABINET_D, CABINET_H, DRAWER_C,
  WORK_LAMP_C, SPOT_C, HD_X1, HD_CEIL, HD_BACK_Z, WK_DELI_L, FPS, servingAt, doorAt, trayAt, spotAt, savedAt, keys, wob,
} from "./story";
import { YARD_WIRES } from "./sets_yard";
import { Grill, Bulbs, Picnic, Mirror, ServeSign, Dispenser, EarDoor, MailSlot, Tray, Cabinet, WorkLamp, Spotlight, bulbPoints, mirrorBulbLocal, floorDot, TRAY_YAW } from "./body_nm";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- fixed layout (world metres) ----------------
const BULBS = bulbPoints(YARD_WIRES.map((W) => W.map((P) => at(YARD, P[0], P[1], P[2]))));
const DOOR_R = EAR_DOOR_D / 2 - 0.02;
const DOOR_PIVOT: V3 = at(HEAD, EAR_DOOR_C[0] - 0.04, EAR_DOOR_C[1], EAR_DOOR_C[2] + DOOR_R);
const SERVE_WIN_LOCAL: V3 = [0, -0.108, 0.056];
const TRAY_LABEL = new THREE.Vector3(-0.17 - 0.0225, 0.07 - 0.028 - 0.23 / 2, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), TRAY_YAW);
const STAMP_LOCAL: V3 = [-CABINET_D / 2 - 0.017, 0.045, 0];
const SPOT_RAIL: [number, number] = [HD_BACK_Z + 0.1, 0.45];

// ---------------- CONTRACTS (world metres) ----------------
/** THE GRILL (party): C (world: the grate centre: fx's smoke-puff origin), lid (world: the open lid's top, behind the bowl) */
export const grillAt = (_id: number, _t: number) => ({ C: at(YARD, GRILL_C[0], GRILL_H, GRILL_C[2]), lid: at(YARD, GRILL_C[0], GRILL_H + 0.3, GRILL_C[2] - GRILL_R - 0.25) });
/** THE STRING-LIGHT BULBS (party): every bulb centre (world), every ~0.35 m along sets' YARD_WIRES (lightfx glows them) */
export const stringBulbsAt = (): V3[] => BULBS.map((b) => b.bulb);
/** THE DRESSING MIRROR (head): glass (world: the glass centre), normal (unit, facing the room: +z), w / h (the glass size), bulbs (world: the
 *  14 frame bulbs: lightfx glows them). Cast draws the worker's REFLECTION card on the glass plane (never flipped words). */
export const mirrorAt = (_id: number, _t: number) => {
  const glass = at(HEAD, ...MIRROR_C);
  return { glass, normal: [0, 0, 1] as V3, w: MIRROR_W, h: MIRROR_H, bulbs: mirrorBulbLocal(MIRROR_W, MIRROR_H).map(([x, y]) => at(glass, x, y, 0.07)) };
};
/** THE "NOW SERVING" SIGN (head): C (world: the sign face centre), window (world: the number window centre), you / flip / roll (= servingAt) */
export const serveSignAt = (id: number, t: number) => ({ C: at(HEAD, ...SERVE_C), window: at(HEAD, SERVE_C[0] + SERVE_WIN_LOCAL[0], SERVE_C[1] + SERVE_WIN_LOCAL[1], SERVE_C[2] + SERVE_WIN_LOCAL[2]), ...servingAt(id, t) });
/** THE TICKET DISPENSER (head): C (world: the dispenser wheel centre), tab (world: the paper tab at its slot: the worker's ticket came from here) */
export const ticketAt = (_id: number, _t: number) => ({ C: at(HEAD, ...TICKET_C), tab: at(HEAD, TICKET_C[0] + 0.12, TICKET_C[1] - 0.05, TICKET_C[2] + 0.08) });
/** THE EAR DOOR (head): C (world: the door centre), porthole (world: the porthole glass centre: the bonk point is 0.1 m OUTSIDE it, +x),
 *  angle (rad: the leaf's swing open about its hinge (the front edge, +z side): 0 closed .. ~1.5 open; the bonk adds a small wobble), slot
 *  (world: the mail slot) */
export const earDoorAt = (id: number, t: number) => {
  const D = doorAt(id, t);
  return { C: at(HEAD, ...EAR_DOOR_C), porthole: at(HEAD, ...EAR_WIN_C), angle: 1.4 * D.open + 0.05 * D.bonk * Math.sin(t * FPS * 2.2), slot: at(HEAD, ...MAIL_SLOT_C) };
};
/** THE MAIL-SLOT FLAP (head, 0..1 open): kicked open as the bubble pushes through (204-212) */
export const slotFlapAt = (id: number, t: number) => {
  const f = t * FPS;
  return id === 2 ? Math.max(trayAt(id, t).flap, keys(f, [[203, 0], [206, 1], [210, 1], [214, 0]])[0] * (1 + 0.12 * Math.sin((f - 206) * 1.3) * wob(f, 206, 1, 4))) : 0;
};
/** THE "UNREAD" TRAY (head): rest (world: where the sealed bubble rests: = nameBubbleAt "hi" P in shot 2 after 212), label (world: the label
 *  plate centre), labelN (its unit normal), dust / web / puff / flap / empty (= trayAt) */
export const trayFaceAt = (id: number, t: number) => ({
  rest: at(HEAD, TRAY_C[0], TRAY_C[1] + 0.14, TRAY_C[2]), label: at(HEAD, TRAY_C[0] + TRAY_LABEL.x, TRAY_C[1] + TRAY_LABEL.y, TRAY_C[2] + TRAY_LABEL.z),
  labelN: [-Math.cos(TRAY_YAW), 0, Math.sin(TRAY_YAW)] as V3, ...trayAt(id, t),
});
/** THE FILING CABINET (head): drawer (world: the top drawer front centre, pulled out by open x 0.3 m toward -x), open (0..1 = savedAt.drawer),
 *  stamp (world: the "SAVED ✓" stamp centre on the drawer front), stampK (0..1.12 = savedAt.stamp) */
export const cabinetAt = (id: number, t: number) => {
  const S = savedAt(id, t);
  return { drawer: at(HEAD, DRAWER_C[0] - 0.3 * S.drawer, DRAWER_C[1], DRAWER_C[2]), open: S.drawer, stamp: at(HEAD, CABINET_L[0] + STAMP_LOCAL[0] - 0.3 * S.drawer, DRAWER_C[1] + STAMP_LOCAL[1], CABINET_L[2] + STAMP_LOCAL[2]), stampK: S.stamp };
};
/** THE LAMPS (head): work (world: the work-lamp bulb), workOn (= spotAt.work), spot (world: the spotlight body centre), spotOn (= spotAt.spot),
 *  aim (world: the spot's pool centre = spotAt.aim) */
export const lampsAt = (id: number, t: number) => { const S = spotAt(id, t); return { work: at(HEAD, ...WORK_LAMP_C), workOn: S.work, spot: at(HEAD, ...SPOT_C), spotOn: S.spot, aim: S.aim }; };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { yard: new THREE.Group(), head: new THREE.Group() };
  private serve: ServeSign; private door: EarDoor; private slot: MailSlot; private tray: Tray; private cabinet: Cabinet; private lamp: WorkLamp; private spot: Spotlight;
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    // ---- THE PARTY ----
    const y = this.groups.yard;
    y.add(new Grill(at(YARD, GRILL_C[0], 0, GRILL_C[2]), GRILL_R, GRILL_H).root);
    y.add(new Bulbs(BULBS).root);
    y.add(new Picnic(at(YARD, ...PICNIC_C)).root);
    // ---- THE REHEARSAL ROOM ----
    const h = this.groups.head;
    h.add(new Mirror(at(HEAD, ...MIRROR_C), MIRROR_W, MIRROR_H).root);
    this.serve = new ServeSign(at(HEAD, ...SERVE_C), at(HEAD, ...SERVE_POLE_L), SERVE_W, SERVE_H); h.add(this.serve.root);
    h.add(new Dispenser(at(HEAD, ...TICKET_C), ticketAt(2, 0).tab).root);
    h.add(floorDot(HEAD[0] + WK_DELI_L[0], WK_DELI_L[2], 0.62));
    this.door = new EarDoor(DOOR_PIVOT, DOOR_R * 2, EAR_WIN_C[1] - EAR_DOOR_C[1], EAR_WIN_R); h.add(this.door.root);
    this.slot = new MailSlot(at(HEAD, ...MAIL_SLOT_C)); h.add(this.slot.root);
    this.tray = new Tray(at(HEAD, ...TRAY_C), TRAY_W, HEAD[0] + HD_X1); h.add(this.tray.root);
    this.cabinet = new Cabinet(at(HEAD, ...CABINET_L), CABINET_W, CABINET_D, CABINET_H, DRAWER_C[1]); h.add(this.cabinet.root);
    this.lamp = new WorkLamp(at(HEAD, ...WORK_LAMP_C), HD_CEIL); h.add(this.lamp.root);
    this.spot = new Spotlight(at(HEAD, ...SPOT_C), HD_CEIL, SPOT_RAIL); h.add(this.spot.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place !== "head") return;
    // the "NOW SERVING" sign: a slow roll, a fast roll after the DING 314, "YOU" ON 326
    const S = serveSignAt(id, t), rollPhase = 0.012 * Math.min(f, 314) + 0.07 * Math.max(0, Math.min(f, 326) - 314);
    // (cam pass) lit while C2deli holds (flickers ON 299-303 as the camera lands; OFF 364-367 as it leaves): no cut words in the glides
    const lit = f < 299 ? 0 : f < 303 ? ((f - 299) / 4) * (Math.floor(f) % 2 === 0 ? 0.45 : 1) : 1;
    const on = id === 2 ? Math.min(lit, 1 - keys(f, [[364, 0], [367, 1]])[0]) : 0;
    this.serve.update(f, S.flip, S.you, rollPhase, Math.max(0, Math.min(1, on)));
    this.door.angle = earDoorAt(id, t).angle;
    this.slot.open = slotFlapAt(id, t);
    // (QA B2) the "UNREAD" text only once the camera has LANDED (off through the 214-234 RIDE + the 364-386 glide: no cut "UNREA")
    const la = id === 2 ? Math.max(1 - keys(f, [[213, 0], [216, 1]])[0], keys(f, [[384, 0], [390, 1]])[0]) : 1;
    const T = trayAt(id, t); this.tray.update(T.dust, T.web, la);
    const C = savedAt(id, t); this.cabinet.update(0.3 * C.drawer, C.stamp, id === 4 ? wob(f, 556, 1, 5) : 0, f);
    const L = spotAt(id, t);
    this.lamp.update(L.work, id === 2 ? wob(f, 391, 1, 4) : 0);
    this.spot.update(L.aim, L.spot, id === 2 ? wob(f, 392, 1, 5) : 0);
  }
}
