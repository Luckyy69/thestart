// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// Guards: never over a face, a dial face, the YELLOW! word, the phone screen (WallWash is 0 on it), the canvas; NOTHING in C1stare.
//   GardenFx: pollen motes beside BEAN (two soft columns at x +-1.4, the centre + the camera space in front of him empty), ONLY in FOLLOW
//     (1046-1104, eased in + out: frame 0 / 1129 / the stare carry none -> the loop seam + the inverted stare stay clean).
//   EyeFx: the window's feathered beam cut by the eyelid shutter (gold -> BLUE in the blast -> white), dust motes, the window glow, the dial
//     halos, the YELLOW! glow pool; THE FLOOD 860-878: the beam opens to the full window + swells (cause: the shutter snapping up, same frame).
//   DenFx: the lamp bulb + shade glows, a warm floor pool, the phone's cool spill round the screen (0 on it) + on the table, the dusk window.
//   StudioFx: the round window's low-sun beam (motes) toward the easel, the canvas + the painter's face guarded; the lamp bulb glow.
import { WX as ST_WX, WY as ST_WY } from "./sets_studio";
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { HOME, EYE, DEN, STUDIO, sensorAt, turnAt, smooth } from "./story";
import { EYED, DEND, STUDIOD, worldSun } from "./sets_layout";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
const V = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const mixC = (a: THREE.Color, b: THREE.Color, k: number) => a.clone().lerp(b, cl(k));

/** THE GARDEN (1, 8) */
export class GardenFx extends Base {
  private box = new Shaft(this.root); private motes: Motes;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.box, 70, 11, 1.1);
    this.box.windows(V(HOME, 0, 1.3, -2.4), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 1.3, 2.0, 2, 2.8, new THREE.Vector3(0, 0, 1), 2.6, 0.6);
    this.box.room([-50, 0.05, -50], [50, 20, 50], [0, 0, 0]);
    this.box.look(C(0, 0, 0), 0, 0); this.motes.follow(this.box);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const k = id === 8 ? smooth(cl((f - 1046) / 14)) * (1 - smooth(cl((f - 1090) / 14))) : 0;
    this.box.look(C(0, 0, 0), 0, t);
    this.motes.look(C(1.0, 0.86, 0.55), 1.6 * k * K.motes / 0.6, t);
  }
}

/** THE SENSOR ROOM (3, 4): the slanted beam, THE BLUE BLAST, THE FLOOD */
export class EyeFx extends Base {
  private beam = new Shaft(this.root, 24); private motes: Motes; private glows: Glows; private pool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beam, 110, 7);
    const { win, red, green, blue } = EYED;
    const dial = (P: readonly number[]) => ({ p: V(EYE, P[0], 0.67, P[2] + 0.42), s: 0.55, bias: -0.06 });
    this.glows = new Glows(this.root, [{ p: V(EYE, win[0], win[1], EYED.backZ + 0.02), s: 1.9, bias: -0.02 }, dial(red), dial(green), dial(blue)]);
    const { backZ: BZ, hw, ceil } = EYED;
    this.beam.room([EYE[0] - hw, 0.02, BZ + 0.01], [EYE[0] + hw, ceil, 5], [EYE[0], 0, 0]);
    this.beam.shape([0.5, 1.0], 0.06, 0.22, 0.45);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const { backZ: BZ, win, winR: R, red, green, blue, yellow } = EYED, st = sensorAt(id, t), tn = turnAt(id, t);
    // the opening: from the window's bottom to the shutter's edge (the beam's cross-section follows the blind)
    const lidY = EYED.lid0 + (EYED.lid1 - EYED.lid0) * tn.shutter, y0 = win[1] - R, y1 = Math.min(win[1] + R, lidY);
    const h = Math.max(0.05, y1 - y0), d = worldSun(id).clone().negate().normalize();
    this.beam.windows(V(EYE, win[0], (y0 + y1) / 2, BZ + 0.03), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 2 * R * (0.75 + 0.2 * tn.shutter), h, 1, 2 * R, d, 6.5, 0.7);
    this.beam.cyl([[EYE[0] + red[0], red[2], 0.22, 1.2], [EYE[0] + green[0], green[2], 0.22, 1.2], [EYE[0] + blue[0], blue[2], 0.22, 1.2]]);
    this.beam.guard([[EYE[0] + red[0], 0.92, red[2], 0.2], [EYE[0] + green[0], 0.92, green[2], 0.2], [EYE[0] + blue[0], 0.92, blue[2], 0.2], [EYE[0] + yellow[0], yellow[1], yellow[2], -0.78]]);
    this.motes.follow(this.beam);
    let col = C(1.0, 0.78, 0.48);
    col = mixC(col, C(0.35, 0.6, 1.4), st.blueWin * 0.9 + st.blast * 0.1);
    col = mixC(col, C(1.0, 0.98, 0.95), st.whiteWin * (1 - tn.flood));
    col = mixC(col, C(1.15, 0.85, 0.45), tn.flood);
    const kb = (0.9 + 0.5 * st.blast + 3.6 * tn.flood) * K.beam;
    this.beam.look(col, kb, t);
    this.motes.look(col, (0.9 + 1.2 * tn.flood) * K.motes, t);
    // the window's own glow (+ the blast swell), the dial halos (tucked behind the dials)
    const wk = 0.35 + 0.5 * st.blast + 0.25 * st.whiteWin + 1.5 * tn.flood;
    this.glows.col(0, col, wk);
    this.glows.col(1, C(1.0, 0.25, 0.2), 0.35 * st.litR * K.lamps);
    this.glows.col(2, C(0.25, 1.0, 0.35), 0.35 * st.litG * K.lamps);
    this.glows.col(3, C(0.3, 0.5, 1.2), (0.35 * st.litB * (1 - st.dim) + 0.6 * st.blast) * K.lamps);
    this.glows.commit(true);
    // the YELLOW! sign's warm pool on the floor below it (between the crew)
    this.pool.set(V(EYE, yellow[0], 0.035, yellow[2] + 0.5), 1.1, 0.7, C(1.0, 0.82, 0.25), 0.28 * Math.min(1, st.yellow) * (1 - 0.6 * tn.flood));
  }
}

