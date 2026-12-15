// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built from
// lightfx_kit.ts. Rules: every glow / pool / wash is FEATHERED (no hard shaft or laser lines); the sun bloom is a DEPTH-TESTED billboard far
// out on the sun's line (anything nearer hides it); layers only ADD light (never a dark disc); glows fade near a face on screen (faceK) and
// inside the watermark corner (cornerK).
// TIME: the street (in the loop) runs on loop-safe clocks (cyc / cycSin: equal at 0 and 709); the club + the head (not in the loop) on t.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  STREET, CLUB, HEAD, LOOP_N, cycSin, smooth, arrowAt, yesAt, neonAt, pathAt,
  CLUB_NEON, CLUB_DOOR, ARROW_C, FACADE_X0, FACADE_Z, BEAN_HEAD, FRIEND_HEAD,
  NEON_NOTE, NEON_STAR, MIRROR_BALL, BOARD_C, BOARD_W, BOARD_H, CL_BACK_Z, DANCE_C, DANCE_W, DANCE_D,
  YES_NEON_C, YES_NEON_W, YES_NEON_H, EYE_WIN_C, EYE_WIN_D, EAR_WIN_C, EAR_WIN_D, CROSS_C, HD_BACK_Z, HD_X1, PART_X,
} from "./story";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { CL_ARCH } from "./sets_club";
import { HD_EYE_SUN } from "./sets_head";
import { headAt } from "./cast";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WS = (x: number, y: number, z: number) => V(STREET[0] + x, STREET[1] + y, STREET[2] + z);
const WC = (x: number, y: number, z: number) => V(CLUB[0] + x, CLUB[1] + y, CLUB[2] + z);
const WH = (x: number, y: number, z: number) => V(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
/** the street's loop-safe drift clock: one slow sine per loop (equal at 0 and 709) */
export const streetT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

const _pc = new THREE.Vector3(), _pd = new THREE.Vector3();
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how near (on screen) a glow at p sits to a face at q (1 = on it: the glow fades, never a halo round a head) */
const faceK = (cam: THREE.Camera, p: THREE.Vector3, q: readonly number[] | null | undefined, rad = 0.25) => {
  if (!q) return 0;
  _pc.copy(p).project(cam); _pd.set(q[0], q[1], q[2]).project(cam);
  if (_pc.z > 1 || _pd.z > 1) return 0;
  const dx = (_pc.x - _pd.x) * (1440 / 2560), dy = _pc.y - _pd.y;
  return 1 - smooth((Math.hypot(dx, dy) - rad * 0.6) / (rad * 0.8));
};
/** 0..1 how far a point sits in the hook-text band (top 12-37 %) of the frame during 0-80 */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number) => {
  if (f >= 80 && f < 698) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y - 0.2) / 0.1);
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** a sun bloom: a hot core + a wide warm halo on the sun's line, far out (depth-tested) */
const SUN_D = 320;
const placeSun = (g: Glows, i: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, coreDeg: number, haloDeg: number) => {
  const p = cam.position.clone().addScaledVector(sun, SUN_D);
  g.pos(i, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(coreDeg))); g.pos(i + 1, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(haloDeg)));
  return p;
};

// ============================================================================ THE STREET
/** THE STREET (1, 4): the low sun's bloom (core + wide warm haze halo; hidden behind anything nearer), golden motes drifting in the low light
 *  DOWN THE SIDE AVENUE only (clipped to x < FACADE_X0: never in front of the pair), the club's neon note halo (breathing), the door's violet
 *  glow, the RIGHT ARROW SIGN's warm glow (arrowAt.lit; faded near both faces + off the hook band 0-80). */
