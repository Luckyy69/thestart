// OWNER: agent b (interior / props). The GAG MACHINES of BRAIN HQ (shots 3 + 7, local to HQ), pure functions of (id, t) keyed off story
// mapAt / trustAt. The builders live in body_tn.ts (THE FINGER MAP, the PINS, NEVER + the dashed double arrow, the MARBLE, THE REPORT,
// THE TRUTH NOTE); the lettering in props_hand.ts. What is where:
//   THE FINGER MAP (map 3 + 7; story MAP_L, MAP_W x MAP_H, mapPt, PIN_A_UV / PIN_B_UV): a glowing wall map ON sets' navy panel (2 cm in
//     front of it, at MAP_L): the BACK of a RIGHT HAND, fingers UP, thumb on the screen-LEFT (BEAN's insert view), cyan lines on navy, a
//     faint grid, contours, knuckle "mountains", dotted trails, nails, a compass rose (NO words), the INDEX + MIDDLE brighter. POWERS ON
//     437-447 from the wrist up behind a scan line (only grows); tap ripples on the index (461) + middle (470) at mapBoardAt().tapI / tapM.
//     THE PINS sit EXACTLY at mapPt(PIN_A_UV / PIN_B_UV): the index's straight THUMB-SIDE edge and the middle's straight RING-SIDE edge just
//     below their fingertips (the hand drawing is laid out so those edges pass through the pins); each edge glows hot yellow as its pin
//     lands. "NEVER" (cap 0.15 m) on the apex of a dashed double arrow pin A <-> pin B arcing over both fingertips (the word sits on the
//     line like a dimension label, its top just over the map's top frame edge). THE MARBLE rolls A -> B, stops short (0.62), rolls back.
//     THE SIGNAL (596): both pin heads flash + one warm ring each, identical and simultaneous.
//   THE REPORT (3 + 7): a clipboard on the slanted stamp desk (REPORT_TILT 48 deg, centred on REPORT_L): BEAN's face sketch with ONE nose;
//     the SECOND NOSE drawn stroke by stroke on his cheek (641-652: reportAt().pen = the marker tip); the red "2 NOSES!" stamp imprint
//     centred on reportAt().P (the stamp face lands there), appearing as the stamp hits (654-656), held.
//   THE TRUTH NOTE (7): a cream memo, "TRUTH" in blue marker; out of the TUBE (928-936, scaling up), caught beside the reader's head on
//     the screen-right (936-942: noteAt().P = his hand), crumpled in place (943-951: a real paper relief, TRUTH still readable), dropped
//     onto the report (951-955), then the "MAP" stamp imprint is pressed INTO the creased paper (974+, the stamp face ON noteAt().P).
// Rules: nothing pops (scale / draw in); only-grow things only grow; text spelled exactly; nothing in the watermark corner; no fx over faces.
import * as THREE from "three";
import { SHOTS, HQ, V3, Place, mapAt, trustAt, mapPt, PIN_A_UV, PIN_B_UV, MAP_L, MAP_W, MAP_H, REPORT_L, REPORT_W, REPORT_H, TUBE_L, camAt } from "./story";
import { handAt } from "./cast";
import { FingerMap, MapPin, NeverWord, Marble, Report, TruthNote, REPORT_TILT, PIN_A_XY, PIN_B_XY, TAP_I_XY, TAP_M_XY, PAT_XY, MARBLE, penSheet, STAMP2 } from "./body_tn";

