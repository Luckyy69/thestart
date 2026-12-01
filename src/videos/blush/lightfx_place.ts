// OWNER: agent a (sets + looks). The HALL (shots 1, 4, 5), STUDY (2), HEAD (3) and CORR (6) visible-light layers (see lightfx.ts).
// All NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces guarded (cast
// headAt: the shafts lose their haze on rays that pass a face; halos sit BEHIND the head card); backgrounds stay SHARP (glow,
// never fog). Built from lightfx_kit.ts (Shaft, Motes, Glows, Pool, Mist).
//   HALL : the low sun's dusty SHAFTS through the six tall right-wall windows (raking across the house + onto the stage), motes,
//          a soft warm follow-SPOT cone on BEAN, footlight glows, BEAN's red HALO behind his head on blushAt.flush (shot 4
//          stronger), the PEAK's pop-art glow behind the meme head (hot pink-orange, kept off the watermark), a warm low haze.
//   STUDY: the amber window SHAFT + motes, the oil lamp's glow + its pool on the desk, a warm haze by the window.
//   HEAD : HQ: pendant glows, the RED ALERT beacon's two rotating red BEAMS (1.1 rev/s: ~27 frames a sweep) + its glow, the
//          status board's glow, the capsule's light TRAIL down the tube; the CHEEK ROOM: the CHEEK WINDOW's red BLOOM + floor pool
//          (veinAt.flush + throb), the EAR LAMPS' red glows + cones (veinAt.ears), JOLT's yellow crackle light (joltAt.zap, 4-frame
//          holds), a warm haze.
//   CORR : the low sun STREAK: a dusty beam straight down the corridor from the far window + its long glossy floor reflection,
//          cool blue haze far down, motes; "Turn red.": BEAN's GLOW (blushAt.glow: a warm red pool on the floor + a halo behind him).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { HALL, STUDY, HEAD, CORR, HQ_FLOOR, HQ_BACK, CHEEK_CEIL, ALARM_L, CHEEKWIN_L, CHEEKWIN_D, EARL_L, EARR_L, TUBE_X, TUBE_Z, CORR_END, STAGE_Y,
  blushAt, hqAt, veinAt, joltAt, capsuleAt, peakAt, SHOTS } from "./story";
import { HALLD, STUDYD, HEADD, CORRD } from "./sets_layout";
import { WIN } from "./sets_hall";
import { SWIN } from "./sets_study";
import { FWIN } from "./sets_corr";
import { STATUS_L } from "./sets_head";
import { headAt, beanAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist } from "./lightfx_kit";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const hold4 = (f: number) => Math.floor(f / 4);
const BLACK = new THREE.Color(0, 0, 0);

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

