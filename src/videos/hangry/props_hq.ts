// OWNER: agent b (interior). BRAIN HQ props (shots 2-4, ONE timeline: everything is a function of the global time; WORLD coords
// = HQ + local):
//   THE CONSOLE (CONSOLE_L, behind the officer): a slanted brass-and-plum desk, three little dials (no words), indicator bulbs,
//     toggles, a gooseneck mic + a red phone.
//   THE EMERGENCY LEVER (LEVER_L): a chunky charcoal box (1.0 m wide) with a BIG red "EMERGENCY" plate on its front (letters
//     ~0.14 m: >= 5 % of the frame height in C4lever), a hazard band below, a brass collar + slot on top, a little red lamp on the
//     top corner (lit on the alarm); a chrome arm from LEVER_PIV with a fat glossy red KNOB (at rest at LEVER_KNOB). It swings
//     toward the camera on hqAt.pull with an overshoot + a damped bounce at the CLUNK (BEAT.lever): leverAngle() is THE angle
//     (leverKnobAt in props.ts uses it: the officer's palm stays ON the knob every frame); the box hops at the CLUNK.
//   THE RED ALARM LAMPS (SIREN_L): ceiling beacons on drop rods: a dark base, a saturated red glass dome (capped emissive: never
//     white), a chrome reflector + bulb ROTATING on hqAt.spin, lit on hqAt.alarm (lightfx throws the sweeps).
//   THE BRAIN's DINING TABLE (BTABLE_L, top BTABLE_Y): a wooden table under a short pink-gingham cloth, a big plate under the
//     conveyor's end (CONV_B) with a little heap of sugar cubes, a sugar bowl.
//   THE "20 %" PIE SIGN (PIE_L on the front wall, PIE_R): a brass-framed round pie ("the body's sugar": cream 80 % with a body
//     pictogram + the pink 20 % slice with a tiny brain); on hqAt.pie the slice SLIDES OUT (down-right, toward the brain) with a
//     wobble and a big pink "20%" starburst badge springs in at its upper right.
import * as THREE from "three";
import { HQ, V3, FPS, BEAT, CONSOLE_L, LEVER_L, LEVER_PIV, LEVER_KNOB, LEVER_SWING, SIREN_L, HQ_H, BTABLE_L, BTABLE_Y, CONV_B, PIE_L, PIE_R, SUGAR_PAL, hqAt, inHq } from "./story";
import { Batch, tmat, cylY, sph, rod3, boxG } from "./body_mat";
import { rbox, TAU, spr, wig } from "./body_kit";
import { consoleDialTex, hazardTex, emergTex, EMERG_W, EMERG_H, pieTex, PIE_MID, badgeTex, BADGE_W, BADGE_H } from "./props_art";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const W = (x: number, y: number, z: number): V3 => [HQ[0] + x, HQ[1] + y, HQ[2] + z];
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.4, k: "matte" | "gloss" = "matte") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, k, glow)); m.frustumCulled = false; m.receiveShadow = true; return m; };

// ===================================================================== THE LEVER's angle (THE contract for the officer's hand)
/** the lever's swing (rad, toward the camera) at (id, t): hqAt.pull * LEVER_SWING + an overshoot + a damped bounce at the CLUNK */
export const leverAngle = (id: number, t: number) => {
  if (!inHq(id)) return 0;
  const tau = t - BEAT.lever / FPS;
  return LEVER_SWING * hqAt(id, t).pull + (tau > 0 ? 0.09 * wig(tau, 26, 0.12) : 0);
};

