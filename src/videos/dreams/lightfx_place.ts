// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze is FEATHERED (no hard shaft lines, no beam edges); the
// disc + lamp blooms are DEPTH-TESTED billboards (a head, a wall or a sign simply hides them: never a veil, never a dark disc: every layer
// only ADDS light); the hazes keep the faces, the bubbles, the labels + the FOLLOW sign CLEAN (per-ray guards); nothing in the watermark
// corner (cornerK) or the hook band 0-75 (hookK).
// TIME: the bedroom is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 679); the cinema
// (hard cuts both sides) runs on t.
// Contracts read: story bubbleAt / houseAt / projectorAt / screenAt / recAt / crewAt / NIGHTLIGHT_C / BUBBLE_C / BUBBLES6 / PROJ_C /
// PROJ_LENS / SCREEN_C / REC_C; sets_bedroom discAt / WIN_RECT; sets_cinema cinemaSconces / CEIL_LIGHTS; cast headAt / signAt.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  BEDROOM, CINEMA, LOOP_N, cycSin, smooth, bubbleAt, houseAt, projectorAt, screenAt, recAt, crewAt,
  RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, NIGHTLIGHT_C, BUBBLE_C, BUBBLE_R, BUBBLES6, BUBBLE6_R, NIGHTSTAND_C, NIGHTSTAND_TOP, MATTRESS_Y,
  CN_X0, CN_X1, CN_BACK_Z, CN_FRONT_Z, CN_CEIL, PROJ_C, PROJ_H, PROJ_LENS, SCREEN_C, SCREEN_W, SCREEN_H, REC_C,
} from "./story";
import { headAt, signAt } from "./cast";
import { discAt, WIN_RECT } from "./sets_bedroom";
import { cinemaSconces, CEIL_LIGHTS } from "./sets_cinema";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(BEDROOM[0] + x, BEDROOM[1] + y, BEDROOM[2] + z);
const WC = (x: number, y: number, z: number) => V(CINEMA[0] + x, CINEMA[1] + y, CINEMA[2] + z);
/** the bedroom's loop-safe drift clock: one slow sine per loop (equal at 0 and 679) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 650-679 (679 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 650 ? smooth((f - 650) / 29) : 0);
/** 0..1 how far a world point sits in the HOOK band (top ~12-37 % of the frame) of the current frame x hookW */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number, rad = 0.1) => {
  const w = hookW(f);
  if (w <= 0) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1) * w;
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BEDROOM
/** THE BEDROOM (1, 3).
 *  night (= THE LOOP): THE MOON's soft cool bloom + wide halo round the painted disc (depth-tested: only through the window), a cool feathered
 *    spill round the window on the back wall, a faint cool FEATHERED moonbeam haze from the window over the bed (guards: BEAN's face, the
 *    bubble, the FOLLOW sign), a soft cool pool on the quilt's foot, slow cool motes; THE NIGHT-LIGHT's warm round glow (a loop-safe breath)
 *    + its warm pool on the nightstand top; a soft lilac halo BEHIND every dream bubble.
 *  dawn: THE SUN's warm bloom + a wide halo (depth-tested), a warm feathered spill round the window, a warm FEATHERED haze from the window
 *    down across the bed (guards), a warm pool on the quilt's foot, golden motes; the night-light dim.
 *  THE TIME-LAPSES: everything follows fkAt (K.moon / K.sun) + discAt (the discs' own path): a quick soft sweep, no flicker. */
