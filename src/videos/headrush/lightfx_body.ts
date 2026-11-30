// OWNER: agent a (sets + looks). The BODY CITY's light you can see (shots 2 + 4; world coords at BODY = (2000,0,0)):
// per level a warm hazy KEY shaft slanting from the high front-left along the frozen sun (+ dust motes), a rosy MIST over the
// pool + heart decks, red CAUSTICS on the pool wall + the hall's ceiling, the heart's pulsing glow, the EYES screen's glow +
// wall wash (dims with grey), the neon wash, the battery's LOW glow, portholes + lamps, a streak racing up the tube, and in
// "turbo" the spinning red ALARM beacons (body + sweeping cone + pulsing glow, one per level). Only the level near the
// camera pays for its shafts. Everything NOINK, additive, deterministic; faces + text are guarded.
import * as THREE from "three";
import { BODY, V3 as P3, EYES_L, EYES_W, EYES_H, BATT_L, HEART_L, bodyAt, neckAt, TUBE_X, TUBE_Z, TUBE_Y0, TUBE_Y1, NECK_DECK, HQ_FLOOR, HEART_DECK } from "./story";
import { LookDef } from "./looks";
import { headAt } from "./cast";
import { Shaft, Motes, Glows, Mist, WallCaus, WallWash } from "./lightfx_kit";
import { BODYD, HQD } from "./sets_layout";