export { REPORT_TILT };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const MC = (): V3 => at(HQ, ...MAP_L);
const onMap = (xy: [number, number], dz: number): V3 => at(MC(), xy[0], xy[1], dz);
/** the slanted desk's frame: sheet right, sheet up (toward its far top edge), sheet normal (out of the paper) */
export const DESK_AXES = { right: [1, 0, 0] as V3, up: [0, Math.sin(REPORT_TILT), -Math.cos(REPORT_TILT)] as V3, n: [0, Math.cos(REPORT_TILT), Math.sin(REPORT_TILT)] as V3 };
export const onSheet = (lx: number, ly: number, lz: number): V3 => {
  const P = at(HQ, ...REPORT_L), { up, n } = DESK_AXES;
  return [P[0] + lx, P[1] + up[1] * ly + n[1] * lz, P[2] + up[2] * ly + n[2] * lz];
};
const marbleXY = (u: number): [number, number] => [PIN_A_XY[0] + (PIN_B_XY[0] - PIN_A_XY[0]) * u, PIN_A_XY[1] + (PIN_B_XY[1] - PIN_A_XY[1]) * u + MARBLE.dy];
// ---------------- CONTRACTS (world metres) ----------------
/** THE FINGER MAP (3, 7): C its centre, w / h, on (0..1 powered), the pins (P = the pin HEAD centre, k = pop scale), never (0..1.1), the
 *  marble (P, on), signal (envelope: both pins flash), + tapI / tapM (the stick's tap points on the index / middle, k = the tap envelope)
 *  and pat (shot 7: where the reader pats the map, the palm; k = the pat envelopes) */
export const mapBoardAt = (id: number, t: number) => {
  const M = mapAt(id, t), A = at(HQ, ...mapPt(PIN_A_UV, 0.05)), B = at(HQ, ...mapPt(PIN_B_UV, 0.05));
  const pat = id === 7 ? trustAt(id, t).pat : 0;
  return {
    C: MC(), w: MAP_W, h: MAP_H, on: M.mapOn, pinA: { P: A, k: M.pinA }, pinB: { P: B, k: M.pinB }, never: M.never,
    marble: { P: onMap(marbleXY(M.marble), MARBLE.z), on: M.marbleOn }, signal: M.signal,
    tapI: { P: onMap(TAP_I_XY, 0.01), k: M.tapI }, tapM: { P: onMap(TAP_M_XY, 0.01), k: M.tapM }, pat: { P: onMap(PAT_XY, 0.01), k: pat },
    show: id === 3 || id === 7,
  };
};
/** THE REPORT sheet on the desk (3, 7): P its centre (world; = the "2 NOSES!" stamp's landing point), w / h, draw (0..1 the second nose),
 *  pen (world: the marker tip ON the stroke end while drawing 641-652), stamp (0..1.1 "2 NOSES!"), hit (envelope 655), on; + tilt (rad,
 *  the desk slope) and n (the sheet normal: the stamp comes down along -n) */
export const reportAt = (id: number, t: number) => {
  const M = mapAt(id, t), P = at(HQ, ...REPORT_L), s = penSheet(M.draw);
  return { P, w: REPORT_W, h: REPORT_H, draw: M.draw, pen: onSheet(s[0] - REPORT_W / 2, REPORT_H / 2 - s[1], 0.004), stamp: M.stamp, hit: M.stampHit, on: id === 3 || id === 7, tilt: REPORT_TILT, n: DESK_AXES.n };
};
/** the note's way points (HQ-local): out of the tube mouth -> hovering -> caught beside the reader's head (screen-right of it) -> the sheet */
const NOTE_OUT: V3 = [1.38, 1.7, -0.85], NOTE_HOLD: V3 = [1.32, 1.2, -0.78];
const CAM7 = camAt(7, 940).pos;
/** THE TRUTH NOTE (7): P (world: the note's centre: tube mouth -> the reader's hand (936-951) -> on the report sheet), crumple (0..1), stamp
 *  (0..1.1 "MAP"), hit, on; + s (its scale while popping out), drop (0..1), q (its orientation: facing the camera in the air, lying on the
 *  desk slope once dropped) */
