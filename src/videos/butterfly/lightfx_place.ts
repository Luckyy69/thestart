// OWNER: agent a (sets + looks). The BACK (shots 1, 4, 7, 11), HQ (3), GUT (2, 5, 6, 8) and NERVE (9, 10) visible-light layers (see
// lightfx.ts). All NOINK, additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe); faces +
// text guarded (shaft guards on the cast heads; no glow sits on a sign); backgrounds stay SHARP (glow, never fog out detail).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, Pool, Mist, WallWash, GlowItem } from "./lightfx_kit";
import {
  SHOTS, BACK, HQ, GUT, NERVE, GAP_W, GAP_W2, SPOT_L, SPOT_R, DOCK_L, DOCK_W, CURT_Z, GAP_L, BACK_HW, backAt, BEAN_L,
  MONITOR_L, MONITOR_W, MONITOR_H, RUNLEVER_L, HQ_FRONT, LEVER_Y, hqAt,
  SUNLAMP_L, SUNLAMP_R, GRATE_L, BELLTOWER_L, BELL_Y, SQUARE_L, gutAt, BRAINWIN_L, cablePt, nerveAt,
} from "./story";
import { headAt } from "./cast";
import { SHUT_Y } from "./sets_back";
import { NV_TOWERS, NV_TIPS } from "./sets_nerve";