// ===================================================================== THE CONSOLE
const buildConsole = () => {
  const root = new THREE.Group(), C = W(...CONSOLE_L), B = new Batch(0.32);
  root.position.set(...C);
  B.add(rbox(0.82, 0.78, 0.52, 0.04, 3).translate(0, 0.39, 0), "#5a4a6a", "gloss");
  B.add(rbox(0.86, 0.03, 0.56, 0.012).translate(0, 0.03, 0), "#2a2630", "gloss");
  const top = new THREE.Group(); top.position.set(0, 0.84, 0.02); top.rotation.x = 0.42; root.add(top);
  const Bt = new Batch(0.34);
  Bt.add(rbox(0.86, 0.06, 0.5, 0.025, 3), "#3a3048", "gloss");
  Bt.add(rbox(0.88, 0.02, 0.52, 0.008).translate(0, -0.03, 0), "#e2b04a", "brass");
  ["#5ad06a", "#ffcc1e", "#ff3a2a", "#5ad06a", "#ffcc1e"].forEach((c, k) => Bt.add(sph(0.022, -0.28 + k * 0.14, 0.04, 0.17, 1, 0.8, 1, 12), c, "gloss"));
  for (let k = 0; k < 4; k++) { Bt.add(cylY(0.016, 0.02, -0.21 + k * 0.14, 0.035, 0.07, 10), "#cfd4de", "chrome"); Bt.add(rod3([-0.21 + k * 0.14, 0.04, 0.07], [-0.21 + k * 0.14 + 0.01, 0.1, 0.05], 0.007, 6), "#eef2f8", "chrome"); }
  Bt.build(top);
  for (let k = 0; k < 3; k++) {
    const x = -0.27 + k * 0.27;
    const Bd = new Batch(0.3); Bd.add(new THREE.TorusGeometry(0.085, 0.013, 10, 32).rotateX(-Math.PI / 2).translate(x, 0.035, -0.09), "#e2b04a", "brass"); Bd.build(top);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.083, 32), tmat(consoleDialTex(k), "matte", 0.4)); face.rotation.x = -Math.PI / 2; face.position.set(x, 0.032, -0.09); top.add(face);
  }
  const Bm = new Batch(0.34);
  Bm.add(rbox(0.84, 0.05, 0.16, 0.02).translate(0, 0.86, -0.22), "#2a2630", "gloss");
  Bm.add(cylY(0.05, 0.03, -0.3, 0.9, -0.22, 20), "#2a2630", "gloss");
  const neck = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.3, 0.9, -0.22), new THREE.Vector3(-0.3, 1.08, -0.2), new THREE.Vector3(-0.22, 1.2, -0.1), new THREE.Vector3(-0.12, 1.22, 0.0)]);
  Bm.add(new THREE.TubeGeometry(neck, 24, 0.012, 8, false), "#9aa0aa", "chrome");
  Bm.add(sph(0.04, -0.1, 1.22, 0.02, 1.2, 1, 1.3, 14), "#2a2630", "gloss");
  Bm.add(rbox(0.2, 0.08, 0.14, 0.03, 3).translate(0.26, 0.92, -0.22), "#e8242c", "gloss");
  Bm.add(sph(0.03, 0.18, 0.99, -0.22, 1.2, 1, 1, 12), "#e8242c", "gloss"); Bm.add(sph(0.03, 0.34, 0.99, -0.22, 1.2, 1, 1, 12), "#e8242c", "gloss");
  Bm.add(rod3([0.18, 1.0, -0.22], [0.34, 1.0, -0.22], 0.022, 10), "#e8242c", "gloss");
  Bm.add(cylY(0.03, 0.012, 0.26, 0.966, -0.15, 16), "#fffaf0", "paint");
  Bm.build(root); B.build(root);
  return root;
};

