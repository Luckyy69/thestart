// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe):
//   ROOM (shots 1, 3, 6): the golden haze BLADES through the blinds along the frozen world sun + drifting motes (room,
//     peak), the pop-art rim behind BEAN at THE PEAK, the TV glow (a pool on the rug, a faint cone), at dusk the floor lamp
//     low + a moon-blue through the blinds.
//   BODY (shots 2, 4): a warm hazy KEY shaft slanting from the high front-left across each level (+ motes), a rosy MIST
//     drifting over the pool + heart decks, RED CAUSTICS on the pool's back wall + the hall's ceiling, the heart's glow
//     PULSING with the crank (neckAt.bpm / bodyAt.crank), the EYES screen's glow on the operator + a soft wash round it
//     (dims with bodyAt.grey, snaps on with neckAt.relit), the neon's pink wash, the battery's red LOW glow, caged lamps +
//     portholes, a glow streak racing up the tube on neckAt.shoot; "dim" drains every strength; "turbo": spinning red ALARM
//     beacons (one per level: a body + a sweeping cone + a pulsing glow).
//   SKY (shot 5): parallel GOD-RAYS from the low sun ahead-left over the cloud sea, a big soft sun bloom, the HUD's faint
//     green glow on the pilot's face.
// Strengths follow the LOOK ramps exactly (same chained logic as world.ts lookAt). Faces + text stay clean (guards).
// Backgrounds SHARP: glow, don't fog out detail.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, smooth, TV_N, BODY, SKY, EYES_L, BATT_L, HEART_L, PILOT_FACE_L, bodyAt, neckAt, TUBE_X, TUBE_Z, TUBE_Y0, TUBE_Y1, NECK_DECK, HQ_FLOOR } from "./story";
import { WINDOWS, LAMP_AT, ROOMD } from "./sets";
import { headAt } from "./cast";
import { TV_AT } from "./props";
import { Shaft, Motes, Glows, Pool, Mist, WallCaus, WallWash } from "./lightfx_kit";
import { BodyFx } from "./lightfx_body";
import { SkyFx } from "./lightfx_sky";

type FK = { blades: number; motes: number; peak: number; tv: number; lamp: number; moon: number; key: number; mist: number; caus: number; glow: number; beacon: number; rays: number; bloom: number };
const Z: FK = { blades: 0, motes: 0, peak: 0, tv: 0, lamp: 0, moon: 0, key: 0, mist: 0, caus: 0, glow: 0, beacon: 0, rays: 0, bloom: 0 };
const FXK: Record<Look, FK> = {
  room: { ...Z, blades: 1, motes: 0.9, tv: 0.4 },
  peak: { ...Z, blades: 0.5, motes: 0.3, peak: 1, tv: 0.3 },
  body: { ...Z, key: 0.5, mist: 0.4, caus: 0.75, glow: 1 },
  dim: { ...Z, key: 0.1, mist: 0.1, caus: 0.15, glow: 0.25 },
  turbo: { ...Z, key: 0.3, mist: 0.28, caus: 0.55, glow: 1.25, beacon: 1 },
  sky: { ...Z, rays: 1, bloom: 1 },
  dusk: { ...Z, tv: 0.8, lamp: 0.75, moon: 0.45, motes: 0.3 },
};
const mixK = (a: FK, b: FK, k: number): FK => { const o = { ...a }; for (const key of Object.keys(a) as (keyof FK)[]) o[key] = a[key] + (b[key] - a[key]) * k; return o; };
const fkAt = (id: number, f: number): FK => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let K = FXK[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) K = mixK(K, FXK[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) K = mixK(FXK[r[0]], K, g);
  }
  return K;
};
const v = (p: V3) => new THREE.Vector3(...p);
const UP = new THREE.Vector3(0, 1, 0), RIGHT = new THREE.Vector3(1, 0, 0);
type G4 = [number, number, number, number];
const g4 = (p: V3, r: number): G4 => [p[0], p[1], p[2], r];
/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;
const TVN = new THREE.Vector3(TV_N[0], 0, TV_N[2]);
const GAME = [[0.45, 0.85, 1.2], [1.1, 0.45, 0.95], [0.6, 1.1, 0.45], [1.15, 0.95, 0.4]] as const;
const R_TV = 0, R_LAMP = 1, R_LAMPW = 2, R_WIN = 3, R_PEAK = 4, NR = 5;

