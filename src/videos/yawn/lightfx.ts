// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe):
//   ROOM (shot 4 at dusk; IN PLACE from headrush/dizzy): the blinds blades + motes (faint at dusk), the TV glow cone + pool,
//     the floor lamp + its warm pool, the moon-blue window glow. Add: a warm lamp glow on the STRANGER's face at the window.
//   BUS (shots 1, 3; lightfx_place BusFx): the low-sun SHAFTS through the LEFT windows (BUSD.win: one blade per pane, raking
//     across the aisle onto the right seats), drifting dust MOTES in them, soft warm window glows, passing tree/pole SHADOW
//     bands sweeping slowly along the interior while the bus drives (busAt.drive; >= 0.6 s per band, never a flicker; none
//     once stopped), the PEAK pop-art rim behind BEAN (peak).
//   HEAD (shot 2; lightfx_place HeadFx): HQ "hot": a HEAT SHIMMER haze + an amber glow off the overheated radiator, the
//     EYES screen + gauge glows on the operator; the MOUTH: the warm outside light pouring in through the open jaw (a broad
//     shaft along -z -> +z when coolAt.jaw > 0), ICY AIR STREAKS + snow motes rushing toward the camera (coolAt.air), frost
//     glints on the palate radiator (coolAt.frost); the fresh-blood glow racing up the pipes (body pipeAt(coolAt.blood));
//     "cool": an aqua glow off the flooded HQ radiator, a cool mist.
// Strengths follow the LOOK ramps exactly (same chained logic as world.ts lookAt). Faces + text stay clean (guards).
// Backgrounds SHARP: glow, don't fog out detail.
// LEAD: the ROOM part is dizzy's (working); the BUS + HEAD parts are yours to build (BusFx / HeadFx stubs).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, smooth, TV_N } from "./story";
import { WINDOWS, LAMP_AT, ROOMD } from "./sets";
import { headAt } from "./cast";
import { TV_AT } from "./props";
import { Shaft, Motes, Glows, Pool, Mist, WallCaus, WallWash } from "./lightfx_kit";
import { BusFx, HeadFx } from "./lightfx_place";

export type FK = { blades: number; motes: number; peak: number; tv: number; lamp: number; moon: number; sun: number; shadow: number; heat: number; key: number; air: number; frost: number; glow: number; mist: number };
const Z: FK = { blades: 0, motes: 0, peak: 0, tv: 0, lamp: 0, moon: 0, sun: 0, shadow: 0, heat: 0, key: 0, air: 0, frost: 0, glow: 0, mist: 0 };
const FXK: Record<Look, FK> = {
  room: { ...Z, blades: 1, motes: 0.9, tv: 0.4 },
  bus: { ...Z, sun: 1, motes: 0.9, shadow: 1 },
  peak: { ...Z, sun: 0.5, motes: 0.3, peak: 1 },
  hot: { ...Z, heat: 1, key: 0.5, glow: 1, mist: 0.3, air: 1, frost: 1 },
  cool: { ...Z, heat: 0, key: 0.4, glow: 1, mist: 0.35, air: 1, frost: 1 },
  dusk: { ...Z, tv: 0.8, lamp: 0.75, moon: 0.45, motes: 0.3 },
  button: { ...Z, tv: 0.8, lamp: 1.0, moon: 0.35, motes: 0.3 },   // (qa) the button: the lamp up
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
const R_TV = 0, R_LAMP = 1, R_LAMPW = 2, R_WIN = 3, R_PEAK = 4, R_PORCH = 5, R_HALO = 6, NR = 7;
/** the porch lantern outside the living-room window (sets_room buildPorch) */
const PORCH_AT: V3 = [WINDOWS[0].c[0] - WINDOWS[0].w / 2 - 0.25, 1.86, WINDOWS[0].c[2] - 0.21];

export class LightFx {
  root = new THREE.Group();
  private blades: Shaft; private bladeM: Motes; private tvCone: Shaft; private tvPool: Pool; private lampPool: Pool; private roomG: Glows;
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3(); private black = new THREE.Color(0, 0, 0);
  private busFx = new BusFx(); private headFx = new HeadFx();
  constructor() {
    const R = this.root;
    R.add(this.busFx.root, this.headFx.root);
    const rMin: THREE.Vector3Tuple = [ROOMD.x0, 0, ROOMD.backZ - 0.02], rMax: THREE.Vector3Tuple = [ROOMD.x1, ROOMD.ceilY, ROOMD.frontZ];
    this.blades = new Shaft(R, 28); this.blades.room(rMin, rMax, [0, 0, 0]); this.blades.shape([0.42, 1.0], 0.04, 0.2, 0.45); this.bladeM = new Motes(R, this.blades, 30, 307);
    this.tvCone = new Shaft(R, 18); this.tvCone.room(rMin, rMax, [0, 0, 0]); this.tvCone.shape([0.35, 1.0], 0.08, 0.1, 0.4);
    this.tvPool = new Pool(R); this.lampPool = new Pool(R);
    this.roomG = new Glows(R, [{ p: v(TV_AT).addScaledVector(TVN, -0.16), s: 1.25, bias: 0 }, { p: v(LAMP_AT), s: 0.34, bias: 0.06 }, { p: v(LAMP_AT), s: 1.6, bias: -0.05 }, { p: v(WINDOWS[0].c), s: 2.4, bias: 0.04 },
      { p: new THREE.Vector3(-0.12, 1.2, -0.9), s: 2.2, bias: 0 }, { p: v(PORCH_AT), s: 0.55, bias: 0.04 }, { p: v(PORCH_AT), s: 1.1, bias: -0.25 }], 0.45);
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
      // the warm PORCH light outside the window + a soft warm halo BEHIND the courier's head (a rim: never over his face)
      const sh = headAt(id, t, "stranger");
      this.roomG.col(R_PORCH, this.c.setRGB(1.0, 0.75, 0.42), 0.5 * K.lamp);
      this.roomG.pos(R_HALO, this.p.set(sh[0] - 0.05, sh[1] + 0.05, Math.min(sh[2], WINDOWS[0].c[2] - 0.2)), 1.0);
      this.roomG.col(R_HALO, this.c.setRGB(1.0, 0.68, 0.38), 0.16 * K.lamp);
      this.lampPool.set(this.p.set(LAMP_AT[0] + 0.25, 0.014, LAMP_AT[2] + 0.35), 1.0, 0.8, this.c.setRGB(1.0, 0.72, 0.42), 0.18 * K.lamp);
    } else { this.blades.look(this.c, 0, t); this.bladeM.look(this.c, 0, t); this.tvCone.look(this.c, 0, t); hide(this.tvPool); hide(this.lampPool); }
    this.roomG.commit(inR);
    if (place === "bus") this.busFx.update(id, t, f, cam, sunDir, look, K); else this.busFx.hide();
    if (place === "head") this.headFx.update(id, t, f, cam, sunDir, look, K); else this.headFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
