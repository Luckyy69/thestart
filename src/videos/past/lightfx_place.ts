// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts + lightfx_pskit.ts. Rules: every glow / pool / wash is FEATHERED (no hard shaft or laser lines, no beams, no cones); the sun
// bloom is a DEPTH-TESTED billboard far out on the sun's line (anything nearer hides it); layers only ADD light (never a dark disc); glows
// fade near a face on screen (faceK), inside the watermark corner (cornerK) and in the hook band 0-78 / the loop's landing (hookK).
// TIME: THE PARK (in THE LOOP) runs on loop-safe clocks only (cyc / cycSin: equal at 0 and 688), except THE LIGHT TRAIL (shot 1 140-199 only);
// THE BRAIN STUDIO on f.
// Contracts read: story beamAt + trailPt (THE LIGHT TRAIL), wallMonAt / picGlowAt, onAirAt (on / mon / buzz), playAt (lit / movie / press),
// WALL_MON_C / PIC_C / ONAIR_C / EDMON_C / PLAY_C, sets_studio STUDIO_SCONCES / STUDIO_PANELS, cast headAt (the face guards).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  PARK, STUDIO, LOOP_N, cyc, cycSin, smooth, BEAN_L, PUFF_C, PUFF_R, V3, hash2,
  beamAt, trailPt, wallMonAt, picGlowAt, onAirAt, playAt,
  WALL_MON_C, WALL_MON_W, WALL_MON_H, PIC_C, PIC_W, ONAIR_C, ONAIR_W, ONAIR_H, EDMON_C, EDMON_W, EDMON_H, PLAY_C, ST_X0, ST_BACK_Z, TABLE_C,
} from "./story";
import { Glows, Pool, WallWash } from "./lightfx_kit";
import { LoopMotes } from "./lightfx_pskit";
import { headAt, Who } from "./cast";
import { STUDIO_SCONCES, STUDIO_PANELS } from "./sets_studio";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WS = (x: number, y: number, z: number) => V(STUDIO[0] + x, STUDIO[1] + y, STUDIO[2] + z);
const v3 = (p: V3) => V(p[0], p[1], p[2]);

const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how near (on screen) a glow at p sits to a face at q (1 = on it: the glow fades, never a halo round a head) */
const faceK = (cam: THREE.Camera, p: THREE.Vector3, q: THREE.Vector3 | null, rad = 0.25) => {
  if (!q) return 0;
  _pc.copy(p).project(cam); _pd.copy(q).project(cam);
  if (_pc.z > 1 || _pd.z > 1) return 0;
  const dx = (_pc.x - _pd.x) * (1440 / 2560), dy = _pc.y - _pd.y;
  return 1 - smooth((Math.hypot(dx, dy) - rad * 0.6) / (rad * 0.8));
};
/** 0..1 how far a point sits in the hook-text band (top 12-34 %) of the frame during the hook (0-78) + the loop's landing (650+) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 78 && f < 650) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.24) / 0.1);
};
const headW = (id: number, t: number, who: Who) => v3(headAt(id, t, who));
/** the park's loop-safe drift clock: one turn per loop (0..1, equal at 0 and 688) */
const loopPh = (f: number) => cyc(f, 1 / LOOP_N);
/** a mote size (px at 1 m) that scales with the frame */
const moteSize = (cam: THREE.PerspectiveCamera, k = 0.028) => cam.projectionMatrix.elements[5] * 1024 * k;

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
const SUN_D = 600;
const placeSun = (g: Glows, i: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, deg: number[]) => {
  const p = cam.position.clone().addScaledVector(sun, SUN_D);
  deg.forEach((d, k) => g.pos(i + k, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(d))));
  return p;
};

// ============================================================================ THE PARK
/** THE LIGHT TRAIL's sizes: N_SP sparkles (a warm glow + a bright core each), N_GL faint feathered glow blobs along the stream, N_HIT burst
 *  sparkles + 1 soft flare at his eye ON "hits" */
const N_SP = 34, N_GL = 14, N_HIT = 8;
const TRAIL = C("#ffd890"), TRAIL_HI = C("#fffbe8"), TRAIL_GLOW = C("#ffc070");
/** THE PARK (1, 4 = THE LOOP): the low sun's bloom (a hot core, a warm halo, a wide golden haze: hidden behind anything nearer; dimmed in the
 *  hook band 0-78 + the loop's landing, off BEAN's face), golden MOTES drifting either side of BEAN (never over his face or the "?" puff), a
 *  soft warm bounce on the lawn round his feet.
 *  THE LIGHT TRAIL (shot 1 140-199, beamAt): a STREAM of separate little round warm SPARKLES (a soft warm glow + a tiny bright core each,
 *  twinkling, spiralling gently round the path) flowing from THE FLOWER toward BEAN's screen-left eye between beamAt.tail and beamAt.u, over a
 *  FAINT wide feathered glow (overlapping soft blobs: never a tube, never a hard edge); ON "hits" 176 (beamAt.hit) a small burst of sparkles
 *  + a soft warm flare round his eye. */
