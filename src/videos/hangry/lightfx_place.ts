// OWNER: agent a (sets + looks). The CAFE (shots 1, 5, 6, 9), HQ (2-4) and LAB (7, 8) visible-light layers (see lightfx.ts).
// All NOINK, additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe); faces + text
// guarded (cast headAt: shafts lose their haze on rays that pass a face; halos sit BEHIND the head card; the meter's dial
// METERP_L; the tank dial TDIAL_L; the PIE sign; the BOARD); backgrounds stay SHARP (glow, never fog out detail).
//   CAFE : the low sun's SHAFTS slanting in from screen-left across the terrace (bars between the street trees), dust MOTES in
//          them, a warm haze over the terrace (holed round the table), a warm RIM behind BEAN's head; MEME (shot 5): a hot
//          pop-art rage glow + a magenta bloom BEHIND his head (4-frame holds); shot 6: one sunbeam + a warm pool on the EMPTY
//          bear spot ("a spotlight on nothing"); DUSK (shot 9): every string-light bulb + the lanterns glow, the café window's
//          warm spill, the last low rose shafts.
//   HQ   : the tank's golden syrup halo (dims with sugar), sconce + pendant glows, the two sirens' rotating red BEAMS (hqAt.spin)
//          + glows, the orange flow front running down the hormone pipes (hqAt.flow), a low haze (red in "alarm").
//   LAB  : THE ONE WARM LAMP: a soft cone + a honey pool on the table, slow motes in the cone, the bulb's glow; the window's
//          cool blue glow + a few twinkling stars (4-frame holds); the BOARD + every face guarded.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { CAFE, HQ, LAB, METERP_L, BEARSPOT_L, TABLE_L, TABLE_Y, TANK_L, TANK_H, TDIAL_L, PIE_L, PIPE_K, SIREN_L, HQ_FRONT, LAMP_L, LTABLE_L, BOARD_L, BOARD_W, hqAt } from "./story";
import { headAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist } from "./lightfx_kit";
import { CAFE_BULBS, CAFE_LAMPS, WIN, FZ } from "./sets_cafe";
import { LWIN } from "./sets_lab";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const BLACK = new THREE.Color(0, 0, 0);
const hold4 = (f: number, a: number, b: number, seed = 0) => (Math.floor(f / 4 + seed) % 2 ? a : b);

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

