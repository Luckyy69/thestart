// OWNER: agent b (interior). GUT TOWN machines (LOCAL to GUT: every builder's root is added to the GUT place group):
//   AlarmBell   THE STRESS ALARM BELL in the tower's belfry: a brass lathe bell on a wooden headstock (axle front-to-back), swinging
//               on bellSwing (+ = toward screen-right), the CLAPPER lagging the other way (it strikes the lip at the swing ends); THE
//               SIGN on the tower front: red enamel "STRESS / ALARM" (two lines: the words read at phone size), on standoff brackets
//               3 cm off the tower face.
//   SunLamp     THE SUN LAMP: a giant warm bulb (a translucent glass shell over a glowing coiled filament + stem) hanging base-up in a
//               silver reflector shade from a curly shepherd's-crook pole beyond the rooftops; dies on gutAt.lamp (446-458) to a dead
//               grey glass with an orange filament AFTERGLOW that fades out by ~478 (never a one-frame pop). Its thick cable runs
//               from the pole over a little telegraph pole to the switch post.
//   LightSwitch THE LIGHT SWITCH: a tall utility post (cross-arm + insulators: the cable to the lamp), a chunky cream switch box
//               on it at SWITCH_Y (a SUN icon at the top of the slot, a MOON at the bottom: no words), a red lever handle swinging
//               DOWN in the slot on switchDown (the stomach's hand: switchGrip).
//   Manhole     THE MANHOLE: a round cast-iron grate (rim ring 2.2 cm, top 1.6 cm above the cobbles), its slots glow CYAN on gutAt.grate.
import * as THREE from "three";
import {
  FPS, V3, BELLTOWER_L, BELLTOWER_W, BELL_Y, BELLSIGN_L, SUNLAMP_L, SUNLAMP_R, SWITCH_L, SWITCH_Y, GRATE_L, GRATE_R, gutAt, bellSwing, clamp01, smooth,
} from "./story";
import { Batch, tmat, cylY, cylZ, cylX, sph, boxG, glassMat } from "./body_mat";
import { rbox, TAU, wig } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { alarmSignTex, ALARMSIGN, switchFaceTex, SWITCHFACE, grateTex, grateGlowTex, hazardTex } from "./body_art";
import { plane } from "./body_hq";

const GLOW = 0.14;   // gut town follows the look (it must go dark at the turn): a low self-glow only
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

