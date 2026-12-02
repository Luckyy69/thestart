// OWNER: agent a (sets + looks). The PARK (shots 1, 2, 4, 8), HQ (3, 5, 7) and BATH (6) visible-light layers (see lightfx.ts).
// All NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces guarded (cast
// headAt: the shafts lose their haze on rays that pass a face; halos sit BEHIND the head card); backgrounds stay SHARP (glow,
// never fog out detail). Built from lightfx_kit.ts (Shaft, Motes, Glows, Pool, Mist).
//   PARK : golden: low sun SHAFTS through the big tree's canopy + pollen MOTES, a warm haze over the pond, pond GLINTS, a warm
//          RIM glow behind BEAN's head; the PEAK's hot pop-art glow behind the meme head (kept off the watermark); dusk: the
//          last warm STREAK across the path behind BEAN, THE lamppost's warm glow + pool (+ the flicker: LAMP_FLICKER), the far
//          lamps' glows + pools, blue haze far down the path, FIREFLIES.
//   HQ   : the screens' glow spilling onto the padded wall (cool eyes / warm OUTPUT: dips with every blackout), dusty sun
//          beams through the left window (hq), the sconce + pendant + QUIET glows, the PINK NOSE-ALERT beacon (a dome + two
//          rotating beams, ~27 frames a turn), night: the warm DESK-LAMP cone + its pool on the bench, blue monitor haze.
//   BATH : the frosted window's cool dawn SHAFT + motes, a soft steam haze (holed round BEAN's head), the warm lamp's glow +
//          its pool on the tiles, the window's bloom.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { PARK, HQ, BATH, LAMP_L, LAMP_H, LEYE_L, REYE_L, OUT_L, EYE_SD, OUT_D, HQ_FRONT, SPLICER_L, SPLICER_Y, WARM_L, BATH_BACK, spliceAt, memeAt, SHOTS } from "./story";
import { PARKD, HQD } from "./sets_layout";
import { DESKLAMP_L } from "./sets_hq";
import { BWIN } from "./sets_bath";
import { headAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist } from "./lightfx_kit";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const BLACK = new THREE.Color(0, 0, 0);
/** THE lamppost's flicker after the BONK (global frames [off0, off1): the lamp's glow + pool drop to 15 %; props should match) */
export const LAMP_FLICKER: [number, number] = [937, 941];

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

