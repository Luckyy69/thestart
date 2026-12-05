// OWNER: agent a (sets + looks). The STREET (shots 1, 2, 6, 11), HQ (3, 4, 5, 7, 8), BED (9) and TILT (10) visible-light layers (see
// lightfx.ts). All NOINK, additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe); faces +
// text guarded (shaft guards on every cast head + a keep-out cylinder round every character standing in a beam: butterfly QA B#1);
// backgrounds stay SHARP (soft glows + capped haze, never a fog over detail).
//   STREET: THE LOW SUN from screen-left: three soft golden shafts slanting across the street (the gaps between the houses / under the
//     tree), slow motes in them; the PEAK ("meme"): the shafts run hotter + a slow violet / gold swirl of motes (fx owns the sucked-in
//     objects + the wind streaks; nothing here crosses BEAN's face: guarded).
//   HQ: THE SUN DOWN THE TUNNELS: a golden shaft out of EACH gate whose width = the far shutter's opening (sets_hq gateOpen: it SLIDES
//     from the right tunnel to the left one 283-300, the right one squeezes to a sliver in the swell), dust motes in it; THE TURN: the
//     shafts DIE WITH THE BLINDS (hqAt.blinds 480-492, the visible cause), then the cool LAB: four blue cones under the pendant lamps, the
//     lamps' + flasks' glows, a soft cyan halo BEHIND the neon (never over its letters: the halo sits behind the wall plane).
//   BED: the MOONLIGHT through the window (a cool shaft with the window's shape, motes in it), the warm halo round props' bedside lamp
//     (a wide soft glow + a warm wash on the wall behind it), the glow stars' faint halo.
//   TILT: moonlight down BOTH tunnels (the BOTTOM one narrows + dims as it sags shut, the TOP one widens + brightens 705-725: gateOpen),
//     warm halos round the upright work lamps, motes.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, WallWash, GlowItem } from "./lightfx_kit";
import { SHOTS, STREET, HQ, BED, TILT, HQ_FRONT, GATE_L, GATE_R, GATE_W, GATE_H, GATESIGN_Y, NEON_L, CLOCK_L, hqAt, bedAt, inLab, tiltPt, V3 } from "./story";
import { headAt, workerAt, foremanAt, beanAt } from "./cast";
import { gateOpen, labRamp, HQ_LAMPS, HQ_SHELVES, TILT_LAMPS } from "./sets_hq";
import { BED_WIN, BED_WIN_HW, BED_WIN_H, BED_GLOWSTARS } from "./sets_bed";

const W = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const v3 = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]);
type G4 = [number, number, number, number];
/** a head guard [x, y, z, r] + a keep-out cylinder [x, z, r, top] for a character (soles + head, world) */
const guardOf = (head: V3, r = 0.3): G4 => [head[0], head[1], head[2], r];
const cylOf = (sole: V3, head: V3, r = 0.3): G4 => [sole[0], sole[2], r, head[1] + 0.3];

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ THE STREET
export class StreetFx extends PlaceFx {
  private sun = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    const s = STREET;
    this.motes = new Motes(this.root, this.sun, 240, 9101, 1.1);
    this.sun.room([s[0] - 9, s[1], s[2] - 9], [s[0] + 9, s[1] + 7, s[2] + 4], [s[0], s[1], s[2]]);
    this.sun.shape([0.45, 1.0], 0.05, 0.13, 0.55);
    // 0 a warm low glow behind BEAN's shoulder (screen-left: the sun's side), 1 the meme's violet counter-glow (screen-right, behind him)
    const items: GlowItem[] = [{ p: W(s, -1.6, 1.0, -3.2), s: 2.6, bias: -0.3 }, { p: W(s, 1.7, 1.2, -3.2), s: 2.4, bias: -0.3 }];
    this.glows = new Glows(this.root, items, 0.6);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const s = STREET, head = headAt(id, t, "bean"), sole = beanAt(id, t), meme = SHOTS[id - 1].look === "meme";
    const d = sun.clone().negate().normalize();
    // three soft ovals side by side along z (the gaps between the houses + under the tree), entering from the street's left end
    this.sun.windows(W(s, -7.5, 2.2, -2.6), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 1.5, 4.0, 3, 2.6, d, 16, 0.6);
    this.sun.guard([guardOf(head, 0.34)]); this.sun.cyl([cylOf(sole, head, 0.38)]); this.sun.front(1.0);
    this.sun.look(meme ? C(1.0, 0.6, 0.32) : C(1.0, 0.7, 0.38), 0.5 * K.sun, t);
    this.motes.follow(this.sun); this.motes.look(meme ? C(1.0, 0.75, 0.6) : C(1.0, 0.86, 0.6), 1.2 * K.motes, t);
    const g = this.glows;
    g.col(0, C(1.0, 0.7, 0.4), 0.14 * K.haze * (meme ? 1.3 : 1));
    const sw = 0.5 + 0.5 * Math.sin((t * Math.PI * 2) / 1.8);                                       // a slow 1.8 s swell (never a strobe)
    g.col(1, C(0.7, 0.4, 1.0), 0.16 * K.wind * (0.75 + 0.25 * sw));
    g.commit(true);
  }
}

