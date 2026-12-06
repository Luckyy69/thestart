// OWNER: agent a (sets + looks). The BED (shots 1-7, 10), LAB (8, 9) and GYM (11) visible-light layers (see lightfx.ts). All NOINK,
// additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe); faces + text guarded (a head guard
// + a keep-out cylinder round EVERY character in a beam, following the lying / standing-on-the-bed bodies: butterfly QA B#1, nostril
// QA-B A3); backgrounds stay SHARP (soft glows + capped haze, never a fog over detail).
//   BED: night: THE MOONLIGHT through the window (a cool window-shaped shaft down onto the bed + the floor, slow motes in it), the warm
//     halo round props' bedside LAMP (+ a warm wash on the wall behind it). dawn: ONE thin warm SLIVER through the curtain GAP (its width
//     = the gap between props' curtain edges) + dust in it; shot 3: BEAN's FLASHLIGHT cone under the bed (bedAt.peek 190-212, sweeping
//     with bedAt.sweep; it starts at cast's handAt and never crosses his face). THE TURN: the same sun shaft WIDENS WITH THE CURTAINS
//     (curtainEdge: the cause in the same frame; never a pop) into fat golden window shafts down across the bed + the floor toward the
//     camera, bright motes, a warm window bloom BEHIND BEAN (at the window plane: his card occludes it, so his face never reads backlit
//     or washed); THE PEAK: the same shafts steady + hotter, guarded wide round the big meme head.
//   LAB: THE MORNING SUN POURING DOWN THE WINDPIPE: a golden column inside the pipe (soft: the trios rising in it stay readable), a
//     golden shaft out of its door across the floor toward the camera + a warm floor pool, warm motes rising in the pipe, the brass
//     sconces' + the flask shelves' glows; the CAMPFIRE's flicker glow on frame PAIRS (labAt.fire / flame 582-622); the POOF's soft
//     glow (640-650).
//   GYM: THE LOW SUN through the four tall LEFT windows: long golden window shafts slanting across the hall to screen-right (guarded
//     round BEAN), dust motes, a warm low bloom behind him at the left.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, WallWash, Pool, GlowItem } from "./lightfx_kit";
import { BED, LAB, GYM, V3, bedAt, labAt, inSleep, BED_C, BED_Y, PIPE_L, PIPE_R, LAB_H, FIRE_L, BLOB_L, TABLE_Y, GYMSIGN_L } from "./story";
import { headAt, beanAt, handAt, workerAt, blobAt } from "./cast";
import { curtainEdge, LAMP_AT, lampOn } from "./props";
import { CO2SIGN_AT, EXIT_AT } from "./body";
import { BED_WIN, BED_WIN_HW, BED_WIN_HH } from "./sets_bed";
import { LAB_SCONCES, LAB_SHELVES } from "./sets_lab";
import { GYM_WINS } from "./sets_gym";
import { BEDD, LABD, GYMD } from "./sets_layout";

