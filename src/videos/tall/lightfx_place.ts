// OWNER: agent a (sets + looks). The ROOM (shots 1, 3, 4, 6), SPINE (2) and SPACE (5) visible-light layers (see lightfx.ts). All
// NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces guarded (cast
// headAt: the shafts lose their haze on rays that pass a face; glows sit BEHIND the cards); backgrounds stay SHARP (glow, never
// fog out detail). Built from lightfx_kit.ts (Shaft, Motes, Glows, Pool, Mist, Caustics, WallWash).
//   ROOM : the low sunrise SHAFTS through the open window (dusty, raking toward the camera) + motes; THE TIMELAPSE: the shafts
//          follow the rig's arcing sun (sets_room sweepSun), then the orange evening beams pour in from the cut-away front and
//          die; the warm window bloom; the evening LAMP glow + its pool; THE PEAK: a hot pop-art RAY BURST behind BEAN (slowly
//          turning, never in the watermark corner) + a warm glow; the NIGHT: the cold MOONBEAM through the window + motes, the
//          moon's halo, the nightlight's glow + floor pool; the garden MIST (dawn, morning; faint blue at night).
//   SPINE: the warm amber BEAM out of the glowing membrane across the tower + motes, its bloom, a warm low haze over the floor,
//          an aqua CAUSTIC shimmer on the floor in front of the tower (the light through the jelly: dims as the water drains).
//   SPACE: the hard white SUN's lens STAR in the porthole (occluded by the walls), a thin cold beam through the porthole +
//          weightless dust, the blue EARTHSHINE wash round the porthole rim.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { ROOM, SPINE, SPACE, WIN_L, MOON_L, BEAN_CHART_L, PORT5_L, PORT5_D, SPACE_BACK, cushAt, markAt } from "./story";
import { ROOMD } from "./sets_layout";
import { sweepSun, FRONT_AP, lampAt } from "./sets_room";
import { GLOW_AT } from "./sets_spine";
import { headAt } from "./cast";
import { NOINK } from "../bridge/ink";
import { Shaft, Motes, Glows, Pool, Mist, Caustics, WallWash } from "./lightfx_kit";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const BLACK = new THREE.Color(0, 0, 0);

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

/** THE PEAK's pop-art ray burst (a flat disc of alternating hot rays, soft-edged, the upper-left quadrant masked off: the
 *  watermark corner stays clean) */