export class BedroomFx extends Base {
  private beam = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private beamMotes: Motes;
  private glows: Glows; private nlPool = new Pool(this.root); private quiltPool = new Pool(this.root); private winWash: WallWash; private roomWash: WallWash;
  private nb = 7;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 90, 211, 0.8);
    this.beamMotes = new Motes(this.root, this.beam, 150, 97, 0.9);
    const nl = WR(...NIGHTLIGHT_C);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the moon bloom + halo
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 2, 3 the sun bloom + halo
      { p: nl, s: 0.16, bias: 0.04 }, { p: nl, s: 0.85, bias: -0.04 },             // 4, 5 the night-light core + halo
      ...Array.from({ length: this.nb }, () => ({ p: V(0, 0, 0), s: 0.6, bias: -0.06 })),   // 6.. the bubble halos (behind)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT;
    this.winWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.17, y1 - y0 + 0.17, 0.5, 0.045);
    // the wide room glow: the light pouring in through the pane washes the whole back wall (dawn: golden; night: a faint cool sheen)
    this.roomWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.17, y1 - y0 + 0.17, 1.9, 0.05);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), D = discAt(id, f);
    const night = Math.max(0, 1 - D.d), day = D.d;
    // ---- THE DISCS' blooms (depth-tested: the wall hides them outside the pane; faded in the watermark corner) ----
    const mp = WR(D.moon.x, D.moon.y, D.moon.z), sp = WR(D.sun.x, D.sun.y, D.sun.z);
    const mk = (1 - cornerK(cam, mp, 0.15)) * D.moonA, sk = (1 - cornerK(cam, sp, 0.15)) * D.sunA;
    g.pos(0, mp, D.moonS * 2.2); g.pos(1, mp, D.moonS * 6.5); g.pos(2, sp, D.sunS * 2.8); g.pos(3, sp, D.sunS * 9);
    g.col(0, C("#e8f0ff"), 0.32 * mk * K.halo); g.col(1, C("#a8b8ff"), 0.16 * mk * K.halo);
    g.col(2, C("#fff0c8"), 0.45 * sk * K.halo); g.col(3, C("#ff9a60"), 0.24 * sk * K.halo);
    // ---- THE NIGHT-LIGHT (warm, always on; a loop-safe breath; dimmer in the day) ----
    const nlP = WR(...NIGHTLIGHT_C), br = 0.94 + 0.06 * cycSin(f, 2), nk = (0.45 + 0.55 * night) * br * (1 - hookK(cam, nlP, f, 0.05));
    g.col(4, C("#fff0c0"), 0.55 * nk * K.practicals); g.col(5, C("#ffb060"), 0.3 * nk * K.practicals);
    this.nlPool.set(WR(NIGHTSTAND_C[0] - 0.05, NIGHTSTAND_TOP + 0.004, NIGHTSTAND_C[2] + 0.02), 0.3, 0.24, C("#ffb060"), 0.22 * nk);
    // ---- the bubble halos (soft lilac, BEHIND each bubble; scaled + faded with the bubble; never in the hook band) ----
    const B = bubbleAt(id, t);
    const list: [readonly number[], number, number][] = [[BUBBLE_C, BUBBLE_R, B.hero.on * (1 - B.hero.pop)], ...B.count.map((c, i) => [BUBBLES6[i], BUBBLE6_R, c.on] as [readonly number[], number, number])];
    for (let i = 0; i < this.nb; i++) {
      const [c, r, on] = list[i], p = WR(c[0], c[1] + 0.02 * (i === 0 ? B.hero.bob : B.count[i - 1].bob), c[2]);
      const k = Math.min(1, on) * (1 - hookK(cam, p, f, 0.1)) * (1 - cornerK(cam, p, 0.1));
      g.pos(6 + i, p, r * 3.0 * Math.max(0.01, Math.min(1.1, on))); g.col(6 + i, C("#c8b8ff").lerp(C("#ffd8e8"), day), 0.16 * k);
    }
    g.commit(true);
    // ---- the spill round the window (cool at night, warm at dawn) ----
    const wc = C("#9ab0ff").lerp(C("#ffb070"), day);
    const hk = 1 - hookK(cam, WR(0.5, 1.9, RM_BACK_Z), f, 0);
    this.winWash.look(wc, (0.14 * night * K.moon + 0.34 * day * K.sun) * hk);
    this.roomWash.look(C("#7a8ce0").lerp(C("#ffb850"), day), (0.06 * night * K.moon + 0.36 * day * K.sun) * (1 - 0.7 * (1 - hk)));
    // ---- the FEATHERED window haze (from the pane down across the bed toward the lens; guards: BEAN's face, the bubble, the FOLLOW sign) ----
    const [x0, x1, y0, y1, wz] = WIN_RECT;
    const wcen = WR((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, wz - 0.12), d = V(-0.12, -0.42, 1).normalize();
    this.beam.windows(wcen, V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.9, (y1 - y0) * 0.95, 1, (x1 - x0), d, 2.7, 0.95);
    this.beam.room([BEDROOM[0] + RM_X0, BEDROOM[1] + 0.02, BEDROOM[2] + RM_BACK_Z + 0.02], [BEDROOM[0] + RM_X1, BEDROOM[1] + RM_CEIL, BEDROOM[2] + RM_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.beam.shape([0.35, 1.0], 0.08, 0.16, 0.5);
    this.beam.cyl([]); this.beam.front(0);
    const hb = B.hero.on > 0.02 ? [BEDROOM[0] + BUBBLE_C[0], BEDROOM[1] + BUBBLE_C[1], BEDROOM[2] + BUBBLE_C[2]] : null;
    this.beam.guard([g4(headAt(id, t, "bean"), -0.3), g4(hb, -0.36), g4(signAt(id, t), -0.36), [0, 0, 0, 0]]);
    const bk = 1 - 0.6 * hookW(f);    // calmer under the hook text (loop-safe)
    this.beam.look(C("#a8b8ff").lerp(C("#ffc890"), day), (0.9 * night * K.moon + 2.0 * day * K.sun) * bk, T);
    this.beamMotes.follow(this.beam); this.beamMotes.look(C("#d8e0ff").lerp(C("#fff0c8"), day), (0.5 * night + 1.0 * day) * K.motes * bk, T);
    this.quiltPool.set(WR(0.45, MATTRESS_Y + 0.24, -0.75), 0.55, 0.45, C("#9ab0ff").lerp(C("#ffb878"), day), 0.1 * night * K.moon + 0.2 * day * K.sun);
    // ---- soft room motes, LOW over the bed front (never up in the hook band), loop-safe ----
    this.moteBox.windows(WR(-0.3, 1.0, -0.3), V(1, 0, 0), V(0, 1, 0), 2.0, 0.6, 1, 2.0, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([BEDROOM[0] + RM_X0, BEDROOM[1] + 0.3, BEDROOM[2] + RM_BACK_Z], [BEDROOM[0] + RM_X1, BEDROOM[1] + 1.2, BEDROOM[2] + RM_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#c8d4ff").lerp(C("#ffe8c0"), day), 0.45 * K.motes * bk, T);
  }
}

// ============================================================================ THE DREAM CINEMA
/** THE DREAM CINEMA (2).
 *  house (245-252): the SCONCES' warm blooms (core + halo) + the ceiling lights' soft halos (houseAt), a soft warm floor pool.
 *  show (252-262 ramp -> held): the sconces + ceiling lights DIM (houseAt); THE PROJECTOR's lamp glows ON 252 (projectorAt.on: a warm soft
 *    bloom on its body + a round glow at its LENS) + a FAINT, wide, FULLY FEATHERED warm haze toward the screen (never a beam / cone edge;
 *    guards: both crew faces, the REC lamp); the SCREEN's warm spill round its frame on the curtains + a soft pool on the stage + carpet
 *    (screenAt.on); THE REC LAMP's small red bloom (recAt.lit; behind its glass: the "REC" stays crisp); motes in the projector haze. */
export class CinemaFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private screenWash: WallWash; private stagePool = new Pool(this.root); private floorPool = new Pool(this.root);
  private sc = cinemaSconces(); private nS: number; private nC = CEIL_LIGHTS.length;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 140, 53, 0.9);
    this.nS = this.sc.length;
    this.glows = new Glows(this.root, [
      ...this.sc.flatMap((s) => [{ p: WC(...s.p), s: 0.24, bias: 0.04 }, { p: WC(...s.p), s: 1.25, bias: -0.06 }]),   // 2i, 2i+1 the sconces
      ...CEIL_LIGHTS.map((p) => ({ p: WC(p[0], p[1] - 0.05, p[2]), s: 1.4, bias: 0.02 })),                            // the ceiling lights
      { p: WC(PROJ_C[0], PROJ_C[1] + PROJ_H * 0.15, PROJ_C[2]), s: 0.7, bias: 0.08 },                                   // the projector lamp bloom
      { p: WC(...PROJ_LENS), s: 0.22, bias: 0.06 }, { p: WC(...PROJ_LENS), s: 0.7, bias: 0.04 },                       // the lens core + halo
      { p: WC(...REC_C), s: 0.55, bias: -0.08 },                                                                        // the REC bloom (behind)
    ], 0.35, true);
    this.screenWash = new WallWash(this.root, WC(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.4), V(1, 0, 0), V(0, 1, 0), SCREEN_W + 0.12, SCREEN_H + 0.12, 0.7, 0);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, h = houseAt(t), P = projectorAt(t), S = screenAt(t), rec = recAt(t).lit;
    // ---- the house lights (sconces + ceiling lights; faded in the watermark corner) ----
    this.sc.forEach((s, i) => {
      const p = WC(...s.p), ck = 1 - cornerK(cam, p, 0.08);
      g.col(2 * i, C("#fff0c8"), (0.3 + 0.6 * h) * ck); g.col(2 * i + 1, C("#ffb060"), (0.1 + 0.4 * h) * ck);
    });
    CEIL_LIGHTS.forEach((p, i) => { const ck = 1 - cornerK(cam, WC(...p), 0.15); g.col(2 * this.nS + i, C("#ffd8a0"), (0.04 + 0.2 * h) * ck); });
    // ---- THE PROJECTOR (lamp + lens: ON 252 with its overshoot; a soft constant life once on) ----
    const on = Math.max(0, P.on), j = 2 * this.nS + this.nC, life = 0.97 + 0.03 * Math.sin(f * 0.9);
    g.col(j, C("#ffd890"), 0.22 * on * life); g.col(j + 1, C("#fff6e0"), 0.75 * on * life); g.col(j + 2, C("#ffc870"), 0.42 * on * life);
    // ---- THE REC LAMP's small red bloom (behind the lamp: the "REC" stays readable) ----
    g.col(j + 3, C("#ff3a2a"), 0.42 * rec);
    g.commit(true);
    // ---- the SCREEN's spill round its frame + on the stage + the carpet ----
    const scr = S.on * (0.8 + 0.2 * S.play);
    this.screenWash.look(C("#fff0d8"), 0.3 * scr * K.show);
    this.stagePool.set(WC(SCREEN_C[0], 0.42, CN_BACK_Z + 0.35), 2.2, 0.35, C("#ffe8c8"), 0.12 * scr);
    this.floorPool.set(WC(SCREEN_C[0], 0.01, CN_BACK_Z + 1.6), 2.6, 1.3, C("#ffe0c0"), 0.08 * scr + 0.06 * h);
    // ---- the projector's FAINT, FULLY FEATHERED haze toward the screen (guards: the crew's faces) + motes in it ----
    const lens = WC(...PROJ_LENS), sc = WC(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.2), dir = sc.clone().sub(lens), len = dir.length();
    this.haze.cone(lens, dir.normalize(), len, 0.14, Math.min(SCREEN_W, SCREEN_H * 1.6) * 0.55, 1.0);
    this.haze.room([CINEMA[0] + CN_X0, CINEMA[1] + 0.02, CINEMA[2] + CN_BACK_Z + 0.02], [CINEMA[0] + CN_X1, CINEMA[1] + CN_CEIL, CINEMA[2] + CN_FRONT_Z], [CINEMA[0], 0, CINEMA[2]]);
    this.haze.shape([0.55, 1.0], 0.12, 0.12, 0.55);
    this.haze.cyl([]); this.haze.front(0);
    const cw = crewAt(t), recW = WC(...REC_C);
    this.haze.guard([g4(headAt(id, t, "c0"), -0.32), g4(headAt(id, t, "c1"), -0.32), g4(recW.toArray(), -0.2), [0, 0, 0, 0]]);
    // (QA A4 fix) NO haze volume at all: its cone walls drew as a HARD light shaft in C2panel / C2screen. The projector light is only the soft
    // radial lens glow (j + 1, j + 2) + the screen's soft spill (screenWash) now; no motes (they traced the cone's outline).
    void cw; this.haze.look(C("#ffe0a8"), 0, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff0d8"), 0, t);
  }
}