// ============================================================================ PARK
const FIREFLIES = 18;
export class ParkFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows; private pool: Pool; private pools: Pool[]; private streak: Pool;
  constructor() {
    super();
    const R = this.root;
    this.shaft = new Shaft(R, 24); this.shaft.room([PARK[0] - 30, 0, PARK[2] - 40], [PARK[0] + 30, 14, PARK[2] + 14], PARK); this.shaft.shape([0.55, 1.0], 0.05, 0.2, 0.6);
    this.motes = new Motes(R, this.shaft, 80, 3101, 1.4);
    this.mist = new Mist(R, V(PARK, PARKD.pond.c[0], 0, PARKD.pond.c[2]), 9, 8, 0.05, 1.3, 3);
    this.pool = new Pool(R); this.streak = new Pool(R); this.pools = [new Pool(R), new Pool(R)];
    this.G = new Glows(R, [
      { p: V(PARK, 0, 1.3, 0), s: 1.2, bias: -0.3 },                                                              // 0 BEAN's warm rim (behind his head)
      { p: V(PARK, 0, 1.2, 0), s: 2.6, bias: -0.45 },                                                             // 1 the PEAK's pop-art glow (behind)
      { p: V(PARK, LAMP_L[0], LAMP_H + 0.17, LAMP_L[2]), s: 1.3, bias: 0.05 },                                    // 2 THE lamppost's head
      ...PARKD.farLamps.map(([x, z]) => ({ p: V(PARK, x, 3.36, z), s: 1.1, bias: 0.05 })),                        // 3, 4 the far lamps
      ...Array.from({ length: 6 }, (_, i) => ({ p: V(PARK, PARKD.pond.c[0] + 1.8 * Math.cos(i * 1.7), 0.05, PARKD.pond.c[2] + 1.4 * Math.sin(i * 2.3)), s: 0.22, bias: 0.02 })),   // 5..10 pond glints
      ...Array.from({ length: FIREFLIES }, () => ({ p: V(PARK, 0, -50, 0), s: 0.09, bias: 0 })),                // 11.. fireflies
    ], 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), G = this.G;
    this.root.visible = true;
    const bean = headAt(id, t, "bean"), faces: G4[] = [g4(bean, 0.3)];
    // the low sun's shafts through the big tree's canopy (three soft ovals), raking across the path toward the camera
    const [tx, , tz] = PARKD.tree;
    this.shaft.windows(V(PARK, tx + 0.4, 5.2, tz + 0.6), new THREE.Vector3(0, 0, 1).cross(d).normalize().negate(), new THREE.Vector3(0, 1, 0), 1.6, 3.4, 3, 2.0, d, 22, 0.6);
    this.shaft.guard(faces);
    c.set(look.light.sunCol);
    this.shaft.look(c, 0.45 * K.shafts, t); this.motes.follow(this.shaft); this.motes.look(c, 0.6 * K.motes, t);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(0.6, 0.72, 1.0), 0.35 + 0.4 * K.streak); this.mist.look(c, 0.12 * K.haze, t);
    // BEAN's warm rim (behind his head) + THE PEAK's pop-art glow (hot pink-orange; a two-step pulse on frame pairs, no strobe)
    G.pos(0, this.p.set(bean[0], bean[1] + 0.05, bean[2] - 0.08), 1.25);
    G.col(0, c.set(look.light.sunCol), 0.28 * K.rim * (1 - K.peak));
    const mm = memeAt(id, t);
    G.pos(1, this.p.set(bean[0] + 0.04, bean[1] - 0.05, bean[2] - 0.12), 2.5 + 0.25 * mm.unsee);
    G.col(1, c.setRGB(1.0, 0.36 + 0.1 * mm.unsee, 0.42), 0.55 * K.peak * (0.92 + 0.08 * (Math.floor(f / 4) % 2)));
    // the lamps (dusk): THE lamppost (flickers once after the BONK) + the far lamps; pools on the path
    const fl = f >= LAMP_FLICKER[0] && f < LAMP_FLICKER[1] ? 0.15 : 1, lk = K.lamps * smooth((K.streak - 0.2) / 0.6);
    c.setRGB(1.0, 0.72, 0.38);
    G.col(2, c, 0.75 * lk * fl);
    G.col(3, c, 0.6 * lk); G.col(4, c, 0.6 * lk);
    this.pool.set(V(PARK, LAMP_L[0] - 0.2, 0.012, LAMP_L[2] + 0.1), 2.0, 1.7, c, 0.32 * lk * fl);
    PARKD.farLamps.forEach(([x, z], i) => this.pools[i].set(V(PARK, x - 0.3, 0.012, z), 1.8, 1.6, c, 0.26 * lk));
    // dusk: the last warm streak across the path, behind BEAN (a long soft band from screen-left)
    this.streak.set(V(PARK, -0.6, 0.014, -1.6), 4.2, 0.55, this.c2.setRGB(1.0, 0.62, 0.3), 0.32 * K.streak);
    // pond glints (golden: hold 6 frames each, a slow shimmer)
    for (let i = 0; i < 6; i++) { const on = (Math.floor(f / 6) + i * 3) % 5 !== 0 ? 1 : 0.35; G.col(5 + i, c.set(look.light.sunCol), 0.5 * K.shafts * on * (1 - K.peak)); }
    // fireflies (dusk): slow wandering points over the lawns, kept away from BEAN's face
    for (let i = 0; i < FIREFLIES; i++) {
      const a = i * 2.39996, rr = 2.2 + (i % 6) * 0.9, x = Math.cos(a) * rr + 0.4 * Math.sin(t * 0.7 + i), z = -1.5 - Math.abs(Math.sin(a)) * rr * 1.2 + 0.4 * Math.cos(t * 0.6 + i * 1.3), y = 0.4 + 0.5 * ((i * 7) % 5) / 5 + 0.15 * Math.sin(t * 1.1 + i);
      G.pos(11 + i, this.p.set(PARK[0] + x, PARK[1] + y, PARK[2] + z));
      const blink = 0.55 + 0.45 * Math.max(0, Math.sin(t * 2.2 + i * 1.7));
      G.col(11 + i, c.setRGB(0.85, 1.0, 0.45), 0.9 * K.streak * blink);
    }
    G.commit(true);
    void SHOTS;
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.streak.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.pools.forEach((q) => q.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0)); this.G.commit(false); }
}