// ===================================================================== THE STRESS ALARM BELL + SIGN
/** the bell's pivot (the headstock axle) sits BELL_PIV above BELL_Y; the bell's mouth is ~0.56 below the pivot */
const BELL_PIV = 0.3;
export class AlarmBell {
  root = new THREE.Group();
  private swing = new THREE.Group(); private clapper = new THREE.Group();
  constructor() {
    const [tx, , tz] = BELLTOWER_L, py = BELL_Y + BELL_PIV;
    this.swing.position.set(tx, py, tz); this.swing.scale.setScalar(0.92); this.root.add(this.swing);
    const B = new Batch(GLOW + 0.1);
    // the bell (a lathe profile: crown, shoulder, waist, a flared sound bow + lip), the inside darker
    const prof: [number, number][] = [[0.0, -0.06], [0.1, -0.065], [0.16, -0.09], [0.19, -0.14], [0.2, -0.24], [0.215, -0.36], [0.25, -0.45], [0.3, -0.52], [0.315, -0.555], [0.3, -0.57]];
    B.add(lathe(prof.slice().reverse(), 44), "#e6b04a", "brass");
    B.add(lathe(prof.map(([r, y]) => [Math.max(0.001, r - 0.025), y - 0.012] as [number, number]), 44), "#6a4a1a", "brass");
    B.add(new THREE.TorusGeometry(0.218, 0.012, 8, 44).rotateX(Math.PI / 2).translate(0, -0.33, 0), "#ffd27a", "brass");
    B.add(new THREE.TorusGeometry(0.29, 0.014, 8, 44).rotateX(Math.PI / 2).translate(0, -0.5, 0), "#ffd27a", "brass");
    // the crown loop + the wooden headstock (along z) with chrome axle stubs into the belfry's bearings
    B.add(new THREE.TorusGeometry(0.05, 0.018, 8, 20).translate(0, -0.03, 0), "#c8902a", "brass");
    B.add(rbox(0.16, 0.1, BELLTOWER_W - 0.16, 0.02).translate(0, 0.02, 0), "#7a4a2a", "paint");
    B.add(cylZ(0.03, BELLTOWER_W - 0.04, 0, 0.02, 0, 14), "#cfd4de", "chrome");
    B.build(this.swing);
    // the clapper (pivot just inside the crown): a rod + a ball that pokes out under the lip
    this.clapper.position.set(0, -0.08, 0); this.swing.add(this.clapper);
    const Bc = new Batch(GLOW + 0.1);
    Bc.add(cylY(0.014, 0.44, 0, -0.22, 0, 10), "#5a4a3a", "chrome");
    Bc.add(sph(0.05, 0, -0.5, 0, 1, 1.1, 1, 16), "#4a3a2a", "chrome");
    Bc.build(this.clapper);
    // ---- THE SIGN: a dark frame board on 4 standoffs (3 cm off the tower face), the enamel face 4 mm in front of the board ----
    const face = BELLTOWER_L[2] + BELLTOWER_W / 2, sx = BELLSIGN_L[0], sy = BELLSIGN_L[1];
    const Bs = new Batch(GLOW + 0.1);
    Bs.add(rbox(ALARMSIGN.w + 0.05, ALARMSIGN.h + 0.05, 0.03, 0.02).translate(sx, sy, face + 0.03 + 0.015), "#3a2630", "paint");
    for (const ax of [-1, 1]) for (const ay of [-1, 1]) Bs.add(cylZ(0.022, 0.045, sx + ax * (ALARMSIGN.w / 2 - 0.16), sy + ay * (ALARMSIGN.h / 2 - 0.12), face + 0.012, 10), "#9aa0ac", "chrome");
    Bs.build(this.root);
    const sg = plane(ALARMSIGN.w, ALARMSIGN.h, alarmSignTex(), 0.38, "gloss", 0.5);
    sg.position.set(sx, sy, face + 0.064); sg.castShadow = true; this.root.add(sg);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const a = bellSwing(id, t), f = t * FPS;
    // the clapper lags: it hangs nearly plumb (so it swings the OTHER way relative to the bell) and thumps the lip at the ends
    const amp = gutAt(id, t).bell, ring = id === 2 && f >= 55 ? wig((f - 55) / FPS, 40, 0.18) * 0.02 * amp : 0;
    this.swing.rotation.z = a + ring;
    this.clapper.rotation.z = THREE.MathUtils.clamp(-a * 1.25, -0.42, 0.42);
  }
}
/** the sign's face centre (local to GUT) */
export const ALARMSIGN_FACE: V3 = [BELLSIGN_L[0], BELLSIGN_L[1], BELLTOWER_L[2] + BELLTOWER_W / 2 + 0.064];