export const noteAt = (id: number, t: number) => {
  const Tr = trustAt(id, t), f = t * 30;
  const tube = at(HQ, ...TUBE_L), out = at(HQ, ...NOTE_OUT), hold = at(HQ, ...NOTE_HOLD), desk = noteRest();
  // (cam pass) while he holds it (936-951) the note rides IN the reader's right hand (cast handAt(7, t, "R")), 5 cm toward the camera
  const inHand = (tt: number): V3 => { const h = handAt(7, tt, "R"), dx = CAM7[0] - h[0], dy = CAM7[1] - h[1], dz = CAM7[2] - h[2], n = Math.hypot(dx, dy, dz) || 1; return [h[0] + (0.05 * dx) / n, h[1] + (0.05 * dy) / n + 0.02, h[2] + (0.05 * dz) / n]; };
  void hold;
  let P: V3;
  if (id !== 7) P = tube;
  else if (Tr.drop > 0) { P = lerp3(inHand(951 / 30), desk, sm(Tr.drop)); P = [P[0], P[1] + 0.07 * Math.sin(Math.PI * Tr.drop), P[2]]; }
  else if (Tr.grab > 0) P = lerp3(out, inHand(t), sm(Tr.grab));
  else P = lerp3(tube, out, sm(Math.min(1, Tr.note)));
  // the crumple squeeze: a little shake in the fist (943-951)
  if (Tr.crumple > 0 && Tr.crumple < 1) P = [P[0] + 0.006 * Math.sin(f * 2.3), P[1] + 0.006 * Math.sin(f * 3.1), P[2]];
  // orientation: face the (still) camera in the air (+ a little flutter); slerp onto the desk slope as it drops
  const dx = CAM7[0] - P[0], dy = CAM7[1] - P[1], dz = CAM7[2] - P[2];
  const air = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(dx, dz), ((4 * Math.PI) / 180) * Math.sin(f * 0.35) * (1 - Tr.grab * 0.6), "YXZ"));
  const deskQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-(Math.PI / 2 - REPORT_TILT), 0, (-7 * Math.PI) / 180, "XYZ"));
  const q = air.clone().slerp(deskQ, sm(Tr.drop));
  return { P, crumple: Tr.crumple, stamp: Tr.stamp, hit: Tr.stampHit, on: id === 7 && Tr.note > 0.001, s: Math.max(0.001, Math.min(1.1, Tr.note)), drop: Tr.drop, q };
};
/** (QA-B fix 12) where the "2 NOSES!" stamp face lands (world): the imprint's centre on the sheet's lower half */
export const stamp2At = (): V3 => onSheet(STAMP2.ox, STAMP2.oy, 0.004);
/** where the TRUTH note comes to rest on the report (world; non-recursive: cast's drop + MAP-stamp target) */
export const noteRest = (): V3 => onSheet(-0.015, -0.01, 0.02);
/** the pneumatic tube's mouth (world) */
export const tubeAt = (): V3 => at(HQ, ...TUBE_L);

export class Body {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { hq: new THREE.Group() };
  private map: FingerMap; private pinA: MapPin; private pinB: MapPin; private never: NeverWord; private marble: Marble; private report: Report; private note: TruthNote;
  constructor() {
    const g = this.groups.hq!;
    this.root.add(g);
    const mg = new THREE.Group(); mg.position.set(...MC()); g.add(mg);
    this.map = new FingerMap(mg);
    this.pinA = new MapPin(mg, [PIN_A_XY[0], PIN_A_XY[1] - 0.02, 0]);
    this.pinB = new MapPin(mg, [PIN_B_XY[0], PIN_B_XY[1] - 0.02, 0]);
    this.never = new NeverWord(mg);
    this.marble = new Marble(mg);
    const rg = new THREE.Group(); rg.position.set(...at(HQ, ...REPORT_L)); g.add(rg);
    this.report = new Report(rg);
    this.note = new TruthNote(g);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, gg] of Object.entries(this.groups)) gg!.visible = k === place;
    if (place !== "hq") return;
    const M = mapAt(id, t), Mb = mapBoardAt(id, t), Rp = reportAt(id, t), N = noteAt(id, t);
    this.map.update({ on: Mb.on, pinA: Mb.pinA.k, pinB: Mb.pinB.k, sig: Mb.signal, f, id });
    this.pinA.set(Mb.pinA.k, Mb.signal); this.pinB.set(Mb.pinB.k, Mb.signal);
    this.never.set(Mb.never);
    const m = marbleXY(M.marble); this.marble.set(m[0], m[1], Mb.marble.on);
    this.report.set(Rp.draw, Rp.stamp >= 1 ? 1 : 0);
    this.note.grp.visible = N.on;
    if (N.on) {
      this.note.grp.position.set(...N.P); this.note.grp.quaternion.copy(N.q); this.note.grp.scale.setScalar(N.s);
      this.note.set(N.crumple, N.stamp >= 1 ? 1 : 0, N.stamp >= 1 ? 1 : 0);
    }
  }
}