const v = (x: number, y: number, z: number) => new THREE.Vector3(BODY[0] + x, y, z);
const BZ = BODYD.backZ, NECKBZ = -1.95;
/** the levels: [name, y0, y1 (the hall's top), beacon pos (local x, y)] */
const LV = [
  { y0: 0, y1: 4.3, bx: 1.95, by: 2.7, bz: BZ + 0.12 },
  { y0: HEART_DECK, y1: NECK_DECK - 0.5, bx: -2.3, by: 7.9, bz: BZ + 0.12 },
  { y0: NECK_DECK, y1: 11.3, bx: 1.5, by: 11.15, bz: -1.8 },
  { y0: HQ_FLOOR, y1: HQD.ceilY, bx: -2.15, by: 15.75, bz: HQD.backZ + 0.12 },
] as const;
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export type BK = { key: number; mist: number; caus: number; glow: number; beacon: number };
export class BodyFx {
  root = new THREE.Group();
  private key: Shaft[] = []; private keyM: Motes[] = []; private bea: Shaft[] = [];
  private mists: Mist[] = []; private caus: WallCaus[] = []; private G: Glows; private screenWash: WallWash; private neonWash: WallWash;
  private beaconMesh: THREE.Mesh[] = []; private beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.15, 0.1), fog: false });
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3();
  constructor() {
    const R = this.root;
    LV.forEach((L, i) => {
      const k = new Shaft(R, 18); k.room([BODY[0] - 2.8, L.y0, BZ + 0.03], [BODY[0] + 2.8, L.y1, 3.2], [BODY[0], L.y0, 0]); k.shape([0.5, 1.0], 0.08, 0.22, 0.55);
      this.key.push(k); this.keyM.push(new Motes(R, k, 18, 801 + i, 1.0));
      const b = new Shaft(R, 16); b.room([BODY[0] - 2.8, L.y0, BZ + 0.03], [BODY[0] + 2.8, L.y1, 2.6], [BODY[0], L.y0, 0]); b.shape([0.7, 1.0], 0.03, 0.3, 0.2);
      this.bea.push(b);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), this.beaconMat);
      m.position.copy(v(L.bx, L.by, L.bz)); m.frustumCulled = false; m.visible = false; R.add(m); this.beaconMesh.push(m);
    });
    // rosy mist drifting over the pool deck + the heart deck
    this.mists.push(new Mist(R, v(0, 0, -0.9), 5.4, 3.0, 0.12, 0.85, 3), new Mist(R, v(0, HEART_DECK, -0.8), 5.4, 3.2, 0.1, 0.8, 3));
    // red water caustics: the pool's tiled back wall + the underside of the heart deck
    const wall = new WallCaus(R, v(0, 0.7, BZ + 0.035), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 5.2, 1.0);
    const ceil = new WallCaus(R, v(0, HEART_DECK - 0.46, -0.9), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1), 5.4, 3.0);
    this.caus.push(wall, ceil);
    const E = EYES_L;
    this.screenWash = new WallWash(R, v(E[0], E[1], HQD.backZ + 0.012), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), EYES_W + 0.2, EYES_H + 0.2, 0.7, 0.004);
    this.neonWash = new WallWash(R, v(-0.1, 11.0, NECKBZ + 0.01), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 1.5, 0.5, 0.6, 0.004);
    // glows (see the index list in update)
    this.G = new Glows(R, [
      { p: v(HEART_L[0], HEART_L[1], HEART_L[2] + 0.5), s: 3.0, bias: 0 },        // 0 the heart
      { p: v(E[0], E[1] - 0.1, -1.4), s: 2.6, bias: 0 },                          // 1 the screen on the room
      { p: v(-0.1, 11.0, -1.6), s: 2.2, bias: 0 },                                // 2 the neon
      { p: v(BATT_L[0], BATT_L[1] - 0.3, -1.8), s: 1.0, bias: 0 },                // 3 the battery
      ...LV.map((L) => ({ p: v(L.bx, L.by, L.bz + 0.2), s: 1.4, bias: 0.05 })),  // 4..7 the beacons
      ...[0, 1, 2, 3, 4].map(() => ({ p: v(TUBE_X, 1, TUBE_Z), s: 1.0, bias: 0 })), // 8..12 the tube streak
      { p: v(-1.35, 3.4, BZ + 0.4), s: 1.2, bias: 0 }, { p: v(1.35, 3.4, BZ + 0.4), s: 1.2, bias: 0 }, // 13, 14 the portholes
      { p: v(-1.7, 15.2, -1.0), s: 1.3, bias: 0 }, { p: v(1.5, 15.2, -1.0), s: 1.3, bias: 0 },       // 15, 16 the pendants
      { p: v(-0.6, 8.0, -1.0), s: 1.4, bias: 0 }, { p: v(1.3, 8.0, -1.0), s: 1.4, bias: 0 },         // 17, 18 the caged lamps
    ], 0.5);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: BK) {
    const cy = cam.position.y, n = neckAt(id, t), b = bodyAt(id, t), c = this.c, c2 = this.c2;
    const d = sunDir.clone().negate().normalize();                      // the light's travel direction
    const heads: P3[] = (["worker", "op", "b0", "b1"] as const).map((w) => headAt(id, t, w));
    // ---- the key shafts + motes (only the level the camera is in) ----
    LV.forEach((L, i) => {
      const near = cy > L.y0 - 1.5 && cy < L.y1 + 2.5, k = near ? K.key : 0;
      const sh = this.key[i];
      const start = v(-2.1, L.y1 + 0.4, 3.0);
      sh.cone(start, d, 7.5, 1.0, 1.6, 0.85);
      sh.guard(heads.map((h): [number, number, number, number] => [h[0], h[1], h[2], 0.34]).slice(0, 4));
      c.set(look.light.sunCol); sh.look(c, 0.62 * k, t);
      this.keyM[i].follow(sh); this.keyM[i].look(c, 0.55 * k, t);
    });
    // ---- the mists ----
    c.set(look.light.sunCol).lerp(c2.setRGB(1, 0.62, 0.7), 0.5);
    this.mists[0].look(c, 0.3 * K.mist * (cy < 5.2 ? 1 : 0), t); this.mists[1].look(c, 0.26 * K.mist * (cy > 3 && cy < 9.3 ? 1 : 0), t);
    // ---- red caustics (the pool wall + ceiling), the water line is the pool's y 0 ----
    c.setRGB(1.0, 0.2, 0.22);
    this.caus[0].look(c, 0.38 * K.caus * (cy < 5 ? 1 : 0), t, 0.2); this.caus[1].look(c, 0.32 * K.caus * (cy < 6 ? 1 : 0), t);
    // ---- glows ----
    const G = this.G, black = this.p.set(0, 0, 0), bk = c2.setRGB(0, 0, 0);
    void black;
    for (let i = 0; i < 19; i++) G.col(i, bk, 0);
    // the heart: a warm red glow pulsing ka-THUMP with the crank (both shots)
    const crank = id === 2 ? b.crank : n.crank, beat = Math.pow(0.5 + 0.5 * Math.cos(crank * Math.PI * 2), 3);
    const lvlHeart = cy > 3 && cy < 9.6 ? 1 : 0;
    G.col(0, c.setRGB(1.0, 0.3, 0.22), lvlHeart * K.glow * (0.16 + 0.2 * beat + 0.12 * n.turbo));
    // the screen: a cool glow on the operator + a wash on the wall; grey drains it, relit snaps it on
    const grey = b.grey, scr = (1 - 0.6 * grey) * (id === 4 && n.relit > 0.5 ? 1.05 : 1), hq = cy > 11.5 ? 1 : 0;
    G.col(1, c.setRGB(0.55, 0.72, 0.95), hq * (0.18 + 0.12 * (1 - grey)) * (K.glow > 0.2 ? 1 : 0.6) * scr);
    this.screenWash.look(c.setRGB(0.5, 0.68, 0.95), hq * 0.34 * scr * (0.5 + 0.5 * Math.min(1, K.glow + 0.2)));
    // the neon + its wash (pink), flickering a little (never below 0.6)
    const neonLvl = cy > 8.4 && cy < 12.6 ? 1 : 0, flick = 0.9 + 0.1 * Math.sin(t * 7) * (n.turbo > 0.5 ? 2 : 1);
    G.col(2, c.setRGB(1.0, 0.25, 0.65), neonLvl * K.glow * 0.2 * flick);
    this.neonWash.look(c.setRGB(1.0, 0.25, 0.6), neonLvl * K.glow * 0.4 * flick);
    // the battery's LOW glow (red, blinks in 6-frame holds)
    const low = b.batt < 0.45 && Math.floor(f / 6) % 2 === 0 ? 1 : 0;
    G.col(3, c.setRGB(1.0, 0.12, 0.08), hq * low * 0.3);
    // the beacons: a spinning red body + a sweeping cone + a pulsing glow, one per level
    LV.forEach((L, i) => {
      const k = K.beacon * (cy > L.y0 - 1.5 && cy < L.y1 + 2.5 ? 1 : 0), a = t * 6.2 + i * 1.9, sw = this.bea[i];
      const bd = new THREE.Vector3(Math.cos(a), -0.04, Math.sin(a) * 0.9 + 0.1).normalize();
      sw.cone(v(L.bx, L.by, L.bz), bd, 4.2, 0.1, 0.85, 0.85);
      sw.guard(heads.map((h): [number, number, number, number] => [h[0], h[1], h[2], 0.34]).slice(0, 4));
      sw.look(c.setRGB(1.0, 0.16, 0.1), 0.85 * k, t);
      const pulse = 0.5 + 0.5 * Math.cos(a), grow = smooth(K.beacon * 2);
      G.col(4 + i, c.setRGB(1.0, 0.14, 0.08), k * (0.1 + 0.45 * pulse * pulse));
      const m = this.beaconMesh[i]; m.visible = grow > 0.02; m.scale.setScalar(Math.max(0.001, grow));
    });
    // the tube streak: on neckAt.shoot a bright head + a fading tail racing up the tube
    const s = n.shoot, on = id === 4 && s > 0.001 && s < 0.999 ? 1 : 0;
    for (let i = 0; i < 5; i++) {
      const u = Math.max(0, s - i * 0.035), y = TUBE_Y0 + (TUBE_Y1 - TUBE_Y0) * u;
      G.pos(8 + i, this.p.set(BODY[0] + TUBE_X, y, TUBE_Z + 0.1), 1.3 - 0.18 * i);
      G.col(8 + i, c.setRGB(1.0, 0.5 + 0.1 * i, 0.4 + 0.12 * i), on * (0.5 - 0.09 * i));
    }
    // portholes, pendants, caged lamps follow the look's lamp strength
    const lk = (K.glow > 0.2 ? 0.4 : 0.08) * (look.light.lit[0] > 1.6 ? 1 : 0.5);
    G.col(13, c.setRGB(1.0, 0.8, 0.5), cy < 5.2 ? lk : 0); G.col(14, c.setRGB(1.0, 0.8, 0.5), cy < 5.2 ? lk : 0);
    G.col(15, c.setRGB(1.0, 0.8, 0.5), hq * lk * 0.7); G.col(16, c.setRGB(1.0, 0.8, 0.5), hq * lk * 0.7);
    G.col(17, c.setRGB(1.0, 0.8, 0.5), lvlHeart * lk * 0.9); G.col(18, c.setRGB(1.0, 0.8, 0.5), lvlHeart * lk * 0.9);
    G.commit(true);
  }
  hide() {
    this.key.forEach((k) => k.look(this.c.setRGB(0, 0, 0), 0, 0)); this.keyM.forEach((m) => m.look(this.c, 0, 0)); this.bea.forEach((k) => k.look(this.c, 0, 0));
    this.mists.forEach((m) => m.look(this.c, 0, 0)); this.caus.forEach((m) => m.look(this.c, 0, 0));
    this.screenWash.look(this.c, 0); this.neonWash.look(this.c, 0); this.beaconMesh.forEach((m) => (m.visible = false)); this.G.commit(false);
  }
}