// ================================================================ NOSE HQ
export class HqFx extends PlaceFx {
  private gate = [new Shaft(this.root, 20), new Shaft(this.root, 20)]; private motes: Motes[];
  private cones = HQ_LAMPS.map(() => new Shaft(this.root, 14)); private glows: Glows; private neon: WallWash;
  constructor() {
    super();
    const h = HQ;
    this.motes = this.gate.map((sh, i) => new Motes(this.root, sh, 130, 7301 + i, 1.0));
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[h[0] - 4, h[1], h[2] + HQ_FRONT - 4.2], [h[0] + 4, h[1] + 4.6, h[2] + 6.4], [h[0], h[1], h[2]]];
    for (const sh of this.gate) { sh.room(...room); sh.shape([0.35, 1.0], 0.04, 0.14, 0.55); }
    for (const sh of this.cones) { sh.room(...room); sh.shape([0.55, 1.0], 0.06, 0.1, 0.45); }
    // glows: 0-3 the pendant lamps, 4-9 the flask shelves, 10-11 the tunnels' far openings (the sky's bloom down the tunnel)
    const items: GlowItem[] = [
      ...HQ_LAMPS.map(([x, y, z]) => ({ p: W(h, x, y - 0.05, z), s: 0.7, bias: 0.05 })),
      ...HQ_SHELVES.map(([x, y, z]) => ({ p: W(h, x, y + 0.12, z + 0.05), s: 1.1, bias: 0.05 })),
      { p: W(h, GATE_L[0], 1.2, HQ_FRONT - 3.9), s: 2.2, bias: -0.2 }, { p: W(h, GATE_R[0], 1.2, HQ_FRONT - 3.9), s: 2.2, bias: -0.2 },
    ];
    this.glows = new Glows(this.root, items, 0.5);
    // the neon's soft halo washes the wall round it (the letters stay crisp: body's tubes draw on top)
    this.neon = new WallWash(this.root, W(h, NEON_L[0], NEON_L[1], HQ_FRONT), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 2.6, 1.0, 0.5, 0.02);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const h = HQ, Hs = hqAt(id, t), open = gateOpen(id, t), labK = labRamp(id, f), lab = inLab(id);
    const heads = [headAt(id, t, "left"), headAt(id, t, "right")], soles = [workerAt(id, t, "L"), workerAt(id, t, "R")];
    const guard: G4[] = [guardOf(heads[0]), guardOf(heads[1])], cyl: G4[] = [cylOf(soles[0], heads[0]), cylOf(soles[1], heads[1])];
    if (lab) { const fh = headAt(id, t, "foreman"); guard.push(guardOf(fh, 0.34)); cyl.push(cylOf(foremanAt(id, t), fh, 0.34)); }
    guard.push([h[0], h[1] + GATESIGN_Y, h[2] + HQ_FRONT + 0.05, 0.0]);                          // (spare slot)
    const d = sun.clone().negate().normalize();
    // THE GATE SHAFTS: out of each gate, as wide as its far shutter's opening; they die with the blinds
    [GATE_L, GATE_R].forEach((gp, i) => {
      const sh = this.gate[i], w = Math.max(0.05, GATE_W * open[i]);
      sh.windows(W(h, gp[0], GATE_H * 0.45, HQ_FRONT + 0.02), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), w * 0.92, GATE_H * 0.9, 1, w, d, 6.5, 0.6);
      sh.guard(guard); sh.cyl(cyl);
      const k = K.gate * (0.05 + 0.95 * open[i] * open[i]) * (1 - Hs.blinds);   // (QA fix B#11) off-shift: a dim tunnel
      sh.look(C(1.0, 0.68, 0.34), 0.85 * k, t);
      this.motes[i].follow(sh); this.motes[i].look(C(1.0, 0.85, 0.6), 1.2 * K.motes * (0.2 + 0.8 * open[i]) * (1 - Hs.blinds), t);
    });
    // THE LAB: cool cones under the pendant lamps
    HQ_LAMPS.forEach(([x, y, z], i) => {
      const sh = this.cones[i];
      sh.cone(W(h, x, y - 0.12, z), new THREE.Vector3(0, -1, 0.12).normalize(), y - 0.1, 0.12, 0.85, 0.8);
      sh.guard(guard); sh.cyl(cyl); sh.front(0.6);
      sh.look(C(0.45, 0.7, 1.0), 0.32 * K.lab, t);
    });
    const g = this.glows, lampC = new THREE.Color(1.0, 0.72, 0.42).lerp(C(0.5, 0.75, 1.0), labK);
    for (let i = 0; i < 4; i++) g.col(i, lampC, 0.22 + 0.3 * labK);
    const LIQ = [C(0.7, 0.45, 1.0), C(0.35, 0.85, 1.0), C(0.7, 0.45, 1.0), C(0.35, 0.85, 1.0), C(0.55, 1.0, 0.5), C(1.0, 0.45, 0.8)];
    const sw = 0.5 + 0.5 * Math.sin((t * Math.PI * 2) / 2.4);                                       // a slow 2.4 s bubble swell
    for (let i = 0; i < 6; i++) g.col(4 + i, LIQ[i], (0.05 + 0.3 * labK) * (0.85 + 0.15 * (i % 2 ? sw : 1 - sw)));
    for (let i = 0; i < 2; i++) g.col(10 + i, C(1.0, 0.82, 0.55), 0.28 * K.gate * (0.08 + 0.92 * open[i] * open[i]) * (1 - Hs.blinds));
    g.commit(true);
    this.neon.look(C(0.35, 0.85, 1.0), 0.22 * Hs.lab);
    void CLOCK_L;
  }
}