export class ParkFx extends Base {
  private glows: Glows; private trail: Glows; private motesL: LoopMotes; private motesR: LoopMotes; private feet = new Pool(this.root);
  constructor() {
    super();
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    const items = Array.from({ length: 2 * N_SP + N_GL + N_HIT + 1 }, () => ({ p: V(0, -99, 0), s: 0.05, bias: 0.02 }));
    this.trail = new Glows(this.root, items, 0.15, true);
    this.motesR = new LoopMotes(this.root, 60, 4111, WP(0.75, 0.95, -3.4), WP(3.0, 2.6, -0.8));
    this.motesL = new LoopMotes(this.root, 50, 2903, WP(-3.2, 0.95, -3.8), WP(-0.95, 2.5, -0.9));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    // ---- THE SUN: core + halo + a wide golden haze bloom (breathing very gently, loop-safe) ----
    const sp = placeSun(g, 0, cam, sun, [1.9, 6.0, 17]), ck = 1 - cornerK(cam, sp, 0.25), hk = 1 - 0.7 * hookK(cam, sp, f);
    // (the cards do not hide a glow: off a face the sun's bloom fades, never a veil over a face when the sun sits behind a head)
    const head = headW(id, t, "bean"), fk = 1 - 0.9 * faceK(cam, sp, head, 0.5), fw = 1 - 0.75 * faceK(cam, sp, head, 0.7), br = 1 + 0.04 * cycSin(f, 1);
    g.col(0, C("#fff0c8"), 0.7 * K.halo * ck * hk * fk * br); g.col(1, C("#ffb860"), 0.34 * K.halo * ck * hk * fk * br); g.col(2, C("#ff9a58"), 0.13 * K.haze * ck * fw * br);
    g.commit(true);
    // ---- golden motes either side of BEAN (guarded off his head + the "?" puff) ----
    const Hs = moteSize(cam), ph = loopPh(f), col = C("#ffe6a8"), puff = WP(PUFF_C[0], PUFF_C[1], PUFF_C[2]);
    this.motesR.look(col, 0.8 * K.motes, ph, Hs, puff, PUFF_R + 0.3);
    this.motesL.look(col, 0.7 * K.motes, (ph + 0.37) % 1, Hs, head, 0.45);
    // ---- the warm bounce on the lawn round his feet ----
    this.feet.set(WP(BEAN_L[0] + 0.1, 0.012, BEAN_L[2] - 0.25), 1.2, 0.8, C("#ffc070"), 0.07 * K.rim);
    this.updateTrail(id, t, f, cam);
  }
  /** THE LIGHT TRAIL (shot 1 only) */
  private updateTrail(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const B = beamAt(id, t), tr = this.trail;
    if (!B.on) { tr.commit(false); return; }
    const right = V(1, 0, 0).applyQuaternion(cam.quaternion), up = V(0, 1, 0).applyQuaternion(cam.quaternion);
    const eye = v3(trailPt(1)), head = (u: number) => v3(trailPt(u));
    const a = Math.min(B.tail, B.u), b = B.u, span = Math.max(0, b - a);
    // the sparkles: each flows from the tail toward the head (one pass per ~26 frames), fading in + out softly at both ends of the stream
    for (let i = 0; i < N_SP; i++) {
      const s = (i / N_SP + (f - 140) / 26 + 0.37 * hash2(i, 7)) % 1, u = a + span * s;
      const env = smooth(s / 0.15) * (1 - smooth((s - 0.82) / 0.18)) * smooth(span / 0.06);
      const tw = 0.6 + 0.4 * Math.sin(f * (0.5 + 0.3 * hash2(i, 3)) + i * 1.7);
      const ang = 6.2832 * (s * 1.6 + hash2(i, 11)), rad = 0.035 + 0.05 * hash2(i, 5);   // (QA fix B5) a wider scatter: separate dots, never a beam
      const p = head(u).addScaledVector(right, Math.cos(ang) * rad).addScaledVector(up, Math.sin(ang) * rad);
      // near his eye on screen the sparkles shrink + soften (his eye's drawing stays readable)
      const ek = 1 - 0.92 * faceK(cam, p, eye, 0.13);
      const k = env * tw * ek * B.glow;
      // (QA fix B5) bigger, brighter sparkle cores with a tighter halo (each dot reads on its own)
      const sz = 0.05 + 0.035 * hash2(i, 13);
      tr.pos(2 * i, p, sz * 1.5); tr.col(2 * i, TRAIL, 0.75 * k);
      tr.pos(2 * i + 1, p, sz * 0.72); tr.col(2 * i + 1, TRAIL_HI, 1.6 * k);
    }
    // the faint feathered glow under the stream (soft overlapping blobs, strongest in the middle of the stream)
    for (let j = 0; j < N_GL; j++) {
      const s = (j + 0.5) / N_GL, u = a + span * s, i = 2 * N_SP + j;
      const env = Math.sin(Math.PI * s) * smooth(span / 0.08);
      const p = head(u);
      tr.pos(i, p, 0.22); tr.col(i, TRAIL_GLOW, 0.045 * env * B.glow * (1 - faceK(cam, p, eye, 0.22)));   // (QA fix B5) the glow halved: sparkles, not a shaft
    }
    // ON "hits": a little burst of sparkles outward round his eye + a soft warm flare (small: his eye stays readable)
    const hb = 2 * N_SP + N_GL, hp = Math.max(0, f - 176) / 8;
    for (let k = 0; k < N_HIT; k++) {
      const ang = (k / N_HIT) * 6.2832 + 0.3, r = 0.085 + 0.08 * smooth(hp);
      const p = eye.clone().addScaledVector(right, Math.cos(ang) * r).addScaledVector(up, Math.sin(ang) * r);
      tr.pos(hb + k, p, 0.026); tr.col(hb + k, TRAIL_HI, 0.8 * B.hit * (f >= 176 ? 1 : 0));
    }
    tr.pos(hb + N_HIT, eye, 0.2); tr.col(hb + N_HIT, TRAIL_GLOW, 0.025 * B.hit);   // (QA fix B5) the flare kept soft: the pupil stays clear
    tr.commit(true);
  }
}