// ===================================================================== THE SUN LAMP + its cable
/** the cable's attachment points (local): the lamp pole, a telegraph pole between, the switch post's cross-arm */
const LAMP_POLE: V3 = [SUNLAMP_L[0] + 1.2, 0, SUNLAMP_L[2] - 1.0];
const MID_POLE: V3 = [3.3, 0, -5.4];
export const SWITCH_POST_H = 2.0; // QA-A A#2: the post top stays BELOW the STOMACH banner in C6square / C8turn (it cut the "H")
const BOX = { w: 0.52, h: 0.72, d: 0.16, back: SWITCH_L[2] + 0.06 };
const BOX_FRONT = BOX.back + BOX.d;
const sag = (a: THREE.Vector3, b: THREE.Vector3, s: number, n = 24) => new THREE.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, k) => { const u = k / n; return a.clone().lerp(b, u).add(v(0, -4 * s * u * (1 - u), 0)); }));
export class SunLamp {
  root = new THREE.Group();
  private shell: THREE.MeshPhongMaterial; private fil: THREE.MeshBasicMaterial; private inner: THREE.MeshBasicMaterial; private shadeIn: THREE.MeshPhongMaterial;
  constructor() {
    const R = this.root, [lx, ly, lz] = SUNLAMP_L, r = SUNLAMP_R;
    const head = new THREE.Group(); head.position.set(lx, ly, lz); R.add(head);
    // the head leans toward the square a little (the reflector "aims" the sun at the town)
    head.rotation.set(-0.12, 0, -0.1);
    const B = new Batch(GLOW + 0.12);
    // the screw base (ribbed brass) + the reflector shade (silver outside; its warm inside is a separate lit material)
    B.add(cylY(r * 0.36, r * 0.5, 0, r * 0.98, 0, 28), "#d8a84a", "brass");
    for (let k = 0; k < 4; k++) B.add(new THREE.TorusGeometry(r * 0.37, r * 0.028, 8, 28).rotateX(Math.PI / 2).translate(0, r * (0.8 + k * 0.1), 0), "#f0c868", "brass");
    const shadeProf: [number, number][] = [];
    for (let k = 0; k <= 16; k++) { const a = (k / 16) * (Math.PI / 2) * 0.92; shadeProf.push([r * 1.42 * Math.sin(Math.PI / 2 - a) + 0.001, r * 0.86 + r * 1.2 * Math.sin(a)]); }
    B.add(lathe(shadeProf, 48), "#d8dce6", "chrome");
    B.add(new THREE.TorusGeometry(r * 1.42, r * 0.05, 10, 48).rotateX(Math.PI / 2).translate(0, r * 0.86, 0), "#eef0f6", "chrome");
    B.add(sph(r * 0.16, 0, r * 2.08, 0, 1, 0.8, 1, 16), "#3a3240", "gloss");
    B.build(head);
    this.shadeIn = twoTone(new THREE.MeshPhongMaterial({ color: "#fff2d8", side: THREE.BackSide, emissive: new THREE.Color("#ffc870"), emissiveIntensity: 0.9, shininess: 60 }));
    const si = new THREE.Mesh(lathe(shadeProf.map(([a, b]) => [a * 0.985, b - 0.01] as [number, number]), 48), this.shadeIn); si.frustumCulled = false; head.add(si);
    // the bulb: an inner glow core (the hot gas), a coiled filament on a glass stem, a translucent glass shell over all
    this.inner = new THREE.MeshBasicMaterial({ color: "#ffd890", transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, fog: false });
    const core = new THREE.Mesh(new THREE.SphereGeometry(r * 0.9, 32, 20), this.inner); core.layers.set(NOINK); core.renderOrder = 2; head.add(core);
    this.fil = new THREE.MeshBasicMaterial({ color: "#fff0b0", toneMapped: false, fog: false });
    const coil = new THREE.CatmullRomCurve3(Array.from({ length: 121 }, (_, k) => { const u = k / 120; return v(-r * 0.32 + u * r * 0.64, -r * 0.08 + 0.06 * r * Math.sin(u * Math.PI) + r * 0.07 * Math.cos(u * TAU * 7), r * 0.07 * Math.sin(u * TAU * 7)); }));
    head.add(new THREE.Mesh(new THREE.TubeGeometry(coil, 200, r * 0.018, 6), this.fil));
    const Bw = new Batch(0.3);
    for (const s of [-1, 1]) Bw.add(new THREE.TubeGeometry(new THREE.LineCurve3(v(s * r * 0.32, -r * 0.08, 0), v(s * r * 0.08, r * 0.7, 0)), 4, r * 0.012, 6), "#8a8a96", "chrome");
    Bw.build(head);
    this.shell = new THREE.MeshPhongMaterial({ color: "#fff4d8", transparent: true, opacity: 0.42, emissive: new THREE.Color("#ffb860"), emissiveIntensity: 0.5, shininess: 120, specular: new THREE.Color(1, 1, 1), depthWrite: false });
    const sh = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), this.shell); sh.renderOrder = 4; sh.frustumCulled = false; head.add(sh);
    // a fixed glass highlight (a soft white crescent): the bulb always reads as GLASS
    const hl = new THREE.Mesh(new THREE.SphereGeometry(r * 1.004, 32, 16, Math.PI * 0.55, Math.PI * 0.35, Math.PI * 0.18, Math.PI * 0.3), glassMat("#ffffff", 0.35, 0.2, "bulbhl")); hl.layers.set(NOINK); hl.renderOrder = 5; head.add(hl);
    // ---- the curly shepherd's-crook pole: from the ground beyond, up, over, down onto the shade's top cap ----
    const tipLocal = v(0, r * 2.2, 0).applyEuler(head.rotation).add(v(lx, ly, lz));
    const [px, , pz] = LAMP_POLE;
    const T = tipLocal, Lp = (u: number, y: number) => v(px + (T.x - px) * u, y, pz + (T.z - pz) * u);
    const crook = new THREE.CatmullRomCurve3([v(px, 0.0, pz), v(px, 2.0, pz), v(px, 3.7, pz), v(px, 4.35, pz), Lp(0.3, 4.85), Lp(0.7, 4.9), Lp(0.97, 4.6), v(T.x, T.y + 0.02, T.z)]);
    const Bp = new Batch(GLOW + 0.1);
    Bp.add(new THREE.TubeGeometry(crook, 120, 0.09, 12), "#4a3a5a", "gloss");
    Bp.add(cylY(0.2, 0.3, px, 0.15, pz, 20, 0.14), "#3a2e48", "gloss");
    Bp.add(cylY(0.26, 0.08, px, 0.04, pz, 20), "#2e2438", "gloss");
    for (const y of [1.2, 2.6]) Bp.add(new THREE.TorusGeometry(0.105, 0.025, 8, 20).rotateX(Math.PI / 2).translate(px, y, pz), "#e2b04a", "brass");
    // a decorative curl under the crook
    const curl = new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, k) => { const u = k / 29, a = u * TAU * 1.1; return v(px - 0.1 - 0.28 * u - 0.12 * Math.sin(a) * (1 - u), 4.2 - 0.12 * Math.cos(a) * (1 - u) - 0.2 * u, pz + 0.08 + 0.1 * u); }));
    Bp.add(new THREE.TubeGeometry(curl, 40, 0.03, 8), "#4a3a5a", "gloss");
    // ---- the cable: lamp pole -> the telegraph pole -> the switch post's cross-arm ----
    const [mx, , mz] = MID_POLE, MH = 3.15;
    Bp.add(cylY(0.07, MH, mx, MH / 2, mz, 12, 0.06), "#6a4a3a", "paint");
    Bp.add(boxG(0.7, 0.07, 0.07, mx, MH - 0.18, mz).rotateY(0), "#6a4a3a", "paint");
    Bp.add(cylY(0.035, 0.1, mx - 0.25, MH - 0.1, mz, 10), "#9ad0e8", "gloss");
    const a0 = v(px - 0.1, 3.5, pz + 0.05), a1 = v(mx - 0.25, MH - 0.05, mz), a2 = v(SWITCH_L[0] + 0.3, SWITCH_POST_H - 0.12, SWITCH_L[2]);
    Bp.add(new THREE.TubeGeometry(sag(a0, a1, 0.22), 60, 0.028, 8), "#2a2430", "rubber");
    Bp.add(new THREE.TubeGeometry(sag(a1, a2, 0.25), 60, 0.028, 8), "#2a2430", "rubber");
    Bp.add(sph(0.05, a0.x, a0.y, a0.z, 1, 1, 1, 10), "#9ad0e8", "gloss");
    Bp.build(R);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const G = gutAt(id, t), f = t * FPS, L = G.lamp;
    // afterglow: the filament stays orange a little past the glass (446 -> ~478), then dark
    const after = id === 8 ? clamp01(1 - (f - 446) / 32) : 1, fil = Math.max(L, 0.75 * smooth(after));
    const warm = new THREE.Color("#fff0b0"), ember = new THREE.Color("#ff6a1a"), dead = new THREE.Color("#3a3438");
    this.fil.color.copy(dead).lerp(ember, smooth(fil * 1.4)).lerp(warm, smooth((L - 0.15) / 0.85)).multiplyScalar(L > 0.5 ? 1.1 : 1);
    this.inner.color.set("#ffe09a").multiplyScalar(1.1 * L); this.inner.opacity = 0.82 * L; this.inner.visible = L > 0.003;
    this.shell.color.set("#a8b2c4").lerp(new THREE.Color("#fff4d8"), L); this.shell.emissive.set("#ffb860"); this.shell.emissiveIntensity = 0.75 * L;
    this.shell.opacity = 0.62 - 0.1 * L;
    this.shadeIn.emissiveIntensity = 0.9 * L;
  }
}