const W = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const v3 = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]);

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ BACKSTAGE
export class BackFx extends PlaceFx {
  private sun = new Shaft(this.root); private motes: Motes;
  private gap = new Shaft(this.root, 18); private gapPool = new Pool(this.root);
  private spot = new Shaft(this.root, 18); private green = new Shaft(this.root, 18);
  private glows: Glows;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.sun, 260, 811, 1.1);
    const b = BACK;
    // 0-1 the boom lanterns' lenses, 2-3 the gap's hot slit (low + high), 4-5 the meme's queasy glows, 6 BEAN's rim in the spotlight
    const items: GlowItem[] = [
      { p: W(b, 2.2, 1.6, -1.85), s: 0.5, bias: 0.05 }, { p: W(b, 2.25, 2.45, -1.85), s: 0.45, bias: 0.05 },
      { p: W(b, GAP_L[0], 0.35, CURT_Z - 0.1), s: 0.9, bias: -0.15 }, { p: W(b, GAP_L[0], 1.6, CURT_Z - 0.1), s: 1.1, bias: -0.15 },
      { p: W(b, -0.75, 2.3, CURT_Z + 0.1), s: 1.6, bias: -0.1 }, { p: W(b, 1.25, 0.9, CURT_Z + 0.1), s: 1.4, bias: -0.1 },
      { p: W(b, 0, 1.2, 0), s: 1.2, bias: -0.3 },
    ];
    this.glows = new Glows(this.root, items, 0.6);
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[b[0] - BACK_HW - 0.35, b[1], b[2] - 6], [b[0] + BACK_HW, b[1] + 5.8, b[2] + 6.2], [b[0], b[1], b[2]]];
    this.sun.room(...room); this.sun.shape([0.4, 0.95], 0.04, 0.13, 0.6);
    this.gap.room(...room); this.gap.shape([0.2, 1.0], 0.05, 0.16, 0.45);
    this.spot.room([b[0] - 3.5, b[1], b[2] - 6], [b[0] + 3.5, b[1] + 5.8, CURT_Z + b[2]], [b[0], b[1], b[2]]); this.spot.shape([0.8, 1.0], 0.05, 0.12, 0.35);
    this.green.room(...room); this.green.shape([0.85, 1.0], 0.05, 0.16, 0.4);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const b = BACK, part = backAt(id, t).part, head = v3(headAt(id, t, "bean")), meme = SHOTS[id - 1].look === "meme";
    const guard: [number, number, number, number][] = [[head.x, head.y, head.z, 0.3]], cyl: [number, number, number, number][] = [[head.x, head.z, 0.3, head.y + 0.25]];
    // QA-B A#1: in the button (id 11) BEAN walks out INTO the light: guard his whole body (soles to hair), not only his head, so no
    // shaft / wedge / cone haze sits over him (he reads solid + well lit; the haze stays round + behind him)
    if (id === 11) { const sb = backAt(id, t).bean, bx = b[0] + sb[0], bz = b[2] + sb[2]; guard.push([bx, 0.95, bz, 0.24], [bx, 0.5, bz, 0.24], [bx, 0.1, bz, 0.2]); }
    // THE LOW SUN through the dock door (screen-left): a fat golden shaft slanting across the wings + its dust
    const d = sun.clone().negate().normalize();
    this.sun.windows(W(b, -BACK_HW, SHUT_Y / 2, DOCK_L[2]), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), DOCK_W * 0.95, SHUT_Y, 1, DOCK_W, d, 9);
    this.sun.guard(guard); this.sun.cyl(cyl);
    this.sun.look(C(1.0, 0.66, 0.3), 0.6 * K.sun, t);
    this.motes.follow(this.sun); this.motes.look(C(1.0, 0.85, 0.6), 1.3 * K.motes, t);
    // THE WARM STAGE LIGHT through the curtain gap: a warm wedge spilling into the wings + a pool on the boards + the hot slit
    const gw = GAP_W + (GAP_W2 - GAP_W) * part;
    this.gap.windows(W(b, GAP_L[0], 1.6, CURT_Z - 0.05), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), gw * 0.9, 3.2, 1, gw * 1.1, new THREE.Vector3(0.05, -0.32, 1).normalize(), 2.6);
    this.gap.guard(guard); this.gap.cyl(cyl);
    // QA-B A#1: once BEAN is out on the stage the camera looks at him THROUGH this wedge: fade it as he walks out (he reads solid)
    const outK = id === 11 ? 1 - 0.4 * sm((f - 806) / 16) : 1;
    this.gap.look(C(1.0, 0.68, 0.36), (0.55 + 0.35 * part) * K.stage * outK, t);
    this.gapPool.set(W(b, GAP_L[0], 0.006, CURT_Z + 0.75), gw * 0.75 + 0.15, 0.85, C(1.0, 0.62, 0.3), (0.22 + 0.2 * part) * K.stage);
    // THE SPOTLIGHT cone on the stage (seen through the gap)
    const st = W(b, SPOT_L[0] + 0.2, 5.6, SPOT_L[2] - 0.6);
    this.spot.cone(st, W(b, SPOT_L[0], 0, SPOT_L[2]).sub(st).normalize(), 5.7, 0.18, SPOT_R * 1.05, 0.7);
    // QA-B A#1: BEAN stands IN the cone at the end: hide its haze in front of his whole body too (soles to hair), so he reads solid
    const sb = backAt(id, t);
    this.spot.guard(guard); this.spot.cyl(id === 11 ? [[sb.bean[0] + b[0], sb.bean[2] + b[2], 0.34, head.y + 0.32]] : cyl); this.spot.front(id === 11 ? 2.5 : 0);
    this.spot.look(C(1.0, 0.86, 0.58), 0.42 * K.stage, t);
    // THE PEAK: a harsh pale-green top spot onto BEAN (never over his face: guarded) + the queasy glows behind him
    this.green.cone(W(b, BEAN_L[0], 5.6, BEAN_L[2] + 0.2), new THREE.Vector3(0, -1, -0.04).normalize(), 5.6, 0.2, 0.95, 0.75);
    this.green.guard(guard); this.green.cyl(cyl);
    this.green.look(C(0.6, 1.0, 0.45), 0.55 * K.queasy, t);
    // the glows
    const g = this.glows, warm = C(1.0, 0.72, 0.4);
    g.col(0, warm, 0.45 * K.stage); g.col(1, warm, 0.4 * K.stage);
    g.col(2, warm, (0.35 + 0.25 * part) * K.stage * (meme ? 0 : 1)); g.col(3, warm, (0.3 + 0.25 * part) * K.stage * (meme ? 0 : 1));
    const sw = 0.5 + 0.5 * Math.sin((f / 48) * Math.PI * 2);                                       // a slow (1.6 s) queasy swell, never a strobe
    g.col(4, C(0.5, 1.0, 0.4), 0.3 * K.queasy * (0.6 + 0.4 * sw)); g.col(5, C(0.75, 0.35, 1.0), 0.32 * K.queasy * (1 - 0.4 * sw));
    const rim = id === 11 ? sm((f - 806) / 12) * (1 - sm((f - 836) / 14)) : 0;
    g.pos(6, head.clone().add(new THREE.Vector3(0, -0.15, 0)), 1.3);
    g.col(6, C(1.0, 0.82, 0.5), 0.35 * rim);
    g.commit(true);
  }
}