const W = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
type G4 = [number, number, number, number];
/** a head guard [x, y, z, r] + a keep-out cylinder [x, z, r, top] for a character (soles + head, world) */
const guardOf = (head: V3, r = 0.32): G4 => [head[0], head[1], head[2], r];
const cylOf = (sole: V3, head: V3, r = 0.36): G4 => [sole[0], sole[2], r, head[1] + 0.32];
const X3 = new THREE.Vector3(1, 0, 0), Y3 = new THREE.Vector3(0, 1, 0), Z3 = new THREE.Vector3(0, 0, 1);

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ THE BEDROOM
export class BedFx extends PlaceFx {
  private moon = new Shaft(this.root, 20); private sun = new Shaft(this.root, 22); private torch = new Shaft(this.root, 16);
  private mMotes: Motes; private sMotes: Motes; private glows: Glows; private wash: WallWash; private pool = new Pool(this.root); private tpool = new Pool(this.root);
  constructor() {
    super();
    const b = BED, D = BEDD;
    this.mMotes = new Motes(this.root, this.moon, 110, 6601, 0.9);
    this.sMotes = new Motes(this.root, this.sun, 170, 6602, 1.0);
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[b[0] - D.halfW, b[1], b[2] + D.backZ], [b[0] + D.halfW, b[1] + D.h, b[2] + 3.4], [b[0], b[1], b[2]]];
    this.moon.room(...room); this.moon.shape([0.5, 1.0], 0.04, 0.12, 0.5);
    this.sun.room(...room); this.sun.shape([0.6, 1.0], 0.03, 0.26, 0.45);
    this.torch.room(...room); this.torch.shape([0.7, 1.0], 0.02, 0.4, 0.25);
    // glows: 0 the lamp's wide warm halo, 1 its hot core (props' shade), 2 the window's warm morning bloom (at the window plane, BEHIND
    // whoever stands in front of it), 3 the flashlight's lens, 4 the moon's soft bloom in the window
    const lamp = new THREE.Vector3(...LAMP_AT);
    this.glows = new Glows(this.root, [
      { p: lamp.clone().add(new THREE.Vector3(0, 0.02, -0.02)), s: 1.9, bias: -0.15 }, { p: lamp.clone(), s: 0.55, bias: 0.05 },
      { p: W(b, BED_WIN[0], BED_WIN[1] - 0.05, BED_WIN[2] - 0.2), s: 2.6, bias: -0.1 }, { p: W(b, 0, 0, 0), s: 0.16, bias: 0.04 },
      { p: W(b, BED_WIN[0], BED_WIN[1] + 0.1, BED_WIN[2] - 0.3), s: 1.6, bias: -0.1 },
    ], 0.5);
    this.wash = new WallWash(this.root, W(b, lamp.x - b[0], lamp.y - b[1] + 0.1, D.backZ), X3, Y3, 1.4, 1.2, 0.6, 0.012);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const b = BED, head = headAt(id, t, "bean"), sole = beanAt(id, t), lie = inSleep(id), meme = id === 10;
    const d = sun.clone().negate().normalize();
    const guard: G4[] = [guardOf(head, meme ? 0.36 : lie ? 0.3 : 0.22)];
    const cyl: G4[] = [lie ? [(sole[0] + head[0]) / 2, (sole[2] + head[2]) / 2, 0.55, head[1] + 0.25] : cylOf(sole, head, meme || id === 3 ? 0.5 : 0.38)];
    // ---- THE MOON (night): through the whole window
    this.moon.windows(W(b, BED_WIN[0], BED_WIN[1], BED_WIN[2] - 0.06), X3, Y3, BED_WIN_HW * 2, BED_WIN_HH * 2, 1, BED_WIN_HW * 2.15, d, 4.4, 0.5);
    this.moon.guard(guard); this.moon.cyl(cyl); this.moon.front(3.0);
    this.moon.look(C(0.55, 0.72, 1.0), 0.45 * K.moon, t);
    this.mMotes.follow(this.moon); this.mMotes.look(C(0.75, 0.85, 1.0), 0.8 * K.moon * Math.max(K.motes, 0.3), t);
    // ---- THE SUN through the curtain GAP: a sliver at dawn, the full window once flung open (width = the gap: the cause in frame)
    const eL = curtainEdge(id, t, -1), eR = curtainEdge(id, t, 1);
    const gx0 = Math.max(eL[0] - b[0], BED_WIN[0] - BED_WIN_HW), gx1 = Math.min(eR[0] - b[0], BED_WIN[0] + BED_WIN_HW), gw = Math.max(0.035, gx1 - gx0);
    const open = Math.min(1, gw / (BED_WIN_HW * 2)), sunK = Math.max(K.sun, K.sliver);
    this.sun.windows(W(b, (gx0 + gx1) / 2, BED_WIN[1], BED_WIN[2] - 0.06), X3, Y3, gw, BED_WIN_HH * 2, 1, gw * 1.08 + 0.02, d, 4.8, 0.45 + 0.1 * open);
    this.sun.shape([0.6, 1.0], 0.03, id === 7 ? 0.42 : 0.26, 0.45);
    this.sun.guard(guard); this.sun.cyl(cyl); this.sun.front(id === 7 ? 1.1 : 3.0);   // (QA fix B10) the turn's shafts reach the lens past him
    // the sliver is thin but HOT (dawn); the open window is wide + softer per pixel (it already floods the room)
    // (QA fix B9) shot 3: the dawn sliver BRIGHTENS through the shot (the sun coming up behind the curtains); (QA fix B10) shot 7: the
    // sliver is faint until the fling, the shafts grow WITH the opening (curtainOpen) and are the brightest thing in the frame by 486
    const dawnUp = id === 3 ? 0.75 + 0.75 * Math.min(1, Math.max(0, (f - 119) / 90)) : id === 7 ? 0.22 : 1;
    const sk = K.sliver * 1.3 * dawnUp * (1 - open) + K.sun * (meme ? 0.7 : 1.7) * (meme ? 0.35 + 0.65 * open : open * open);   // (QA-B B13) less haze on the meme
    this.sun.look(meme ? C(1.0, 0.62, 0.3) : C(1.0, 0.7, 0.36), sk, t);
    this.sMotes.follow(this.sun); this.sMotes.look(C(1.0, 0.86, 0.6), 1.1 * sunK * (0.3 + 0.7 * open), t);
    // a soft warm spill where the sun lands on the floor in front of the bed (it grows with the opening)
    const land = W(b, (gx0 + gx1) / 2 + d.x * 1.6, 0.004, BED_WIN[2] + 1.55);
    this.pool.set(land, 0.35 + 0.6 * open, 0.55 + 0.4 * open, C(1.0, 0.66, 0.32), (id === 7 ? 0.5 : 0.22) * K.sun * open);
    // ---- BEAN's FLASHLIGHT (shot 3, peek 190-212): a warm cone from his lens under the bed, sweeping; never up across his face
    const B3 = bedAt(id, t), peek = id === 3 ? B3.peek : 0;
    if (peek > 0.003) {
      // (QA fix A5) a BRIGHT cone out sideways (screen-right) + down into the dark gap under the bed, sweeping, and a warm SPOT where it
      // lands under the bed (the dust bunnies + the lost sock sit in it: fx)
      const h = handAt(id, t, "bean"), tgt = W(b, 0.15 + 0.25 * B3.sweep, 0.06, BED_C[2] + 0.22);
      const hv = new THREE.Vector3(...h), dir = tgt.clone().sub(hv).normalize();
      this.torch.cone(hv, dir, hv.distanceTo(tgt) + 0.3, 0.035, 0.3, 0.5);
      this.torch.guard([guardOf(head, 0.11)]); this.torch.cyl([]); this.torch.front(0);
      this.torch.look(C(1.0, 0.88, 0.6), 4.5 * peek, t);
      this.glows.pos(3, hv, 0.2);
      this.tpool.set(new THREE.Vector3(tgt.x, b[1] + 0.005, tgt.z), 0.34, 0.26, C(1.0, 0.85, 0.55), 0.85 * peek);
    } else { this.torch.look(C(0, 0, 0), 0, t); this.tpool.set(W(b, 0, 0.005, 0), 0.1, 0.1, C(0, 0, 0), 0); }
    // ---- glows
    const lk = K.lamp * lampOn(id, t), g = this.glows;
    g.col(0, C(1.0, 0.68, 0.36), 0.3 * lk); g.col(1, C(1.0, 0.8, 0.5), 0.38 * lk);
    // glow 2: the warm window bloom once open; at dawn (3) it sits ON the curtain gap (the bright sky sliver: the light's cause)
    if (id === 3) { g.pos(2, W(b, (gx0 + gx1) / 2, BED_WIN[1] + 0.25, BED_WIN[2] - 0.12), 0.8); g.col(2, C(1.0, 0.74, 0.46), 0.5 * dawnUp * K.sliver); }
    else { g.pos(2, W(b, BED_WIN[0], BED_WIN[1] - 0.05, BED_WIN[2] - 0.2), 2.6); g.col(2, C(1.0, 0.76, 0.45), (id === 7 ? 0.32 : 0.2) * K.sun * open); }
    g.col(3, C(1.0, 0.92, 0.7), 0.5 * peek);
    g.col(4, C(0.6, 0.72, 1.0), 0.1 * K.moon);
    g.commit(true);
    this.wash.look(C(1.0, 0.62, 0.32), 0.26 * lk);
    void f; void BED_Y;
  }
}