export class StreetFx extends Base {
  private sh = new Shaft(this.root, 8); private motes: Motes; private glows: Glows;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.sh, 220, 29, 1.1);
    const nn = WS(CLUB_NEON[0], CLUB_NEON[1], CLUB_NEON[2] + 0.05), dd = WS(CLUB_DOOR[0], 1.5, FACADE_Z + 0.1), ar = WS(ARROW_C[0], ARROW_C[1], ARROW_C[2] + 0.05);
    this.glows = new Glows(this.root, [
      { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 },   // 0-2 the sun core, halo, wide haze
      { p: nn, s: 0.55, bias: 0.05 }, { p: nn, s: 1.6, bias: 0.04 },                      // 3, 4 the neon note
      { p: dd, s: 1.6, bias: 0.05 },                                                      // 5 the door glow
      { p: ar, s: 1.5, bias: 0.12 },                                                      // 6 the arrow sign glow
    ], 0.5, true);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const Tt = streetT(f), g = this.glows;
    // ---- THE SUN: core + halo + a wide low haze bloom ----
    const sp = placeSun(g, 0, cam, sun, 1.7, 6.5); g.pos(2, sp, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(18)));
    const ck = 1 - cornerK(cam, sp, 0.2);
    g.col(0, C("#fff2d0"), 0.75 * K.halo * ck); g.col(1, C("#ffb060"), 0.36 * K.halo * ck); g.col(2, C("#ff9a60"), 0.12 * K.haze * ck);
    // ---- the neon note (soft pink, breathing on the loop clock) ----
    const nn = WS(CLUB_NEON[0], CLUB_NEON[1], CLUB_NEON[2]), nk = (0.55 + 0.45 * K.neon) * (1 + 0.1 * cycSin(f, 2)) * (1 - 0.8 * hookK(cam, nn, f)) * (1 - cornerK(cam, nn, 0.1));
    g.col(3, C("#ff7ad0"), 0.55 * nk); g.col(4, C("#ff4ab8"), 0.16 * nk);
    g.col(5, C("#9a6aff"), 0.12 * K.practicals * (1 - cornerK(cam, WS(CLUB_DOOR[0], 1.5, FACADE_Z), 0.15)));
    // ---- the arrow sign's warm glow (never a halo round a face, never under the hook letters) ----
    const ap = WS(ARROW_C[0], ARROW_C[1], ARROW_C[2]), A = arrowAt(_id, t);
    const fk = Math.max(faceK(cam, ap, BEAN_HEAD, 0.3), faceK(cam, ap, FRIEND_HEAD, 0.3));
    g.col(6, C("#ffd070"), 0.16 * A.lit * (1 - fk) * (1 - hookK(cam, ap, f)) * (1 - cornerK(cam, ap, 0.15)));
    g.commit(true);
    // ---- golden motes down the side avenue (travelling with the light toward the lens; clipped left of the corner) ----
    const d = sun.clone().negate(), c = WS(-6, 1.6, -9);
    this.sh.windows(c, V(1, 0, 0), V(0, 1, 0), 12, 3.0, 1, 12, d, 9 / Math.max(0.3, d.z), 0.6);
    this.sh.room([STREET[0] - 14, 0.3, STREET[2] - 22], [STREET[0] + FACADE_X0 - 0.3, 3.4, STREET[2] + FACADE_Z - 0.2], [STREET[0], 0, STREET[2]]);
    this.sh.look(C("#ffd8a0"), 0, Tt);
    this.motes.follow(this.sh); this.motes.look(C("#fff0c0"), K.motes * 1.6, Tt);
  }
}

// ============================================================================ THE CLUB
/** mirror-ball SPECKLES: small feathered dots thrown by the turning ball onto the back wall + the floor (CPU-placed each frame, depth-tested:
 *  the characters hide them; none on the scoreboard) */
