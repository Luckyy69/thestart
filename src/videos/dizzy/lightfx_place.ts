// OWNER: agent a (sets + looks). The EAR (cavern + BRAIN HQ, shots 2 + 5) and STAGE (shot 4) visible-light layers (all NOINK,
// additive, deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded). Technique: headrush
// lightfx_body.ts (key shafts, mist, caustics, glows, beacons) on lightfx_kit.
//   EAR  : a warm hazy KEY shaft raking in from the ear-canal funnel (+ motes), aqua-pink MIST, CAUSTICS from the glossy canals on
//          the back wall + floor (they swirl faster with |earAt.flow|), a glow in the ampulla, the nerve's signal pulse (a head
//          + tail racing up nerveAt), glistening DRIPS falling off the stalactites (more on the lurch); HQ: the EYES screen's
//          cool glow + wall wash, pendant glows, a lavender haze; "panic": 6 flashing red / magenta panel lamps (5-frame holds)
//          + one sweeping beacon; "calm" (shot 5): a warm tea-lamp pool + glow, the fairy lights' warmth.
//   STAGE: the warm follow-SPOT cone on the dancer + its floor pool, a warm amber KEY shaft from upstage-left (the low sun, long
//          shadows toward the house), cool blue HAZE low over the deck, footlight + ghost-light glows, the flown sun's warm
//          glow -> the moon's cool glow (sunPropAt), the scan lightbox's cold glow, a warm horizon glow on the cyc at "day".
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { EAR, STAGE, earAt, stageAt, hqAt, EYES_L, EYES_W, EYES_H, HQ_FLOOR, HQ_BACK, TOTAL, FPS, AMP_L, SCAN_L } from "./story";
import { EARD, STAGED, HQD } from "./sets_layout";
import { CANAL_AT, COCH_AT } from "./sets_ear";
import { headAt } from "./cast";
import { sunPropAt, scanAt } from "./props";
import { nerveAt, signalAt } from "./body";
import { Shaft, Motes, Glows, Pool, Mist, WallCaus, WallWash } from "./lightfx_kit";

const E = (x: number, y: number, z: number) => new THREE.Vector3(EAR[0] + x, y, z);
const S3 = (x: number, y: number, z: number) => new THREE.Vector3(STAGE[0] + x, y, z);
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const BZ = EARD.backZ, CE = EARD.ceilY;
/** caustic clock: integrates 0.35 + 1.6 |flow| per second, so the shimmer SWIRLS faster while the fluid rushes (a pure table) */
const CAUS: number[] = (() => { const a = [0]; for (let f = 0; f < TOTAL + 2; f++) a.push(a[f] + (0.35 + 1.6 * Math.abs(earAt(2, f / FPS).flow)) / FPS); return a; })();
const causT = (id: number, f: number) => { const x = Math.max(0, Math.min(TOTAL, f)), i = Math.floor(x); return id === 2 ? CAUS[i] + (CAUS[i + 1] - CAUS[i]) * (x - i) : (f / FPS) * 0.35; };
const DRIP: [number, number, number][] = [[-3.0, -2.3, 0.7], [0.5, -4.6, 0.7], [3.2, -3.6, 0.85], [-3.6, -3.7, 0.8]];   // stalactite tips (x, z, length)
const PANEL: [number, number][] = [[-0.9, 10.18], [0.2, 10.18], [1.8, 9.62], [-1.45, 8.62], [0.62, 8.62], [2.12, 8.28]];