// ===================================================================== THE LIGHT SWITCH
/** the handle: pivot (local) at the face centre, arm length, the up / down angles (from +y toward +z) */
export const SW_PIV: V3 = [SWITCH_L[0], SWITCH_Y, BOX_FRONT + 0.02];
export const SW_ARM = 0.27, SW_UP = 0.55, SW_DN = Math.PI - 0.55;
/** the switch's throw 0 (up: ON) .. 1 (down: OFF) at (id, t): follows the stomach's pull, then LATCHES down (the lamp stays off) */
export const switchDown = (id: number, t: number) => { if (id !== 8) return 0; const f = t * FPS, p = gutAt(id, t).pull; return f < 446 ? p : 1; };
/** the handle grip (local to GUT) at (id, t) */
export const switchGripL = (id: number, t: number): V3 => {
  const a = SW_UP + (SW_DN - SW_UP) * switchDown(id, t);
  return [SW_PIV[0], SW_PIV[1] + SW_ARM * Math.cos(a), SW_PIV[2] + SW_ARM * Math.sin(a)];
};
export class LightSwitch {
  root = new THREE.Group();
  private arm = new THREE.Group();
  private faceMat: THREE.MeshPhongMaterial | null = null;
  constructor() {
    const R = this.root, [x, , z] = SWITCH_L, B = new Batch(GLOW + 0.12);
    // the post (round steel, a hazard-striped foot sleeve), a cross-arm with two insulators at the top
    B.add(cylY(0.06, SWITCH_POST_H, x, SWITCH_POST_H / 2, z, 16), "#5a5a6a", "gloss");
    B.add(cylY(0.13, 0.06, x, 0.03, z, 20), "#3a3440", "gloss");
    B.add(boxG(0.8, 0.07, 0.07, x + 0.05, SWITCH_POST_H - 0.18, z), "#5a5a6a", "gloss");
    for (const s of [-0.25, 0.3]) { B.add(cylY(0.035, 0.1, x + s, SWITCH_POST_H - 0.1, z, 10), "#9ad0e8", "gloss"); B.add(sph(0.045, x + s, SWITCH_POST_H - 0.04, z, 1, 0.6, 1, 10), "#9ad0e8", "gloss"); }
    B.add(sph(0.08, x, SWITCH_POST_H + 0.02, z, 1, 0.8, 1, 14), "#e2b04a", "brass");
    // the conduit from the box top up the post to the cross-arm (the cable to the lamp)
    B.add(cylY(0.025, SWITCH_POST_H - 0.2 - (SWITCH_Y + BOX.h / 2), x + 0.13, (SWITCH_POST_H - 0.2 + SWITCH_Y + BOX.h / 2) / 2, z + 0.03, 10), "#2a2430", "rubber");
    // the box: a chunky cream housing with a darker bezel, clamps round the post
    const bz = BOX.back + BOX.d / 2;
    B.add(rbox(BOX.w, BOX.h, BOX.d, 0.05).translate(x, SWITCH_Y, bz), "#e8dcc4", "gloss");
    B.add(rbox(BOX.w + 0.04, 0.05, BOX.d + 0.02, 0.02).translate(x, SWITCH_Y + BOX.h / 2 + 0.01, bz), "#c8442a", "gloss");
    for (const y of [SWITCH_Y - 0.22, SWITCH_Y + 0.22]) B.add(new THREE.TorusGeometry(0.075, 0.018, 8, 20).rotateX(Math.PI / 2).translate(x, y, z), "#9aa0ac", "chrome");
    // the pivot hub on the face
    B.add(cylZ(0.06, 0.04, SW_PIV[0], SW_PIV[1], BOX_FRONT + 0.02, 22), "#3a3440", "gloss");
    B.build(R);
    const hzm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 20, 1, true), tmat(hazardTex(), "paint", GLOW + 0.1)); hzm.position.set(x, 0.31, z); R.add(hzm);
    const face = plane(SWITCHFACE.w, SWITCHFACE.h, switchFaceTex(), 0.36, "gloss", 0.5); face.position.set(x, SWITCH_Y, BOX_FRONT + 0.004); R.add(face); this.faceMat = face.material as THREE.MeshPhongMaterial;
    // THE HANDLE (pivots about x at SW_PIV): a red steel arm + a big red ball grip
    this.arm.position.set(...SW_PIV); R.add(this.arm);
    const Ba = new Batch(GLOW + 0.2);
    Ba.add(cylX(0.035, 0.1, 0, 0, 0, 16), "#cfd4de", "chrome");
    Ba.add(cylY(0.024, SW_ARM - 0.04, 0, (SW_ARM - 0.04) / 2, 0, 12), "#d82a2a", "gloss");
    Ba.add(sph(0.06, 0, SW_ARM, 0, 1, 1, 1, 20), "#ef2a2a", "gloss");
    Ba.add(sph(0.018, -0.02, SW_ARM + 0.025, 0.04, 1, 0.7, 0.5, 8), "#ffd0d0", "gloss");
    Ba.build(this.arm);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const k = switchDown(id, t), f = t * FPS;
    // the throw + a little "clack" bounce as it hits the bottom stop (446)
    const bounce = id === 8 && f >= 446 ? 0.06 * wig((f - 446) / FPS, 30, 0.08) : 0;
    this.arm.rotation.x = SW_UP + (SW_DN - SW_UP) * k - bounce;
    // QA-A C#21: the face's self-glow dims with the sun lamp
    if (this.faceMat) this.faceMat.emissive.setScalar(0.36 * (0.25 + 0.75 * gutAt(id, t).lamp));
  }
}