// ================================================================ THE BEDROOM
export class BedFx extends PlaceFx {
  private moon = new Shaft(this.root, 20); private motes: Motes; private glows: Glows; private wash: WallWash;
  constructor() {
    super();
    const b = BED;
    this.motes = new Motes(this.root, this.moon, 110, 6601, 0.9);
    this.moon.room([b[0] - 3, b[1], b[2] + BED_WIN[2]], [b[0] + 3, b[1] + 2.8, b[2] + 3.4], [b[0], b[1], b[2]]);
    this.moon.shape([0.5, 1.0], 0.04, 0.12, 0.5);
    // 0 the bedside lamp's wide warm halo (props' shade at ~(1.39, 0.88, -1.9)), 1 its hot core, 2 the glow stars' faint halo
    this.glows = new Glows(this.root, [
      { p: W(b, 1.39, 0.9, -1.9), s: 1.9, bias: -0.15 }, { p: W(b, 1.39, 0.88, -1.88), s: 0.55, bias: 0.05 },
      { p: W(b, BED_GLOWSTARS[0], BED_GLOWSTARS[1] + 0.05, BED_GLOWSTARS[2]), s: 1.6, bias: -0.05 },
    ], 0.5);
    this.wash = new WallWash(this.root, W(b, 1.45, 1.05, BED_WIN[2]), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 1.6, 1.5, 0.6, 0.015);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const b = BED, head = headAt(id, t, "bean"), sole = beanAt(id, t);
    const d = sun.clone().negate().normalize();
    this.moon.windows(W(b, BED_WIN[0], BED_WIN[1], BED_WIN[2] - 0.05), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), BED_WIN_HW * 2, BED_WIN_H, 1, BED_WIN_HW * 2.2, d, 4.2, 0.5);
    // (QA-B fix A3) the guard follows the LYING body (hip -> head) and the shaft + motes fade out inside the nose close-up (C9nose,
    // 624-638): no shaft edge can cross his face on the iris frames
    const f = Math.round(t * 30), lie = bedAt(id, t).lie, hip: V3 = [(sole[0] + head[0]) / 2, 0, (sole[2] + head[2]) / 2];
    const near = 1 - Math.min(1, Math.max(0, (f - 622) / 14));
    this.moon.guard([guardOf(head, lie > 0.01 ? 0.5 : 0.32)]); this.moon.cyl([lie > 0.01 ? cylOf(hip, head, 0.45) : cylOf(sole, head, 0.36)]); this.moon.front(0.8);
    this.moon.look(C(0.55, 0.72, 1.0), 0.5 * K.moon * near, t);
    this.motes.follow(this.moon); this.motes.look(C(0.75, 0.85, 1.0), 0.9 * K.motes * near, t);
    const g = this.glows;
    g.col(0, C(1.0, 0.68, 0.36), 0.32 * K.lamp); g.col(1, C(1.0, 0.8, 0.5), 0.4 * K.lamp);
    g.col(2, C(0.7, 1.0, 0.6), 0.06 * K.lamp * (0.85 + 0.15 * Math.sin(t * 2.1)));
    g.commit(true);
    this.wash.look(C(1.0, 0.62, 0.32), 0.28 * K.lamp);
  }
}