// ============================================================================ HALL
export class HallFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private spot: Shaft; private spotM: Motes; private mist: Mist; private G: Glows; private pool: Pool;
  constructor() {
    super();
    const R = this.root, D = HALLD, lo: THREE.Vector3Tuple = [HALL[0] - D.wallX, 0, HALL[2] + D.backZ], hi: THREE.Vector3Tuple = [HALL[0] + D.wallX, D.ceilY, HALL[2] + D.hallZ1];
    this.shaft = new Shaft(R, 24); this.shaft.room(lo, hi, HALL); this.shaft.shape([0.5, 1.0], 0.04, 0.22, 0.55);
    this.motes = new Motes(R, this.shaft, 70, 1201, 1.1);
    this.spot = new Shaft(R, 20); this.spot.room(lo, hi, HALL); this.spot.shape([0.75, 1.0], 0.05, 0.16, 0.4);
    this.spotM = new Motes(R, this.spot, 26, 1301, 0.9);
    this.mist = new Mist(R, V(HALL, 0, 0, 1.5), 13, 9, 0.05, 1.6, 3);
    this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(HALL, 0, 2, -1), s: 1.5, bias: -0.32 },                                                     // 0 BEAN's red halo (behind his head)
      { p: V(HALL, 0, 2, -1), s: 2.6, bias: -0.45 },                                                     // 1 the PEAK's pop-art glow (behind)
      ...Array.from({ length: 15 }, (_, i) => ({ p: V(HALL, -3.08 + i * 0.44, STAGE_Y + 0.05, HALLD.stageZ - 0.1), s: 0.24, bias: 0.05 })),   // 2..16 footlights
    ], 0.5);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), D = HALLD;
    this.root.visible = true;
    const bean = headAt(id, t, "bean"), faces: G4[] = [g4(bean, 0.3), g4(headAt(id, t, "dog"), 0.26), g4(headAt(id, t, "chimp"), 0.26), g4(headAt(id, t, "teaser"), 0.28)];
    // the window shafts (6 bays, the right wall)
    const zc = (WIN.z0 + WIN.z0 + (WIN.n - 1) * WIN.pitch) / 2, wh = WIN.y1 - WIN.y0 - WIN.w * 0.3;
    this.shaft.windows(V(HALL, D.wallX - 0.05, (WIN.y0 + WIN.y1) / 2 - 0.25, zc), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), WIN.w * 0.95, wh, WIN.n, WIN.pitch, d, 15, 0.45);
    this.shaft.guard(faces);
    c.set(look.light.sunCol);
    const sk = K.shafts * (1 - K.peak);
    this.shaft.look(c, 0.5 * sk, t); this.motes.follow(this.shaft); this.motes.look(c, 0.55 * K.motes, t);
    // the follow-spot: a soft cone from the lighting bar over the house onto BEAN (guarded off his face: the haze is round his body)
    const B = beanAt(id, t), apex = V(HALL, 0.4, 6.4, 5.2), tgt = new THREE.Vector3(B[0], B[1] + 0.4, B[2]), sd = tgt.clone().sub(apex), sl = sd.length(); sd.normalize();
    this.spot.cone(apex, sd, sl + 0.6, 0.06, 0.75, 0.85); this.spot.guard(faces);
    c.setRGB(1.0, 0.86, 0.62); this.spot.look(c, 0.16 * K.spot, t); this.spotM.follow(this.spot); this.spotM.look(c, 0.35 * K.spot, t);
    c.setRGB(1.0, 0.82, 0.55); this.pool.set(new THREE.Vector3(B[0], B[1] + 0.012, B[2] + 0.1), 0.75, 0.55, c, 0.22 * K.spot);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(0.7, 0.8, 1.0), 0.4); this.mist.look(c, 0.1 * K.haze, t);
    // glows: BEAN's red halo (flush; shot 4 stronger), the peak glow, the footlights
    const G = this.G, bl = blushAt(id, t), pk = peakAt(id, t);
    G.pos(0, this.p.set(bean[0], bean[1] + 0.02, bean[2] - 0.05), id === 4 ? 1.7 : 1.4);
    G.col(0, c.setRGB(1.0, 0.22, 0.26), (id === 4 ? 0.5 : 0.32) * smooth((bl.flush - 0.2) / 0.5) * (1 - K.peak));
    G.pos(1, this.p.set(bean[0] + 0.05, bean[1] - 0.12, bean[2] - 0.1), 2.6);
    const hot = 0.85 + 0.15 * (hold4(f) % 2 ? 1 : 0.9);
    G.col(1, c.setRGB(1.0, 0.38 + 0.12 * pk.harder, 0.3), 0.55 * K.peak * hot * (0.6 + 0.4 * Math.max(pk.meme, 0.5)));
    for (let i = 0; i < 15; i++) G.col(2 + i, c.setRGB(1.0, 0.72, 0.4), 0.42 * (look.light.lit[0] > 1 ? 1 : 0.6));
    G.commit(true);
    void cam; void SHOTS;
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.spot.look(BLACK, 0, 0); this.spotM.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); }
}

// ============================================================================ STUDY
export class StudyFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows; private pool: Pool;
  constructor() {
    super();
    const R = this.root, D = STUDYD;
    this.shaft = new Shaft(R, 22); this.shaft.room([STUDY[0] - D.halfW, 0, STUDY[2] + D.backZ], [STUDY[0] + D.halfW, D.ceilY, STUDY[2] + D.frontZ], STUDY); this.shaft.shape([0.55, 1.0], 0.04, 0.22, 0.55);
    this.motes = new Motes(R, this.shaft, 55, 2201, 0.9);
    this.mist = new Mist(R, V(STUDY, -0.6, 0, -1.4), 4.4, 2.6, 0.1, 1.8, 3);
    this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(STUDY, 0.48, 1.0, 0.0), s: 0.7, bias: 0.05 },                                                         // 0 the oil lamp's glow
      { p: V(STUDY, (SWIN.x0 + SWIN.x1) / 2, (SWIN.y0 + SWIN.y1) / 2, D.backZ + 0.15), s: 2.2, bias: 0 },            // 1 the window's bloom
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), D = STUDYD, W = SWIN;
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "nat"), 0.3)];
    const ww = W.x1 - W.x0;
    this.shaft.windows(V(STUDY, (W.x0 + W.x1) / 2, (W.y0 + W.y1) / 2 - 0.15, D.backZ + 0.04), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), ww * 0.9, W.y1 - W.y0 - 0.3, 1, ww, d, 6.5, 0.45);
    this.shaft.guard(faces);
    c.set(look.light.sunCol); this.shaft.look(c, 0.6 * K.shafts, t); this.motes.follow(this.shaft); this.motes.look(c, 0.6 * K.motes, t);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(1.0, 0.75, 0.6), 0.3); this.mist.look(c, 0.1 * K.haze, t);
    c.setRGB(1.0, 0.7, 0.36); this.pool.set(V(STUDY, 0.4, 0.79, 0.0), 0.5, 0.4, c, 0.25 * K.rim);
    this.G.col(0, c.setRGB(1.0, 0.72, 0.4), 0.38 * K.rim); this.G.col(1, c.setRGB(1.0, 0.8, 0.5), 0.12 * K.shafts);
    this.G.commit(true);
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); }
}