// ===================================================================== THE EMERGENCY LEVER
const BOX_W = 1.0, BOX_H = 0.64, BOX_D = 0.5;
class Lever {
  root = new THREE.Group();
  private box = new THREE.Group(); private arm = new THREE.Group(); private lamp: THREE.MeshPhongMaterial;
  constructor() {
    const L = W(LEVER_L[0], 0, LEVER_L[2]); this.root.position.set(...L);
    const pivY = LEVER_PIV[1], pivZ = LEVER_PIV[2] - LEVER_L[2];
    this.root.add(this.box);
    const B = new Batch(0.3), F = BOX_D / 2;
    B.add(rbox(BOX_W + 0.06, 0.05, BOX_D + 0.06, 0.02).translate(0, 0.025, 0), "#1e1a22", "gloss");
    B.add(rbox(BOX_W, BOX_H - 0.05, BOX_D, 0.05, 3).translate(0, 0.05 + (BOX_H - 0.05) / 2, 0), "#3a3440", "gloss");
    // the top: a brass collar ring round a dark slot (the arm swings through it toward +z)
    B.add(rbox(0.16, 0.02, 0.34, 0.01).translate(0, BOX_H + 0.003, pivZ + 0.06), "#140e16", "matte");
    B.add(rbox(0.24, 0.03, 0.42, 0.012).translate(0, BOX_H - 0.004, pivZ + 0.06), "#e2b04a", "brass");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(sph(0.014, sx * (BOX_W / 2 - 0.05), BOX_H - 0.02, sz * (F - 0.05), 1, 0.6, 1, 10), "#cfd4de", "chrome");
    // the lamp housing (top, screen-right corner)
    B.add(cylY(0.06, 0.05, BOX_W / 2 - 0.1, BOX_H + 0.025, -F + 0.12, 24), "#2a2630", "gloss");
    B.build(this.box);
    this.lamp = new THREE.MeshPhongMaterial({ color: "#ff2a1a", emissive: new THREE.Color(0.35, 0.02, 0.02), shininess: 120, specular: new THREE.Color(1, 1, 1) });
    const ld = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 12, 0, TAU, 0, Math.PI / 2), this.lamp); ld.position.set(BOX_W / 2 - 0.1, BOX_H + 0.05, -F + 0.12); this.box.add(ld);
    // the front: the EMERGENCY plate + the hazard band
    const pw = BOX_W - 0.04, ph = pw * (EMERG_H / EMERG_W);
    const pl = plane(pw, ph, emergTex(), 0.5, "gloss"); pl.position.set(0, BOX_H - 0.04 - ph / 2, F + 0.003); this.box.add(pl);
    const ht = hazardTex().clone(); ht.needsUpdate = true; ht.repeat.set(4, 0.45);
    const hb = plane(BOX_W - 0.04, 0.13, ht, 0.35); hb.position.set(0, 0.05 + 0.075, F + 0.003); this.box.add(hb);
    // the side faces: hazard stripes too
    for (const sx of [-1, 1]) { const hs = plane(BOX_D - 0.08, 0.13, ht, 0.35); hs.rotation.y = sx * Math.PI / 2; hs.position.set(sx * (BOX_W / 2 + 0.003), 0.125, 0); this.box.add(hs); }
    // the arm: a chrome rod from the pivot to the knob + a grip collar + the fat red knob (built pointing at LEVER_KNOB)
    this.arm.position.set(0, pivY, pivZ); this.root.add(this.arm);
    const ky = LEVER_KNOB[1] - LEVER_PIV[1], kz = LEVER_KNOB[2] - LEVER_PIV[2], Lk = Math.hypot(ky, kz);
    const Ba = new Batch(0.36);
    Ba.add(cylY(0.07, 0.08, 0, 0, 0, 20).rotateZ(Math.PI / 2), "#e2b04a", "brass");
    Ba.add(rod3([0, 0, 0], [0, ky * 0.92, kz * 0.92], 0.026, 14), "#e8ecf4", "chrome");
    Ba.add(rod3([0, ky * 0.7, kz * 0.7], [0, ky * 0.78, kz * 0.78], 0.036, 14), "#2a2630", "rubber");
    Ba.add(sph(0.095, 0, ky, kz, 1, 0.92, 1, 28), "#ff2620", "gloss");
    Ba.add(sph(0.03, -0.035, ky + 0.045, kz + 0.05, 1.2, 0.8, 1, 12), "#ffc8c0", "gloss");
    Ba.build(this.arm);
    void Lk;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const H = hqAt(id, t);
    this.arm.rotation.x = leverAngle(id, t);
    // the CLUNK hop (box), the lamp lit on the alarm (capped emissive: stays red)
    const tau = t - BEAT.lever / FPS;
    this.box.position.y = tau > 0 ? 0.012 * Math.max(0, wig(tau, 30, 0.08)) : 0;
    const blink = H.alarm * (0.6 + 0.4 * Math.max(0, Math.cos(((f % 12) / 12) * TAU)));
    this.lamp.emissive.setRGB(0.35 + 0.75 * blink, 0.02 + 0.03 * blink, 0.02);
  }
}

