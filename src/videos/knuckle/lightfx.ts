// OWNER: looks agent (with looks.ts). Light you can SEE: haze shafts through the library's three tall ARCHED windows
// (a plant silhouette in one stripe) and the study's VENETIAN BLINDS (a beam sliced into slats), aligned with the frozen
// world sun (looks.ts SUN_BEARING), dust motes drifting in the beams; inside the knuckle the glow pouring through the
// CAPSULE roof + CAUSTIC ripples off the golden pool (on the pool, the capsule wall and both bone ends), the bubble's
// pearly BIRTH GLOW (+ its pool of light on the fluid) and its soft lavender sleep halo; the cyan POP rim in the peak;
// the cold LIGHTBOX glow spilling onto the desk + doctor (look "xray"); the stage follow-SPOT cone + floor pool on the
// doctor, the footlights, and the white portal flare we pull back out of. All on NOINK (no ink lines on light),
// additive, transparent, depthWrite false, deterministic (pure functions of id, t).
// Every strength follows the LOOK weights (the same chained LOOK_RAMPS logic as world.ts lookAt), so a light turn in
// looks.ts and the visible light here always move together; beam colours are the look's own sun colour.
// Backgrounds stay SHARP: shafts are thin, capped, additive glow (never a fog over detail) and they stop at the
// characters (vertical keep-out cylinders), so a face or a sign is never washed to beige by a beam behind it.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, LIB, JOINT, STUDY, STAGE, V3, jointAt, peakAt, refillAt, studyAt, clamp01, smooth } from "./story";
import { lightboxOn, BANNER_AT, WINDOWS, LIB_SHELF_Z, LIB_WIN_X, LIGHTBOX_AT, LIGHTBOX_SIZE, DESK, STUDY_WALL_Z, STAGE_Y, STAGE_FRONT } from "./sets";
import { FLUID_Y, AXIS_Y, HEAD_R, BASE_R, CAPSULE_R, DECK_R0, BUBBLE_AT, bubbleR, gapAt, boneEndsAt } from "./joint";
import { BEAN_LIB, READERS, LIBRARIAN_AT, DOC_AT, DOC_STAGE, momAt, headAt } from "./cast";
import { Beam, Cone, Motes, Glows, GlowItem, Pool, Caustics } from "./lightfx_kit";

/** DEBUG (stills only, keep false): cut window holes into the lead's placeholder walls so the sun stripes can be judged */
const DEBUG_WALLS = false;

// ---------------- per-look strengths of the visible light (mixed exactly like the looks) ----------------
type FK = { lib: number; motes: number; study: number; peak: number; caps: number; caus: number; birth: number; sleep: number; xray: number; spot: number };
const Z: FK = { lib: 0, motes: 0, study: 0, peak: 0, caps: 0, caus: 0, birth: 0, sleep: 0, xray: 0, spot: 0 };
const FXK: Record<Look, FK> = {
  lib: { ...Z, lib: 1, motes: 0.8 },                             // honey shafts through the arched windows, drifting dust
  peak: { ...Z, lib: 0.55, motes: 0.2, peak: 1 },                // the shafts go cyan (sun colour), the cold POP rim
  joint: { ...Z, caps: 1, caus: 1 },                             // the cosy spa: glow through the roof, caustics everywhere
  pull: { ...Z, caps: 0.5, caus: 0.55 },                         // tense: the roof glow + ripples die down
  bubble: { ...Z, caps: 0.7, caus: 0.8, birth: 1 },              // the pearly birth glow from the gap
  refill: { ...Z, caps: 0.35, caus: 0.4, birth: 0.3, sleep: 1 }, // bedtime: dim, a soft lavender halo round the sleeper
  study: { ...Z, study: 1, motes: 1 },                           // THE TURN: a striped blind beam full of dust
  xray: { ...Z, study: 0.12, motes: 0.15, xray: 1 },             // the room drops dim, the lightbox glows cold
  stage: { ...Z, spot: 1 },                                      // the follow-spot cone + pool, footlights
};
const mixK = (a: FK, b: FK, k: number): FK => { const o = { ...a }; for (const key of Object.keys(a) as (keyof FK)[]) o[key] = a[key] + (b[key] - a[key]) * k; return o; };
/** the same chained ramp logic as world.ts lookAt(id, f) */
const fkAt = (id: number, f: number): FK => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let K = FXK[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g0 = clamp01((f - r[2]) / Math.max(1, r[3] - r[2])), g = g0 * g0 * (3 - 2 * g0);
    if (r[2] >= s.a && r[2] < s.b + x / 2) K = mixK(K, FXK[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) K = mixK(FXK[r[0]], K, g);
  }
  return K;
};