// ============================================================================ HEAD (Brain HQ + the cheek room)
export class HeadFx extends PlaceFx {
  private beamA: Shaft; private beamB: Shaft; private earL: Shaft; private earR: Shaft; private mistHq: Mist; private mistC: Mist; private G: Glows; private pool: Pool; private bulb: THREE.Mesh;
  constructor() {
    super();
    const R = this.root, D = HEADD, hlo: THREE.Vector3Tuple = [HEAD[0] - D.halfW, HQ_FLOOR, HEAD[2] + HQ_BACK], hhi: THREE.Vector3Tuple = [HEAD[0] + D.halfW, D.hqCeil, HEAD[2] + D.frontZ];
    const clo: THREE.Vector3Tuple = [HEAD[0] - D.halfW, 0, HEAD[2] + D.cheekBack], chi: THREE.Vector3Tuple = [HEAD[0] + D.halfW, CHEEK_CEIL, HEAD[2] + 3.6];
    this.beamA = new Shaft(R, 18); this.beamA.room(hlo, hhi, HEAD); this.beamA.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.beamB = new Shaft(R, 18); this.beamB.room(hlo, hhi, HEAD); this.beamB.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.earL = new Shaft(R, 16); this.earL.room(clo, chi, HEAD); this.earL.shape([0.6, 1.0], 0.04, 0.25, 0.3);
    this.earR = new Shaft(R, 16); this.earR.room(clo, chi, HEAD); this.earR.shape([0.6, 1.0], 0.04, 0.25, 0.3);
    this.mistHq = new Mist(R, V(HEAD, 0, HQ_FLOOR, -0.4), 7.4, 5, 0.05, 1.4, 3);
    this.mistC = new Mist(R, V(HEAD, 0, 0, -0.5), 7.4, 5.6, 0.05, 1.5, 3);
    this.pool = new Pool(R);
    const W = CHEEKWIN_L;
    this.G = new Glows(R, [
      { p: V(HEAD, -1.3, HEADD.hqCeil - 0.87, -1.0), s: 0.9, bias: 0.05 }, { p: V(HEAD, 1.6, HEADD.hqCeil - 0.87, 0.9), s: 0.9, bias: 0.05 },   // 0, 1 pendants
      { p: V(HEAD, ALARM_L[0], ALARM_L[1], ALARM_L[2]), s: 1.3, bias: 0.15 },                                   // 2 the beacon's glow
      { p: V(HEAD, STATUS_L[0], STATUS_L[1], STATUS_L[2] + 0.05), s: 2.0, bias: 0 },                             // 3 the status board's glow
      ...Array.from({ length: 5 }, () => ({ p: V(HEAD, TUBE_X, 7, TUBE_Z), s: 0.5, bias: 0.05 })),               // 4..8 the capsule trail
      { p: V(HEAD, W[0], W[1], W[2] + 0.25), s: CHEEKWIN_D * 1.9, bias: 0 },                                     // 9 the CHEEK WINDOW's bloom
      { p: V(HEAD, EARL_L[0], EARL_L[1], EARL_L[2]), s: 2.0, bias: 0.25 }, { p: V(HEAD, EARR_L[0], EARR_L[1], EARR_L[2]), s: 2.0, bias: 0.25 },   // 10, 11 the ear lamps
      { p: V(HEAD, 0, 1, -2), s: 0.9, bias: 0.1 },                                                                // 12 JOLT's crackle
      { p: V(HEAD, -1.8, CHEEK_CEIL - 0.16, 0.8), s: 0.6, bias: 0.05 }, { p: V(HEAD, 1.8, CHEEK_CEIL - 0.16, 0.8), s: 0.6, bias: 0.05 },   // 13, 14 caged bulbs
    ], 0.5);
    this.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.08, 0.1), fog: false }));
    this.bulb.frustumCulled = false; this.bulb.visible = false; R.add(this.bulb);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, G = this.G, hq = hqAt(id, t), vn = veinAt(id, t), jl = joltAt(id, t), cap = capsuleAt(id, t);
    this.root.visible = true;
    const cy = cam.position.y, top = cy > HQ_FLOOR - 0.3 ? 1 : cy > CHEEK_CEIL ? smooth((cy - CHEEK_CEIL) / (HQ_FLOOR - 0.3 - CHEEK_CEIL)) : 0, low = 1 - top;
    const faces: G4[] = [g4(headAt(id, t, "op"), 0.3), g4(headAt(id, t, "worker"), 0.3), g4(headAt(id, t, "jolt"), 0.2)];
    // ---- HQ: the RED ALERT beacon: two opposed beams rotating about the vertical (never a strobe), its glow + bulb ----
    const ak = hq.alarm * K.alarm, a = t * 2 * Math.PI * 1.1, bp = V(HEAD, ALARM_L[0], ALARM_L[1], ALARM_L[2]);
    for (const [S, ph] of [[this.beamA, 0], [this.beamB, Math.PI]] as [Shaft, number][]) {
      const bd = new THREE.Vector3(Math.cos(a + ph), -0.22, Math.sin(a + ph)).normalize();
      S.cone(bp, bd, 5.5, 0.08, 1.0, 0.8); S.guard(faces); S.look(c.setRGB(1.0, 0.1, 0.14), 0.95 * ak * top, t);   // (qa) a bit stronger sweeping beams
    }
    this.bulb.position.copy(bp); this.bulb.visible = ak > 0.02 && top > 0.1; this.bulb.scale.setScalar(Math.max(0.001, smooth(ak * 2)));
    G.col(2, c.setRGB(1.0, 0.05, 0.06), 0.4 * ak * top * (0.8 + 0.2 * Math.cos(a)));
    G.col(0, c.setRGB(1.0, 0.8, 0.5), 0.3 * top * (1 - 0.5 * ak)); G.col(1, c.setRGB(1.0, 0.8, 0.5), 0.3 * top * (1 - 0.5 * ak));
    G.col(3, c.setRGB(0.3 + 0.7 * hq.alarm, 0.95 - 0.8 * hq.alarm, 0.5 - 0.35 * hq.alarm), 0.16 * top);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(1.0, 0.75, 0.8), 0.5); this.mistHq.look(c, 0.08 * K.haze * top, t);
    // ---- the capsule's light trail down the glass tube (372-412) ----
    const fall = cap.s > 0.001 && cap.s < 0.999 ? 1 : 0;
    for (let i = 0; i < 5; i++) {
      const lag = i * 0.045, s2 = Math.max(0, cap.s - lag), y = 7.0 + (1.0 - 7.0) * s2;
      G.pos(4 + i, this.p.set(HEAD[0] + TUBE_X, y + 0.2 * i * fall, HEAD[2] + TUBE_Z + 0.05), 0.55 - 0.07 * i);
      G.col(4 + i, c.setRGB(1.0, 0.9, 0.45), fall * (0.5 - 0.08 * i) * smooth(cap.s / 0.08));
    }
    // ---- the CHEEK ROOM: the window's red bloom + floor pool (flush + throb), the ear lamps, JOLT's crackle, bulbs, haze ----
    const fl = vn.flush, th = 0.5 + 0.5 * vn.throb, W = CHEEKWIN_L;
    G.col(9, c.setRGB(1.0, 0.22 + 0.25 * (1 - fl), 0.24 + 0.2 * (1 - fl)), low * K.flood * (0.05 + 0.28 * fl * (0.85 + 0.15 * th)));
    c.setRGB(1.0, 0.3, 0.3); this.pool.set(V(HEAD, W[0], 0.01, W[2] + 1.4), 2.0, 1.3, c, low * K.flood * 0.35 * fl * (0.85 + 0.15 * th));
    const ek = vn.ears;
    G.col(10, c.setRGB(1.0, 0.04, 0.03), 1.0 * ek * low); G.col(11, c.setRGB(1.0, 0.04, 0.03), 1.0 * ek * low);   // (qa B) a saturated brake-light bloom
    for (const [S, E, sx] of [[this.earL, EARL_L, 1], [this.earR, EARR_L, -1]] as [Shaft, THREE.Vector3Tuple, number][]) {
      S.cone(V(HEAD, E[0] + sx * 0.15, E[1], E[2]), new THREE.Vector3(sx, -0.25, 0.35).normalize(), 3.2, 0.5, 1.2, 0.85); S.guard(faces);
      S.look(c.setRGB(1.0, 0.06, 0.06), 0.42 * ek * low, t);
    }
    const jp = jl.p, zk = jl.zap > 0.02 ? (hold4(f) % 2 ? 1 : 0.62) * jl.zap : 0;
    G.pos(12, this.p.set(jp[0], jp[1], jp[2] + 0.1), 1.1);
    G.col(12, c.setRGB(1.0, 0.9, 0.35), 0.55 * zk * low);
    G.col(13, c.setRGB(1.0, 0.82, 0.55), 0.3 * low); G.col(14, c.setRGB(1.0, 0.82, 0.55), 0.3 * low);
    c.setRGB(0.7, 0.66, 1.0); this.mistC.look(c, 0.09 * K.haze * low, t);   // (qa B) a cool lilac haze (blue shade)
    G.commit(true);
  }
  hide() { super.hide(); for (const S of [this.beamA, this.beamB, this.earL, this.earR]) S.look(BLACK, 0, 0); this.mistHq.look(BLACK, 0, 0); this.mistC.look(BLACK, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.bulb.visible = false; this.G.commit(false); }
}