// ============================================================================ CAFE
export class CafeFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private beam: Shaft; private mist: Mist; private G: Glows; private pool: Pool;
  private bulbs: Glows | null = null;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [CAFE[0] - 9, 0, CAFE[2] + FZ + 0.05], hi: THREE.Vector3Tuple = [CAFE[0] + 6, 4, CAFE[2] + 6];
    this.shaft = new Shaft(R, 24); this.shaft.room(lo, hi, CAFE); this.shaft.shape([0.5, 1.0], 0.05, 0.18, 0.55);
    this.motes = new Motes(R, this.shaft, 110, 7101, 1.1);
    this.beam = new Shaft(R, 20); this.beam.room(lo, hi, CAFE); this.beam.shape([0.75, 1.0], 0.04, 0.22, 0.35);
    this.mist = new Mist(R, V(CAFE, 0, 0, -0.6), 9, 6, 0.08, 1.2, 3);
    this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(CAFE, 0, 1.3, 0), s: 1.2, bias: -0.3 },                                                   // 0 BEAN's warm rim (behind his head)
      { p: V(CAFE, 0, 1.3, 0), s: 2.8, bias: -0.45 },                                                  // 1 MEME: the pop-art rage glow
      { p: V(CAFE, 0, 1.3, 0), s: 1.9, bias: -0.35 },                                                  // 2 MEME: a magenta bloom
      { p: V(CAFE, (WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, FZ + 0.05), s: 3.0, bias: 0 },         // 3 the café window's warm spill
      { p: V(CAFE, (WIN.x0 + WIN.x1) / 2 + 1.3, 1.5, FZ + 0.05), s: 2.0, bias: 0 },                    // 4 ... its right half
    ], 0.5);
  }
  private ensureBulbs() {
    if (this.bulbs || !CAFE_BULBS.length) return;
    this.bulbs = new Glows(this.root, [
      ...CAFE_BULBS.map((b) => ({ p: V(CAFE, b[0], b[1], b[2]), s: 0.3, bias: 0.02 })),
      ...CAFE_LAMPS.map((b) => ({ p: V(CAFE, b[0], b[1], b[2]), s: 0.75, bias: 0.05 })),
    ], 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), G = this.G;
    this.root.visible = true; this.ensureBulbs();
    const bean = headAt(id, t, "bean"), pal = headAt(id, t, "pal"), sl = headAt(id, t, "sloth");
    const faces: G4[] = [g4(bean, 0.38), g4([CAFE[0] + METERP_L[0], METERP_L[1], CAFE[2] + METERP_L[2]], 0.3), g4(pal, id === 9 ? 0.36 : 0), g4(sl, id === 6 || id === 9 ? 0.32 : 0)];
    // the low sun's bars: a row of tall soft ovals on the terrace's open left edge (between the street trees), slanting across
    this.shaft.windows(V(CAFE, -3.7, 1.25, -1.05), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), 0.8, 2.3, 3, 1.25, d, 9.0, 0.6);
    this.shaft.guard(faces);
    c.set(look.light.sunCol);
    this.shaft.look(c, 0.42 * K.shafts, t); this.motes.follow(this.shaft); this.motes.look(c, 0.65 * K.motes, t);
    // a warm haze over the terrace + street (holed round the table and BEAN)
    const tx = CAFE[0] + TABLE_L[0], tz = CAFE[2] + TABLE_L[2];
    this.mist.holes([[tx, tz, 1.2], [bean[0], bean[2], 0.9], [CAFE[0] + BEARSPOT_L[0], CAFE[2] + BEARSPOT_L[2], 0.6]]);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(0.72, 0.72, 1.0), 0.35); this.mist.look(c, 0.07 * K.haze, t);
    // shot 6: ONE sunbeam onto the EMPTY bear spot + a warm pool on the tiles (a spotlight on nothing)
    const spot = id === 6 ? 1 : 0, bs = V(CAFE, BEARSPOT_L[0], 0.02, BEARSPOT_L[2]);
    this.beam.cone(bs.clone().addScaledVector(d, -5.2).add(new THREE.Vector3(0, 0.25, 0)), d, 5.6, 0.32, 0.62, 0.85);
    this.beam.guard(faces);
    this.beam.look(c.set(look.light.sunCol), 0.42 * spot, t);
    this.pool.set(bs, 0.75, 0.55, c.set(look.light.sunCol), 0.32 * spot);
    // warm rim behind BEAN's head (day + dusk), the meme's glows (shot 5)
    const meme = K.meme;
    G.pos(0, this.p.set(bean[0], bean[1] + 0.06, bean[2] - 0.1), 1.2);
    G.col(0, c.set(look.light.sunCol), 0.24 * K.rim * (1 - meme));
    G.pos(1, this.p.set(bean[0] + 0.04, bean[1] + 0.02, bean[2] - 0.15), 2.8);
    G.col(1, c.setRGB(1.0, 0.42, 0.22), 0.5 * meme * hold4(f, 1.0, 0.88));
    G.pos(2, this.p.set(bean[0] - 0.05, bean[1] + 0.12, bean[2] - 0.2), 1.9);
    G.col(2, c.setRGB(0.95, 0.25, 0.7), 0.3 * meme * hold4(f, 0.86, 1.0));
    // dusk: the café window's warm spill + every bulb / lantern
    G.col(3, c.setRGB(1.0, 0.7, 0.38), 0.12 * K.lamps); G.col(4, c, 0.08 * K.lamps);
    G.commit(true);
    if (this.bulbs) {
      const nb = CAFE_BULBS.length;
      for (let i = 0; i < this.bulbs.n; i++) this.bulbs.col(i, c.setRGB(1.0, 0.74, 0.4), (i < nb ? 0.85 * hold4(f, 1.0, 0.94, i % 3) : 0.6) * K.lamps);
      this.bulbs.commit(K.lamps > 0.003);
    }
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.beam.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.G.commit(false); this.bulbs?.commit(false); }
}

