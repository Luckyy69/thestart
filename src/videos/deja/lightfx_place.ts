// OWNER: agent a (sets + looks). The STREET (shots 1, 4, 9), HQ (2, 3, 5), LAB (6, 7) and FRONT (8) visible-light layers (see
// lightfx.ts). All NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces
// guarded (cast headAt: shafts lose their haze along rays near a face; glows sit behind their sources); backgrounds stay SHARP
// (glow, never fog out detail).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { WORDBOARD_L } from "./story";
import { STREET, HQ, LAB, FRONT, WIN_L, WIN_W, WIN_H, SCREEN_L, SCREEN_W, SCREEN_H, SCANNER_L, BORE_Y, ALARM_L, SEENBTN_L, MONITOR_L, MONITOR_W, MONITOR_H,
  hqAt, labAt, frontAt, memeAt, scanPt, SCAN_FRONT_UV, SHOTS, inLab } from "./story";
import { headAt } from "./cast";
import { HQD, LABD, FRONTD } from "./sets_layout";
import { LAMPGLASS_L, SHOPW } from "./sets_street";
import { Shaft, Motes, Glows, Mist, WallWash } from "./lightfx_kit";

const V = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const col = (h: string) => new THREE.Color(h);
type G4 = [number, number, number, number];
const guardOf = (p: readonly number[], r = 0.32): G4 => [p[0], p[1], p[2], r];

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ THE STREET
export class StreetFx extends PlaceFx {
  private sh = new Shaft(this.root); private mo: Motes; private gl: Glows; private mist: Mist;
  private tr = new THREE.Vector3();
  constructor() {
    super();
    this.sh.shape([0.5, 1.0], 0.08, 0.16, 0.55);
    this.sh.room([STREET[0] - 9, STREET[1], STREET[2] - 7], [STREET[0] + 10, STREET[1] + 6, STREET[2] + 6], [STREET[0], 0, STREET[2]]);
    this.mo = new Motes(this.root, this.sh, 220, 41, 1.1);
    // 0 lamp glass, 1 lamp halo, 2-3 the shop window, 4-7 pop-art bokeh (behind BEAN, never on his face / the bubble)
    this.gl = new Glows(this.root, [
      { p: V(STREET, ...LAMPGLASS_L), s: 0.55 }, { p: V(STREET, ...LAMPGLASS_L), s: 1.9, bias: -0.2 },
      { p: V(STREET, SHOPW.x - 0.05, 1.3, (SHOPW.z0 + SHOPW.z1) / 2), s: 1.6, bias: -0.1 }, { p: V(STREET, SHOPW.x - 0.05, 0.9, SHOPW.z0 + 0.3), s: 0.9 },
      { p: V(STREET, -1.6, 2.3, -4.0), s: 0.9 }, { p: V(STREET, 1.9, 2.8, -4.2), s: 1.2 }, { p: V(STREET, -2.4, 1.2, -3.6), s: 0.7 }, { p: V(STREET, 2.6, 1.6, -3.8), s: 0.8 },
    ]);
    this.mist = new Mist(this.root, V(STREET, -0.5, 0, -3.5), 14, 8, 0.15, 0.9, 3);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    this.root.visible = true;
    // the LOW SUN pouring out of the cross street (enters far screen-right, travels -x, a little +z, slanting down)
    this.tr.copy(sun).negate().normalize();
    this.sh.windows(V(STREET, 9.5, 1.9, -2.9), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 3.4, 3.8, 1, 3.4, this.tr, 17, 0.7);
    const g: G4[] = [guardOf(headAt(id, t, "bean"), 0.34)];
    if (id === 9) g.push(guardOf(headAt(id, t, "gpa"), 0.34));
    this.sh.guard(g);
    const dusk = SHOTS[id - 1].look === "dusk", sunC = dusk ? col("#ff9a78") : col(look.light.sunCol);
    this.sh.look(sunC, 0.55 * K.sun, t);
    this.mo.follow(this.sh); this.mo.look(dusk ? col("#ffc0a0") : col("#ffe8b8"), 0.9 * K.motes, t);
    // the meme's hot bokeh (the burst plane is a set piece; these sparkle softly, slow, never a strobe)
    const pop = K.pop * memeAt(id, t).meme;
    for (let i = 4; i < 8; i++) this.gl.col(i, col(["#fff27a", "#ff6ad8", "#ffb03a", "#a86aff"][i - 4]), pop * (0.5 + 0.2 * Math.sin(t * 2.2 + i * 1.7)));
    // dusk practicals
    const lamps = dusk ? K.lamps : 0;
    this.gl.col(0, col("#ffd890"), 0.9 * lamps); this.gl.col(1, col("#ffb060"), 0.35 * lamps);
    this.gl.col(2, col("#ffc070"), 0.28 * lamps); this.gl.col(3, col("#ffd8a0"), 0.25 * lamps);
    this.gl.commit(lamps > 0.01 || pop > 0.01);
    this.mist.look(dusk ? col("#c890b0") : col("#e8c098"), (dusk ? 0.12 : 0.07) * K.haze, t);
  }
}