/** THE DEN (5, 6): the lamp + the phone glow */
export class DenFx extends Base {
  private glows: Glows; private pool = new Pool(this.root); private tpool = new Pool(this.root); private wash: WallWash;
  constructor() {
    super();
    const { lamp, phone, phoneW, phoneH } = DEND;
    this.glows = new Glows(this.root, [
      { p: V(DEN, lamp[0], 0.94, lamp[2]), s: 0.32, bias: 0.02 },   // the bulb (below the shade rim)
      { p: V(DEN, lamp[0], 1.1, lamp[2]), s: 0.85, bias: -0.15 },   // the shade's warm halo (behind it)
      { p: V(DEN, -1.2, 1.55, DEND.backZ - 0.05), s: 1.4, bias: 0 }, // the dusk window
    ]);
    this.wash = new WallWash(this.root, V(DEN, phone[0], phone[1], phone[2] + 0.002), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), phoneW + 0.004, phoneH + 0.004, 0.07, 0.001);
  }
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const { lamp, phone, tableH } = DEND;
    this.glows.col(0, C(1.0, 0.8, 0.5), 0.9 * K.lamps);
    this.glows.col(1, C(1.0, 0.7, 0.38), 0.35 * K.lamps);
    this.glows.col(2, C(0.45, 0.45, 0.95), 0.18 * K.haze / 0.2);
    this.glows.commit(true);
    this.pool.set(V(DEN, lamp[0] - 0.15, 0.008, lamp[2] + 0.35), 1.0, 0.75, C(1.0, 0.72, 0.4), 0.3 * K.lamps);
    this.tpool.set(V(DEN, phone[0], tableH + 0.002, phone[2] + 0.09), 0.17, 0.1, C(0.8, 0.88, 1.0), 0.32 * K.screen);
    this.wash.look(C(0.8, 0.88, 1.0), 0.32 * K.screen);
  }
}

/** THE STUDIO (7): the window beam + the lamp */
export class StudioFx extends Base {
  private beam = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beam, 80, 23);
    this.glows = new Glows(this.root, [{ p: V(STUDIO, 0.55, 2.15, -0.55), s: 0.4, bias: 0.03 }, { p: V(STUDIO, ST_WX, ST_WY, STUDIOD.backZ + 0.02), s: 1.2, bias: -0.02 }]);
    const { backZ: BZ, hw, ceil } = STUDIOD;
    this.beam.room([STUDIO[0] - hw, 0.02, BZ + 0.01], [STUDIO[0] + hw, ceil, 5], [STUDIO[0], 0, 0]);
    this.beam.shape([0.5, 1.0], 0.06, 0.2, 0.45);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const { backZ: BZ, canvas, painter } = STUDIOD, d = worldSun(id).clone().negate().normalize();
    this.beam.windows(V(STUDIO, ST_WX, ST_WY, BZ + 0.03), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 0.62, 0.62, 1, 0.72, d, 6, 0.7);
    this.beam.cyl([[STUDIO[0] + painter[0], painter[2], 0.25, 1.45]]);
    this.beam.guard([[STUDIO[0] + canvas[0], canvas[1], canvas[2], -0.5], [STUDIO[0] + painter[0], 1.15, painter[2], -0.28]]);
    this.motes.follow(this.beam);
    const col = C(1.0, 0.8, 0.5);
    this.beam.look(col, 2.1 * K.beam, t); this.motes.look(col, 1.1 * K.motes / 0.5, t);
    this.glows.col(0, C(1.0, 0.82, 0.55), 0.75 * K.lamps);
    this.glows.col(1, C(1.0, 0.85, 0.6), 0.3 * K.beam);
    this.glows.commit(true);
  }
}