// ===================================================================== THE MANHOLE
export const GRATE_TOP = 0.016;
export class Manhole {
  root = new THREE.Group();
  private top: THREE.MeshPhongMaterial;
  constructor() {
    const [x, , z] = GRATE_L, r = GRATE_R, B = new Batch(GLOW + 0.08);
    B.add(new THREE.CylinderGeometry(r + 0.03, r + 0.04, 0.05, 48, 1, true).translate(x, 0.022 - 0.025, z), "#2e2a34", "gloss");
    B.add(new THREE.RingGeometry(r - 0.004, r + 0.03, 48).rotateX(-Math.PI / 2).translate(x, 0.022, z), "#3e3844", "gloss");
    B.build(this.root);
    this.top = twoTone(new THREE.MeshPhongMaterial({ map: grateTex(), emissive: new THREE.Color("#3ae0ff"), emissiveMap: grateGlowTex(), emissiveIntensity: 0, shininess: 40, specular: new THREE.Color(0.3, 0.3, 0.35), transparent: false, alphaTest: 0.5 }));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 64).rotateX(-Math.PI / 2), this.top); disc.position.set(x, GRATE_TOP, z); disc.receiveShadow = true; this.root.add(disc);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) { this.top.emissiveIntensity = 1.15 * gutAt(id, t).grate; }
}
void cylX; void sph;