// ================================================================ BRAIN HQ
export class HqFx extends PlaceFx {
  private gl: Glows; private sh = new Shaft(this.root); private mo: Motes; private wash: WallWash;
  constructor() {
    super();
    const FZ = HQD.front, dx = HQD.door[0];
    // 0-1 cage lamps, 2-3 pendants, 4 corridor bulb, 5 the doorway's warm glow (behind the new moment), 6 SEEN IT! amber, 7 the DING
    // ring, 8 the alarm lamp's red bloom
    this.gl = new Glows(this.root, [
      { p: V(HQ, -3.55, 2.9, FZ + 0.24), s: 0.5 }, { p: V(HQ, -0.75, 2.9, FZ + 0.24), s: 0.5 },
      { p: V(HQ, 1.5, 3.52, -1.6), s: 0.7 }, { p: V(HQ, 3.0, 3.52, -1.4), s: 0.7 },
      { p: V(HQ, dx, 2.04, FZ - 1.1), s: 0.45 }, { p: V(HQ, dx, 1.15, FZ - 1.6), s: 2.2 },
      { p: V(HQ, ...SEENBTN_L), s: 0.42, bias: 0.04 }, { p: V(HQ, ...SEENBTN_L), s: 0.9, bias: -0.05 },
      { p: V(HQ, ...ALARM_L), s: 1.4, bias: -0.15 },
    ]);
    // a faint dusty shaft under the archive pendants (motes drift in it)
    this.sh.cone(V(HQ, 2.25, 3.5, -1.5), new THREE.Vector3(0, -1, 0.08).normalize(), 3.4, 0.35, 1.3, 0.85);
    this.sh.shape([0.55, 1.0], 0.1, 0.12, 0.5);
    this.sh.room([HQ[0] - 4, 0, HQ[2] + FZ], [HQ[0] + 4, 4.2, HQ[2] + 4], [HQ[0], 0, HQ[2]]);
    this.mo = new Motes(this.root, this.sh, 120, 53, 0.9);
    // the monitor's cool spill on the teal wall round it
    this.wash = new WallWash(this.root, V(HQ, MONITOR_L[0], MONITOR_L[1], FZ + 0.035), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), MONITOR_W + 0.5, MONITOR_H + 0.45, 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const st = hqAt(id, t), lamps = K.lamps, red = K.alarm;
    const warm = col("#ffc070"), rose = col("#ff8a70"), wc = warm.clone().lerp(rose, red);
    this.gl.col(0, wc, 0.55 * lamps); this.gl.col(1, wc, 0.55 * lamps);
    this.gl.col(2, col("#ffe8a0").lerp(rose, red), 0.4 * lamps); this.gl.col(3, col("#ffe8a0").lerp(rose, red), 0.4 * lamps);
    this.gl.col(4, col("#ffd890"), 0.7 * lamps); this.gl.col(5, col("#ffb860"), 0.22 * lamps);
    this.gl.col(6, col("#ffa030"), 0.7 * st.seen * (1 - 0.4 * red));
    this.gl.col(7, col("#fff0b0"), 0.9 * Math.sin(Math.PI * st.ding));                                    // one soft swell (57-66)
    // the alarm lamp: a weak slow red bloom that swells with its sweep (hqAt.lamp: one droopy turn), never a strobe
    this.gl.col(8, col("#ff3a3a"), red * (0.18 + 0.5 * Math.sin(Math.PI * Math.min(1, st.lamp * 1.15))));
    this.gl.commit(true);
    this.sh.guard([guardOf(headAt(id, t, "clerk")), guardOf(headAt(id, t, "officer"))]);
    this.sh.look(col("#ffe0a0").lerp(rose, red), 0.35 * K.haze, t);
    this.mo.follow(this.sh); this.mo.look(col("#fff0c8"), 0.7 * K.motes, t);
    this.wash.look(col("#7ab8ff").lerp(col("#c07090"), red), 0.22 * lamps);
  }
}