// ================================================================ THE TILTED HQ (night)
export class TiltFx extends PlaceFx {
  private gate = [new Shaft(this.root, 20), new Shaft(this.root, 20)]; private motes: Motes[]; private glows: Glows;
  constructor() {
    super();
    const o = TILT;
    this.motes = this.gate.map((sh, i) => new Motes(this.root, sh, 90, 8301 + i, 0.9));
    for (const sh of this.gate) { sh.room([o[0] - 3.6, o[1], o[2] + HQ_FRONT - 4.2], [o[0] + 1.1, o[1] + 8.0, o[2] + 6.4], [o[0], o[1], o[2]]); sh.shape([0.35, 1.0], 0.04, 0.12, 0.5); }
    this.glows = new Glows(this.root, [
      ...TILT_LAMPS.map(([x, y, z], i) => ({ p: W(o, x - (i < 2 ? 0.1 : 0), i < 2 ? y : 0.25, z), s: i < 2 ? 1.5 : 1.2, bias: 0.05 })),
      ...[GATE_L, GATE_R].map((gp) => { const p = tiltPt([gp[0], 1.2, HQ_FRONT - 3.9]); return { p: W(o, p[0], p[1], p[2]), s: 2.0, bias: -0.2 }; }),
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const o = TILT, open = gateOpen(id, t);
    const heads = [headAt(id, t, "left"), headAt(id, t, "right")], soles = [workerAt(id, t, "L"), workerAt(id, t, "R")];
    const guard: G4[] = [guardOf(heads[0]), guardOf(heads[1])], cyl: G4[] = [cylOf(soles[0], heads[0]), [heads[1][0], heads[1][2], 0.32, heads[1][1] + 0.3]];
    const d = sun.clone().negate().normalize();
    // the gates are rolled: the gate's width runs along world y, its height along world -x
    [GATE_L, GATE_R].forEach((gp, i) => {
      const sh = this.gate[i], w = Math.max(0.05, GATE_W * open[i]), c = tiltPt([gp[0], GATE_H * 0.45, HQ_FRONT + 0.02]);
      sh.windows(W(o, c[0], c[1], c[2]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), w * 0.92, GATE_H * 0.9, 1, w, d, 6.0, 0.6);
      sh.guard(guard); sh.cyl(cyl);
      sh.look(C(0.55, 0.72, 1.0), 0.5 * K.moon * (0.15 + 0.85 * open[i]), t);
      this.motes[i].follow(sh); this.motes[i].look(C(0.75, 0.85, 1.0), 0.9 * K.motes * (0.2 + 0.8 * open[i]), t);
    });
    const g = this.glows;
    for (let i = 0; i < 3; i++) g.col(i, C(1.0, 0.7, 0.38), 0.3 * K.lamp);
    for (let i = 0; i < 2; i++) g.col(3 + i, C(0.6, 0.75, 1.0), 0.22 * K.moon * (0.2 + 0.8 * open[i]));
    g.commit(true);
  }
}