// ============================================================================ HQ
const ZL = -1.05, ZR = 0.6;
/** the pipe path (local) sampled for the flow front's glows */
const PIPE_PTS: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [], ks = [...PIPE_K].reverse();
  for (let i = 0; i < ks.length - 1; i++) for (let k = 0; k < 4; k++) { const a = new THREE.Vector3(...ks[i]), b = new THREE.Vector3(...ks[i + 1]); out.push(a.lerp(b, k / 4).add(new THREE.Vector3(0, 0, 0.12))); }
  out.push(new THREE.Vector3(...ks[ks.length - 1]).add(new THREE.Vector3(0, 0, 0.12)));
  return out;
})();
export class HqFx extends PlaceFx {
  private beamA: Shaft; private beamB: Shaft; private mist: Mist; private G: Glows; private flow: Glows;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [HQ[0] - 4, 0, HQ[2] + HQ_FRONT], hi: THREE.Vector3Tuple = [HQ[0] + 4, 5.4, HQ[2] + 5.0];
    this.beamA = new Shaft(R, 18); this.beamA.room(lo, hi, HQ); this.beamA.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.beamB = new Shaft(R, 18); this.beamB.room(lo, hi, HQ); this.beamB.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.mist = new Mist(R, V(HQ, 0, 0, -0.6), 7.5, 4.6, 0.05, 1.4, 3);
    this.G = new Glows(R, [
      { p: V(HQ, TANK_L[0], TANK_H * 0.45, TANK_L[2] - 0.2), s: 3.0, bias: -0.9 },                       // 0 the tank's syrup halo (behind it)
      { p: V(HQ, ZL - 0.32, 2.43, HQ_FRONT + 0.2), s: 0.5, bias: 0.05 }, { p: V(HQ, ZR + 0.32, 2.43, HQ_FRONT + 0.2), s: 0.5, bias: 0.05 }, // 1, 2 sconces
      { p: V(HQ, -3.2, 4.25, -1.0), s: 0.7, bias: 0.05 }, { p: V(HQ, 3.2, 4.25, -1.0), s: 0.7, bias: 0.05 },   // 3, 4 pendants
      ...SIREN_L.map((s) => ({ p: V(HQ, s[0], s[1], s[2] + 0.05), s: 1.1, bias: 0.1 })),                     // 5, 6 the sirens
    ], 0.5);
    this.flow = new Glows(R, PIPE_PTS.map((p) => ({ p: V(HQ, p.x, p.y, p.z), s: 0.42, bias: 0.04 })), 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, G = this.G, st = hqAt(id, t);
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "officer"), 0.42), g4(headAt(id, t, "brain"), 0.42), g4([HQ[0] + TDIAL_L[0], TDIAL_L[1], HQ[2] + TDIAL_L[2]], 0.3), g4([HQ[0] + PIE_L[0], PIE_L[1], HQ[2] + PIE_L[2]], st.pie > 0.1 ? 0.5 : 0)];
    G.col(0, c.setRGB(1.0, 0.7, 0.28), 0.2 * K.glow * (0.3 + 0.7 * st.sugar));
    c.setRGB(1.0, 0.72, 0.4); G.col(1, c, 0.32 * K.lamps); G.col(2, c, 0.32 * K.lamps); G.col(3, c, 0.26 * K.lamps); G.col(4, c, 0.26 * K.lamps);
    // the sirens: two red beams sweeping round (hqAt.spin, one turn per 16 frames) + their glows
    const al = st.alarm;
    [this.beamA, this.beamB].forEach((sh, i) => {
      const s = SIREN_L[i], a = st.spin + i * Math.PI, dir = new THREE.Vector3(Math.cos(a), -0.4, Math.abs(Math.sin(a)) * 0.9 + 0.15).normalize();
      sh.cone(V(HQ, s[0], s[1], s[2] + 0.12), dir, 4.4, 0.07, 0.8, 0.85); sh.guard(faces); sh.look(c.setRGB(1.0, 0.16, 0.12), 0.42 * al * Math.max(0.5, K.alarm), t);
    });
    G.col(5, c.setRGB(1.0, 0.2, 0.14), 0.65 * al); G.col(6, c, 0.65 * al);
    G.commit(true);
    // the orange hormone flow: a travelling front down the pipes (hqAt.flow), a soft tail behind it
    const n = PIPE_PTS.length, front = st.flow * (n + 2);
    for (let i = 0; i < n; i++) { const u = front - i, k = u < 0 ? 0 : u < 1 ? u : Math.max(0.35, 1 - (u - 1) * 0.15); this.flow.col(i, c.setRGB(1.0, 0.55, 0.15), 0.4 * k * hold4(f, 1.0, 0.9, i)); }
    this.flow.commit(st.flow > 0.001);
    // a low haze: warm by default, red in the alarm
    c.setRGB(0.9, 0.62, 0.5).lerp(this.c2.setRGB(1.0, 0.2, 0.15), K.alarm); this.mist.look(c, 0.06 * K.haze, t);
  }
  hide() { super.hide(); this.beamA.look(BLACK, 0, 0); this.beamB.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.G.commit(false); this.flow.commit(false); }
}