// ================================================================ THE LAB
export class LabFx extends PlaceFx {
  private sh = new Shaft(this.root); private mo: Motes; private gl: Glows; private mist: Mist; private wash: WallWash;
  private tr = new THREE.Vector3();
  constructor() {
    super();
    this.sh.shape([0.62, 1.0], 0.04, 0.2, 0.45);
    this.sh.room([LAB[0] - LABD.halfW, 0, LAB[2] + LABD.back], [LAB[0] + LABD.halfW, LABD.h, LAB[2] + 5.2], [LAB[0], 0, LAB[2]]);
    this.mo = new Motes(this.root, this.sh, 260, 67, 1.0);
    // 0 the scanner ring's cyan bloom (behind the ring), 1 its hot core, 2 the frontal lobe's hot glow on the screen
    const [gx, , gz] = SCANNER_L, fp = scanPt(...SCAN_FRONT_UV);
    this.gl = new Glows(this.root, [
      { p: V(LAB, gx, BORE_Y, gz), s: 2.6, bias: -0.25 }, { p: V(LAB, gx - 0.3, BORE_Y, gz + 0.45), s: 1.0, bias: -0.1 }, { p: V(LAB, ...fp), s: 0.55, bias: 0.02 },
    ]);
    this.mist = new Mist(this.root, V(LAB, 0, 0, 0.8), 6.2, 6.6, 0.1, 0.7, 3);
    this.wash = new WallWash(this.root, V(LAB, SCREEN_L[0], SCREEN_L[1], LABD.back + 0.006), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), SCREEN_W + 0.05, SCREEN_H + 0.05, 0.6);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const st = labAt(id, t), bl = Math.min(1, Math.max(0, st.blinds));
    // THE BLIND-STRIPED SUNBEAM: three pane-wide shafts through the CLEAR part of the window (under the blinds' rail): they shrink
    // from the top with the drop and fade with the rig (fkAt lab -> scan): never a pop
    const wy0 = WIN_L[1] - WIN_H / 2, wy1 = WIN_L[1] + WIN_H / 2, yb = Math.max(wy0 + 0.02, wy1 - WIN_H * bl), h = yb - wy0;
    this.tr.copy(sun).negate().normalize();
    this.sh.windows(V(LAB, -LABD.halfW - 0.1, (wy0 + yb) / 2, WIN_L[2]), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), WIN_W / 3 - 0.06, h, 3, WIN_W / 3, this.tr, 8.5, 0.5);
    const sci = headAt(id, t, "sci"), g: G4[] = [guardOf(sci, 0.34)];
    if (inLab(id)) g.push(guardOf(headAt(id, t, "vol"), 0.34));
    // QA fix: keep the haze off the word board's cards (it washed TIRED / DREAM / YAWN out)
    g.push(guardOf([LAB[0] + WORDBOARD_L[0], 1.86, LAB[2] + WORDBOARD_L[2] + 0.03], 0.5), guardOf([LAB[0] + WORDBOARD_L[0], 1.02, LAB[2] + WORDBOARD_L[2] + 0.03], 0.5));
    this.sh.guard(g);
    const open = (1 - Math.max(0, (bl - 0.5) / 0.5)) * Math.min(1, h / 0.25);   // QA fix: the blinds hang half-down (slats open) until 432
    this.sh.look(col("#ffd89a"), 0.62 * K.stripes * open, t);
    this.mo.follow(this.sh); this.mo.look(col("#ffeec0"), 0.9 * K.motes * open, t);
    // THE TURN: the scanner ring + the screen light the dark room (labAt.screen powers them up 438-452)
    const scr = st.screen, sc = K.scan;
    this.gl.col(0, col("#2ad0ff"), sc * (0.1 + 0.32 * scr)); this.gl.col(1, col("#8af0ff"), sc * 0.25 * scr);
    this.gl.col(2, col("#ffb02a"), 0.45 * st.front * sc);
    this.gl.commit(sc > 0.01);
    this.wash.look(col("#3a8aff"), sc * (0.05 + 0.16 * scr));
    this.mist.holes([[sci[0], sci[2], 0.5]]);
    this.mist.look(col("#2a4a8a"), 0.16 * K.haze * sc + 0.05 * K.haze * (1 - sc), t);
  }
}

// ================================================================ THE FACT-CHECK OFFICE
export class FrontFx extends PlaceFx {
  private sh = new Shaft(this.root); private gl: Glows; private mist: Mist;
  constructor() {
    super();
    const B = FRONTD.back;
    // soft god rays out of the panels toward the camera, a little downward
    this.sh.windows(V(FRONT, 0, 1.57, B + 0.05), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 0.9, 2.5, 5, 0.96, new THREE.Vector3(0, -0.12, 1).normalize(), 3.6, 0.8);
    this.sh.shape([0.25, 1.0], 0.05, 0.14, 0.55);
    this.sh.room([FRONT[0] - FRONTD.halfW, 0, FRONT[2] + B], [FRONT[0] + FRONTD.halfW, FRONTD.h, FRONT[2] + 4], [FRONT[0], 0, FRONT[2]]);
    this.gl = new Glows(this.root, [{ p: V(FRONT, -1.45, 1.6, B + 0.1), s: 2.4, bias: -0.05 }, { p: V(FRONT, 1.45, 1.6, B + 0.1), s: 2.4, bias: -0.05 }]);
    this.mist = new Mist(this.root, V(FRONT, 0, 0, 0.4), 4.6, 4.4, 0.1, 0.6, 2);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const gl = frontAt(id, t).glow, fc = headAt(id, t, "fc"), k = K.panels * (1 + 0.5 * gl);
    this.sh.guard([guardOf(fc, 0.42)]); this.sh.cyl([[fc[0], fc[2], 0.32, fc[1] + 0.25]]);
    this.sh.look(col("#ff9a3a"), 0.45 * k, t);
    this.gl.col(0, col("#ff8a2a"), 0.2 * k); this.gl.col(1, col("#ff8a2a"), 0.2 * k); this.gl.commit(k > 0.01);
    this.mist.holes([[fc[0], fc[2], 0.55]]);
    this.mist.look(col("#3a2a4a"), 0.1 * K.haze, t);
  }
}