const burstMat = () => new THREE.ShaderMaterial({
  uniforms: { uK: { value: 0 }, uRot: { value: 0 } },
  vertexShader: `varying vec2 vQ; void main(){ vQ = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float uK; uniform float uRot; varying vec2 vQ;
    void main(){
      float r = length(vQ), a = atan(vQ.y, vQ.x);
      float s = fract((a + uRot) * 16.0 / 6.28318);
      float ray = smoothstep(0.42, 0.47, s) * (1.0 - smoothstep(0.93, 0.98, s));
      vec3 c = mix(vec3(1.0, 0.42, 0.62), vec3(1.0, 0.86, 0.3), step(0.5, fract((a + uRot) * 8.0 / 6.28318)));
      float fall = smoothstep(0.08, 0.3, r) * (1.0 - smoothstep(0.55, 1.0, r));
      float ul = smoothstep(0.35, 1.2, a) * (1.0 - smoothstep(2.0, 2.9, a));   // fade rays pointing up-left (the watermark side)
      gl_FragColor = vec4(c * ray * fall * (1.0 - 0.85 * ul) * uK, 1.0); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
});

// ============================================================================ ROOM
export class RoomFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows; private lampPool: Pool; private nightPool: Pool;
  private burst: THREE.Mesh; private bMat: THREE.ShaderMaterial;
  constructor() {
    super();
    const R = this.root, D = ROOMD, lo: THREE.Vector3Tuple = [ROOM[0] + D.leftX, 0, ROOM[2] + D.backZ - 0.02], hi: THREE.Vector3Tuple = [ROOM[0] + D.rightX, D.ceilY, ROOM[2] + D.frontZ];
    this.shaft = new Shaft(R, 26); this.shaft.room(lo, hi, ROOM); this.shaft.shape([0.5, 1.0], 0.03, 0.3, 0.55);
    this.motes = new Motes(R, this.shaft, 80, 3101, 1.0);
    this.mist = new Mist(R, V(ROOM, -0.3, 0, -7.0), 13, 8, 0.05, 0.9, 3);
    this.lampPool = new Pool(R); this.nightPool = new Pool(R);
    this.G = new Glows(R, [
      { p: V(ROOM, ...D.lamp), s: 0.55, bias: 0.05 },                                    // 0 the lamp's glow
      { p: V(ROOM, D.nightlight[0], D.nightlight[1], D.nightlight[2] + 0.02), s: 0.32, bias: 0.02 },   // 1 the nightlight
      { p: V(ROOM, BEAN_CHART_L[0], 0.75, BEAN_CHART_L[2] - 0.12), s: 2.2, bias: -0.1 },   // 2 the PEAK's warm glow (behind BEAN)
      { p: V(ROOM, ...MOON_L), s: 1.7, bias: -0.05 },                                    // 3 the moon's halo
      { p: V(ROOM, WIN_L[0], WIN_L[1], WIN_L[2] - 0.6), s: 2.4, bias: 0 },               // 4 the window bloom (dawn / morning)
    ], 0.6);
    this.bMat = burstMat();
    this.burst = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), this.bMat);
    this.burst.position.set(ROOM[0] + BEAN_CHART_L[0], 0.62, ROOM[2] + BEAN_CHART_L[2] - 0.13);
    this.burst.layers.set(NOINK); this.burst.frustumCulled = false; this.burst.renderOrder = 1; R.add(this.burst);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, D = ROOMD;
    this.root.visible = true;
    const faces: G4[] = [g4(headAt(id, t, "bean"), 0.3)];
    // (qa) standing at the chart (shot 1): guard his torso + legs too, so the timelapse beams never veil his body
    if (id === 1 && f >= 30) { const h = headAt(id, t, "bean"); faces.push(g4([h[0], h[1] - 0.6, h[2]], 0.3), g4([h[0], h[1] - 1.15, h[2]], 0.28)); }
    // ---- the window shafts (sunrise / moonbeam / the timelapse sweep)
    const u = id === 1 ? markAt(1, t).clock : 0;
    let dir = sunDir.clone(), k = K.shafts * (1 - K.peak), col = c.set(look.light.sunCol), front = false;
    if (id === 4) { k = K.moon; col = c.setRGB(0.55, 0.72, 1.0); }
    if (u > 0) {
      const W = sweepSun(u, sunDir);
      dir = W.dir; front = W.ap === "front";
      k = front ? 0.55 * W.k : W.k * (1 - u * 0.6);
      col = front ? c.setRGB(1.0, 0.55, 0.28) : c.set(look.light.sunCol);
    }
    const d = dir.clone().negate().normalize();
    if (!front) this.shaft.windows(V(ROOM, WIN_L[0], WIN_L[1], D.backZ - 0.02), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), D.win.w * 0.96, D.win.h * 0.92, 1, D.win.w, d, 6.5, 0.4);
    else this.shaft.windows(V(ROOM, ...FRONT_AP.c), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), FRONT_AP.hw * 0.95, FRONT_AP.hh * 1.8, 2, FRONT_AP.hw, d, 7.0, 0.45);
    this.shaft.guard(faces);
    this.shaft.look(col, (id === 4 ? 0.45 : 0.8) * k, t); this.motes.follow(this.shaft); this.motes.look(col, 0.6 * Math.max(K.motes * (u > 0 ? 1 - u : 1), 0), t);
    // ---- the garden mist (dawn + morning: warm-lavender; night: faint blue)
    c.set(look.light.sunCol).lerp(this.c2.setRGB(0.78, 0.82, 1.0), id === 4 ? 0.8 : 0.45);
    this.mist.look(c, (id === 4 ? 0.06 : 0.12) * K.haze, t);
    // ---- glows: the lamp, the nightlight, the peak, the moon halo, the window bloom
    const G = this.G, lk = lampAt(id, f, K.lamp);
    G.col(0, c.setRGB(1.0, 0.72, 0.38), 0.75 * lk);
    G.col(1, c.setRGB(1.0, 0.75, 0.38), 0.55 * K.moon + 0.25 * lk);
    const bean = headAt(id, t, "bean");
    G.pos(2, this.p.set(bean[0], bean[1] - 0.25, bean[2] - 0.2), 2.4);
    G.col(2, c.setRGB(1.0, 0.45, 0.4), 0.55 * K.peak);
    G.col(3, c.setRGB(0.75, 0.85, 1.0), id === 4 ? 0.3 * K.moon * (1 - Math.max(0, Math.min(1, (f - 612) / 14))) : 0);   // gone before the moon push (no white veil)
    G.col(4, c.set(look.light.sunCol), (id === 6 ? 0.07 : 0.17) * K.shafts * (1 - Math.min(1, u * 1.5)));   // soft: the garden view stays crisp
    G.commit(true);
    c.setRGB(1.0, 0.7, 0.36); this.lampPool.set(V(ROOM, D.lamp[0] + 0.25, 0.008, D.lamp[2] + 0.45), 0.9, 0.75, c, 0.32 * lk);
    c.setRGB(1.0, 0.72, 0.36); this.nightPool.set(V(ROOM, D.nightlight[0], 0.008, D.backZ + 0.32), 0.45, 0.32, c, 0.4 * K.moon + 0.15 * lk);
    // ---- THE PEAK's ray burst (slowly turning; held in 2-frame steps so it never shimmers)
    this.bMat.uniforms.uK.value = 0.34 * K.peak; this.bMat.uniforms.uRot.value = Math.floor(f / 2) * 0.006;
    this.burst.visible = K.peak > 0.01;
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.lampPool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.nightPool.set(this.p.set(0, -50, 0), 1, 1, BLACK, 0); this.G.commit(false); this.burst.visible = false; }
}

// ============================================================================ SPINE
export class SpineFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private mist: Mist; private G: Glows; private caus: Caustics;
  constructor() {
    super();
    const R = this.root;
    this.shaft = new Shaft(R, 24); this.shaft.room([SPINE[0] - 7.5, 0, SPINE[2] - 7.5], [SPINE[0] + 7.5, 20, SPINE[2] + 22], SPINE); this.shaft.shape([0.55, 1.0], 0.04, 0.24, 0.6);
    this.motes = new Motes(R, this.shaft, 90, 4101, 2.2);
    this.mist = new Mist(R, V(SPINE, 0, 0, 3.5), 15, 20, 0.15, 2.4, 3);
    this.caus = new Caustics(R);
    this.G = new Glows(R, [{ p: V(SPINE, ...GLOW_AT), s: 6.5, bias: 0.2 }], 1.0);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c;
    this.root.visible = true;
    const d = sunDir.clone().negate().normalize();
    this.shaft.cone(V(SPINE, ...GLOW_AT), d, 15, 1.5, 3.4, 0.85);
    this.shaft.guard([g4(headAt(id, t, "grav"), 0.6)]);
    c.set(look.light.sunCol); this.shaft.look(c, 0.16 * K.glow, t); this.motes.follow(this.shaft); this.motes.look(c, 0.55 * K.glow, t);
    c.setRGB(1.0, 0.62, 0.45); this.mist.look(c, 0.07 * K.haze, t);
    const fill = cushAt(id, t).fill;
    this.caus.place(V(SPINE, 0, 0.03, 2.6), 2.6, 1.8); c.setRGB(0.45, 1.0, 1.0); this.caus.look(c, 0.32 * K.glow * (0.4 + 0.6 * fill), t);
    this.G.col(0, c.setRGB(1.0, 0.62, 0.32), 0.45 * K.glow); this.G.commit(true);
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0); this.caus.look(BLACK, 0, 0); this.G.commit(false); }
}

// ============================================================================ SPACE
/** the sun's lens star (6 thin rays + a soft core) */
const starTex = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d")!;
  g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); g.translate(256, 256);
  for (let k = 0; k < 6; k++) {
    g.save(); g.rotate((k / 6) * Math.PI + 0.2);
    const L = k % 3 === 0 ? 250 : 170, gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(200,220,255,0)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, -5); g.lineTo(L, 0); g.lineTo(0, 5); g.lineTo(-L, 0); g.closePath(); g.fill(); g.restore();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export class SpaceFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private wash: WallWash; private star: THREE.Mesh; private sMat: THREE.MeshBasicMaterial;
  constructor() {
    super();
    const R = this.root;
    this.shaft = new Shaft(R, 20); this.shaft.room([SPACE[0] - 1.8, 0, SPACE[2] + SPACE_BACK], [SPACE[0] + 1.8, 2.5, SPACE[2] + 3.4], SPACE); this.shaft.shape([0.5, 1.0], 0.03, 0.18, 0.4);
    this.motes = new Motes(R, this.shaft, 60, 5101, 0.7);
    this.wash = new WallWash(R, V(SPACE, PORT5_L[0], PORT5_L[1], SPACE_BACK), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), PORT5_D + 0.42, PORT5_D + 0.42, 0.75, 0.012);
    this.sMat = new THREE.MeshBasicMaterial({ map: starTex(), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.4, 1.45, 1.6) });
    this.star = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.sMat); this.star.layers.set(NOINK); this.star.frustumCulled = false; this.star.renderOrder = -0.6; R.add(this.star);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c;
    this.root.visible = true; this.star.visible = K.rim > 0.01;
    // the lens star rides with the camera on the sun line (behind the walls: only seen in the porthole), a slow breathing
    this.star.position.copy(cam.position).addScaledVector(sunDir, 770); this.star.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), sunDir.clone().negate());
    this.star.rotateZ(0.08 * Math.sin(Math.floor(f / 4) * 0.12));
    this.star.scale.setScalar(770 * Math.tan(THREE.MathUtils.degToRad(7.5)) * 2);
    this.sMat.color.setRGB(1.4 * K.rim, 1.45 * K.rim, 1.6 * K.rim);
    // (no beam: it runs straight down the lens, and its volume box read as a square in the bloom round the porthole)
    this.shaft.look(c, 0, t); this.motes.look(c, 0, t); void id; void g4;
    // the blue earthshine round the porthole rim
    c.setRGB(0.3, 0.6, 1.25); this.wash.look(c, 0.0 * K.earth);   // (off: the rectangle read as a square halo; the earthshine is the set rig's)
  }
  hide() { super.hide(); this.shaft.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.wash.look(BLACK, 0); this.star.visible = false; }
}