class Speckles {
  pts: THREE.Points; mat: THREE.ShaderMaterial; dirs: THREE.Vector3[] = []; pos: Float32Array; col: Float32Array;
  constructor(parent: THREE.Object3D, n: number) {
    let s = 77; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < n; i++) { const y = -0.95 + 1.25 * r(), a = r() * Math.PI * 2, q = Math.sqrt(1 - y * y); this.dirs.push(V(Math.cos(a) * q, y, Math.sin(a) * q)); }
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(this.col, 3));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uS: { value: 40 } },
      vertexShader: `attribute vec3 color; varying vec3 vC; uniform float uS; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = uS / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r2 = dot(q, q); float a = exp(-r2 * 3.2) * (1.0 - smoothstep(0.7, 1.0, r2)); gl_FragColor = vec4(vC * a, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.pts = new THREE.Points(g, this.mat); this.pts.layers.set(NOINK); this.pts.frustumCulled = false; this.pts.renderOrder = 5; parent.add(this.pts);
  }
  update(t: number, k: number, H: number) {
    const b = V(CLUB[0] + MIRROR_BALL[0], MIRROR_BALL[1], CLUB[2] + MIRROR_BALL[2]), rot = t * 0.55, cs = Math.cos(rot), sn = Math.sin(rot);
    const tints = [[1, 0.95, 1], [0.8, 0.95, 1], [1, 0.85, 0.95]];
    this.dirs.forEach((d0, i) => {
      const dx = d0.x * cs - d0.z * sn, dz = d0.x * sn + d0.z * cs, dy = d0.y;
      let p: THREE.Vector3 | null = null;
      if (dz < -0.05) { const s = (CLUB[2] + CL_BACK_Z + 0.02 - b.z) / dz, q = V(b.x + dx * s, b.y + dy * s, b.z + dz * s); if (q.y > 0.05 && q.y < 3.9 && Math.abs(q.x - CLUB[0]) < 4.1) p = q; }
      if (!p && dy < -0.05) { const s = (0.04 - b.y) / dy, q = V(b.x + dx * s, 0.04, b.z + dz * s); if (Math.abs(q.x - CLUB[0]) < 4.1 && q.z - CLUB[2] > CL_BACK_Z && q.z - CLUB[2] < 4) p = q; }
      // never on the scoreboard (its labels stay clean)
      if (p && Math.abs(p.z - CLUB[2] - CL_BACK_Z) < 0.1 && Math.abs(p.x - CLUB[0] - BOARD_C[0]) < BOARD_W / 2 + 0.2 && Math.abs(p.y - BOARD_C[1]) < BOARD_H / 2 + 0.2) p = null;
      const tw = 0.7 + 0.3 * Math.sin(t * 2.1 + i * 1.7), c = tints[i % 3], kk = p ? k * tw : 0;
      const q = p ?? V(0, -99, 0);
      this.pos.set([q.x, q.y, q.z], i * 3); this.col.set([c[0] * kk, c[1] * kk, c[2] * kk], i * 3);
    });
    (this.pts.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (this.pts.geometry.getAttribute("color") as THREE.BufferAttribute).needsUpdate = true;
    this.mat.uniforms.uS.value = 0.09 * H;
    this.pts.visible = k > 0.003;
  }
}
/** THE CLUB (2): the neon halos (the rainbow arch, the note, the star), soft COLOURED POOLS drifting over the floor, a few round FEATHERED
 *  SPOTS gliding over the dance floor (never beams), the mirror ball's sparkle + its soft speckles on the back wall + floor, the scoreboard's
 *  soft glow round its edge (yesAt: brighter while a column lights; zero ON the board) */
export class ClubFx extends Base {
  private glows: Glows; private pools: Pool[] = []; private spots: Pool[] = []; private wash: WallWash; private speck: Speckles;
  private nArch = 9;
  constructor() {
    super();
    const items = [];
    for (let k = 0; k < this.nArch; k++) { const a = (k / (this.nArch - 1)) * Math.PI; items.push({ p: WC(CL_ARCH.c[0] + Math.cos(a) * (CL_ARCH.rx - 0.06), CL_ARCH.c[1] + Math.sin(a) * (CL_ARCH.ry - 0.06), CL_BACK_Z + 0.1), s: 0.75, bias: 0.05 }); }
    items.push({ p: WC(NEON_NOTE[0], NEON_NOTE[1], NEON_NOTE[2] + 0.05), s: 1.4, bias: 0.05 }, { p: WC(NEON_STAR[0], NEON_STAR[1], NEON_STAR[2] + 0.05), s: 1.4, bias: 0.05 });
    items.push({ p: WC(MIRROR_BALL[0], MIRROR_BALL[1], MIRROR_BALL[2]), s: 0.5, bias: 0.3 }, { p: WC(MIRROR_BALL[0], MIRROR_BALL[1], MIRROR_BALL[2]), s: 1.4, bias: 0.25 });
    this.glows = new Glows(this.root, items, 0.5, true);
    for (let i = 0; i < 4; i++) this.pools.push(new Pool(this.root));
    for (let i = 0; i < 3; i++) this.spots.push(new Pool(this.root));
    this.wash = new WallWash(this.root, WC(BOARD_C[0], BOARD_C[1], CL_BACK_Z + 0.03), V(1, 0, 0), V(0, 1, 0), BOARD_W + 0.04, BOARD_H + 0.04, 0.35);
    this.speck = new Speckles(this.root, 90);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    for (let k = 0; k < this.nArch; k++) g.col(k, C(k % 2 ? "#ff6ac8" : "#5ae8ff"), 0.22 * K.neon * (1 - cornerK(cam, WC(0, 3.8, CL_BACK_Z), 0.1) * 0));
    g.col(this.nArch, C("#ff5ac0"), 0.3 * K.neon); g.col(this.nArch + 1, C("#5ae8ff"), 0.3 * K.neon);
    const bp = WC(MIRROR_BALL[0], MIRROR_BALL[1], MIRROR_BALL[2]), bk = 1 - cornerK(cam, bp, 0.1);
    g.col(this.nArch + 2, C("#ffffff"), (0.35 + 0.2 * Math.sin(t * 3.3)) * K.spots * bk); g.col(this.nArch + 3, C("#c8b0ff"), 0.12 * K.spots * bk);
    g.commit(true);
    // coloured pools drifting slowly over the floor (magenta / cyan / lime / violet)
    const pc = ["#ff4ab8", "#3ad8ff", "#b8ff3a", "#a070ff"];
    this.pools.forEach((P, i) => {
      const a = t * 0.35 + i * 1.57, x = DANCE_C[0] + Math.cos(a) * (DANCE_W * 0.32) + (i - 1.5) * 0.4, z = DANCE_C[2] + Math.sin(a * 1.3) * (DANCE_D * 0.28) + 0.8;
      P.set(WC(x, 0.04, z), 1.3, 1.1, C(pc[i]), 0.22 * K.pools);
    });
    // a few round feathered SPOTS gliding over the dance floor (warm white)
    this.spots.forEach((P, i) => {
      const a = t * 0.5 + i * 2.1, x = DANCE_C[0] + Math.sin(a) * DANCE_W * 0.38, z = DANCE_C[2] + Math.cos(a * 0.8) * DANCE_D * 0.35;
      P.set(WC(x, 0.045, z), 0.5, 0.5, C("#fff0e0"), 0.28 * K.spots);
    });
    // the scoreboard's soft glow round its frame (zero ON the board)
    const Y = yesAt(id, t);
    this.wash.look(C("#7affc8"), (0.05 + 0.3 * Math.max(Y.rHi, Y.lHi * 0.8) + 0.3 * Y.ding) * K.neon);
    this.speck.update(t, 0.85 * K.spots, cam.projectionMatrix.elements[5] * 1024 * 0.03);
  }
}

// ============================================================================ THE HEAD
/** THE HEAD (3).
 *  "headdim" (389): faint warm feathered glows in the two eye windows + the painted sun's halo (left window), the ear window's soft disc,
 *    the crossing bridge's faint glow.
 *  THE TURN (389-397, neonAt.yes: one soft dip at 392-393, never a strobe): THE "YES" NEON (body's) blooms pink-gold (core + halo, faded on
 *    the worker's face), its light FLOODS the LEFT room: a warm wash on the back wall round the sign (zero ON the letters), a big warm pool on
 *    the left floor, a softer spill over the partition onto the right floor; the bridge glows while the card crosses (pathAt.cross); the
 *    neon pulses on the stamp (neonAt.pulse). */
export class HeadFx extends Base {
  private glows: Glows; private wash: WallWash; private poolL = new Pool(this.root); private poolR = new Pool(this.root); private poolF = new Pool(this.root);
  constructor() {
    super();
    const Y = WH(YES_NEON_C[0], YES_NEON_C[1], YES_NEON_C[2] + 0.04);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WH(c[0], c[1], HD_BACK_Z + 0.06), s: EYE_WIN_D * 1.8, bias: 0.02 })),          // 0, 1 the eye-window halos
      { p: WH(HD_EYE_SUN.x, HD_EYE_SUN.y, HD_EYE_SUN.z), s: 0.6, bias: -0.2 },                                     // 2 the painted sun's halo
      { p: WH(HD_X1 - 0.05, EAR_WIN_C[1], EAR_WIN_C[2]), s: EAR_WIN_D * 1.6, bias: 0.02 },                         // 3 the ear window disc
      { p: WH(CROSS_C[0], CROSS_C[1], CROSS_C[2]), s: 0.9, bias: 0.05 },                                           // 4 the bridge glow
      { p: Y, s: YES_NEON_W * 1.4, bias: 0.06 }, { p: Y, s: YES_NEON_W * 3.6, bias: 0.05 },                         // 5, 6 THE NEON core + halo
    ], 0.4, true);
    this.wash = new WallWash(this.root, WH(YES_NEON_C[0], YES_NEON_C[1], HD_BACK_Z + 0.03), V(1, 0, 0), V(0, 1, 0), YES_NEON_W + 0.02, YES_NEON_H + 0.02, 0.75);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, N = neonAt(id, t), P = pathAt(id, t), yes = N.yes * (1 + 0.45 * N.pulse);
    const lH = headAt(id, t, "lw"), rH = headAt(id, t, "rw");
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), (0.2 - 0.05 * yes) * (1 - cornerK(cam, WH(c[0], c[1], HD_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), 0.45 * (1 - cornerK(cam, WH(HD_EYE_SUN.x, HD_EYE_SUN.y, HD_EYE_SUN.z), 0.15)));
    g.col(3, C("#ffc8a8"), 0.14 * (1 - 0.6 * faceK(cam, WH(HD_X1, EAR_WIN_C[1], EAR_WIN_C[2]), rH, 0.25)));
    g.col(4, C("#ffd060"), (0.12 + 0.12 * P.trail + 0.45 * P.cross) * (1 - cornerK(cam, WH(CROSS_C[0], CROSS_C[1], CROSS_C[2]), 0.1)));
    // THE NEON bloom (the cause) — faded where it would sit on the YES worker's face
    const np = WH(YES_NEON_C[0], YES_NEON_C[1], YES_NEON_C[2]), lf = 1 - 0.75 * faceK(cam, np, lH, 0.22);
    g.col(5, C("#ffd0e8"), 0.55 * yes * lf); g.col(6, C("#ff70b8"), 0.26 * yes * lf);
    g.commit(true);
    // THE FLOOD (the effect): the wall round the sign, the left floor, a spill over the partition
    this.wash.look(C("#ff9ad0"), 0.55 * yes * K.neon);
    this.poolL.set(WH(-0.75, 0.012, -0.9), 1.1, 1.3, C("#ffa0c8"), 0.3 * yes * K.neon);
    this.poolR.set(WH(PART_X + 0.6, 0.012, -0.8), 0.7, 0.9, C("#ffb8a0"), 0.1 * yes * K.neon);
    this.poolF.set(WH(-0.4, 0.013, 0.9), 1.2, 1.2, C("#ffc0b0"), 0.12 * yes * K.neon);
  }
}
