// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / pool / wash / beam is FEATHERED (no hard shaft lines); the sun blooms are DEPTH-TESTED billboards
// far out on the sun's line, so anything nearer (a head, a hand, a sign, the day clock) simply hides them; layers only ADD light (never a
// dark disc); glows fade near a face on screen (faceK) and inside the watermark corner (cornerK).
// TIME: the promenade (in the loop) uses loop-safe clocks (promT: one slow sine per loop; cyc phases); the editing room (not in the loop)
// runs on t.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  PROM, EDIT, RAIL_Z, LOOP_N, cyc, cycSin, smooth, projAt, screenAt, filmAt, reflHead,
  PROJ_C, PROJ_LENS, SCREEN_C, SCREEN_W, SCREEN_H, DESK_C, DESK_W, DESK_D, DESK_Y, STAMP_C, ED_X0, ED_X1, ED_BACK_Z, ED_FRONT_Z, ED_CEIL, EYE_WIN_C, EYE_WIN_D,
} from "./story";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { PromShell, SEA_Y } from "./sets_prom";
import { ED_SCONCES, ED_EYE_SUN } from "./sets_edit";
import { headAt } from "./cast";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PROM[0] + x, PROM[1] + y, PROM[2] + z);
const WE = (x: number, y: number, z: number) => V(EDIT[0] + x, EDIT[1] + y, EDIT[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the promenade's loop-safe drift clock: one slow sine per loop (equal at 0 and 709) */
export const promT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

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

// ============================================================================ THE PROMENADE
/** the sun-glitter path on the sea: a soft warm band toward the sun + twinkling dashes (two cell scales), loop-safe twinkles (whole cycles
 *  per loop), each twinkle lit for >= 4 frames */
const glitterMat = () => new THREE.ShaderMaterial({
  uniforms: { uCam: { value: new THREE.Vector3() }, uSun: { value: new THREE.Vector3(0, 0, -1) }, uK: { value: 0 }, uPh: { value: 0 }, uC: { value: new THREE.Vector3(1, 0.8, 0.5) } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform vec3 uCam; uniform vec3 uSun; uniform float uK; uniform float uPh; uniform vec3 uC; varying vec3 vW;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec3 v = vW - uCam; float dist = length(v.xz);
      vec2 sd = normalize(uSun.xz), vd = v.xz / max(dist, 1e-3);
      float ang = acos(clamp(dot(sd, vd), -1.0, 1.0));
      float w = 0.06 + 0.05 * smoothstep(12.0, 260.0, dist);
      float path = exp(-pow(ang / w, 2.0));
      float sp = 0.0;
      for (int L = 0; L < 2; L++) {
        float cs = L == 0 ? 0.7 : 4.0;
        vec2 q = vW.xz / cs, i = floor(q), f = fract(q);
        float h = h21(i), h2 = h21(i + 17.3), h3 = h21(i + 5.1);
        vec2 d = (f - vec2(0.2 + 0.6 * h2, 0.2 + 0.6 * h3)) * vec2(1.0, 3.2);
        float k = floor(16.0 + 24.0 * h);
        float tw = pow(max(0.0, sin(6.28318 * (k * uPh + h2))), 5.0);
        float sc = L == 0 ? 1.0 - smoothstep(30.0, 70.0, dist) : smoothstep(22.0, 70.0, dist);
        sp += step(0.42, h) * tw * exp(-dot(d, d) * 55.0) * sc;
      }
      // a few loose sparkles off the path too (the whole sea twinkles a little)
      float fade = 1.0 - smoothstep(280.0, 950.0, dist);
      gl_FragColor = vec4(uC * uK * (path * (0.16 * path + 1.5 * sp) + 0.18 * sp) * fade, 1.0);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
});
/** THE PROMENADE (1, 2, 4): the low sun's bloom (core + halo; hidden behind anything nearer), the sun-glitter path + sparkles on the sea,
 *  golden motes drifting in the backlight BEHIND the railing (never in front of BEAN), the lighthouse lamp's glow. */
export class PromFx extends Base {
  private sh = new Shaft(this.root, 8); private motes: Motes; private glows: Glows;
  private glit: THREE.Mesh; private glitM: THREE.ShaderMaterial;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.sh, 240, 19, 1.1);
    const L = PromShell.LIGHTHOUSE;
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: L, s: 2.6, bias: 2 }, { p: L, s: 9, bias: 2 }], 0.5, true);
    this.glitM = glitterMat();
    this.glit = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), this.glitM);
    this.glit.position.copy(WP(0, SEA_Y + 0.03, -1510)); this.glit.layers.set(NOINK); this.glit.frustumCulled = false; this.glit.renderOrder = 3; this.root.add(this.glit);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const Tt = promT(f), g = this.glows;
    const sp = placeSun(g, 0, cam, sun, 1.6, 6.5), ck = 1 - cornerK(cam, sp, 0.15);
    g.col(0, C("#fff2d0"), 0.8 * K.halo * ck); g.col(1, C("#ffb060"), 0.34 * K.halo * ck);
    g.col(2, C("#fff4c8"), 0.8 * K.practicals + 0.5); g.col(3, C("#ffc070"), 0.18);
    g.commit(true);
    const u = this.glitM.uniforms;
    (u.uCam.value as THREE.Vector3).copy(cam.position); (u.uSun.value as THREE.Vector3).copy(sun); u.uK.value = K.glints; u.uPh.value = cyc(f, 1 / LOOP_N);
    this.glit.visible = K.glints > 0.01;
    // golden motes: a box behind the railing, travelling with the light toward the lens, ending AT the rail (never in front of BEAN)
    const d = sun.clone().negate(), c = WP(0.5, 1.5, RAIL_Z - 3.2);
    this.sh.windows(c, V(1, 0, 0), V(0, 1, 0), 16, 2.6, 1, 16, d, 3.0 / Math.max(0.3, d.z), 0.6);
    this.sh.room([PROM[0] - 40, 0.25, PROM[2] - 14], [PROM[0] + 40, 3.2, PROM[2] + RAIL_Z - 0.15], [PROM[0], 0, PROM[2]]);
    this.sh.look(C("#ffd8a0"), 0, Tt);
    this.motes.follow(this.sh); this.motes.look(C("#fff0c0"), K.motes * 1.4, Tt);
  }
}