export class EarFx {
  root = new THREE.Group();
  private key: Shaft; private keyM: Motes; private hqBeam: Shaft; private hqBeamM: Motes; private bea: Shaft; private beaM: THREE.Mesh;
  private mist: Mist; private hqMist: Mist; private causW: WallCaus; private causF: WallCaus; private wash: WallWash; private teaPool: Pool; private G: Glows;
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3();
  constructor() {
    const R = this.root, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
    const lo: THREE.Vector3Tuple = [EAR[0] + EARD.x0, 0, BZ + 0.05], hi: THREE.Vector3Tuple = [EAR[0] + EARD.x1, CE, 3.2];
    this.key = new Shaft(R, 22); this.key.room(lo, hi, [EAR[0], 0, 0]); this.key.shape([0.55, 1.0], 0.05, 0.26, 0.55);
    this.keyM = new Motes(R, this.key, 28, 411, 1.0);
    this.hqBeam = new Shaft(R, 20); this.hqBeam.room([EAR[0] + HQD.x0, HQ_FLOOR, HQ_BACK + 0.03], [EAR[0] + HQD.x1, HQD.ceilY, 2.6], [EAR[0], HQ_FLOOR, 0]); this.hqBeam.shape([0.6, 1.0], 0.06, 0.25, 0.5);
    this.hqBeamM = new Motes(R, this.hqBeam, 16, 513, 1.0);
    this.mist = new Mist(R, E(0, 0, -1.8), 8.4, 6.0, 0.05, 1.5, 3);
    this.causW = new WallCaus(R, E(0, 2.8, BZ + 0.05), X, Y, 7.8, 5.7);
    this.causF = new WallCaus(R, E(0, 0.014, -2.2), X, new THREE.Vector3(0, 0, -1), 7.8, 5.0);
    this.hqMist = new Mist(R, E(0, HQ_FLOOR, -0.8), 4.8, 2.8, 0.05, 1.3, 3);
    this.wash = new WallWash(R, E(EYES_L[0], EYES_L[1], HQ_BACK + 0.012), X, Y, EYES_W + 0.2, EYES_H + 0.2, 0.7, 0.004);
    this.teaPool = new Pool(R);
    this.bea = new Shaft(R, 16); this.bea.room([EAR[0] + HQD.x0, HQ_FLOOR, HQ_BACK + 0.03], [EAR[0] + HQD.x1, HQD.ceilY, 2.6], [EAR[0], HQ_FLOOR, 0]); this.bea.shape([0.7, 1.0], 0.03, 0.3, 0.2);
    this.beaM = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.15, 0.3), fog: false }));
    this.beaM.position.copy(E(-2.15, 10.2, HQ_BACK + 0.12)); this.beaM.frustumCulled = false; this.beaM.visible = false; R.add(this.beaM);
    const q = this.p;
    this.G = new Glows(R, [
      { p: E(AMP_L[0], AMP_L[1] + 0.2, AMP_L[2] + 0.5), s: 2.4, bias: 0 },                                  // 0 the ampulla's glow on the cupula
      ...[0, 1, 2, 3, 4].map(() => ({ p: q.clone(), s: 1.0, bias: 0 })),                                   // 1..5 the nerve pulse (head + tail)
      { p: E(CANAL_AT[0], CANAL_AT[1], BZ + 0.3), s: 3.4, bias: 0.05 },                                    // 6 the ear-canal mouth's halo
      ...DRIP.map(([x, z]) => ({ p: E(x, CE - 1, z), s: 0.12, bias: 0.05 })),                                // 7..10 drips
      { p: E(EYES_L[0], EYES_L[1] - 0.1, -1.3), s: 2.8, bias: 0 },                                           // 11 the EYES screen on the room
      ...PANEL.map(([x, y]) => ({ p: E(x, y, HQ_BACK + 0.1), s: 0.42, bias: 0.04 })),                         // 12..17 the panic lamps
      { p: E(-2.03, 8.98, -1.6), s: 1.3, bias: 0.05 },                                                      // 18 the tea lamp
      { p: E(-1.2, 10.2, -0.8), s: 1.1, bias: 0.05 }, { p: E(1.2, 10.2, -0.8), s: 1.1, bias: 0.05 },        // 19, 20 the pendants
      { p: E(COCH_AT[0], COCH_AT[1], BZ + 0.9), s: 2.0, bias: 0 },                                           // 21 the cochlea's blush
    ], 0.5);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const R = this.root, c = this.c, c2 = this.c2, cy = cam.position.y, e = earAt(id, t), hq = hqAt(id, t), d = sunDir.clone().negate().normalize();
    R.visible = true;
    const cav = cy < 6.0 ? 1 : cy < 7.4 ? 1 - smooth((cy - 6.0) / 1.4) : 0, top = cy > 6.4 ? Math.min(1, (cy - 6.4) / 1.2) : 0;
    const faces: G4[] = (["earguy", "hair0", "hair1", "hair3"] as const).map((w) => g4(headAt(id, t, w), 0.34));
    const hfaces: G4[] = (["op", "eyeguy", "dop"] as const).map((w) => g4(headAt(id, t, w), 0.34));
    const tt = causT(id, f);
    // ---- the cavern: the key shaft from the ear-canal mouth, motes, mist, caustics ----
    const start = E(CANAL_AT[0], CANAL_AT[1], BZ + 0.1);
    this.key.cone(start, d, 10.5, 0.74, 1.05, 0.8); this.key.guard(faces);
    c.set(look.light.sunCol); this.key.look(c, 0.4 * K.key * cav, t); this.keyM.follow(this.key); this.keyM.look(c, 0.4 * K.key * cav, t);
    c.set(look.light.sunCol).lerp(c2.setRGB(0.7, 0.9, 1.0), 0.55);
    this.mist.look(c, 0.17 * K.mist * cav, t);
    this.hqBeam.windows(E(HQD.x0 + 0.04, 9.05, -0.9), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 1.0, 1.4, 1, 1.2, d, 6.5, 0.7); this.hqBeam.guard(hfaces);
    c.set(look.light.sunCol); this.hqBeam.look(c, 0.5 * (K.key + 0.2) * top, t); this.hqBeamM.follow(this.hqBeam); this.hqBeamM.look(c, 0.5 * (K.key + 0.2) * top, t);
    c.set(look.light.sunCol).lerp(c2.setRGB(0.7, 0.9, 1.0), 0.55);
    c.setRGB(0.5, 0.92, 1.0);
    this.causW.look(c, 0.36 * K.caus * cav, tt); this.causF.look(c2.setRGB(0.6, 0.95, 1.0), 0.28 * K.caus * cav, tt, 0.0);
    // ---- glows ----
    const G = this.G, bk = c2.setRGB(0, 0, 0);
    for (let i = 0; i < 22; i++) G.col(i, bk, 0);
    G.col(0, c.setRGB(1.0, 0.55, 0.62), cav * K.glow * (0.22 + 0.16 * Math.abs(e.bend)));
    G.col(6, c.setRGB(1.0, 0.78, 0.55), cav * K.glow * 0.42);
    G.col(21, c.setRGB(1.0, 0.55, 0.6), cav * K.glow * 0.2);
    // the nerve signal: a bright head + a fading tail along nerveAt (earAt.signal 0..1 = progress along the cable)
    const SG = signalAt(id, t), sg = SG.s, on = SG.k; // (cam) body signalAt: fades in/out, never pops
    for (let i = 0; i < 5; i++) {
      const u = Math.max(0, sg - i * 0.03), pp = nerveAt(u);
      G.pos(1 + i, this.p.set(pp[0], pp[1], pp[2] + 0.12), 1.3 - 0.18 * i);
      G.col(1 + i, c.setRGB(1.0, 0.85 + 0.03 * i, 0.4 + 0.12 * i), on * (0.62 - 0.11 * i));
    }
    // drips: a bead falling off each stalactite tip (period ~1.9 s, out of step), faster on the lurch
    DRIP.forEach(([x, z, l], i) => {
      const per = 1.9 - 0.7 * e.spin, g = (((t / per + i * 0.27) % 1) + 1) % 1, tip = CE - 0.2 - l, y = tip - (tip + 0.05) * g * g, a = smooth(g / 0.12) * (1 - smooth((g - 0.9) / 0.1));
      G.pos(7 + i, this.p.set(EAR[0] + x, y, z + 0.05), 0.12 + 0.05 * (1 - g));
      G.col(7 + i, c.setRGB(0.8, 0.95, 1.0), cav * a * 0.7);
    });
    // ---- BRAIN HQ: the EYES screen's glow + wall wash, pendants, haze, panic lamps + beacon, the tea lamp ----
    const scr = 0.8 + 0.2 * (hq.whirl > 0.5 ? Math.sin(f * 0.9) : 1);
    G.col(11, c.setRGB(0.55, 0.72, 0.98), top * 0.2 * scr * (K.glow > 0.2 ? 1 : 0.6));
    this.wash.look(c.setRGB(0.5, 0.68, 0.98), top * 0.34 * scr);
    c.setRGB(0.8, 0.7, 1.0);
    this.hqMist.look(c, 0.2 * (K.mist + 0.6 * K.tea) * top, t);
    G.col(19, c.setRGB(1.0, 0.8, 0.5), top * 0.3 * (look.light.lit[0] > 1.3 ? 1 : 0.7)); G.col(20, c.setRGB(1.0, 0.8, 0.5), top * 0.3 * (look.light.lit[0] > 1.3 ? 1 : 0.7));
    const pn = K.beacon, cols: [number, number, number][] = [[1.0, 0.12, 0.1], [1.0, 0.1, 0.55], [1.0, 0.4, 0.1]];
    PANEL.forEach((_, i) => { const ci = (Math.floor(f / 5) + i * 2) % 3, on2 = (Math.floor(f / 5) + i) % 2 === 0 ? 1 : 0.28; G.col(12 + i, c.setRGB(...cols[ci]), top * pn * 0.55 * on2); });
    const a = t * 5.6, bd = new THREE.Vector3(Math.cos(a), -0.05, Math.sin(a) * 0.9 + 0.15).normalize(), bk2 = top * pn, grow = smooth(pn * 2);
    this.bea.cone(E(-2.15, 10.2, HQ_BACK + 0.12), bd, 4.4, 0.1, 0.9, 0.85); this.bea.guard(hfaces); this.bea.look(c.setRGB(1.0, 0.14, 0.2), 0.8 * bk2, t);
    this.beaM.visible = grow > 0.02 && top > 0.1; this.beaM.scale.setScalar(Math.max(0.001, grow));
    G.col(18, c.setRGB(1.0, 0.72, 0.4), top * K.tea * 0.9);
    this.teaPool.set(this.p.set(EAR[0] - 1.55, HQ_FLOOR + 0.66, -1.3), 0.95, 0.8, c.setRGB(1.0, 0.68, 0.36), 0.42 * K.tea * top); // (qa) a stronger, wider warm pool toward her chair
    G.commit(true);
  }
  hide() {
    const c = this.c.setRGB(0, 0, 0);
    this.key.look(c, 0, 0); this.keyM.look(c, 0, 0); this.hqBeam.look(c, 0, 0); this.hqBeamM.look(c, 0, 0); this.mist.look(c, 0, 0); this.hqMist.look(c, 0, 0); this.causW.look(c, 0, 0); this.causF.look(c, 0, 0); this.wash.look(c, 0);
    this.bea.look(c, 0, 0); this.beaM.visible = false; this.teaPool.set(this.p.set(0, -50, 0), 1, 1, c, 0); this.G.commit(false); this.root.visible = false;
  }
}