// ============================================================================ CORR
export class CorrFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private refl: Pool; private refl2: Pool; private pool: Pool; private G: Glows;
  constructor() {
    super();
    const R = this.root, D = CORRD;
    this.shaft = new Shaft(R, 26); this.shaft.room([CORR[0] - D.halfW, 0, CORR[2] + CORR_END], [CORR[0] + D.halfW, D.h, CORR[2] + D.frontZ], CORR); this.shaft.shape([0.65, 1.0], 0.02, 0.2, 0.5);
    this.motes = new Motes(R, this.shaft, 80, 3301, 1.0);
    this.mist = new Mist(R, V(CORR, 0, 0, -12), 4.2, 18, 0.05, 1.6, 3);
    this.refl = new Pool(R); this.refl2 = new Pool(R); this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(CORR, (FWIN.x0 + FWIN.x1) / 2, 0.9, CORR_END + 0.3), s: 3.2, bias: 0 },                               // 0 the low sun's bloom in the far window
      { p: V(CORR, 0, 1.4, -1.4), s: 2.6, bias: -0.35 },                                                          // 1 BEAN's glow halo (behind him)
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), W = FWIN;
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "bean"), 0.3), g4(headAt(id, t, "pip"), 0.3), g4(headAt(id, t, "teaser"), 0.3)];
    // the low sun STREAK: a dusty beam down the corridor from the far window (the window's lower part: the low sun)
    this.shaft.windows(V(CORR, (W.x0 + W.x1) / 2, W.y0 + 0.75, CORR_END + 0.05), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), (W.x1 - W.x0) * 0.95, 1.4, 1, W.x1 - W.x0, d, 27, 0.5);
    this.shaft.guard(faces);
    c.set(look.light.sunCol); this.shaft.look(c, 0.2 * K.streak, t); this.motes.follow(this.shaft); this.motes.look(c, 0.45 * K.motes, t);
    // its long glossy reflection on the polished floor (two soft elongated pools along the streak)
    c.set(look.light.sunCol);
    this.refl.set(V(CORR, (W.x0 + W.x1) / 2 + 0.35, 0.006, -9.5), 0.75, 9.0, c, 0.2 * K.streak);
    this.refl2.set(V(CORR, (W.x0 + W.x1) / 2 + 0.55, 0.007, -3.5), 0.6, 4.5, c, 0.1 * K.streak);
    // the cool blue haze far down the corridor
    c.setRGB(0.45, 0.58, 1.0).lerp(this.c2.set(look.light.sunCol), K.glow * 0.5); this.mist.look(c, 0.12 * K.haze, t);
    this.G.col(0, c.set(look.light.sunCol), 0.35 * K.streak);
    // BEAN's GLOW (blushAt.glow): a warm red pool round his feet + a soft halo behind him
    const gl = blushAt(id, t).glow * K.glow, B = beanAt(id, t), bh = headAt(id, t, "bean");
    c.setRGB(1.0, 0.36, 0.26); this.pool.set(new THREE.Vector3(B[0], B[1] + 0.008, B[2] + 0.15), 1.7, 1.3, c, 0.8 * gl);
    this.G.pos(1, this.p.set(bh[0], bh[1] - 0.35, bh[2] - 0.08), 3.0);
    this.G.col(1, c.setRGB(1.0, 0.4, 0.26), 0.75 * gl);   // (qa B) a proper lamp halo
    this.G.commit(true);
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); for (const P of [this.refl, this.refl2, this.pool]) P.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); }
}