// ============================================================================ LAB
const STARS: [number, number][] = [[-4.3, 3.7], [-3.6, 3.95], [-2.7, 3.55], [-1.9, 3.85], [-3.1, 3.3]];
export class LabFx extends PlaceFx {
  private cone: Shaft; private motes: Motes; private pool: Pool; private G: Glows; private stars: Glows;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [LAB[0] - 3.4, 0, LAB[2] - 2.7], hi: THREE.Vector3Tuple = [LAB[0] + 3.4, 3.6, LAB[2] + 4.6];
    this.cone = new Shaft(R, 20); this.cone.room(lo, hi, LAB); this.cone.shape([0.82, 1.0], 0.06, 0.2, 0.3);
    this.motes = new Motes(R, this.cone, 70, 9101, 0.8);
    this.pool = new Pool(R);
    const wx = (LWIN.x0 + LWIN.x1) / 2, wy = (LWIN.y0 + LWIN.y1) / 2;
    this.G = new Glows(R, [
      { p: V(LAB, LAMP_L[0], LAMP_L[1] - 0.04, LAMP_L[2]), s: 0.55, bias: 0.05 },                       // 0 the lamp's bulb under the shade
      { p: V(LAB, wx, wy, -2.75), s: 3.0, bias: 0 },                                                    // 1 the window's cool glow
    ], 0.5);
    this.stars = new Glows(R, STARS.map(([x, y]) => ({ p: V(LAB, x, y, -6.25), s: 0.16, bias: 0 })), 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, G = this.G;
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "wife"), 0.36), g4(headAt(id, t, "husb"), 0.36), g4(headAt(id, t, "sci"), 0.42), g4([LAB[0] + BOARD_L[0], BOARD_L[1], LAB[2] + BOARD_L[2]], BOARD_W * 0.4)];
    // THE ONE WARM LAMP: a soft cone down onto the table + a honey pool + slow motes
    const lp = V(LAB, LAMP_L[0], LAMP_L[1] - 0.02, LAMP_L[2]), dn = new THREE.Vector3(0, -1, -0.12).normalize();
    this.cone.cone(lp, dn, LAMP_L[1] - TABLE_Y + 0.1, 0.19, 0.95, 0.9); this.cone.guard(faces);
    c.setRGB(1.0, 0.74, 0.42); this.cone.look(c, 0.32 * K.lamps, t); this.motes.follow(this.cone); this.motes.look(c, 0.55 * K.motes, t);
    this.pool.set(V(LAB, LTABLE_L[0], TABLE_Y + 0.012, LTABLE_L[2] - 0.1), 0.8, 0.55, c, 0.22 * K.lamps);
    G.col(0, c.setRGB(1.0, 0.8, 0.5), 0.6 * K.lamps);
    G.col(1, c.setRGB(0.4, 0.5, 1.0), 0.1 * K.haze);
    G.commit(true);
    STARS.forEach((_, i) => this.stars.col(i, c.setRGB(1.0, 0.96, 0.85), 0.5 * hold4(f, 1.0, 0.45, i * 1.5)));
    this.stars.commit(true);
  }
  hide() { super.hide(); this.cone.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.pool.set(new THREE.Vector3(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); this.stars.commit(false); }
}