// ================================================================ BRAIN HQ
export class HqFx extends PlaceFx {
  private glows: Glows; private wash: WallWash; private cone = new Shaft(this.root, 16); private motes: Motes;
  constructor() {
    super();
    const h = HQ, FZ = HQ_FRONT;
    // 0-1 the caged lamps, 2-3 the pendants, 4 the RUN! plate, 5 the slam flash
    this.glows = new Glows(this.root, [
      { p: W(h, -3.55, 2.9, FZ + 0.24), s: 0.7, bias: 0.05 }, { p: W(h, 0.25, 2.9, FZ + 0.24), s: 0.7, bias: 0.05 },
      { p: W(h, 1.8, 3.6, -1.6), s: 0.8 }, { p: W(h, 3.1, 3.6, -1.4), s: 0.8 },
      { p: W(h, RUNLEVER_L[0], 0.62, RUNLEVER_L[2] + 0.3), s: 0.7, bias: 0.05 }, { p: W(h, RUNLEVER_L[0], LEVER_Y + 0.5, RUNLEVER_L[2] + 0.4), s: 1.6, bias: 0.1 },
    ], 0.5);
    this.wash = new WallWash(this.root, W(h, MONITOR_L[0], MONITOR_L[1], FZ), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), MONITOR_W + 0.55, MONITOR_H + 0.5, 0.6, 0.036);
    this.cone.room([h[0] - 4, h[1], h[2] + FZ], [h[0] + 4, h[1] + 4.2, h[2] + 4.5], [h[0], h[1], h[2]]); this.cone.shape([0.6, 1.0], 0.06, 0.12, 0.5);
    this.motes = new Motes(this.root, this.cone, 90, 331, 0.9);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const h = HQ, st = hqAt(id, t), fl = f >= 118 && f < 140 ? Math.exp(-Math.pow((f - 127) / 3.5, 2)) : 0;
    const head = v3(headAt(id, t, "officer"));
    const g = this.glows, warm = C(1.0, 0.7, 0.38);
    g.col(0, warm, 0.5 * K.lamps); g.col(1, warm, 0.5 * K.lamps); g.col(2, C(0.95, 0.85, 0.5), 0.35 * K.lamps); g.col(3, C(0.95, 0.85, 0.5), 0.35 * K.lamps);
    g.col(4, C(1.0, 0.3, 0.16), (0.4 + 0.5 * fl) * K.lamps);
    g.col(5, C(1.0, 0.55, 0.3), 0.55 * fl * K.lamps);
    g.commit(true);
    this.wash.look(C(0.35, 0.6, 1.0), (0.32 + 0.04 * Math.sin(st.live * Math.PI * 2)) * K.lamps);
    // a soft warm cone of dust under the right caged lamp
    this.cone.cone(W(h, 0.25, 2.85, HQ_FRONT + 0.3), new THREE.Vector3(-0.35, -1, 0.45).normalize(), 2.7, 0.1, 0.75, 0.8);
    this.cone.guard([[head.x, head.y, head.z, 0.3]]); this.cone.cyl([[head.x, head.z, 0.3, head.y + 0.25]]);
    this.cone.look(C(1.0, 0.75, 0.45), 0.35 * K.lamps, t);
    this.motes.follow(this.cone); this.motes.look(C(1.0, 0.85, 0.6), 0.9 * K.motes, t);
  }
}

