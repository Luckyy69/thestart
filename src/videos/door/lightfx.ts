// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic):
//   HOUSE (shots 1, 3): soft haze SHAFTS through the hall sash + the kitchen window along the frozen world sun (the same sun the rig
//     and the world shadow map use), drifting dust motes, the kitchen's warm light spilling through the doorway into the hall, the
//     cupboard interior's dim warm bounce; at THE PEAK a warm-white pop rim + magenta kicks behind BEAN (one decaying level).
//   EDIT (shot 2): the PROJECTOR BEAM (a hazy cone from the flatbed's lamp house toward the strip, motes), the monitor's cool glow, the
//     arch's far glow, the hanging lamps' halos, a soft flash on POOF (467); the "poof" look drains every strength.
//   LAB (shot 4): the two window-bay sun shafts down the lanes + motes, a green glow pulse on the checkmark (780), red on the X (846).
//   ROOM (shot 5, dusk): the TV's cool game glow (halo behind the set, a pool on the rug, a faint cone toward BEAN, colour holds of >= 4
//     frames), the floor lamp low, a moon-blue haze through the blinds.
// Strengths follow the LOOK ramps exactly (same chained logic as world.ts lookAt). Faces + text stay clean: cones stop behind BEAN and
// every view ray near a face is guarded. Backgrounds SHARP: glow, don't fog out detail.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, HOUSE, EDIT, LAB, clamp01, smooth, peakAt, labAt, editAt, BEAT, TV_N } from "./story";
import { WINDOWS, LAMP_AT, ROOMD } from "./sets";
import { headAt } from "./cast";
import { TV_AT } from "./props";
import { TAB_AT } from "./edit";
import { Shaft, Motes, Glows, GlowItem, Pool } from "./lightfx_kit";