// ============================================================================ THE EDITING ROOM
/** THE EDITING ROOM (3).
 *  "editdark" (407): the two eye windows' faint warm halos + the painted sun's halo through the right one, the four fan sconces (dim), the
 *    light-box's faint glow.
 *  THE TURN (407-415, projAt.lamp: one soft dip at 410-411, never a strobe): THE PROJECTOR LAMP blazes (a hot core + a warm halo at the lamp
 *    housing + the lens), a SOFT FEATHERED BEAM of warm haze from the lens to the screen (a ray-marched tapered cone, fading out well before
 *    the screen; dust motes drift inside it; guards keep the editor's face, the reflection and "NO BLINKS" clean), the screen's cream bloom
 *    on the wall + curtains round it (WallWash: zero ON the screen), a warm pool on the carpet under the beam + round the desk, the
 *    light-box's up-glow (filmAt.slide), the sconces brighten. */
export class EditFx extends Base {
  private beam = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  private wash: WallWash; private poolA = new Pool(this.root); private poolB = new Pool(this.root);
  private nS = ED_SCONCES.length;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beam, 180, 71, 0.9);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WE(c[0], c[1], ED_BACK_Z + 0.06), s: EYE_WIN_D * 1.7, bias: 0.02 })),        // 0, 1 the eye-window halos
      { p: WE(ED_EYE_SUN.x, ED_EYE_SUN.y, ED_EYE_SUN.z), s: 0.55, bias: -0.2 },                                   // 2 the painted sun's halo
      { p: v3(PROJ_C).add(v3(EDIT)), s: 0.3, bias: 0.35 }, { p: v3(PROJ_C).add(v3(EDIT)), s: 1.3, bias: 0.3 },      // 3, 4 the lamp housing core + halo
      { p: v3(PROJ_LENS).add(v3(EDIT)), s: 0.16, bias: 0.08 }, { p: v3(PROJ_LENS).add(v3(EDIT)), s: 0.7, bias: 0.06 }, // 5, 6 the lens core + halo
      { p: WE(DESK_C[0], DESK_Y + 0.04, DESK_C[2] + 0.1), s: 1.1, bias: 0.1 },                                   // 7 the light-box up-glow
      ...ED_SCONCES.map((p) => ({ p: WE(p[0], p[1] + 0.03, p[2]), s: 0.2, bias: 0.05 })),                        // 8.. the sconce cores
      ...ED_SCONCES.map((p) => ({ p: WE(p[0], p[1] + 0.03, p[2]), s: 0.75, bias: 0.04 })),                       // .. the sconce halos
    ], 0.4, true);
    this.wash = new WallWash(this.root, WE(SCREEN_C[0], SCREEN_C[1], ED_BACK_Z + 0.035), V(1, 0, 0), V(0, 1, 0), SCREEN_W + 0.02, SCREEN_H + 0.02, 0.45);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, P = projAt(id, t), S = screenAt(id, t), F = filmAt(id, t), lamp = P.lamp;
    const eH = headAt(id, t, "editor"), rH = reflHead(id, t);
    // ---- the eye windows + the painted sun (dimmer once the lamp out-shines them) ----
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), (0.16 - 0.06 * lamp) * (1 - cornerK(cam, WE(c[0], c[1], ED_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), (0.42 - 0.12 * lamp) * (1 - cornerK(cam, WE(ED_EYE_SUN.x, ED_EYE_SUN.y, ED_EYE_SUN.z), 0.15)));
    // ---- THE PROJECTOR LAMP (the turn's visible cause) ----
    const lp = v3(PROJ_C).add(v3(EDIT)), ln = v3(PROJ_LENS).add(v3(EDIT));
    const lf = 1 - 0.7 * faceK(cam, lp, eH, 0.22);
    g.col(3, C("#fff6dc"), 0.95 * lamp * K.lamp * lf); g.col(4, C("#ffb050"), 0.42 * lamp * K.lamp * lf);
    g.col(5, C("#ffffff"), 1.0 * lamp * K.lamp); g.col(6, C("#ffd090"), 0.5 * lamp * K.lamp);
    // ---- the light-box up-glow (fades near the editor's face) ----
    const dp = WE(DESK_C[0], DESK_Y + 0.04, DESK_C[2] + 0.1);
    g.col(7, C("#fff0c8"), (0.1 + 0.14 * F.slide) * (0.35 + 0.65 * K.practicals) * (1 - 0.8 * faceK(cam, dp, eH, 0.3)));
    // ---- the sconces (dim in editdark, warmer with the lamp) ----
    ED_SCONCES.forEach((p, i) => {
      const w = WE(p[0], p[1], p[2]), c = 1 - cornerK(cam, w, 0.06), k = (0.35 + 0.65 * K.practicals) * c;
      g.col(8 + i, C("#fff0c8"), 0.6 * k); g.col(8 + this.nS + i, C("#ffb070"), 0.14 * k);
    });
    g.commit(true);
    // ---- the screen's cream bloom on the wall round it ----
    this.wash.look(C("#fff0d0"), K.screen * P.screen * (0.28 + 0.15 * S.shine));
    // ---- warm pools: under the beam on the carpet + round the light-box desk ----
    this.poolA.set(WE((PROJ_LENS[0] + SCREEN_C[0]) / 2, 0.012, (PROJ_LENS[2] + SCREEN_C[2]) / 2 + 0.6), 1.3, 1.6, C("#ffb870"), 0.12 * lamp * K.lamp);
    this.poolB.set(WE(DESK_C[0], 0.014, DESK_C[2] + DESK_D * 0.5 + 0.35), DESK_W * 0.7, 0.55, C("#fff0c8"), (0.05 + 0.1 * F.slide) * K.practicals);
    // ---- THE BEAM: a soft tapered cone of warm haze from the lens toward the screen, fading out before it ----
    const tgt = WE(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2]), dir = tgt.clone().sub(ln), len = dir.length(); dir.normalize();
    this.beam.cone(ln.clone().addScaledVector(dir, 0.04), dir, len, 0.05, Math.min(SCREEN_W, SCREEN_H) * 0.42, 0.92);
    this.beam.room([EDIT[0] + ED_X0, EDIT[1] + 0.05, EDIT[2] + ED_BACK_Z + 0.05], [EDIT[0] + ED_X1, EDIT[1] + ED_CEIL, EDIT[2] + ED_FRONT_Z], [EDIT[0], 0, EDIT[2]]);
    this.beam.shape([0.42, 0.86], 0.04, 0.16, 0.55);
    this.beam.cyl([]); this.beam.front(0);
    this.beam.guard([[eH[0], eH[1], eH[2], -0.24], [rH[0], rH[1], rH[2], -0.5], [EDIT[0] + STAMP_C[0], EDIT[1] + STAMP_C[1], EDIT[2] + STAMP_C[2], -0.38], [0, 0, 0, 0]]);
    this.beam.look(C("#ffd8a0"), 2.3 * K.beams * lamp * K.haze / 0.6, t);
    this.motes.follow(this.beam); this.motes.look(C("#fff4d8"), 1.1 * K.motes * lamp, t);
  }
}
