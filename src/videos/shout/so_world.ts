// OWNER: lead. The "Shout" world: sky + light rig per LOOK (so_looks.ts), then every module's update(id, f): so_sets.ts (the garden, the head, the city, the sea), the alarm city, the layers), so_light.ts, then the cast + FX cards. update() may run twice in
// one frame (two views: story viewsAt): everything is a pure function of (shot id, frame).
// THE KEY LIGHT is a WORLD bearing (LookDef.sunAz: deg, atan2(z, x) toward the light; 90 = from the lens side) + sunEl.
import * as THREE from "three";
import { V, Kit } from "../bridge/build";
import { TONE, CHAR, untone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { CARD_K } from "../bridge/cardshade";
import { Pool, Actor, Fx, Stage } from "../bridge/cast";
import { FPS, hookSide, clockOf, SHOTS, LOOK_RAMPS, camAt, sunAt, darkAt, smooth, rollAt } from "./story";
import { Glows } from "./so_glow";
import { LOOKS, LookDef, keyDir } from "./so_looks";
import { Sets } from "./so_sets";
import { LightFx } from "./so_light";
import { castAt } from "./so_cast";
import { fxAt } from "./so_fx";
import { beastsAt } from "./so_beasts";

export { type Kit };
const UNIT = new THREE.PlaneGeometry(1, 1);
export const loadKit = async (): Promise<Kit> => ({});

/** blend two looks (numbers, number arrays and hex colours) */
const mixLook = (a: LookDef, b: LookDef, k: number): LookDef => {
  if (k <= 0) return a;
  if (k >= 1) return b;
  const mv = (x: unknown, y: unknown): unknown => {
    if (typeof x === "number" && typeof y === "number") return x + (y - x) * k;
    if (Array.isArray(x) && Array.isArray(y)) return x.map((v, i) => mv(v, y[i]));
    if (typeof x === "string" && typeof y === "string" && x[0] === "#" && y[0] === "#") return "#" + new THREE.Color(x).lerp(new THREE.Color(y), k).getHexString();
    if (x && y && typeof x === "object" && typeof y === "object") { const o: Record<string, unknown> = {}; for (const key of Object.keys(x)) o[key] = mv((x as Record<string, unknown>)[key], (y as Record<string, unknown>)[key]); return o; }
    return k < 0.5 ? x : y;
  };
  return mv(a, b) as LookDef;
};
/** the shot's look at frame f: every LOOK_RAMP of this shot applied in order */
export const lookAt = (id: number, f: number): LookDef => {
  if (hookSide(f)) { f = clockOf(f); id = 1; } let LK = LOOKS[SHOTS[id - 1].look];
  for (const [i, , to, f0, f1] of LOOK_RAMPS) if (i === id && f > f0) { const g = clamp((f - f0) / Math.max(1, f1 - f0)); LK = mixLook(LK, LOOKS[to], g * g * (3 - 2 * g)); }
  return LK;
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = []; private fxs: Fx[] = []; private bigs: Actor[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#bccbec", 25, 420);
  private disc: THREE.Mesh; private halo: Glows;
  private sets: Sets; private lightfx: LightFx;
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();

  constructor(_kit: Kit) {
    const R = this.root;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); R.add(this.sky);
    // THE SUN behind the mountain: one clean disc and its halo
    this.disc = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff3b8").multiplyScalar(1.25), fog: false })); this.disc.layers.set(NOINK); this.disc.frustumCulled = false; R.add(this.disc); this.halo = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.2, true);
    this.hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 1.1);
    this.sun = new THREE.DirectionalLight("#fff0d6", 2.6); this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); this.sun.shadow.radius = 4; this.sun.shadow.blurSamples = 12;   // (cam pass) softer sun-strip edges (PCF / VSM; ignored by PCFSoft)
    R.add(this.hemi, this.sun, this.sun.target);
    this.sets = new Sets(); R.add(this.sets.root);
    this.lightfx = new LightFx(); R.add(this.lightfx.root);
  }

  /** the key light's direction (unit, toward the light): a world bearing, the same in every shot of a place */
  private shotSun(L: LookDef, _id: number): THREE.Vector3 { return keyDir(L); }
  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, s = SHOTS[id - 1];
    const LK = lookAt(id, f), L = LK.light;
    // ---- camera ----
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); const right = V(1, 0, 0).applyQuaternion(cam.quaternion); cam.rotateZ(c.roll); cam.userData.roll = c.roll;   // (the painted light of the cards never turns with the picture)
    cam.fov = c.fov; cam.near = LK.near; cam.far = 12000; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    cam.layers.enable(NOINK);
    // ---- light rig ----
    const sunDir = this.shotSun(LK, id);
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, LK.shadowMin, 220);
    this.sun.position.copy(focus).addScaledVector(sunDir, 500); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 460 - Rr; sc.far = 540 + Rr; /* (a short range: the shadow starts right at the feet) */ sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.sun.shadow.radius = 7; this.sun.shadow.intensity = s.place === "garden" || s.place === "city" ? 0.95 : 0.7;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...LK.bounce); TONE.uSat.value = LK.sat;
    // the form gradient is keyed on the card's UV, but BEAN's cards are WINDOW cards (cropped + zoomed), so it fell on
    // whichever limb reached the far side of the window (his LEFT arm read grey-brown in every shot): OFF for every card, every shot
    // (the drawings carry their own painted crescent shading). One skin, one look, all shots.
    const gK = 0 * f;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad * gK;
    CHAR.uBodyGrad.value = L.bodyGrad * gK; CHAR.uSideTint.value.set(...L.sideTint);
    CARD_K.uGain.value = LK.cardGain; // character-card gain per look (the card tint is luminance-normalised)
    // ---- sky + fog ----
    const su = this.skyMat.uniforms;
    LK.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = LK.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position); this.sky.rotation.z = rollAt(f);
    { const m = sunAt(f), D = 900, a = THREE.MathUtils.degToRad(m.az), el = THREE.MathUtils.degToRad(m.el), on = (s.place === "garden" || s.place === "city") && m.k > 0.01, rr = D * Math.tan(THREE.MathUtils.degToRad(m.r)); this.disc.visible = on; this.disc.position.set(Math.sin(a) * Math.cos(el) * D, Math.sin(el) * D, -Math.cos(a) * Math.cos(el) * D).add(cam.position); this.disc.lookAt(cam.position); this.disc.scale.setScalar(rr); this.halo.pos(0, this.disc.position.clone().sub(cam.position).multiplyScalar(1.1).add(cam.position), rr * 7.5); this.halo.col(0, new THREE.Color(L.lit[0] > 1 ? "#ffb860" : "#7a80ff"), 0.36 * m.k * (id === 4 ? smooth((darkAt(f) - 0.62) / 0.36) : 1)) /* (the bank swallows the halo before it reaches the disc) */; this.halo.commit(on); }
    untone(LK.fog[0], this.fog.color); this.fog.near = LK.fog[1]; this.fog.far = LK.fog[2];
    scene.fog = this.fog; scene.background = null;
    // ---- places + props ----
    this.sets.update(id, f, cam);
    this.lightfx.update(id, t, f);
    // ---- cast + effect cards ----
    const info = { pos: cam.position, right, sun: sunDir };
    const st: Stage = castAt(id, t, info, s.light);
    st.fx.push(...fxAt(id, t, info));
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    let ai = 0;
    const used: Actor[] = [];
    for (const p of st.places) {
      const sc2 = p.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1.1 * sc2, p.z), 3.5 * sc2))) continue;
      if (!p.key.startsWith("bean") && this.v.set(p.x, p.y + 1.1 * sc2, p.z).distanceTo(cam.position) < 0.6 * sc2) continue; // never a face inside the lens (BEAN is exempt: his close-ups)
      const a = this.actor(ai++);
      const [w, h, k] = p.size ?? [300, 500, 0.5];
      a.r = this.pool.req(p.key, w, h, k, p.draw);
      a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, p.yaw ?? Math.atan2(cam.position.x - p.x, cam.position.z - p.z), p.roll ?? 0);
      a.mesh.scale.set(p.mirror ? -sc2 : sc2, sc2, sc2);
      a.mesh.castShadow = false; // (the shadow of a figure = the solid stand-in of so_light.ts: whole from the feet up, however the card is cropped)
      a.mesh.receiveShadow = false;
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      const e2 = this.fx(fi++);
      e2.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw);
      e2.use(!!p.soft); e2.mesh.visible = true; e2.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) e2.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0);
      else { e2.mesh.quaternion.copy(cam.quaternion); e2.mesh.rotateZ(p.rot ?? 0); }
      e2.mesh.scale.set(p.w, p.h, 1);
      fused.push(e2);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    let bi = 0; for (const p of beastsAt(id, t, info)) { while (this.bigs.length <= bi) this.bigs.push(new Actor(this.root, UNIT)); const a = this.bigs[bi++]; a.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); a.mesh.visible = true; a.mesh.position.copy(p.p); a.mesh.rotation.set(0, p.yaw, p.roll); a.mesh.scale.set(p.w, p.h, 1); a.mesh.castShadow = false; a.mesh.receiveShadow = false; used.push(a); }
    for (let i = bi; i < this.bigs.length; i++) this.bigs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const e2 of fused) e2.bind();
    return focus;
  }
}