// ===================================================================== THE ALARM LAMPS (ceiling beacons)
type Siren = { rotor: THREE.Group; glass: THREE.MeshPhongMaterial; bulb: THREE.MeshBasicMaterial };
class Sirens {
  root = new THREE.Group();
  private s: Siren[] = [];
  constructor() {
    for (const L of SIREN_L) {
      const c = W(...L), g = new THREE.Group(); g.position.set(...c); this.root.add(g);
      const B = new Batch(0.3), top = HQ_H - L[1];
      B.add(cylY(0.09, 0.02, 0, top - 0.01, 0, 24), "#3a3440", "gloss");
      B.add(cylY(0.022, top - 0.16, 0, 0.16 + (top - 0.16) / 2, 0, 10), "#9aa0aa", "chrome");
      B.add(cylY(0.2, 0.1, 0, 0.13, 0, 36), "#2a2630", "gloss");
      B.add(cylY(0.208, 0.022, 0, 0.075, 0, 36), "#cfd4de", "chrome");
      B.build(g);
      const glass = new THREE.MeshPhongMaterial({ color: "#ff2a1a", transparent: true, opacity: 0.78, emissive: new THREE.Color("#6a0806"), shininess: 120, specular: new THREE.Color(1, 1, 1), depthWrite: false });
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.18, 0.2, 40).translate(0, -0.035, 0), glass);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.175, 40, 14, 0, TAU, Math.PI / 2, Math.PI / 2).scale(1, 0.75, 1).translate(0, -0.135, 0), glass);
      for (const m of [dome, cap]) { m.layers.set(NOINK); m.renderOrder = 4; g.add(m); }
      const rotor = new THREE.Group(), Br = new Batch(0.5);
      Br.add(new THREE.CylinderGeometry(0.12, 0.12, 0.17, 24, 1, true, 0, Math.PI).translate(0, -0.05, 0), "#eef2f8", "chrome");
      Br.add(cylY(0.016, 0.2, 0, -0.04, 0, 8), "#9aa0aa", "chrome");
      Br.build(rotor);
      const bulb = new THREE.MeshBasicMaterial({ color: "#ffd0a0", toneMapped: false });
      const bm = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 10), bulb); bm.position.set(0, -0.05, 0.04); rotor.add(bm);
      g.add(rotor);
      this.s.push({ rotor, glass, bulb });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const H = hqAt(id, t);
    this.s.forEach((s, i) => {
      s.rotor.rotation.y = H.spin * (i ? -1 : 1) + i * 1.3;
      // (chili QA A #12) SATURATED red when lit: capped emissive, denser glass, a red-hot bulb (never white)
      s.glass.emissive.setRGB(0.42 + 0.62 * H.alarm, 0.03 + 0.01 * H.alarm, 0.02);
      s.glass.opacity = 0.97 + 0.03 * H.alarm;   // QA C21: an opaque, saturated dome next to the pour
      s.bulb.color.setRGB(0.45 + 1.3 * H.alarm, 0.3 + 0.08 * H.alarm, 0.22 - 0.1 * H.alarm);
    });
  }
}