const v = (p: V3) => new THREE.Vector3(...p);
const o3 = (o: V3, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const UP = new THREE.Vector3(0, 1, 0);
const tint = (hex: string, m: [number, number, number], out = new THREE.Color()) => { out.set(hex); return out.setRGB(out.r * m[0], out.g * m[1], out.b * m[2]); };
const ramp = (x: number, a: number, b: number) => smooth((x - a) / (b - a));

// glow indices (main set: fades within ~2 m of the lens)
const G_HALO = 0, G_CORE = 1, G_PEAK = 2, G_LB = 5, G_LBWIDE = 6, G_DOCRIM = 7, G_ROOF = 8, G_FOOT = 9, NFOOT = 9;
/** the stage follow-spot: from the back of the house along the stage sun (sunTravel("stage")), SPOT_D m from its aim */
const SPOT_D = 9.5;

export class LightFx {
  root = new THREE.Group();
  private libBeams: Beam[] = []; private libMotes: Motes[] = [];
  private blind: Beam; private blindMotes: Motes;
  private lbBeam: Beam; private lbPool: Pool;
  private roofBeam: Beam;
  private causPool: Caustics; private causDome: Caustics; private causHead: Caustics; private causBase: Caustics;
  private birthPool: Pool;
  private spot: Cone; private spotPool: Pool;
  private glows: Glows; private flare: Glows;
  private sunKey = "";
  private debugDone = false;
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3();

  constructor() {
    const R = this.root;
    // ---- library: one arched shaft per window ----
    for (let i = 0; i < 3; i++) {
      const b = new Beam(R, 4, 22);
      b.room([LIB[0] - 4.0, LIB[1], LIB[2] + LIB_SHELF_Z], [LIB[0] + LIB_WIN_X, LIB[1] + 3.4, LIB[2] + 4.0]);
      this.libBeams.push(b); b.mat.uniforms.uCap.value = 0.18; this.libMotes.push(new Motes(R, b, 70, 17 + i * 11));
    }
    // ---- study: the venetian-blind beam ----
    const sMin: THREE.Vector3Tuple = [STUDY[0] - 2.8, STUDY[1], STUDY[2] + STUDY_WALL_Z], sMax: THREE.Vector3Tuple = [STUDY[0] + 2.8, STUDY[1] + 3.0, STUDY[2] + 3.6];
    this.blind = new Beam(R, 5, 24);
    this.blind.room(sMin, sMax);
    this.blind.mat.uniforms.uFall.value.set(0.7, 1.0);
    this.blindMotes = new Motes(R, this.blind, 120, 53);
    // the lightbox spill: a short cold haze slab off the glowing face + a pool on the desk
    this.lbBeam = new Beam(R, 0, 16);
    this.lbBeam.room(sMin, sMax);
    this.lbBeam.mat.uniforms.uFall.value.set(0.2, 1.0); this.lbBeam.mat.uniforms.uCap.value = 0.12;
    this.lbBeam.set(o3(LIGHTBOX_AT, 0, 0, 0.02), new THREE.Vector3(1, 0, 0), UP, LIGHTBOX_SIZE[0], LIGHTBOX_SIZE[1], new THREE.Vector3(0, -0.32, 1).normalize(), 2.4);
    this.lbPool = new Pool(R);
    // ---- the joint: the glow through the capsule roof, caustics ----
    this.roofBeam = new Beam(R, 3, 18);
    this.roofBeam.room([JOINT[0] - CAPSULE_R, JOINT[1] + FLUID_Y, JOINT[2] - CAPSULE_R], [JOINT[0] + CAPSULE_R, JOINT[1] + CAPSULE_R, JOINT[2] + CAPSULE_R]);
    this.roofBeam.mat.uniforms.uFall.value.set(0.6, 1.0); this.roofBeam.mat.uniforms.uCap.value = 0.16;
    this.causPool = new Caustics(R, "disc", 64);
    this.causPool.place(o3(JOINT, 0, FLUID_Y + 0.006, 0), DECK_R0 - 0.02, -1e4, 1e4, 1.3, DECK_R0 - 0.05);
    this.causDome = new Caustics(R, "dome", 64);
    this.causDome.place(o3(JOINT, 0, 0, 0), CAPSULE_R - 0.04, JOINT[1] + FLUID_Y + 0.1, JOINT[1] + FLUID_Y + 2.0, 0.9);
    this.causHead = new Caustics(R, "shell", 48); this.causBase = new Caustics(R, "shell", 48);
    this.causBase.cut(new THREE.Vector3(-1, 0, 0), 0.35); // the phalanx's concave cup faces the gap: no shell glow there
    this.birthPool = new Pool(R);
    // ---- stage: the follow-spot ----
    this.spot = new Cone(R);
    this.spotPool = new Pool(R);
    const items: GlowItem[] = [];
    items.push({ p: v(BUBBLE_AT), s: 1, bias: -0.25 });                              // G_HALO: the bubble's halo (behind its card)
    items.push({ p: v(BUBBLE_AT), s: 1, bias: -0.05 });                              // G_CORE: the pearly light in the gap
    items.push({ p: o3(BEAN_LIB, 0, 1.0, -0.25), s: 2.4, bias: 0 });                 // G_PEAK: cold rim glow behind BEAN
    items.push({ p: o3(BEAN_LIB, -0.62, 0.8, -0.2), s: 1.2, bias: 0 });
    items.push({ p: o3(BEAN_LIB, 0.66, 0.9, -0.2), s: 1.2, bias: 0 });
    items.push({ p: o3(LIGHTBOX_AT, 0, 0, 0.03), s: 1.9, bias: 0.02 });              // G_LB: the lightbox face bloom
    items.push({ p: o3(LIGHTBOX_AT, 0, -0.25, 0.05), s: 4.2, bias: 0 });             // G_LBWIDE: a wide cold spill on the wall
    items.push({ p: o3(DOC_AT, 0, 1.2, -0.25), s: 1.5, bias: -0.1 });                // G_DOCRIM: a cold rim behind the doctor's head
    items.push({ p: o3(JOINT, 0, 5.4, -1.2), s: 4.5, bias: 0 });                     // G_ROOF: the sun glowing through the capsule
    for (let i = 0; i < NFOOT; i++) items.push({ p: o3(STAGE, -3.6 + (7.2 * i) / (NFOOT - 1), STAGE_Y + 0.06, STAGE_FRONT + 0.03), s: 0.42, bias: 0.02 });
    this.glows = new Glows(R, items, 0.9);
    // the portal flare (shot 6 start; cam pass): the glowing lightbox lands ON the IG NOBEL banner (portal 2 registers the
    // two), so the white-warm bloom now sits on the banner and clears as the push settles
    this.flare = new Glows(R, [{ p: o3(BANNER_AT, 0, 0, 0.15), s: 3.0, bias: 0.25 }], 0.15);
  }

  /** (re)aim the window shafts along the frozen world sun (once per sun) */
  private aimSun(sunDir: THREE.Vector3) {
    const key = sunDir.toArray().map((x) => x.toFixed(4)).join(",");
    if (key === this.sunKey) return;
    this.sunKey = key;
    const d = sunDir.clone().negate().normalize(); // light TRAVEL direction
    WINDOWS.filter((w) => w.place === "lib").forEach((w, i) => {
      if (i >= this.libBeams.length) return;
      const U = new THREE.Vector3().crossVectors(UP, v(w.n)).normalize();
      this.libBeams[i].mat.uniforms.uAsp.value = w.w / w.h;
      this.libBeams[i].set(v(w.c), U, UP, w.w, w.h, d, 9); this.libMotes[i].follow(this.libBeams[i]);
    });
    const sw = WINDOWS.find((w) => w.place === "study");
    if (sw) {
      const U = new THREE.Vector3().crossVectors(UP, v(sw.n)).normalize();
      this.blind.mat.uniforms.uSlat.value = Math.max(4, Math.round(sw.h / 0.09));
      this.blind.mat.uniforms.uMode.value = sw.blinds === false ? 1 : 5;
      this.blind.set(v(sw.c), U, UP, sw.w, sw.h, d, 7.5); this.blindMotes.follow(this.blind);
    }
  }

  /** DEBUG ONLY: swap the placeholder's solid window walls for walls with window holes (+ blind slats), shadow casting */
  private debugWalls() {
    if (this.debugDone || !this.root.parent) return;
    this.debugDone = true;
    const top = this.root.parent, kill: THREE.Mesh[] = [];
    top.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || !(m.geometry instanceof THREE.BoxGeometry)) return;
      const x = m.position.x, w = (m.geometry.parameters as { width: number }).width;
      if (w < 0.2 && (Math.abs(x - (LIB[0] + LIB_WIN_X + 0.075)) < 0.01 || Math.abs(x - (STUDY[0] + 2.85)) < 0.01)) kill.push(m);
    });
    for (const m of kill) m.visible = false;
    const mat = new THREE.MeshLambertMaterial({ color: "#e8dcc4" });
    const add = (x: number, y0: number, y1: number, z0: number, z1: number) => {
      if (y1 <= y0 || z1 <= z0) return;
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, y1 - y0, z1 - z0), mat); m.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2);
      m.castShadow = m.receiveShadow = true; top.add(m);
    };
    for (const [place, x, zA, zB, H] of [["lib", LIB[0] + LIB_WIN_X + 0.08, -3.3, 4, 3.4], ["study", STUDY[0] + 2.86, -2.3, 3.6, 3.0]] as [string, number, number, number, number][]) {
      const ws = WINDOWS.filter((w) => w.place === place).sort((a, b) => a.c[2] - b.c[2]);
      let z = zA;
      for (const w of ws) {
        const z0 = w.c[2] - w.w / 2, z1 = w.c[2] + w.w / 2;
        add(x, 0, H, z, z0); add(x, 0, w.c[1] - w.h / 2, z0, z1); add(x, w.c[1] + w.h / 2, H, z0, z1); z = z1;
        if (w.blinds) for (let y = w.c[1] - w.h / 2 + 0.045; y < w.c[1] + w.h / 2; y += 0.09) add(x - 0.1, y, y + 0.045, z0, z1);
      }
      add(x, 0, H, z, zB);
    }
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    if (DEBUG_WALLS) this.debugWalls();
    const place = SHOTS[id - 1].place;
    const K = fkAt(id, f), sun = look.light.sunCol;
    const inLib = place === "lib", inStudy = place === "study", inJoint = place === "joint", inStage = place === "stage";
    if (inLib || inStudy) this.aimSun(sunDir);
    // ---- library shafts + motes (they stop at BEAN, the readers + the librarian) ----
    if (inLib) {
      this.libBeams[0].cyl([[READERS[0][0], READERS[0][2], 0.26, 1.3], [READERS[1][0], READERS[1][2], 0.26, 1.3], [LIBRARIAN_AT[0], LIBRARIAN_AT[2], 0.3, 1.75]]);
      this.libBeams[1].cyl([[BEAN_LIB[0], BEAN_LIB[2], 0.34, 1.45], [READERS[0][0], READERS[0][2], 0.26, 1.3], [READERS[1][0], READERS[1][2], 0.26, 1.3]]);
      this.libBeams[2].cyl([[BEAN_LIB[0], BEAN_LIB[2], 0.34, 1.45]]);
    }
    this.libBeams.forEach((b, i) => b.look(tint(sun, [1.0, 0.84, 0.6], this.c), inLib ? (i === 2 ? 0.25 : 0.45) * K.lib : 0, t + i * 2.7)); // the front window's shaft passes the lens: weaker
    this.libMotes.forEach((m) => m.look(tint(sun, [1, 0.9, 0.7], this.c), inLib ? 1.0 * K.motes : 0, t));
    // ---- study: the blind beam (stops at the doctor + MOM) ----
    if (inStudy) { const m = momAt(id, t); this.blind.cyl([[DOC_AT[0], DOC_AT[2], 0.32, 1.55], [m[0], m[2], 0.3, 1.8]]); }
    this.blind.look(tint(sun, [1.0, 0.8, 0.52], this.c), inStudy ? 0.85 * K.study : 0, t);
    this.blindMotes.look(tint(sun, [1, 0.86, 0.6], this.c), inStudy ? 1.2 * K.motes : 0, t);
    // the lightbox spill (sets.lightboxOn: the face, the films and this spill all flicker in step)
    const lb = inStudy ? K.xray * lightboxOn(id, t) : 0; // (cam pass) the SAME flicker as sets' face + props' films
    const camLb = cam.position.distanceTo(this.p.set(...LIGHTBOX_AT)); // the portal push: the haze clears as we near the films
    this.lbBeam.cyl([[DOC_AT[0], DOC_AT[2], 0.32, 1.55]]);
    this.lbBeam.look(this.c.setRGB(0.62, 0.82, 1.0), 0.5 * lb * smooth((camLb - 0.9) / 1.2), t);
    this.lbPool.set(o3(STUDY, 0, DESK.y + 0.004, (DESK.z0 + DESK.z1) / 2 - 0.05), 0.95, 0.42, this.c2.setRGB(0.55, 0.78, 1.0), 0.32 * lb);
    // ---- the joint ----
    const capsK = inJoint ? K.caps : 0, causK = inJoint ? K.caus : 0;
    if (inJoint) {
      const tr = v(sunTravel("joint")), dr = new THREE.Vector3(tr.x * 0.3, -1, tr.z * 0.3).normalize();
      this.roofBeam.set(o3(JOINT, -0.2, CAPSULE_R * 0.82, -0.6), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1), 5.2, 3.4, dr, CAPSULE_R * 0.82);
      // (cam pass) the shells hug joint's REAL bone ends (ellipsoids, gap + bob included), 1 % proud of the surface
      const be = boneEndsAt(id, t), up = (r: V3): [number, number, number] => [r[0] * 1.012, r[1] * 1.012, r[2] * 1.012];
      this.causHead.placeE(this.p.set(...be.head.c), up(be.head.r), JOINT[1] + FLUID_Y, JOINT[1] + AXIS_Y + 0.55, 1.4);
      this.causBase.placeE(this.p.set(...be.base.c), up(be.base.r), JOINT[1] + FLUID_Y, JOINT[1] + AXIS_Y + 0.55, 1.4);
    }
    this.roofBeam.look(tint(sun, [1.0, 0.72, 0.6], this.c), 0.55 * capsK, t);
    const cc = tint(sun, [1.0, 0.92, 0.7], this.c);
    // (cam pass) joint.ts already paints pool caustics INTO the fluid, deck, membrane and bone materials (jCaus): these
    // are now only a faint sun-tinted accent on top (no doubled, beating patterns). The dome shell is off: joint's egg
    // membrane (CAPSULE_RX/RY/RZ*) carries its own, and this sphere no longer matches its shape.
    this.causPool.look(cc, 0.07 * causK, t);
    this.causDome.look(cc, 0, t + 3.0);
    this.causHead.look(cc, 0.1 * causK, t + 1.3);
    this.causBase.look(cc, 0.1 * causK, t + 2.1);
    // the bubble: a pearly birth glow (shot 2 birth -> grow; shot 4 proud), then a soft breathing lavender sleep halo
    const r = bubbleR(id, t), ja = jointAt(id, t), ra = refillAt(id, t);
    let birthK = 0, sleepK = 0;
    if (inJoint && r > 0.004) {
      const shimmer = id === 2 ? ja.birth * (1 + 0.8 * (1 - ja.grow) * (0.5 + 0.5 * Math.sin(t * 9))) : 1 + 0.35 * ra.proud;
      birthK = K.birth * shimmer * (id === 4 ? 1 - 0.75 * ra.sleep : 1);
      sleepK = K.sleep * ra.sleep * (0.85 + 0.15 * Math.sin(t * 1.6));
    }
    this.birthPool.set(o3(JOINT, 0, FLUID_Y + 0.008, 0), 0.4 + 2.2 * r, 0.4 + 1.8 * r, this.c2.setRGB(0.7, 0.92, 1.0), 0.3 * birthK);
    // ---- stage: the follow-spot (along the stage sun, onto the doctor) + its floor pool ----
    const spotK = inStage ? K.spot : 0;
    if (inStage) {
      const tr = v(sunTravel("stage")), aim = o3(DOC_STAGE, 0, 1.0, 0), apex = aim.clone().addScaledVector(tr, -SPOT_D);
      const ext = (apex.y - (STAGE[1] + STAGE_Y)) / (apex.y - aim.y);
      this.spot.aim(apex, aim, 0.85, ext);
      this.spotPool.set(apex.clone().lerp(aim, ext).setY(STAGE[1] + STAGE_Y + 0.012), 1.05, 1.5, this.c2.setRGB(1.0, 0.84, 0.58), 0.55 * spotK);
    } else this.spotPool.set(o3(STAGE, 0, STAGE_Y, 0), 1, 1, this.c2, 0);
    this.spot.look(this.c.setRGB(1.0, 0.86, 0.62), 0.34 * spotK); // (cam pass) 0.22 -> 0.34: the volumetric falloff is softer
    // ---- glows ----
    let anyG = false;
    const halo = this.c.setRGB(0.62, 0.9, 1.15).lerp(this.c2.setRGB(0.72, 0.62, 1.05), clamp01(sleepK / Math.max(1e-3, sleepK + birthK)));
    this.glows.pos(G_HALO, v(BUBBLE_AT), 0.25 + 3.4 * r); this.glows.pos(G_CORE, v(BUBBLE_AT), 0.2 + 1.6 * r);
    this.glows.col(G_HALO, halo, 0.6 * (birthK + 0.9 * sleepK));
    this.glows.col(G_CORE, this.c2.setRGB(0.8, 0.95, 1.1), 0.2 * birthK * (id === 2 ? 1 - 0.6 * ja.wake : 0.4));
    anyG ||= birthK + sleepK > 0.003;
    // the PEAK: a cold cyan rim glow behind BEAN (two levels on the buzz, never a strobe), eases on the settle
    const pk = peakAt(id, t), peakK = inLib ? K.peak * pk.pop * (pk.buzz > 0.25 ? 1 : 0.88) * (1 - 0.35 * pk.settle) : 0;
    this.glows.col(G_PEAK, this.c2.setRGB(0.35, 0.95, 1.3), 0.7 * peakK);
    this.glows.col(G_PEAK + 1, this.c2.setRGB(0.9, 0.5, 1.2), 0.4 * peakK);
    this.glows.col(G_PEAK + 2, this.c2.setRGB(0.9, 0.5, 1.2), 0.4 * peakK); anyG ||= peakK > 0.003;
    // the lightbox: face bloom + a wide cold spill on the wall + a cold rim behind the doctor's head
    const dh = headAt(id, t, "doctor");
    this.glows.pos(G_DOCRIM, this.p.set(dh[0], dh[1] + 0.05, dh[2] - 0.2));
    this.glows.col(G_LB, this.c2.setRGB(0.75, 0.9, 1.1), 0.2 * lb);
    this.glows.col(G_LBWIDE, this.c2.setRGB(0.45, 0.68, 1.0), 0.2 * lb);
    this.glows.col(G_DOCRIM, this.c2.setRGB(0.6, 0.82, 1.1), 0.5 * lb); anyG ||= lb > 0.003;
    this.glows.col(G_ROOF, tint(sun, [1.0, 0.75, 0.62], this.c2), 0.35 * capsK); anyG ||= capsK > 0.003;
    // footlights: warm bulbs along the stage lip, a slow deterministic shimmer
    for (let i = 0; i < NFOOT; i++) this.glows.col(G_FOOT + i, this.c2.setRGB(1.0, 0.78, 0.45), inStage ? 0.55 * (0.92 + 0.08 * Math.sin(t * 3.1 + i * 2.3)) : 0);
    anyG ||= inStage;
    this.glows.commit(anyG);
    // the portal flare: the lightbox's white glow carries onto the banner, then clears (dissolve 986-1002, gone by 1006)
    const fl = inStage ? 1 - ramp(f, 990, 1006) : 0;
    this.flare.col(0, this.c2.setRGB(1.0, 0.95, 0.85), 0.9 * fl);
    this.flare.commit(fl > 0.003);
  }
}