type FK = { shaft: number; motes: number; spill: number; peak: number; proj: number; mon: number; arch: number; lamps: number; flash: number; lab: number; tv: number; lamp: number; moon: number };
const Z: FK = { shaft: 0, motes: 0, spill: 0, peak: 0, proj: 0, mon: 0, arch: 0, lamps: 0, flash: 0, lab: 0, tv: 0, lamp: 0, moon: 0 };
const FXK: Record<Look, FK> = {
  hall: { ...Z, shaft: 1, motes: 0.9, spill: 1 },
  kitchen: { ...Z, shaft: 1, motes: 0.9, spill: 0.6 },
  peak: { ...Z, shaft: 0.5, motes: 0.25, spill: 0.4, peak: 1 },
  edit: { ...Z, proj: 1, motes: 0.9, mon: 1, arch: 1, lamps: 1 },
  poof: { ...Z, proj: 0.15, motes: 0.3, mon: 0.4, arch: 0.35, lamps: 0.3 },
  lab: { ...Z, shaft: 1, motes: 0.85, lab: 1 },
  dusk: { ...Z, tv: 1, lamp: 0.75, moon: 0.45, motes: 0.3 },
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
const o3 = (o: V3, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const UP = new THREE.Vector3(0, 1, 0), RIGHT = new THREE.Vector3(1, 0, 0);
const tint = (hex: string, m: [number, number, number], out = new THREE.Color()) => { out.set(hex); return out.setRGB(out.r * m[0], out.g * m[1], out.b * m[2]); };
type G4 = [number, number, number, number];
const g4 = (p: V3 | THREE.Vector3, r: number): G4 => (Array.isArray(p) ? [p[0], p[1], p[2], r] : [p.x, p.y, p.z, r]);
const hh = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;

const HW = WINDOWS[1], KW = WINDOWS[2], LW = WINDOWS[3];
const TVN = new THREE.Vector3(TV_N[0], 0, TV_N[2]);
const GAME = [[0.45, 0.85, 1.2], [1.1, 0.45, 0.95], [0.6, 1.1, 0.45], [1.15, 0.95, 0.4]] as const;
// glow tables
const H_SPILL = 0, H_CUP = 1, H_PEAK = 2, NH = 5;
const E_MON = 0, E_ARCH = 1, E_LAMP = 2, E_FLASH = 6, E_PROJ = 7, NE = 8;
const B_GREEN = 0, B_RED = 1, NB = 2;
const R_TV = 0, R_LAMP = 1, R_LAMPW = 2, R_WIN = 3, NR = 4;

export class LightFx {
  root = new THREE.Group();
  private hall: Shaft; private kit: Shaft; private hallM: Motes; private kitM: Motes; private houseG: Glows;
  private proj: Shaft; private projM: Motes; private editG: Glows; private monPool: Pool;
  private lab: Shaft; private labM: Motes; private labG: Glows;
  private blades: Shaft; private bladeM: Motes; private tvCone: Shaft; private tvPool: Pool; private lampPool: Pool; private roomG: Glows;
  private sunKey = ""; private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3(); private black = new THREE.Color(0, 0, 0);
  constructor() {
    const R = this.root;
    const hMin: THREE.Vector3Tuple = [HOUSE[0] - 4.3, 0, HOUSE[2] - 1.0], hMax: THREE.Vector3Tuple = [HOUSE[0] + 4.0, 2.5, HOUSE[2] + 1.6];
    this.hall = new Shaft(R, 30); this.hall.room(hMin, hMax, HOUSE); this.hall.shape([0.5, 1.0], 0.04, 0.22, 0.4);
    this.kit = new Shaft(R, 30); this.kit.room(hMin, hMax, HOUSE); this.kit.shape([0.5, 1.0], 0.04, 0.22, 0.4);
    this.hallM = new Motes(R, this.hall, 36, 11); this.kitM = new Motes(R, this.kit, 40, 23);
    const hi: GlowItem[] = [];
    hi.push({ p: o3(HOUSE, 0.3, 1.1, -0.5), s: 1.5, bias: 0 });                 // H_SPILL: the kitchen light through the doorway
    hi.push({ p: o3(HOUSE, 3.8, 1.42, -0.35), s: 0.9, bias: 0 });                // H_CUP: the cupboard interior's warm bounce
    hi.push({ p: o3(HOUSE, 2.5, 1.35, -0.8), s: 2.2, bias: 0 });                 // H_PEAK: warm-white rim behind BEAN
    hi.push({ p: o3(HOUSE, 2.5, 1.2, -0.9), s: 1.1, bias: 0 }); hi.push({ p: o3(HOUSE, 2.5, 1.5, -0.9), s: 1.1, bias: 0 });
    this.houseG = new Glows(R, hi, 0.45);
    // editing room
    const eMin: THREE.Vector3Tuple = [EDIT[0] - 5, 0, EDIT[2] - 2.2], eMax: THREE.Vector3Tuple = [EDIT[0] + 6, 3.4, EDIT[2] + 4];
    this.proj = new Shaft(R, 28); this.proj.room(eMin, eMax, EDIT); this.proj.shape([0.5, 1.0], 0.05, 0.25, 0.5);
    const src = o3(EDIT, -3.05, 1.55, -0.75), aim = o3(EDIT, 0.2, 1.1, -1.9).sub(src).normalize();
    this.proj.cone(src, aim, 4.6, 0.05, 0.75, 0.9); this.projM = new Motes(R, this.proj, 44, 31);
    const ei: GlowItem[] = [{ p: o3(EDIT, 4.3, 1.9, -1.9), s: 2.6, bias: 0 }, { p: o3(EDIT, 0, 0.95, -2.5), s: 1.5, bias: 0 }];
    for (const x of [-3.2, -0.6, 1.6, 4.1]) ei.push({ p: o3(EDIT, x, 2.46, 0), s: 1.1, bias: 0.05 });
    ei.push({ p: v(TAB_AT).add(new THREE.Vector3(0, 0, 0.1)), s: 1.8, bias: 0.05 }); ei.push({ p: src, s: 0.5, bias: 0.02 });
    this.editG = new Glows(R, ei, 0.45); this.monPool = new Pool(R);
    // lab
    const lMin: THREE.Vector3Tuple = [LAB[0] - 2.2, 0, LAB[2] - 2.6], lMax: THREE.Vector3Tuple = [LAB[0] + 2.2, 3.0, LAB[2] + 4.4];
    this.lab = new Shaft(R, 30); this.lab.room(lMin, lMax, LAB); this.lab.shape([0.55, 1.0], 0.04, 0.22, 0.4); this.labM = new Motes(R, this.lab, 44, 47);
    this.labG = new Glows(R, [{ p: o3(LAB, -0.5, 1.1, -1.9), s: 1.6, bias: 0 }, { p: o3(LAB, 0.5, 1.1, -0.9), s: 1.6, bias: 0 }], 0.45);
    // living room
    const rMin: THREE.Vector3Tuple = [ROOMD.x0, 0, ROOMD.backZ - 0.02], rMax: THREE.Vector3Tuple = [ROOMD.x1, ROOMD.ceilY, ROOMD.frontZ];
    this.blades = new Shaft(R, 28); this.blades.room(rMin, rMax, [0, 0, 0]); this.blades.shape([0.42, 1.0], 0.04, 0.2, 0.45); this.bladeM = new Motes(R, this.blades, 30, 307);
    this.tvCone = new Shaft(R, 18); this.tvCone.room(rMin, rMax, [0, 0, 0]); this.tvCone.shape([0.35, 1.0], 0.08, 0.1, 0.4);
    this.tvPool = new Pool(R); this.lampPool = new Pool(R);
    this.roomG = new Glows(R, [{ p: v(TV_AT).addScaledVector(TVN, -0.16), s: 1.25, bias: 0 }, { p: v(LAMP_AT), s: 0.34, bias: 0.06 }, { p: v(LAMP_AT), s: 1.6, bias: -0.05 }, { p: v(WINDOWS[0].c), s: 2.4, bias: 0.04 }], 0.45);
  }
  private aim(sunDir: THREE.Vector3) {
    const key = sunDir.toArray().map((x) => x.toFixed(4)).join(",");
    if (key === this.sunKey) return; this.sunKey = key;
    return true;
  }
  private winShaft(sh: Shaft, mo: Motes, c: THREE.Vector3, w: number, h: number, n: number, pitch: number, sunDir: THREE.Vector3, len: number, up = false) {
    const d = sunDir.clone().negate().normalize();
    if (up) sh.windows(c, UP, RIGHT, h * 0.5, w, n, pitch, d, len, 0.7);
    else sh.windows(c.clone().addScaledVector(new THREE.Vector3(0, 0, 1), 0.012), RIGHT, UP, w, h, n, pitch, d, len, 0.7);
    mo.follow(sh);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f), sun = look.light.sunCol;
    const inH = place === "house", inE = place === "edit", inL = place === "lab", inR = place === "room";
    const hide = (pl: Pool) => pl.set(this.p.set(0, -50, 0), 1, 1, this.black, 0);
    const head = headAt(id, t, "bean");
    // ================= HOUSE =================
    for (let i = 0; i < NH; i++) this.houseG.col(i, this.black, 0);
    if (inH) {
      this.aim(sunDir);
      const keepG: G4[] = [g4(head, 0.34), g4(headAt(id, t, "bean"), 0.34)];
      const cyl: [number, number, number, number][] = [[head[0], head[2], 0.34, head[1] + 0.32]];
      this.winShaft(this.hall, this.hallM, v(HW.c), HW.w * 0.92, HW.h * 0.94, 1, HW.w, sunDir, 5.2);
      this.winShaft(this.kit, this.kitM, v(KW.c), KW.w * 0.92, KW.h * 0.9, 1, KW.w, sunDir, 5.2);
      for (const s of [this.hall, this.kit]) { s.cyl(cyl); s.guard(keepG); }
      const sc = tint(sun, [1.0, 0.88, 0.7], this.c);
      this.hall.look(sc, 0.5 * K.shaft, t); this.kit.look(sc, 0.5 * K.shaft, t + 1.7);
      this.hallM.look(tint(sun, [1, 0.9, 0.74], this.c2), 0.9 * K.motes, t); this.kitM.look(tint(sun, [1, 0.9, 0.74], this.c2), 0.9 * K.motes, t);
      this.houseG.col(H_SPILL, this.c.setRGB(1.0, 0.7, 0.35), id === 1 ? 0.2 * K.spill : 0.06 * K.spill);
      this.houseG.col(H_CUP, this.c.setRGB(1.0, 0.7, 0.4), 0.0);
      const pk = peakAt(id, t), pr = id === 3 ? K.peak * (0.4 + 0.6 * (1 - pk.shut)) : 0;
      this.houseG.col(H_PEAK, this.c.setRGB(1.25, 1.05, 0.55), 0.35 * pr); this.houseG.col(H_PEAK + 1, this.c.setRGB(1.1, 0.4, 1.05), 0.22 * pr); this.houseG.col(H_PEAK + 2, this.c.setRGB(1.1, 0.4, 1.05), 0.22 * pr);
    } else { this.hall.look(this.c, 0, t); this.kit.look(this.c, 0, t); this.hallM.look(this.c, 0, t); this.kitM.look(this.c, 0, t); }
    this.houseG.commit(inH);
    // ================= EDIT =================
    for (let i = 0; i < NE; i++) this.editG.col(i, this.black, 0);
    if (inE) {
      const ed = editAt(id, t);
      this.proj.guard([g4(headAt(id, t, "editor"), 0.3)]);
      this.proj.look(tint(sun, [1.0, 0.86, 0.6], this.c), 0.55 * K.proj, t); this.projM.look(tint(sun, [1, 0.9, 0.7], this.c2), 0.95 * K.motes, t);
      this.editG.col(E_MON, this.c.setRGB(0.45, 0.75, 1.15), 0.2 * K.mon);
      this.editG.col(E_ARCH, this.c.setRGB(1.1, 0.9, 0.6), 0.25 * K.arch);
      for (let i = 0; i < 4; i++) this.editG.col(E_LAMP + i, this.c.setRGB(1.0, 0.7, 0.35), 0.25 * K.lamps);
      this.editG.col(E_PROJ, this.c.setRGB(1.1, 0.95, 0.7), 0.5 * K.proj);
      // the POOF flash (a soft cool-white puff around the tab as it closes, gone by ~12 frames later)
      const fl = Math.exp(-Math.max(0, f - BEAT.tab) / 4) * (f >= BEAT.tab - 1 ? 1 : 0) * clamp01(ed.close * 2);
      this.editG.col(E_FLASH, this.c.setRGB(0.85, 0.9, 1.2), 0.55 * fl);
      this.monPool.set(o3(EDIT, 4.3, 0.012, -1.2), 0.9, 0.5, this.c.setRGB(0.4, 0.7, 1.1), 0.18 * K.mon);
    } else { this.proj.look(this.c, 0, t); this.projM.look(this.c, 0, t); hide(this.monPool); }
    this.editG.commit(inE);
    // ================= LAB =================
    for (let i = 0; i < NB; i++) this.labG.col(i, this.black, 0);
    if (inL) {
      const la = labAt(id, t);
      this.winShaft(this.lab, this.labM, v(LW.c).setY(1.85), 1.0, 1.4, 2, 2.5, sunDir, 5.5);
      this.lab.cyl([[0, 0, 0, 0]]); this.lab.guard([g4(headAt(id, t, "lab0"), 0.3), g4(headAt(id, t, "lab1"), 0.3), g4(headAt(id, t, "sci0"), 0.3), g4(headAt(id, t, "sci1"), 0.3)]);
      this.lab.look(tint(sun, [1.0, 0.9, 0.74], this.c), 0.5 * K.shaft, t); this.labM.look(tint(sun, [1, 0.92, 0.78], this.c2), 0.9 * K.motes, t);
      this.labG.col(B_GREEN, this.c.setRGB(0.4, 1.2, 0.6), 0.5 * K.lab * la.gotA * (1 - smooth((t - 26.5) / 0.3)));
      this.labG.col(B_RED, this.c.setRGB(1.3, 0.3, 0.25), 0.5 * K.lab * la.noB);
    } else { this.lab.look(this.c, 0, t); this.labM.look(this.c, 0, t); }
    this.labG.commit(inL);
    // ================= ROOM (dusk) =================
    for (let i = 0; i < NR; i++) this.roomG.col(i, this.black, 0);
    if (inR) {
      const d = sunDir.clone().negate().normalize(), w0 = WINDOWS[0], pitch = (w0.h * 0.96) / 8;
      this.blades.windows(v(w0.c).addScaledVector(new THREE.Vector3(0, 0, 1), 0.012), UP, RIGHT, pitch * 0.5, w0.w * 0.96, 8, pitch, d, Math.min(5.5, 5.6 / Math.max(0.3, d.z)), 0.75);
      this.bladeM.follow(this.blades);
      this.blades.cyl([[head[0], head[2], 0.34, head[1] + 0.32]]); this.blades.guard([g4(head, 0.3), g4(TV_AT, 0.26)]);
      this.blades.look(this.c.setRGB(0.55, 0.62, 1.0), 0.5 * K.moon, t); this.bladeM.look(this.c2.setRGB(0.6, 0.68, 1.0), 0.6 * K.motes, t);
      const u = Math.floor(f / 4) * 4 / 30 * 2.4, i0 = Math.floor(u), fr = smooth(u - i0), a = GAME[i0 % 4], b = GAME[(i0 + 1) % 4];
      const tvc = this.c2.setRGB(a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr, a[2] + (b[2] - a[2]) * fr);
      this.roomG.col(R_TV, tvc, 0.34 * K.tv);
      this.tvPool.set(this.p.set(TV_AT[0] + TVN.x * 0.6, 0.016, TV_AT[2] + TVN.z * 0.6), 0.6, 0.45, tvc, 0.2 * K.tv);
      const toB = this.p.set(head[0], head[1] - 0.2, head[2]).sub(v(TV_AT)).normalize();
      this.tvCone.cone(v(TV_AT).addScaledVector(TVN, 0.04), toB, 1.0, 0.16, 0.42, 0.9); this.tvCone.cyl([[head[0], head[2], 0.34, head[1] + 0.32]]); this.tvCone.guard([g4(head, 0.3), g4(TV_AT, 0.3)]);
      this.tvCone.look(tvc, 0.12 * K.tv, t);
      this.roomG.col(R_WIN, this.c.setRGB(0.4, 0.5, 1.0), 0.14 * K.moon);
      this.roomG.col(R_LAMP, this.c.setRGB(1.0, 0.86, 0.6), 0.8 * K.lamp); this.roomG.col(R_LAMPW, this.c.setRGB(1.0, 0.68, 0.38), 0.22 * K.lamp);
      this.lampPool.set(this.p.set(LAMP_AT[0] + 0.25, 0.014, LAMP_AT[2] + 0.35), 1.0, 0.8, this.c.setRGB(1.0, 0.72, 0.42), 0.18 * K.lamp);
    } else { this.blades.look(this.c, 0, t); this.bladeM.look(this.c, 0, t); this.tvCone.look(this.c, 0, t); hide(this.tvPool); hide(this.lampPool); }
    this.roomG.commit(inR);
    this.root.visible = !DEBUG_OFF;
    void hh; void RIGHT;
  }
}