// ===================================================================== THE BRAIN's TABLE
const pinkGinghamTex = () => { const t = ctex("hg_pinkcheck", 256, 256, (g) => {
  g.fillStyle = "#fff4f6"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(240,90,150,0.5)"; g.fillRect(0, 0, 128, 256); g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#e85a96"; g.fillRect(0, 0, 128, 128);
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const buildBrainTable = () => {
  const root = new THREE.Group(), C = W(BTABLE_L[0], 0, BTABLE_L[2]); root.position.set(...C);
  const TW = 1.1, TD = 0.56, Y = BTABLE_Y, DROP = 0.24;
  const B = new Batch(0.3);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(cylY(0.03, Y - 0.04, sx * (TW / 2 - 0.08), (Y - 0.04) / 2, sz * (TD / 2 - 0.08), 12, 0.022), "#8a5a32", "gloss");
  B.add(rbox(TW - 0.02, 0.04, TD - 0.02, 0.012).translate(0, Y - 0.025, 0), "#8a5a32", "gloss");
  B.build(root);
  // the cloth: top + four skirt panels (UVs in metres / 0.12 m checks)
  const ct = pinkGinghamTex(), CH = 0.12;
  const mk = (w: number, h: number) => { const g = new THREE.PlaneGeometry(w, h, 1, 1); const u = g.getAttribute("uv"); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / CH, u.getY(i) * h / CH); return g; };
  const add = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx: number, ry: number) => { const m = new THREE.Mesh(g, tmat(ct, "matte", 0.3, { side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.castShadow = true; m.receiveShadow = true; root.add(m); };
  add(mk(TW + 0.04, TD + 0.04), 0, Y + 0.002, 0, -Math.PI / 2, 0);
  add(mk(TW + 0.04, DROP), 0, Y - DROP / 2, TD / 2 + 0.02, 0, 0);
  add(mk(TD + 0.04, DROP), TW / 2 + 0.02, Y - DROP / 2, 0, 0, Math.PI / 2);
  add(mk(TD + 0.04, DROP), -TW / 2 - 0.02, Y - DROP / 2, 0, 0, -Math.PI / 2);
  // the big plate under the conveyor's end + a little heap of cubes + a sugar bowl
  const px = CONV_B[0] - BTABLE_L[0] + 0.02, pz = CONV_B[2] - BTABLE_L[2] + 0.1, Bp = new Batch(0.34);
  Bp.add(cylY(0.2, 0.018, px, Y + 0.012, pz, 48, 0.15), "#f6f4f8", "gloss");
  Bp.add(new THREE.TorusGeometry(0.17, 0.006, 6, 48).rotateX(Math.PI / 2).translate(px, Y + 0.022, pz), "#e85a96", "gloss");
  const cubes: [number, number, number, number][] = [[-0.06, 0, 0.02, 0.3], [0.05, 0, -0.03, 1.1], [0.0, 0, 0.07, 0.7], [-0.01, 1, 0.0, 0.2]];
  for (const [x, l, z, r] of cubes) Bp.add(rbox(0.07, 0.07, 0.07, 0.012, 2).rotateY(r).translate(px + x, Y + 0.056 + l * 0.065, pz + z), SUGAR_PAL.cube, "gloss");
  Bp.add(cylY(0.07, 0.09, px + 0.62, Y + 0.047, pz - 0.05, 32, 0.055), "#f6f4f8", "gloss");
  Bp.add(sph(0.068, px + 0.62, Y + 0.09, pz - 0.05, 1, 0.35, 1, 24), "#e85a96", "gloss");
  Bp.add(sph(0.018, px + 0.62, Y + 0.12, pz - 0.05, 1, 1, 1, 10), "#e2b04a", "brass");
  Bp.build(root);
  void boxG;
  return root;
};

// ===================================================================== THE "20 %" PIE SIGN
/** where the flying slice lands (pie-local): the brain's raised knife fist (cast brainState knifeUp [520, 300] at BRAIN_SC 1.25) */
const SLICE_TO: V3 = [0.59 + (-0.25 - PIE_L[0]), 2.0 - PIE_L[1], -1.5 - PIE_L[2]];
class PieSign {
  root = new THREE.Group();
  private slice: THREE.Mesh; private badge: THREE.Mesh;
  constructor() {
    const C = W(...PIE_L); this.root.position.set(...C);
    const B = new Batch(0.34);
    B.add(new THREE.CylinderGeometry(PIE_R + 0.06, PIE_R + 0.06, 0.04, 64).rotateX(Math.PI / 2).translate(0, 0, -0.03), "#5a3220", "gloss");
    B.add(new THREE.TorusGeometry(PIE_R + 0.03, 0.035, 12, 96).translate(0, 0, 0.0), "#e2b04a", "brass");
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + TAU / 16; B.add(sph(0.02, Math.cos(a) * (PIE_R + 0.03), Math.sin(a) * (PIE_R + 0.03), 0.03, 1, 1, 0.6, 10), "#fff2c0", "brass"); }
    B.build(this.root);
    const pie = new THREE.Mesh(new THREE.CircleGeometry(PIE_R, 96), tmat(pieTex(false), "matte", 0.45)); pie.position.z = 0.002; this.root.add(pie);
    // the slice: a wedge of the SAME canvas coordinates (canvas angle a -> world angle -a)
    const a0 = -PIE_MID - 0.1 * TAU, sg = new THREE.CircleGeometry(PIE_R, 32, a0, 0.2 * TAU);
    this.slice = new THREE.Mesh(sg, tmat(pieTex(true), "matte", 0.5, { alphaTest: 0.4 })); this.slice.position.z = 0.012; this.root.add(this.slice);
    const bw = 1.06, bh = bw * (BADGE_H / BADGE_W);
    this.badge = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh), tmat(badgeTex(), "matte", 0.55, { alphaTest: 0.4 }));
    this.badge.position.set(PIE_R * 0.5, PIE_R * 0.62, 0.06); this.root.add(this.badge);   // QA B10: inboard, fully in the brain framing
    this.root.traverse((o) => { o.frustumCulled = false; });
    this.slice.castShadow = false; this.badge.castShadow = false;
  }
  update(id: number, t: number) {
    const p = hqAt(id, t).pie, tau = t - 176 / FPS;
    // the slice slides out (toward the brain, down-right) + wobbles; the badge springs in (scale, never a pop)
    const out = 0.16 * p, wob = tau > 0 ? 0.12 * wig(tau, 20, 0.25) : 0, dir = -PIE_MID;
    // QA B9: the slice then FLIES down into the brain's raised knife hand (183-189) and is gone once the brain holds it (one
    // slice on screen at a time; cast_brain draws it in the fist from 187)
    const f = t * FPS, fly = Math.min(1, Math.max(0, (f - 183) / 6)), fe = fly * fly * (3 - 2 * fly);
    const ox = Math.cos(dir) * out, oy = Math.sin(dir) * out;
    this.slice.position.set(ox + (SLICE_TO[0] - ox) * fe, oy + (SLICE_TO[1] - oy) * fe + 0.25 * Math.sin(Math.PI * fe), 0.012 + 0.03 * p + SLICE_TO[2] * fe);
    this.slice.rotation.z = wob * (1 - fe) - 0.6 * fe; this.slice.scale.setScalar(1 - 0.35 * fe); this.slice.visible = f < 189;
    // (cam pass: the badge folds away during the 203-221 glide to the lever, so it never pokes into the lever framing's
    // top-left = watermark corner)
    // QA B10: no visible shrink: the badge stays at full size and leaves the frame with the camera (the lever framing keeps it
    // out); it folds away only once it is off-screen (from 216)
    const fo = 1 - Math.min(1, Math.max(0, (t * FPS - 216) / 4)), s = tau > 0 ? spr(tau - 0.05, 6, 18) * fo : 0;
    this.badge.visible = s > 0.002; this.badge.scale.setScalar(Math.max(0.001, s)); this.badge.rotation.z = -0.12 + 0.08 * (1 - Math.min(1, s));
  }
}

// ===================================================================== HQ PROPS
export class HqProps {
  root = new THREE.Group();
  private lever = new Lever(); private sirens = new Sirens(); private pie = new PieSign();
  constructor() {
    this.root.add(buildConsole(), this.lever.root, this.sirens.root, buildBrainTable(), this.pie.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    this.lever.update(id, t, f); this.sirens.update(id, t); this.pie.update(id, t);
  }
}