// ============================================================================ HQ
export class HqFx extends PlaceFx {
  private win: Shaft; private winM: Motes; private beamA: Shaft; private beamB: Shaft; private desk: Shaft; private mist: Mist; private G: Glows; private deskPool: Pool;
  private bulb: THREE.Mesh; private dome: THREE.Mesh;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [HQ[0] - HQD.halfW, 0, HQ[2] + HQD.front], hi: THREE.Vector3Tuple = [HQ[0] + HQD.halfW, HQD.h, HQ[2] + HQD.backZ];
    this.win = new Shaft(R, 22); this.win.room(lo, hi, HQ); this.win.shape([0.6, 1.0], 0.04, 0.22, 0.55);
    this.winM = new Motes(R, this.win, 60, 4101, 1.0);
    this.beamA = new Shaft(R, 18); this.beamA.room(lo, hi, HQ); this.beamA.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.beamB = new Shaft(R, 18); this.beamB.room(lo, hi, HQ); this.beamB.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.desk = new Shaft(R, 18); this.desk.room(lo, hi, HQ); this.desk.shape([0.75, 1.0], 0.04, 0.25, 0.35);
    this.mist = new Mist(R, V(HQ, 0, 0, -0.6), 7.0, 5.0, 0.05, 1.5, 3);
    this.deskPool = new Pool(R);
    const BEACON = V(HQ, 1.48, 4.78, HQ_FRONT + 0.2);
    this.G = new Glows(R, [
      { p: V(HQ, -1.55, 2.47, HQ_FRONT + 0.24), s: 0.55, bias: 0.05 }, { p: V(HQ, 1.55, 2.47, HQ_FRONT + 0.24), s: 0.55, bias: 0.05 },   // 0, 1 sconces
      { p: V(HQ, 2.25, 4.45, HQ_FRONT + 0.14), s: 1.0, bias: 0.02 },                                                // 2 the QUIET box
      { p: BEACON, s: 1.0, bias: 0.12 },                                                                             // 3 the beacon
      { p: V(HQ, DESKLAMP_L[0], DESKLAMP_L[1] + 0.06, DESKLAMP_L[2]), s: 0.5, bias: 0.05 },                         // 4 the desk lamp
      { p: V(HQ, -0.9, 3.15, HQ_FRONT + 0.05), s: 1.6, bias: 0 },                                                    // 5 the window patch's bloom on the pads
      { p: V(HQ, LEYE_L[0], LEYE_L[1], HQ_FRONT + 0.03), s: EYE_SD * 2.5, bias: 0 },                                  // 6, 7 the eye screens' spill (round, behind the bezels)
      { p: V(HQ, REYE_L[0], REYE_L[1], HQ_FRONT + 0.03), s: EYE_SD * 2.5, bias: 0 },
      { p: V(HQ, OUT_L[0], OUT_L[1], HQ_FRONT + 0.03), s: OUT_D * 2.4, bias: 0 },                                     // 8 the OUTPUT's spill
    ], 0.5);
    // the NOSE-ALERT beacon: a pink glass dome on a little brass base, on the front wall top-right (shown in the alert only)
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.35, 0.9), fog: false }));
    this.dome.position.copy(BEACON).add(new THREE.Vector3(0, -0.03, 0)); this.dome.frustumCulled = false; this.dome.visible = false; R.add(this.dome);
    this.bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.05, 18), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.42, 0.2), fog: false }));
    this.bulb.position.copy(BEACON).add(new THREE.Vector3(0, -0.05, 0)); this.bulb.frustumCulled = false; this.bulb.visible = false; R.add(this.bulb);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, G = this.G, sp = spliceAt(id, t), d = sunDir.clone().negate().normalize();
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "editor"), 0.42)];
    // the screens' spill on the pads (cool eye screens; the warm OUTPUT dips with each blackout)
    const night = id === 7, outK = 1 - 0.9 * sp.black, sk = K.screens;
    c.setRGB(night ? 0.35 : 0.42, night ? 0.6 : 0.6, night ? 1.0 : 0.85); G.col(6, c, 0.22 * sk); G.col(7, c, 0.22 * sk);
    c.setRGB(night ? 0.55 : 1.0, night ? 0.7 : 0.78, night ? 1.0 : 0.55); G.col(8, c, 0.22 * sk * outK);
    // dusty sun beams through the left window (hq / alert)
    const zc = HQ[2] - 1.5;
    this.win.windows(V(HQ, -HQD.halfW + 0.05, 3.15, zc), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 0.7, 1.1, 2, 0.8, d, 6.5, 0.5);
    this.win.guard(faces);
    c.set(look.light.sunCol); this.win.look(c, 0.42 * K.shafts, t); this.winM.follow(this.win); this.winM.look(c, 0.55 * K.motes * (K.shafts > 0.05 ? 1 : 0), t);
    G.pos(5, this.p.set(HQ[0] - 0.9, 3.15, HQ[2] + HQ_FRONT + 0.05)); G.col(5, c, 0.12 * K.shafts);
    // the practicals
    c.setRGB(1.0, 0.72, 0.4);
    G.col(0, c, 0.38 * K.lamps); G.col(1, c, 0.38 * K.lamps);
    G.col(2, this.c2.setRGB(1.0, 0.25, 0.2), (night ? 0.18 : 0.32) * (K.lamps > 0 ? 1 : 0));
    // the NOSE-ALERT beacon: two pink beams sweeping round (one turn ~27 frames) + its glow + the dome
    const al = K.alert, ba = t * 7.0;
    const B = V(HQ, 1.48, 4.76, HQ_FRONT + 0.22);
    for (const [sh, ph] of [[this.beamA, 0], [this.beamB, Math.PI]] as [Shaft, number][]) {
      const a = ba + ph, dir = new THREE.Vector3(Math.cos(a), -0.32, Math.abs(Math.sin(a)) * 0.9 + 0.15).normalize();
      sh.cone(B, dir, 4.2, 0.06, 0.8, 0.85); sh.guard(faces); sh.look(c.setRGB(1.0, 0.3, 0.7), 0.5 * al, t);
    }
    G.col(3, c.setRGB(1.0, 0.35, 0.75), 0.75 * al);
    this.dome.visible = this.bulb.visible = al > 0.02;
    (this.dome.material as THREE.MeshBasicMaterial).color.setRGB(0.6 + 1.2 * al, 0.25 + 0.15 * al, 0.45 + 0.5 * al);
    // night: the warm desk-lamp cone onto the splicer bench + its pool
    const dk = night ? K.lamps : 0, lp = V(HQ, DESKLAMP_L[0], DESKLAMP_L[1] + 0.1, DESKLAMP_L[2]), tgt = V(HQ, SPLICER_L[0] - 0.15, SPLICER_Y, SPLICER_L[2] + 0.1);
    const dd = tgt.clone().sub(lp), dl = dd.length(); dd.normalize();
    this.desk.cone(lp, dd, dl + 0.35, 0.06, 0.55, 0.85); this.desk.guard(faces);
    c.setRGB(1.0, 0.72, 0.38); this.desk.look(c, 0.22 * dk, t);
    this.deskPool.set(V(HQ, SPLICER_L[0] - 0.15, SPLICER_Y + 0.012, SPLICER_L[2] + 0.05), 0.7, 0.45, c, 0.3 * dk);
    G.col(4, c, 0.6 * dk);
    // a low haze (warm by day, blue monitor haze at night)
    c.set(night ? "#5a7ad8" : "#e8b890"); this.mist.look(c, 0.07 * K.haze, t);
    G.commit(true);
    void f;
  }
  hide() {
    super.hide(); this.win.look(BLACK, 0, 0); this.winM.look(BLACK, 0, 0); this.beamA.look(BLACK, 0, 0); this.beamB.look(BLACK, 0, 0); this.desk.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0);
    this.deskPool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.dome.visible = this.bulb.visible = false; this.G.commit(false);
  }
}

