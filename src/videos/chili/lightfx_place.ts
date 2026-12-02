// OWNER: agent a (sets + looks). The STREET (shots 1, 4, 5), MOUTH (2), HQ (3) and JUNGLE (6-8) visible-light layers (see
// lightfx.ts). All NOINK, additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe);
// faces + text guarded (cast headAt: shafts lose their haze on rays that pass a face; halos sit BEHIND the head card; the
// thermometer's badge READ_L; props' sign); backgrounds stay SHARP (glow, never fog out detail). Built from lightfx_kit.ts
// (Shaft, Motes, Glows, Pool, Mist) + nose's final lightfx_place.ts:
//   STREET : the low sun's SHAFTS through the four LEFT alleys (diagonal bars of light across the street, the hook's
//            midground), dust + spice MOTES in them, a warm RIM glow behind BEAN's head + behind the thermometer, a warm dusty
//            haze far down the street; PEAK (shot 4): a hot pop-art glow behind the meme head + a hot BLOOM behind the
//            flamethrower (screen-left of his mouth), the haze off.
//   MOUTH  : the sun SHAFT in through the lips (the dive flies through it) + sparkly mist MOTES, a warm low pink mist over the
//            tongue, wet GLINTS twinkling on the tongue, a warm pool round the hero box; from the CLICK (188) the hero lamp's
//            ROTATING red sweep (story tongueAt.spin: 18 frames a turn) + its red glow + pool, each field alarm's red glow (ringOn).
//   HQ     : the ALARM screen's halo on the padded wall (behind the bezel), the sconce + pendant glows; the ALARM look: the two
//            sirens' rotating red BEAMS (hqAt.spin: 16 frames a turn) + their glows, the FIRE sign's red halo, a red haze.
//   JUNGLE : the low SUN's glow on the horizon behind the bush, soft GOD RAYS through the bush toward the lens (faces + the
//            sign guarded), pollen MOTES in them, warm rim glows on the bush's top edge, a glint on the river, the valley's
//            layered blue HAZE curtains between the far ridges.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { STREET, MOUTH, HQ, JUNGLE, READ_L, ALARMP_L, ALARM_BOX_L, ALARM_N, alarmPoint, ALARM_L, ALARM_D, FIRESIGN_L, SIREN_L, MOTHER_L, BUSH_L, BUSH_H, MGATE_L, MGATE_W, SIGN_L, SIGN_Y, RIDGE_Z, tongueAt, hqAt, memeAt, motherAt } from "./story";
import { headAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const BLACK = new THREE.Color(0, 0, 0);
const off = (p: Pool) => p.set(new THREE.Vector3(0, -50, 0), 1, 1, BLACK, 0);

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

/** a soft vertical HAZE CURTAIN (additive, NOINK): w x h at centre c facing +z, strongest at its foot, fading up + at the sides */
class Curtain {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, w: number, h: number) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3() }, uK: { value: 0 }, uT: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `uniform vec3 uC; uniform float uK; uniform float uT; varying vec2 vQ;
        float h1(float x){ return fract(sin(x * 91.7) * 43758.5); }
        float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
        void main(){
          float wave = 0.08 * (n1(vQ.x * 9.0 + uT * 0.05) - 0.5) + 0.05 * (n1(vQ.x * 23.0 - uT * 0.03) - 0.5);
          float v = clamp(vQ.y + wave, 0.0, 1.0);
          float a = pow(1.0 - v, 2.2) * smoothstep(0.0, 0.18, vQ.x) * smoothstep(1.0, 0.82, vQ.x) * smoothstep(0.0, 0.05, vQ.y);
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.mat);
    this.mesh.position.copy(c); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number, t: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uT.value = t; this.mesh.visible = k > 0.003; }
}

// ============================================================================ STREET
/** the left alleys (z centres) the low sun pours through: between the left stalls + houses (sets_street STALLS) */
const ALLEYS = [-5.0, -9.2, -13.2, -17.2];
export class StreetFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows;
  constructor() {
    super();
    const R = this.root;
    this.shaft = new Shaft(R, 26); this.shaft.room([STREET[0] - 4.2, 0, STREET[2] - 24], [STREET[0] + 4.2, 6, STREET[2] + 2], STREET); this.shaft.shape([0.55, 1.0], 0.04, 0.2, 0.55);
    this.motes = new Motes(R, this.shaft, 110, 3101, 1.2);
    this.mist = new Mist(R, V(STREET, 0, 0, -11), 5.2, 16, 0.1, 1.6, 3);
    this.G = new Glows(R, [
      { p: V(STREET, 0, 1.3, 0), s: 1.2, bias: -0.3 },                                // 0 BEAN's warm rim (behind his head)
      { p: V(STREET, READ_L[0], 1.15, READ_L[2]), s: 1.4, bias: -0.35 },               // 1 the thermometer's warm rim (behind it)
      { p: V(STREET, 0, 1.25, 0), s: 2.8, bias: -0.45 },                              // 2 the PEAK's pop-art glow (behind the meme head)
      { p: V(STREET, -0.8, 1.2, 0), s: 2.2, bias: -0.2 },                             // 3 the PEAK's hot bloom behind the flamethrower
      { p: V(STREET, -0.8, 1.2, 0), s: 1.2, bias: -0.15 },                            // 4 ... its hot core
    ], 0.5);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), G = this.G;
    this.root.visible = true;
    const bean = headAt(id, t, "bean"), faces: G4[] = [g4(bean, 0.36), g4([STREET[0] + READ_L[0], READ_L[1], STREET[2] + READ_L[2]], 0.3), g4(headAt(id, t, "thermo"), 0.3)];
    // the low sun's bars through the LEFT alleys: a row of tall soft ovals on the left house line, slanting across the street
    this.shaft.windows(V(STREET, -3.62, 1.5, (ALLEYS[0] + ALLEYS[3]) / 2), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), 1.0, 2.8, 4, (ALLEYS[0] - ALLEYS[3]) / 3, d, 9.5, 0.6);
    this.shaft.guard(faces);
    c.set(look.light.sunCol);
    const day = 1 - K.peak;
    this.shaft.look(c, 0.5 * K.shafts, t); this.motes.follow(this.shaft); this.motes.look(c, 0.7 * K.motes, t);
    // a warm dusty haze far down the street (holed round BEAN + the thermometer)
    this.mist.holes([[bean[0], bean[2], 0.9], [STREET[0] + READ_L[0], STREET[2] + READ_L[2], 0.8]]);
    c.set(look.light.sunCol).lerp(this.c2.setRGB(0.75, 0.7, 1.0), 0.3); this.mist.look(c, 0.08 * K.haze, t);
    // warm rims behind BEAN's head + the thermometer (golden street)
    G.pos(0, this.p.set(bean[0], bean[1] + 0.06, bean[2] - 0.1), 1.2);
    G.col(0, c.set(look.light.sunCol), 0.26 * K.rim * day);
    const th = headAt(id, t, "thermo");
    G.pos(1, this.p.set(th[0] + 0.05, READ_L[1] + 0.1, th[2] - 0.12), 1.3);
    G.col(1, c.set(look.light.sunCol), 0.18 * K.rim * day);
    // THE PEAK: a hot pop-art glow behind the meme head (a two-step pulse on 4-frame holds: never a strobe) + the flame bloom
    const mm = memeAt(id, t), pk = K.peak;
    G.pos(2, this.p.set(bean[0] + 0.05, bean[1] + 0.02, bean[2] - 0.15), 2.6);
    G.col(2, c.setRGB(1.0, 0.42, 0.3), 0.5 * pk * (0.92 + 0.08 * (Math.floor(f / 4) % 2)));
    const fl = 0.9 + 0.1 * mm.flick;
    G.pos(3, this.p.set(bean[0] - 0.75, bean[1] - 0.1, bean[2] - 0.25), 2.3);
    G.col(3, c.setRGB(1.0, 0.55, 0.18), 0.55 * pk * mm.fire * fl);
    G.pos(4, this.p.set(bean[0] - 0.55, bean[1] - 0.08, bean[2] - 0.2), 1.2);
    G.col(4, c.setRGB(1.0, 0.85, 0.45), 0.35 * pk * mm.fire * fl);
    G.commit(true);
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.G.commit(false); }
}

// ============================================================================ MOUTH
const GLINTS = 16;
export class MouthFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private sweep: Shaft; private mist: Mist; private G: Glows; private pool: Pool; private red: Pool;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [MOUTH[0] - 4, -0.5, MOUTH[2] - 13], hi: THREE.Vector3Tuple = [MOUTH[0] + 4, 4.6, MOUTH[2] + 20];
    this.shaft = new Shaft(R, 26); this.shaft.room(lo, hi, MOUTH); this.shaft.shape([0.6, 1.0], 0.03, 0.18, 0.6);
    this.motes = new Motes(R, this.shaft, 120, 4101, 1.1);
    this.sweep = new Shaft(R, 20); this.sweep.room(lo, hi, MOUTH); this.sweep.shape([0.6, 1.0], 0.03, 0.3, 0.3);
    this.mist = new Mist(R, V(MOUTH, 0, 0, -4), 6.4, 14, 0.08, 0.7, 3);
    this.pool = new Pool(R); this.red = new Pool(R);
    const lamp = V(MOUTH, ALARMP_L[0], ALARMP_L[1], ALARMP_L[2]);
    this.G = new Glows(R, [
      { p: lamp, s: 1.1, bias: 0.05 },                                                                         // 0 the hero lamp's red glow
      ...Array.from({ length: ALARM_N }, (_, i) => { const q = alarmPoint(i); return { p: new THREE.Vector3(q[0], q[1] + 0.62, q[2]), s: 0.8, bias: 0.05 }; }),   // 1.. the field lamps
      ...Array.from({ length: GLINTS }, (_, i) => ({ p: V(MOUTH, -1.6 + ((i * 0.83) % 3.2), 0.03, 4.4 - ((i * 2.17) % 12)), s: 0.09, bias: 0.02 })),   // wet glints
    ], 0.5);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), G = this.G, st = tongueAt(id, t);
    // (qa) the DIVE crosses the shaft's entry face (the lips gate) at ~107: the haze volume renders differently on each side
    // of it (outside: marched through the tongue = a pool + a grey throat; inside: only the unoccluded back faces), so it
    // fades to zero near the face (keyed to the camera's DISTANCE from it, ~9 frames each side at the dive's speed): no pop
    const gateK = THREE.MathUtils.smoothstep(Math.abs(cam.position.z - (MOUTH[2] + MGATE_L[2] - 0.1)), 0.3, 4.2);
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "burglar"), 0.3)];
    // the sun shaft in through the lips: one big soft oval on the gate, travelling with the low sun down the tongue
    this.shaft.windows(V(MOUTH, MGATE_L[0], MGATE_L[1] - 0.1, MGATE_L[2] - 0.1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), MGATE_W * 0.86, MGATE_W * 0.62, 1, MGATE_W, d, 19, 0.7);
    this.shaft.guard(faces);
    c.set(look.light.sunCol);
    this.shaft.look(c, 0.42 * K.shafts * (1 - 0.6 * st.red) * gateK, t); this.motes.follow(this.shaft); this.motes.look(c, 0.8 * K.motes, t);
    // a warm low pink mist over the tongue (holed round the burglar + the hero box)
    const bg = headAt(id, t, "burglar");
    this.mist.holes([[bg[0], bg[2], 0.6], [MOUTH[0] + ALARM_BOX_L[0], MOUTH[2] + ALARM_BOX_L[2], 0.7]]);
    this.mist.look(c.setRGB(1.0, 0.62, 0.7), 0.07 * K.haze, t);
    // a warm pool round the hero box (in the sun lane) -> red after the click
    this.pool.set(V(MOUTH, ALARM_BOX_L[0], 0.012, ALARM_BOX_L[2] + 0.2), 1.3, 1.0, c.set(look.light.sunCol), 0.16 * K.shafts * (1 - st.red));
    // the hero lamp: its ROTATING red sweep (one turn per 18 frames: never a strobe), its red glow + a red pool under it
    const lamp = V(MOUTH, ALARMP_L[0], ALARMP_L[1] + 0.02, ALARMP_L[2]), a = st.spin;
    this.sweep.cone(lamp, new THREE.Vector3(Math.cos(a), -0.18, Math.sin(a)).normalize(), 6.5, 0.08, 1.1, 0.85);
    this.sweep.guard(faces); this.sweep.look(c.setRGB(1.0, 0.18, 0.12), 0.55 * st.red, t);
    G.col(0, c.setRGB(1.0, 0.2, 0.12), 0.85 * st.red);
    this.red.set(V(MOUTH, ALARMP_L[0] + 0.6 * Math.cos(a), 0.014, ALARMP_L[2] + 0.6 * Math.sin(a)), 1.4, 1.4, c.setRGB(1.0, 0.15, 0.1), 0.3 * st.red);
    for (let i = 0; i < ALARM_N; i++) G.col(1 + i, c.setRGB(1.0, 0.2, 0.12), 0.6 * st.ringOn(i));
    // wet glints on the tongue: each holds 6 frames, a slow shimmer (only in the sun lane)
    for (let i = 0; i < GLINTS; i++) { const on = (Math.floor(f / 6) + i * 3) % 5 !== 0 ? 1 : 0.3; G.col(1 + ALARM_N + i, c.setRGB(1.0, 0.92, 0.85), 0.5 * K.shafts * on); }
    G.commit(true);
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.sweep.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); off(this.pool); off(this.red); this.G.commit(false); }
}

// ============================================================================ HQ
export class HqFx extends PlaceFx {
  private beamA: Shaft; private beamB: Shaft; private mist: Mist; private G: Glows;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [HQ[0] - 3.6, 0, HQ[2] - 3.0], hi: THREE.Vector3Tuple = [HQ[0] + 3.6, 5.4, HQ[2] + 5.0];
    this.beamA = new Shaft(R, 18); this.beamA.room(lo, hi, HQ); this.beamA.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.beamB = new Shaft(R, 18); this.beamB.room(lo, hi, HQ); this.beamB.shape([0.7, 1.0], 0.03, 0.3, 0.25);
    this.mist = new Mist(R, V(HQ, 0, 0, -0.6), 7.0, 5.0, 0.05, 1.5, 3);
    this.G = new Glows(R, [
      { p: V(HQ, ALARM_L[0], ALARM_L[1], ALARM_L[2] - 0.05), s: ALARM_D * 2.3, bias: -0.1 },             // 0 the screen's halo (behind the bezel)
      { p: V(HQ, -1.28, 3.47, -2.8), s: 0.55, bias: 0.05 }, { p: V(HQ, 1.28, 3.47, -2.8), s: 0.55, bias: 0.05 },   // 1, 2 sconces
      { p: V(HQ, -2.5, 4.4, -1.4), s: 0.7, bias: 0.05 }, { p: V(HQ, 2.5, 4.4, -1.4), s: 0.7, bias: 0.05 },        // 3, 4 pendants
      ...SIREN_L.map((s) => ({ p: V(HQ, s[0], s[1], s[2] + 0.05), s: 1.2, bias: 0.1 })),                        // 5, 6 the sirens
      { p: V(HQ, FIRESIGN_L[0], FIRESIGN_L[1], FIRESIGN_L[2] - 0.08), s: 2.6, bias: -0.08 },                    // 7 the FIRE sign's halo (behind it)
    ], 0.5);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, G = this.G, st = hqAt(id, t);
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "officer"), 0.42)];
    G.col(0, c.setRGB(1.0, 0.36, 0.26), 0.24 * K.screens);
    c.setRGB(1.0, 0.72, 0.4); G.col(1, c, 0.36 * K.lamps); G.col(2, c, 0.36 * K.lamps); G.col(3, c, 0.3 * K.lamps); G.col(4, c, 0.3 * K.lamps);
    // the sirens: two red beams sweeping round (one turn per 16 frames) + their glows; the FIRE sign's red halo
    const al = Math.max(K.alarm, st.sirens * 0.6);
    [this.beamA, this.beamB].forEach((sh, i) => {
      const s = SIREN_L[i], a = st.spin + i * Math.PI, dir = new THREE.Vector3(Math.cos(a), -0.35, Math.abs(Math.sin(a)) * 0.9 + 0.15).normalize();
      sh.cone(V(HQ, s[0], s[1], s[2] + 0.12), dir, 4.6, 0.07, 0.85, 0.85); sh.guard(faces); sh.look(c.setRGB(1.0, 0.16, 0.12), 0.45 * al * st.sirens, t);
    });
    G.col(5, c.setRGB(1.0, 0.2, 0.14), 0.7 * st.sirens); G.col(6, c, 0.7 * st.sirens);
    G.col(7, c.setRGB(1.0, 0.32, 0.12), 0.3 * st.sign * (0.9 + 0.1 * Math.sin(t * Math.PI * 2 * (30 / 16))));
    // a low haze: warm by default, red in the alarm
    c.setRGB(0.9, 0.62, 0.5).lerp(this.c2.setRGB(1.0, 0.2, 0.15), K.alarm); this.mist.look(c, 0.06 * K.haze, t);
    G.commit(true);
  }
  hide() { super.hide(); this.beamA.look(BLACK, 0, 0); this.beamB.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.G.commit(false); }
}

// ============================================================================ JUNGLE
export class JungleFx extends PlaceFx {
  private rays: Shaft; private motes: Motes; private G: Glows; private haze: Curtain[] = []; private sunG: Glows;
  constructor() {
    super();
    const R = this.root;
    this.rays = new Shaft(R, 24); this.rays.room([JUNGLE[0] - 5, -1, JUNGLE[2] - 4], [JUNGLE[0] + 5, 4.5, JUNGLE[2] + 6], JUNGLE); this.rays.shape([0.5, 1.0], 0.05, 0.16, 0.6);
    this.motes = new Motes(R, this.rays, 110, 5101, 1.0);
    // the bush's top-edge rim glows (behind its silhouette) + the river glint
    const [bx, , bz] = BUSH_L;
    this.G = new Glows(R, [
      { p: V(JUNGLE, bx - 0.25, BUSH_H - 0.12, bz - 0.35), s: 0.9, bias: -0.25 }, { p: V(JUNGLE, bx + 0.25, BUSH_H - 0.05, bz - 0.4), s: 1.0, bias: -0.25 },
      { p: V(JUNGLE, bx + 0.75, BUSH_H - 0.35, bz - 0.35), s: 0.8, bias: -0.25 },
      { p: V(JUNGLE, -6, -10.4, -33), s: 3.0, bias: 0.2 }, { p: V(JUNGLE, 16, -10.6, -36), s: 3.4, bias: 0.2 },
    ], 0.5);
    this.sunG = new Glows(R, [{ p: new THREE.Vector3(), s: 260 }, { p: new THREE.Vector3(), s: 70 }], 0.5, true);
    this.sunG.mesh.renderOrder = 1;
    for (const [z, w, h, y] of [[-48, 240, 16, -9], [-105, 420, 26, -6], [-185, 700, 40, -4], [-300, 1100, 60, 0]] as [number, number, number, number][]) this.haze.push(new Curtain(R, V(JUNGLE, 0, y + h / 2, z), w, h));
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, d = sunDir.clone().negate().normalize(), G = this.G;
    this.root.visible = true;
    const mo = motherAt(id, t), faces: G4[] = [g4(headAt(id, t, "bean"), 0.36), g4([JUNGLE[0] + MOTHER_L[0], MOTHER_L[1], JUNGLE[2] + MOTHER_L[2]], 0.3), g4(headAt(id, t, "bird"), 0.22), g4([JUNGLE[0] + SIGN_L[0], SIGN_Y * Math.min(1, mo.hoist), JUNGLE[2] + SIGN_L[2]], mo.hoist > 0.2 ? 0.7 : 0)];
    // soft god rays fanning out of the bush toward the lens (the low sun behind it)
    this.rays.windows(V(JUNGLE, BUSH_L[0] + 0.1, BUSH_H * 0.62, BUSH_L[2] - 0.85), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 0.45, 1.5, 3, 0.62, d, 6.5, 0.7);
    this.rays.guard(faces);
    c.set(look.light.sunCol);
    this.rays.look(c, 0.32 * K.shafts, t); this.motes.follow(this.rays); this.motes.look(c.setRGB(1.0, 0.92, 0.6), 0.75 * K.motes, t);
    // the low SUN's glow on the horizon (behind the bush): a wide warm bloom + a hot core (no disc)
    const sp = V(JUNGLE, 0, 0, 0).addScaledVector(sunDir, 900);
    this.sunG.pos(0, sp, 420); this.sunG.col(0, c.setRGB(1.0, 0.66, 0.36), 0.55 * K.rim);
    this.sunG.pos(1, sp, 110); this.sunG.col(1, c.setRGB(1.0, 0.86, 0.6), 0.8 * K.rim);
    this.sunG.commit(true);
    // the bush's rim glows (warm, BEHIND its top edge) + the river glints (6-frame holds)
    for (let i = 0; i < 3; i++) G.col(i, c.setRGB(1.0, 0.7, 0.36), 0.22 * K.rim);
    for (let i = 3; i < 5; i++) G.col(i, c.setRGB(1.0, 0.9, 0.7), 0.35 * K.rim * ((Math.floor(f / 6) + i) % 4 ? 1 : 0.55));
    G.commit(true);
    // the valley's layered blue haze (curtains between the far ridges: bluer + stronger with distance)
    this.haze.forEach((h, i) => h.look(c.setRGB(0.55 + 0.05 * i, 0.7 + 0.04 * i, 0.95), (0.06 + 0.035 * i) * K.haze, t));
    void RIDGE_Z;
  }
  hide() { super.hide(); this.rays.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.G.commit(false); this.sunG.commit(false); this.haze.forEach((h) => h.look(BLACK, 0, 0)); }
}