// ================================================================ THE FAT LAB
export class LabFx extends PlaceFx {
  private col = new Shaft(this.root, 18); private door = new Shaft(this.root, 20); private motes: Motes; private dMotes: Motes;
  private glows: Glows; private pool = new Pool(this.root);
  constructor() {
    super();
    const o = LAB, D = LABD;
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[o[0] - D.halfW, o[1], o[2] + D.backZ], [o[0] + D.halfW, o[1] + D.h + 0.6, o[2] + 3.2], [o[0], o[1], o[2]]];
    this.col.room(...room); this.col.shape([0.85, 1.0], 0.05, 0.2, 0.55);
    this.door.room(...room); this.door.shape([0.5, 1.0], 0.03, 0.2, 0.5);
    // the pipe column: a soft round shaft from the ceiling down to the floor inside the pipe
    this.col.cone(W(o, PIPE_L[0], LAB_H + 0.3, PIPE_L[2]), new THREE.Vector3(0, -1, 0), LAB_H + 0.3, PIPE_R * 0.8, PIPE_R * 0.92, 0.75);
    this.motes = new Motes(this.root, this.col, 120, 7401, 1.0);
    // the door shaft: out of the arched door, down across the floor toward the camera (slightly screen-left: toward the table)
    const dd = new THREE.Vector3(-0.22, -0.3, 1).normalize();
    this.door.windows(W(o, PIPE_L[0], 0.72, PIPE_L[2] + PIPE_R - 0.05), X3, Y3, 0.78, 1.4, 1, 0.84, dd, 3.6, 0.55);
    this.dMotes = new Motes(this.root, this.door, 90, 7402, 0.9);
    // glows: 0-1 the sconces, 2-3 the flask shelves, 4 the pipe door's bloom (behind the door plane), 5 the campfire, 6 the POOF, 7 the
    // pipe's top bloom
    const items: GlowItem[] = [
      ...LAB_SCONCES.map(([x, y, z]) => ({ p: W(o, x, y - 0.03, z), s: 0.75, bias: 0.06 })),
      ...LAB_SHELVES.map(([x, y, z]) => ({ p: W(o, x, y, z + 0.05), s: 1.5, bias: 0.05 })),
      { p: W(o, PIPE_L[0], 0.75, PIPE_L[2] + 0.1), s: 1.8, bias: -0.1 }, { p: W(o, FIRE_L[0], FIRE_L[1] + 0.18, FIRE_L[2] + 0.05), s: 0.9, bias: 0.1 },
      { p: W(o, BLOB_L[0], TABLE_Y + 0.4, BLOB_L[2] + 0.1), s: 1.8, bias: 0.15 }, { p: W(o, PIPE_L[0], 3.6, PIPE_L[2]), s: 1.8, bias: -0.2 },
    ];
    this.glows = new Glows(this.root, items, 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const o = LAB, Lb = labAt(id, t);
    const hT = headAt(id, t, "teal"), hO = headAt(id, t, "orange"), hB = headAt(id, t, "blob");
    const sT = workerAt(id, t, "teal"), sO = workerAt(id, t, "orange"), sB = blobAt(id, t);
    const guard: G4[] = [guardOf(hO, 0.32), guardOf(hB, 0.36), [CO2SIGN_AT[0], CO2SIGN_AT[1], CO2SIGN_AT[2], 0.42], [EXIT_AT[0], EXIT_AT[1], EXIT_AT[2], 0.3]];
    const cyl: G4[] = [cylOf(sO, hO, 0.34), cylOf(sT, hT, 0.34), [sB[0], sB[2], 0.36, hB[1] + 0.3]];
    // the golden column down the pipe (soft: a glow, not a veil) + motes drifting in it
    this.col.guard(guard.slice(2)); this.col.cyl([]); this.col.front(0);
    this.col.look(C(1.0, 0.76, 0.4), 0.6 * K.pipe, t);
    this.motes.follow(this.col); this.motes.look(C(1.0, 0.88, 0.62), 1.0 * K.pipe * K.motes, t);
    // the door shaft across the floor
    this.door.guard(guard); this.door.cyl(cyl); this.door.front(3.0);
    this.door.look(C(1.0, 0.72, 0.38), 0.7 * K.pipe, t);
    this.dMotes.follow(this.door); this.dMotes.look(C(1.0, 0.86, 0.6), 0.9 * K.pipe * K.motes, t);
    this.pool.set(W(o, PIPE_L[0] - 0.3, 0.006, PIPE_L[2] + PIPE_R + 1.2), 0.75, 1.15, C(1.0, 0.7, 0.36), 0.28 * K.pipe);
    const g = this.glows, sw = 0.5 + 0.5 * Math.sin((t * Math.PI * 2) / 2.6);   // a slow 2.6 s swell (never a strobe)
    g.col(0, C(1.0, 0.78, 0.48), 0.32); g.col(1, C(1.0, 0.78, 0.48), 0.32);
    g.col(2, C(0.8, 0.55, 1.0), 0.12 * (0.85 + 0.15 * sw)); g.col(3, C(0.45, 0.9, 1.0), 0.12 * (0.85 + 0.15 * (1 - sw)));
    g.col(4, C(1.0, 0.8, 0.45), 0.3 * K.pipe);
    const fire = Lb.fire * (0.86 + 0.14 * Lb.flame);   // frame PAIRS (labAt.flame toggles every 2 frames)
    g.col(5, C(1.0, 0.55, 0.22), 0.55 * fire);
    const pf = id === 9 ? Math.sin(Math.PI * Math.min(1, Math.max(0, (f - 640) / 10))) : 0;
    g.col(6, C(1.0, 0.95, 0.8), 0.45 * pf);
    g.col(7, C(1.0, 0.86, 0.55), 0.35 * K.pipe);
    g.commit(true);
  }
}