// ================================================================ GUT TOWN
export class GutFx extends PlaceFx {
  private glows: Glows; private rays = new Shaft(this.root, 16); private col = new Shaft(this.root, 16); private vol = new Shaft(this.root, 4);
  private motes: Motes; private nmotes: Motes; private mist: Mist; private grate = new Pool(this.root); private netPool = new Pool(this.root);
  constructor() {
    super();
    const o = GUT;
    // 0 the lamp's wide halo, 1 its hot core, 2 the bell's clang shimmer
    this.glows = new Glows(this.root, [
      { p: W(o, SUNLAMP_L[0], SUNLAMP_L[1], SUNLAMP_L[2]), s: SUNLAMP_R * 6.5, bias: -0.5 }, { p: W(o, SUNLAMP_L[0], SUNLAMP_L[1], SUNLAMP_L[2]), s: SUNLAMP_R * 3.0, bias: 0.6 },
      { p: W(o, BELLTOWER_L[0], BELL_Y, BELLTOWER_L[2]), s: 1.2, bias: 0.2 },
    ], 0.5, true);
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[o[0] - 12, o[1], o[2] - 16], [o[0] + 12, o[1] + 6, o[2] + 6], [o[0], o[1], o[2]]];
    this.rays.room(...room); this.rays.shape([0.35, 1.0], 0.08, 0.14, 0.7);
    this.col.room(...room); this.col.shape([0.5, 1.0], 0.03, 0.2, 0.5);
    this.vol.room(...room);
    this.motes = new Motes(this.root, this.rays, 160, 451, 1.3);
    this.nmotes = new Motes(this.root, this.vol, 140, 457, 1.0);
    this.mist = new Mist(this.root, W(o, 0.3, 0, -5.5), 18, 16, 0.12, 1.1, 3);
    this.mist.holes([[o[0] + 0.35, o[2] - 1.3, 0.9], [o[0] + 0.6, o[2] - 6.2, 1.8]]);              // the stomach + the road signs stay clean
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const o = GUT, G = gutAt(id, t), head = v3(headAt(id, t, "stomach")), lamp = G.lamp;
    const guard: [number, number, number, number][] = [[head.x, head.y, head.z, 0.35]];
    // the SUN LAMP's glow: it dies WITH the bulb (446-458: a fade, never a pop)
    const g = this.glows;
    g.col(0, C(1.0, 0.62, 0.32), 0.42 * lamp); g.col(1, C(1.0, 0.85, 0.55), 0.55 * lamp);
    g.col(2, C(1.0, 0.85, 0.5), 0.25 * G.bell);
    g.commit(true);
    // soft god-rays from the lamp toward the town (fading out before the square; guarded on the stomach's face)
    const lp = W(o, SUNLAMP_L[0], SUNLAMP_L[1], SUNLAMP_L[2]), tgt = W(o, SQUARE_L[0], 0.9, SQUARE_L[2]);
    this.rays.cone(lp, tgt.clone().sub(lp).normalize(), 9.5, SUNLAMP_R * 0.9, 3.4, 0.8);
    this.rays.guard(guard); this.rays.look(C(1.0, 0.7, 0.4), 0.35 * lamp * K.sun, t);
    this.motes.follow(this.rays); this.motes.look(C(1.0, 0.82, 0.62), 1.2 * K.motes * lamp, t);
    // the low PEACH haze by day -> a cool navy ground haze at night
    const night = 1 - lamp;
    this.mist.look(C(1.0 - 0.8 * night, 0.72 - 0.4 * night, 0.58 + 0.2 * night), (0.085 * lamp + 0.06 * night) * K.haze / 0.6, t);
    // THE MANHOLE's cool light column + its pool; the network's faint wash over the square; cyan motes at night
    const gp = W(o, GRATE_L[0], 0.02, GRATE_L[2]);
    this.col.cone(gp, new THREE.Vector3(0, 1, 0), 2.4, 0.33, 0.6, 0.7); this.col.guard(guard);
    this.col.look(C(0.3, 0.85, 1.0), 0.75 * G.grate, t);
    this.grate.set(gp.clone().setY(o[1] + 0.012), 0.85, 0.85, C(0.25, 0.8, 1.0), 0.55 * G.grate);
    this.netPool.set(W(o, SQUARE_L[0], 0.011, SQUARE_L[2]), 3.2, 3.2, C(0.15, 0.5, 0.9), 0.12 * G.net);
    this.vol.windows(W(o, 0.2, 0.15, -0.6), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1), 5, 4, 1, 5, new THREE.Vector3(0, 1, 0), 2.2);
    this.vol.look(C(0, 0, 0), 0, t); this.nmotes.follow(this.vol);
    this.nmotes.look(C(0.4, 0.9, 1.0), 1.4 * G.net, t);
  }
}