export class LightFx {
  root = new THREE.Group();
  private blades: Shaft; private bladeM: Motes; private tvCone: Shaft; private tvPool: Pool; private lampPool: Pool; private roomG: Glows;
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3(); private black = new THREE.Color(0, 0, 0);
  private bodyFx = new BodyFx(); private skyFx = new SkyFx();
  constructor() {
    const R = this.root;
    R.add(this.bodyFx.root, this.skyFx.root);
    const rMin: THREE.Vector3Tuple = [ROOMD.x0, 0, ROOMD.backZ - 0.02], rMax: THREE.Vector3Tuple = [ROOMD.x1, ROOMD.ceilY, ROOMD.frontZ];
    this.blades = new Shaft(R, 28); this.blades.room(rMin, rMax, [0, 0, 0]); this.blades.shape([0.42, 1.0], 0.04, 0.2, 0.45); this.bladeM = new Motes(R, this.blades, 30, 307);
    this.tvCone = new Shaft(R, 18); this.tvCone.room(rMin, rMax, [0, 0, 0]); this.tvCone.shape([0.35, 1.0], 0.08, 0.1, 0.4);
    this.tvPool = new Pool(R); this.lampPool = new Pool(R);
    this.roomG = new Glows(R, [{ p: v(TV_AT).addScaledVector(TVN, -0.16), s: 1.25, bias: 0 }, { p: v(LAMP_AT), s: 0.34, bias: 0.06 }, { p: v(LAMP_AT), s: 1.6, bias: -0.05 }, { p: v(WINDOWS[0].c), s: 2.4, bias: 0.04 },
      { p: new THREE.Vector3(-0.12, 1.2, -0.9), s: 2.2, bias: 0 }], 0.45);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f), inR = place === "room";
    const hide = (pl: Pool) => pl.set(this.p.set(0, -50, 0), 1, 1, this.black, 0);
    const head = headAt(id, t, "bean");
    for (let i = 0; i < NR; i++) this.roomG.col(i, this.black, 0);
    if (inR) {
      const d = sunDir.clone().negate().normalize(), w0 = WINDOWS[0], pitch = (w0.h * 0.96) / 8;
      this.blades.windows(v(w0.c).addScaledVector(new THREE.Vector3(0, 0, 1), 0.012), UP, RIGHT, pitch * 0.5, w0.w * 0.96, 8, pitch, d, Math.min(5.5, 5.6 / Math.max(0.3, d.z)), 0.75);
      this.bladeM.follow(this.blades);
      this.blades.cyl([[head[0], head[2], 0.34, head[1] + 0.32]]); this.blades.guard([g4(head, 0.3), g4(TV_AT, 0.26)]);
      const sun = this.c.set(look.light.sunCol), moon = this.c2.setRGB(0.55, 0.62, 1.0);
      const bc = sun.lerp(moon, K.moon / Math.max(0.001, K.moon + K.blades));
      this.blades.look(bc, 0.5 * Math.max(K.blades, K.moon), t); this.bladeM.look(bc, 0.6 * K.motes, t);
      const u = ((Math.floor(f / 4) * 4) / 30) * 2.4, i0 = Math.floor(u), fr = smooth(u - i0), a = GAME[i0 % 4], b = GAME[(i0 + 1) % 4];
      const tvc = this.c2.setRGB(a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr, a[2] + (b[2] - a[2]) * fr);
      this.roomG.col(R_TV, tvc, 0.34 * K.tv);
      this.tvPool.set(this.p.set(TV_AT[0] + TVN.x * 0.6, 0.016, TV_AT[2] + TVN.z * 0.6), 0.6, 0.45, tvc, 0.2 * K.tv);
      const toB = this.p.set(head[0], head[1] - 0.2, head[2]).sub(v(TV_AT)).normalize();
      this.tvCone.cone(v(TV_AT).addScaledVector(TVN, 0.04), toB, 1.0, 0.16, 0.42, 0.9); this.tvCone.cyl([[head[0], head[2], 0.34, head[1] + 0.32]]); this.tvCone.guard([g4(head, 0.3), g4(TV_AT, 0.3)]);
      this.tvCone.look(tvc, 0.12 * K.tv, t);
      this.roomG.col(R_WIN, this.c.setRGB(0.4, 0.5, 1.0), 0.14 * K.moon);
      this.roomG.col(R_LAMP, this.c.setRGB(1.0, 0.86, 0.6), 0.8 * K.lamp); this.roomG.col(R_LAMPW, this.c.setRGB(1.0, 0.68, 0.38), 0.22 * K.lamp);
      this.roomG.col(R_PEAK, this.c.setRGB(1.25, 1.05, 0.55), 0.35 * K.peak);
      this.lampPool.set(this.p.set(LAMP_AT[0] + 0.25, 0.014, LAMP_AT[2] + 0.35), 1.0, 0.8, this.c.setRGB(1.0, 0.72, 0.42), 0.18 * K.lamp);
    } else { this.blades.look(this.c, 0, t); this.bladeM.look(this.c, 0, t); this.tvCone.look(this.c, 0, t); hide(this.tvPool); hide(this.lampPool); }
    this.roomG.commit(inR);
    if (place === "body") this.bodyFx.update(id, t, f, cam, sunDir, look, K); else this.bodyFx.hide();
    if (place === "sky") this.skyFx.update(id, t, cam, sunDir, look, K.rays, K.bloom); else this.skyFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