// ============================================================================ BATH
export class BathFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows; private pool: Pool;
  constructor() {
    super();
    const R = this.root;
    this.shaft = new Shaft(R, 22); this.shaft.room([BATH[0] - 1.6, 0, BATH[2] + BATH_BACK], [BATH[0] + 1.6, 2.6, BATH[2] + 1.3], BATH); this.shaft.shape([0.6, 1.0], 0.04, 0.22, 0.55);
    this.motes = new Motes(R, this.shaft, 50, 5101, 0.8);
    this.mist = new Mist(R, V(BATH, 0, 0, -0.5), 3.2, 2.6, 0.7, 2.2, 3);
    this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(BATH, WARM_L[0], WARM_L[1] - 0.02, WARM_L[2]), s: 0.75, bias: 0.06 },                                          // 0 the warm lamp
      { p: V(BATH, (BWIN.x0 + BWIN.x1) / 2, (BWIN.y0 + BWIN.y1) / 2, BATH_BACK + 0.06), s: 1.3, bias: 0 },                   // 1 the window's bloom
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize();
    this.root.visible = true;
    const bean = headAt(id, t, "bean"), faces: G4[] = [g4(bean, 0.32)];
    this.shaft.windows(V(BATH, (BWIN.x0 + BWIN.x1) / 2, (BWIN.y0 + BWIN.y1) / 2 - 0.04, BATH_BACK + 0.03), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), (BWIN.x1 - BWIN.x0) * 0.9, BWIN.y1 - BWIN.y0 - 0.08, 1, BWIN.x1 - BWIN.x0, d, 2.6, 0.5);
    this.shaft.guard(faces);
    c.setRGB(0.62, 0.78, 1.0); this.shaft.look(c, 0.5 * K.shafts, t); this.motes.follow(this.shaft); this.motes.look(c, 0.5 * K.motes, t);
    // steam: a soft cool haze, holed round his head (never over the face)
    this.mist.holes([[bean[0], bean[2], 0.55]]);
    c.setRGB(0.55, 0.65, 0.9); this.mist.look(c, 0.07 * K.haze, t);
    // the warm lamp: its glow + a warm pool on the floor tiles
    c.setRGB(1.0, 0.68, 0.34);
    this.G.col(0, c, 0.55 * K.lamps);
    this.pool.set(V(BATH, WARM_L[0] + 0.15, 0.012, WARM_L[2] + 0.15), 0.8, 0.7, c, 0.28 * K.lamps);
    this.G.col(1, this.c2.setRGB(0.6, 0.75, 1.0), 0.22 * K.shafts);
    this.G.commit(true);
    void SHOTS;
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); }
}