// ================================================================ THE GYM
export class GymFx extends PlaceFx {
  private sun = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    const o = GYM, D = GYMD, Wn = GYM_WINS;
    this.sun.room([o[0] - D.halfW, o[1], o[2] + D.backZ], [o[0] + D.halfW, o[1] + D.h, o[2] + 3.4], [o[0], o[1], o[2]]);
    this.sun.shape([0.7, 1.0], 0.03, 0.26, 0.5);
    this.motes = new Motes(this.root, this.sun, 220, 9101, 1.1);
    void Wn;
    // glows: 0 a warm low bloom behind BEAN's left (the sun side), 1 a soft warm bloom over the far left floor
    this.glows = new Glows(this.root, [{ p: W(o, -2.6, 1.2, D.backZ + 0.3), s: 3.0, bias: -0.3 }, { p: W(o, -2.2, 0.2, -1.0), s: 2.4, bias: -0.2 }], 0.6);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const o = GYM, Wn = GYM_WINS, head = headAt(id, t, "bean"), sole = beanAt(id, t);
    const d = sun.clone().negate().normalize();
    // only the two BACK windows' shafts: they cross the hall behind BEAN (the box must never contain the camera: a ray-march box
    // seen from inside loses every ray whose exit face lies behind a wall)
    const NW = 2, zc = (Wn.zc[0] + Wn.zc[NW - 1]) / 2, pitch = Wn.zc[1] - Wn.zc[0];
    this.sun.windows(W(o, Wn.x - 0.12, (Wn.y0 + Wn.y1) / 2, zc), Z3, Y3, 2 * Wn.hw, Wn.y1 - Wn.y0, NW, pitch, d, 9.0, 0.5);
    // (QA-B fix B11) the sign / banner is guarded too (the shafts never glaze its words)
    this.sun.guard([guardOf(head, 0.3), guardOf([o[0] + GYMSIGN_L[0], o[1] + GYMSIGN_L[1] - 0.1, o[2] + GYMSIGN_L[2] + 0.1], 1.3)]); this.sun.cyl([cylOf(sole, head, 0.42)]); this.sun.front(3.0);
    this.sun.look(C(1.0, 0.72, 0.4), 1.5 * K.sun, t);   // (QA-B fix B11) the shafts read (BEAN is guarded)
    this.motes.follow(this.sun); this.motes.look(C(1.0, 0.86, 0.62), 1.3 * K.motes, t);
    const g = this.glows;
    g.col(0, C(1.0, 0.72, 0.42), 0.14 * K.haze); g.col(1, C(1.0, 0.75, 0.45), 0.1 * K.haze);
    g.commit(true);
  }
}