// ================================================================ THE SECOND BRAIN
export class NerveFx extends PlaceFx {
  private glows: Glows; private mist: Mist; private nT: number; private nTip: number; private nCab = 14;
  constructor() {
    super();
    const o = NERVE, items: GlowItem[] = [];
    for (const T of NV_TOWERS) items.push({ p: W(o, T.soma.x, T.soma.y, T.soma.z), s: T.r * 3.6, bias: -T.r * 0.6 });
    this.nT = items.length;
    for (const p of NV_TIPS) items.push({ p: W(o, p.x, p.y, p.z), s: 0.16, bias: 0.02 });
    this.nTip = NV_TIPS.length;
    for (let i = 0; i < this.nCab; i++) { const c = cablePt(i / (this.nCab - 1)); items.push({ p: W(o, c[0], c[1], c[2]), s: 0.55, bias: -0.12 }); }
    items.push({ p: W(o, BRAINWIN_L[0], BRAINWIN_L[1], BRAINWIN_L[2]), s: 0.7, bias: -0.05 });
    this.glows = new Glows(this.root, items, 0.6);
    this.mist = new Mist(this.root, W(o, 0, 0, -8), 18, 16, 0.1, 1.0, 3);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const N = nerveAt(id, t), tw = N.twinkle, g = this.glows, k = K.glow;
    for (let i = 0; i < this.nT; i++) g.col(i, i % 3 === 2 ? C(0.55, 0.4, 1.0) : C(0.2, 0.65, 1.0), (0.2 + 0.18 * tw) * k);
    for (let i = 0; i < this.nTip; i++) {
      const ph = (N.fire + i * 0.137) % 1, sp = Math.exp(-Math.pow((ph - 0.5) / 0.12, 2));               // each synapse brightens once per cycle (smooth)
      g.col(this.nT + i, C(1.0, 0.92, 0.6), (0.25 + 0.55 * sp + 0.4 * tw) * k);
    }
    for (let i = 0; i < this.nCab; i++) {
      const u = i / (this.nCab - 1), ph = (((u * 1.5 - f / 18) % 1) + 1) % 1, run = Math.exp(-Math.pow((ph - 0.5) / 0.14, 2));
      g.col(this.nT + this.nTip + i, C(0.3, 0.85, 1.0), (0.22 + 0.1 * tw + 0.5 * N.flood * run) * k);
    }
    g.col(this.nT + this.nTip + this.nCab, C(1.0, 0.78, 0.45), 0.4 * k);
    g.commit(true);
    this.mist.look(C(0.16, 0.38, 0.75), 0.1 * K.haze, t);
  }
}