export class StageFx {
  root = new THREE.Group();
  private spot: Shaft; private spotM: Motes; private keyS: Shaft; private mist: Mist; private pool: Pool; private G: Glows;
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3();
  constructor() {
    const R = this.root;
    const lo: THREE.Vector3Tuple = [STAGE[0] + STAGED.x0 - 1, 0, STAGED.cycZ + 0.05], hi: THREE.Vector3Tuple = [STAGE[0] + STAGED.x1 + 1, STAGED.flyY, 5.5];
    this.spot = new Shaft(R, 24); this.spot.room(lo, hi, [STAGE[0], 0, 0]); this.spot.shape([0.7, 1.0], 0.06, 0.28, 0.45);
    this.spotM = new Motes(R, this.spot, 30, 611, 1.0);
    this.keyS = new Shaft(R, 22); this.keyS.room(lo, hi, [STAGE[0], 0, 0]); this.keyS.shape([0.6, 1.0], 0.05, 0.24, 0.55);
    this.mist = new Mist(R, S3(0, 0, -1.8), 10.5, 7.2, 0.04, 2.6, 4);
    this.pool = new Pool(R);
    this.G = new Glows(R, [
      { p: S3(0, 5, -4.7), s: 2.6, bias: 0 }, { p: S3(0, 5, -4.7), s: 2.4, bias: 0 },                      // 0 the sun, 1 the moon (moved per frame)
      { p: S3(SCAN_L[0], SCAN_L[1], SCAN_L[2] + 0.3), s: 2.8, bias: 0 },                                  // 2 the scan lightbox
      { p: S3(-2.4, 1.3, STAGED.cycZ + 0.2), s: 3.2, bias: 0 }, { p: S3(0.2, 1.2, STAGED.cycZ + 0.2), s: 3.6, bias: 0 }, { p: S3(2.6, 1.3, STAGED.cycZ + 0.2), s: 3.2, bias: 0 },   // 3..5 the cyc's horizon
      ...[-1.6, -0.8, 0, 0.8, 1.6].map((x) => ({ p: S3(x, 0.14, STAGED.apronZ - 0.17), s: 0.6, bias: 0.05 })),   // 6..10 the footlights
      { p: S3(-1.1, 1.17, -0.15), s: 0.7, bias: 0.04 },                                                   // 11 the ghost light
      { p: S3(0, 6.4, -4.9), s: 6.0, bias: 0 },                                                           // 12 a deep-blue zenith wash on the cyc
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, c2 = this.c2, st = stageAt(id, t), sp = sunPropAt(id, t), sc = scanAt(id, t), d = sunDir.clone().negate().normalize();
    this.root.visible = true;
    const head = headAt(id, t, "dancer"), face = g4(head, 0.42);
    const sp0 = S3(0.25, STAGED.flyY - 0.4, 3.4), tgt = new THREE.Vector3(head[0], 0.6, head[2]);
    const sd = tgt.clone().sub(sp0), len = sd.length(); sd.normalize();
    this.spot.cone(sp0, sd, len * 1.08, 0.12, 0.95, 0.9); this.spot.guard([face]);
    c.setRGB(1.0, 0.84, 0.58); this.spot.look(c, 0.85 * K.spot, t); this.spotM.follow(this.spot); this.spotM.look(c, 0.55 * K.spot, t);
    this.keyS.cone(S3(-4.6, 3.6, STAGED.cycZ + 0.3), d, 12.5, 0.55, 1.9, 0.9); this.keyS.guard([face]);
    c.set(look.light.sunCol); this.keyS.look(c, 0.2 * K.haze, t);
    c.setRGB(0.5, 0.68, 1.0); this.mist.look(c, 0.12 * K.haze, t);
    c.setRGB(1.0, 0.8, 0.55); this.pool.set(this.p.set(head[0], 0.016, head[2]), 1.25, 0.9, c, 0.82 * K.spot); // (cam) the follow-spot pool must read from the house
    const G = this.G, bk = c2.setRGB(0, 0, 0);
    for (let i = 0; i < 13; i++) G.col(i, bk, 0);
    G.pos(0, this.p.set(sp.sun[0], sp.sun[1], sp.sun[2] + 0.5)); G.pos(1, this.p.set(sp.moon[0], sp.moon[1], sp.moon[2] + 0.5));
    G.col(0, c.setRGB(1.0, 0.72, 0.4), sp.sunOn * K.glow * 0.62); G.col(1, c.setRGB(0.6, 0.72, 1.0), sp.moonOn * K.glow * 0.5);
    G.pos(2, this.p.set(sc[0], sc[1], sc[2] + 0.35)); G.col(2, c.setRGB(0.6, 0.9, 1.0), K.glow * Math.min(1, st.drop * 1.2) * 0.34 * (1 - 0.35 * st.shrink));
    const wm = Math.min(1, st.day * 2) * (1 - Math.min(1, Math.max(0, st.day * 2 - 1)));
    for (let i = 3; i < 6; i++) G.col(i, c.setRGB(1.0, 0.6, 0.42), K.glow * wm * 0.4);
    for (let i = 6; i < 11; i++) G.col(i, c.setRGB(1.0, 0.75, 0.42), K.glow * 0.24);
    G.col(11, c.setRGB(1.0, 0.86, 0.55), K.glow * 0.34);
    G.col(12, c.setRGB(0.3, 0.4, 1.0), K.glow * 0.2);
    G.commit(true);
  }
  hide() {
    const c = this.c.setRGB(0, 0, 0);
    this.spot.look(c, 0, 0); this.spotM.look(c, 0, 0); this.keyS.look(c, 0, 0); this.mist.look(c, 0, 0); this.pool.set(this.p.set(0, -50, 0), 1, 1, c, 0); this.G.commit(false); this.root.visible = false;
  }
}