// ============================================================================ THE BRAIN STUDIO
/** THE BRAIN STUDIO (2 THE PICTURE BAY, 3 THE CONTROL CORNER).
 *  PRACTICALS: the brass dome sconces' warm bulbs (a core + a spill on the wall) + the ceiling light panels' soft blooms (K.practicals,
 *    steady; guarded off the corner).
 *  THE WALL MONITOR (2): a soft cool-cream wash on the wall round its frame (zero on the screen), a faint flicker while it shows static (each
 *    level held 4 frames), brighter once the picture is up (wallMonAt.pic). THE PICTURE's light-table glow (picGlowAt): a soft cream bloom
 *    over the table + a pool on the rug.
 *  THE CONTROL CORNER (3): THE ON AIR LAMP's red bloom (onAirAt.on: 0.1 standby, the clunk 0.4 on the cut 301 -> 1.3 overshoot 303 -> 1
 *    settled 307; a faint hum, never a strobe) + a soft warm-red wash on the wall round it; THE EDIT MONITOR's glow on the wall round its frame
 *    (onAirAt.mon warming up, + playAt.movie); THE PLAY DOME's green glow (playAt.lit, a little pulse on the press); warm / cool motes. */
export class StudioFx extends Base {
  private glows: Glows | null = null; private nS = 0; private nP = 0;
  private wallMon: WallWash; private edMon: WallWash; private onAir: WallWash; private picPool = new Pool(this.root); private motes: LoopMotes;
  constructor() {
    super();
    this.wallMon = new WallWash(this.root, WS(WALL_MON_C[0], WALL_MON_C[1], ST_BACK_Z + 0.045), V(1, 0, 0), V(0, 1, 0), WALL_MON_W + 0.1, WALL_MON_H + 0.1, 0.45);
    this.edMon = new WallWash(this.root, WS(ST_X0 + 0.035, EDMON_C[1], EDMON_C[2]), V(0, 0, -1), V(0, 1, 0), EDMON_W + 0.06, EDMON_H + 0.06, 0.32);
    this.onAir = new WallWash(this.root, WS(ST_X0 + 0.035, ONAIR_C[1], ONAIR_C[2]), V(0, 0, -1), V(0, 1, 0), ONAIR_W + 0.04, ONAIR_H + 0.04, 0.36);
    this.motes = new LoopMotes(this.root, 70, 7717, WS(-2.9, 0.6, -2.7), WS(2.9, 2.9, 4.6));
  }
  /** built on the first update (the shell fills STUDIO_SCONCES / STUDIO_PANELS when the sets are constructed) */
  private build() {
    const items = [
      ...STUDIO_SCONCES.map(([x, y, z]) => ({ p: WS(x, y, z), s: 0.26, bias: 0.05 })),          // the bulbs
      ...STUDIO_SCONCES.map(([x, y, z]) => ({ p: WS(x, y + 0.05, z), s: 1.0, bias: -0.05 })),   // their spill on the wall
      ...STUDIO_PANELS.map(([x, y, z]) => ({ p: WS(x, y, z), s: 1.3, bias: 0.0 })),              // the ceiling light panels' blooms
      { p: WS(ONAIR_C[0] + 0.05, ONAIR_C[1], ONAIR_C[2]), s: 0.55, bias: 0.12 },                 // THE ON AIR LAMP: core
      { p: WS(ONAIR_C[0] + 0.05, ONAIR_C[1], ONAIR_C[2]), s: 1.5, bias: 0.1 },                   //   halo
      { p: WS(ONAIR_C[0] + 0.05, ONAIR_C[1], ONAIR_C[2]), s: 3.0, bias: 0.05 },                  //   wide soft bloom
      { p: WS(PLAY_C[0], PLAY_C[1] + 0.08, PLAY_C[2]), s: 0.5, bias: 0.06 },                     // THE PLAY DOME's green glow
      { p: WS(PIC_C[0], PIC_C[1] + 0.05, PIC_C[2]), s: PIC_W * 1.5, bias: 0.05 },                // THE PICTURE's light-table bloom
    ];
    this.nS = STUDIO_SCONCES.length; this.nP = STUDIO_PANELS.length;
    this.glows = new Glows(this.root, items, 0.4, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    if (!this.glows) this.build();
    const g = this.glows!, nS = this.nS, nP = this.nP, bay = id === 2;
    // ---- the practicals: sconce bulbs + spill, the ceiling panels ----
    STUDIO_SCONCES.forEach(([x, y, z], i) => {
      const ck = 1 - cornerK(cam, WS(x, y, z), 0.12);
      g.col(i, C("#fff0c8"), 0.62 * K.practicals * ck); g.col(nS + i, C("#ffb870"), 0.15 * K.practicals * ck);
    });
    STUDIO_PANELS.forEach(([x, y, z], i) => g.col(2 * nS + i, C("#ffe8c0"), 0.12 * K.practicals * (1 - cornerK(cam, WS(x, y, z), 0.3))));
    const o = 2 * nS + nP;
    // ---- THE ON AIR LAMP (3) ----
    const A = onAirAt(id, t), on = id === 3 ? A.on : 0, hum = 1 + 0.025 * A.buzz;
    const lp = WS(ONAIR_C[0], ONAIR_C[1], ONAIR_C[2]), lck = 1 - cornerK(cam, lp, 0.22);
    const efk = id === 3 ? 1 - 0.8 * faceK(cam, lp, headW(id, t, "ed"), 0.3) : 1;
    g.col(o, C("#ffd0c0"), 0.75 * on * hum * lck * efk); g.col(o + 1, C("#ff4a3a"), 0.4 * on * hum * lck * efk); g.col(o + 2, C("#ff5a40"), 0.14 * on * hum * lck);
    this.onAir.look(C("#ff6048"), 0.42 * Math.min(1.2, on) * hum * (1 - 0.7 * cornerK(cam, lp, 0.4)));
    // ---- THE PLAY DOME (3) ----
    const P = playAt(id, t), dk = id === 3 ? P.lit * (1 + 0.5 * P.press) : 0;
    const dp = WS(PLAY_C[0], PLAY_C[1], PLAY_C[2]);
    g.col(o + 3, C("#8affb0"), 0.55 * dk * (1 - 0.7 * faceK(cam, dp, id === 3 ? headW(id, t, "ed") : null, 0.2)));
    // ---- THE PICTURE's light-table glow (2) ----
    const pg = bay ? 0.25 + 0.75 * picGlowAt(t) : 0;
    g.col(o + 4, C("#fff6e0"), 0.13 * pg * K.monitors);
    this.picPool.set(WS(TABLE_C[0], 0.012, TABLE_C[2] + 0.4), 1.5, 1.0, C("#fff0d0"), 0.06 * pg * K.pools);
    g.commit(true);
    // ---- THE WALL MONITOR (2): static flicker held 4 frames, then the picture ----
    const M = wallMonAt(t), fl = 1 + 0.12 * (hash2(Math.floor(f / 4), 3) - 0.5) * M.static;
    this.wallMon.look(C("#dff2ff"), bay ? (0.22 + 0.16 * M.pic) * fl * K.monitors * (1 - 0.6 * cornerK(cam, WS(WALL_MON_C[0], WALL_MON_C[1], WALL_MON_C[2]), 0.5)) : 0);
    // ---- THE EDIT MONITOR (3): warming up with the lamp, brighter with the movie ----
    this.edMon.look(C("#ffe8d0"), id === 3 ? (0.06 + 0.2 * A.mon + 0.14 * P.movie) * K.monitors : 0);
    // ---- motes: warm dust in the bay, a few cool-then-warm motes in the corner ----
    const mc = bay ? C("#ffe2a0") : C("#ffd8c8").lerp(C("#b8c8ff"), K.night);
    this.motes.look(mc, (bay ? 0.55 : 0.35) * K.motes, (f / 340) % 1, moteSize(cam, 0.022));
  }
}
