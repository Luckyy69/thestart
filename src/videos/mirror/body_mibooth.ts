// OWNER: agent b (interior / props). THE BOOTH's gag machines (body.ts holds the contracts + the Body class). All local to BOOTH.
//   VisionSwitch  a chunky navy + brass console pedestal, the cream "ON | OFF" plate (big ink caps), a green lamp over ON + a red lamp over
//                 OFF (lit with the state, soft glow sprites), a brass pivot boss, the steel toggle lever swinging IN THE SCREEN PLANE with a
//                 red rubber grip (its centre = body switchAt.grip)
//   EyeWindow     the round live picture (his reflection, pupils at boothAt.view) inside sets' tunnel + THE IRIS SHUTTER: 8 curved
//                 steel blades (a procedural shader: spiral blade seams, an inked octagonal aperture, overlap shadows, a brass sheen),
//                 and THE PROJECTED NEXT FRAME painted onto the closed blades from 652 (warm, the seams showing through, a 4-frame flicker)
//   Projector     a chunky old film projector on a tripod stand (feet on the floor): grey-blue body + brass trim, the lamp house with vent
//                 slits (glowing orange once lit), a brass lens barrel (the lens glows), two spoked reels with film coils (spin with
//                 projAt.reel), the film path, and the big ON lever (steel, red grip) on a bracket off the column
//   Lightbox      the wooden editing desk (drawers, brass knobs) + the tilted milky-glass top (it glows), THE FILM STRIP as real cells
//                 (amber celluloid, sprockets): [eyes-left][THE GAP][eyes-right] + leaders drooping off both ends; the GAP cell pulses a
//                 cold edge, jiggles on the tap, gets two bright cut lines on the snip, lifts + flutters into the bin; a COPY peels off the
//                 next frame and slides into the hole; two clear splice tapes press down over the joins. The tin bin is already stuffed
//                 with old black frames (he does this all day).
//   Clock         the brass-rimmed wall clock (no numerals, hands at a smiling ten-past-ten) + THE SECOND HAND as a live ribbon: it ticks,
//                 and in THE STALL it strains forward at the hub while the tip lags (a taffy S-curve), stretches, necks thin + trembles.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { Batch, cylY, cylZ, cylX, sph, torusZ, boxG, rod3, tmat, glowSprite, flatMat, srgb } from "./body_mat";
import { rbox } from "./body_kit";
import { viewTex, cellTex, plateTex, PLATE_U, clockTex, tapeTex, milkTex, clampT } from "./body_miart";
import {
  MI_PAL, V3, SWITCH_L, SWITCH_FACE, SWITCH_PIVOT_Y, SWITCH_LEN, EYE_L, EYE_R, BOOTH_BACK_Z, PROJ_L, PROJ_LEVER_L, LIGHTBOX_L, LIGHTBOX_TILT,
  FILM_FW, FILM_FH, BIN_L, CLOCK_L, CLOCK_R, smooth,
} from "./story";

const TAU = Math.PI * 2;
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
const STEEL = "#8e9ab0", STEEL_DK = "#5a6478";

// ============================================================ THE VISION SWITCH
/** the plate sits screen-RIGHT of the pivot (PLATE_X, local) so the operator (screen-left) never hides ON */
export const PLATE_W = 0.74, PLATE_H = 0.296, PLATE_Y = 0.19, PLATE_X = 0.17, PED_X = 0.13, PED_W = 0.98;
export class VisionSwitch {
  root = new THREE.Group(); lever = new THREE.Group();
  private lampOn: THREE.Mesh; private lampOff: THREE.Mesh; private glowOn: THREE.Sprite; private glowOff: THREE.Sprite;
  constructor() {
    const g = this.root; g.position.set(SWITCH_L[0], 0, SWITCH_L[2]);
    const F = SWITCH_FACE, B = new Batch(0.22);
    B.add(at(rbox(PED_W + 0.06, 0.06, 0.46, 0.02), PED_X, 0.03, 0), MI_PAL.brassDk, "brass");             // plinth
    B.add(at(rbox(PED_W, 0.47, 2 * F, 0.04), PED_X, 0.29, 0), MI_PAL.console);                            // the body
    B.add(at(rbox(PED_W + 0.04, 0.05, 2 * F + 0.04, 0.02), PED_X, 0.535, 0), MI_PAL.brass, "brass");     // top lip
    B.add(at(rbox(PED_W - 0.12, 0.012, 2 * F - 0.04, 0.005), PED_X, 0.565, 0), MI_PAL.consoleHi);       // inlaid top
    B.add(boxG(PLATE_W + 0.04, PLATE_H + 0.04, 0.02, PLATE_X, PLATE_Y, F), MI_PAL.brass, "brass");      // plate bezel
    // the pivot boss + rivets
    B.add(cylZ(0.068, 0.04, 0, SWITCH_PIVOT_Y, F + 0.02, 28), MI_PAL.brass, "brass");
    B.add(cylZ(0.045, 0.05, 0, SWITCH_PIVOT_Y, F + 0.03, 24), STEEL_DK, "chrome");
    for (const [x, y] of [[PED_X - PED_W / 2 + 0.035, 0.09], [PED_X + PED_W / 2 - 0.035, 0.09], [PED_X - PED_W / 2 + 0.035, 0.48], [PED_X + PED_W / 2 - 0.035, 0.48]]) B.add(sph(0.013, x, y, F + 0.003, 1, 1, 0.6, 10), MI_PAL.brass, "brass");
    // the lamp sockets (above the words)
    const lx = (u: number) => PLATE_X - PLATE_W / 2 + PLATE_W * u;
    const xOn = Math.min(lx(PLATE_U.on), -0.13), xOff = lx(PLATE_U.off) + 0.03, ly = 0.44;
    for (const x of [xOn, xOff]) { B.add(cylZ(0.05, 0.03, x, ly, F + 0.015, 24), MI_PAL.brass, "brass"); B.add(torusZ(0.04, 0.008, x, ly, F + 0.032, 24, 8), MI_PAL.brassDk, "brass"); }
    B.build(g);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(PLATE_W, PLATE_H), tmat(plateTex(), "paint", 0.32));
    plate.position.set(PLATE_X, PLATE_Y, F + 0.012); g.add(plate);
    const mk = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.034, 20, 12, 0, TAU, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#333" })); m.rotation.x = Math.PI / 2; return m; };
    this.lampOn = mk(); this.lampOn.position.set(xOn, ly, F + 0.03); this.lampOff = mk(); this.lampOff.position.set(xOff, ly, F + 0.03); g.add(this.lampOn, this.lampOff);
    this.glowOn = glowSprite("mi_glow_g", "rgba(200,255,200,1)", "rgba(60,240,100,0.5)"); this.glowOn.position.set(xOn, ly, F + 0.07); this.glowOn.scale.setScalar(0.2);
    this.glowOff = glowSprite("mi_glow_r", "rgba(255,220,200,1)", "rgba(255,50,40,0.55)"); this.glowOff.position.set(xOff, ly, F + 0.07); this.glowOff.scale.setScalar(0.2);
    g.add(this.glowOn, this.glowOff);
    // the lever (pivot at the origin of this.lever; up = +y; rotation.z = -a)
    const L = new Batch(0.2);
    L.add(cylY(0.019, SWITCH_LEN - 0.05, 0, (SWITCH_LEN - 0.05) / 2, 0, 14), STEEL, "chrome");
    L.add(cylY(0.03, 0.04, 0, 0.03, 0, 16), STEEL_DK, "chrome");
    L.add(cylY(0.034, 0.075, 0, SWITCH_LEN - 0.055, 0, 18, 0.03), MI_PAL.grip, "rubber");        // the rubber sleeve
    L.add(sph(0.05, 0, SWITCH_LEN, 0, 1, 0.92, 1, 20), MI_PAL.grip, "gloss");                     // THE GRIP (its centre = switchGrip)
    L.build(this.lever);
    this.lever.position.set(0, SWITCH_PIVOT_Y, F + 0.06); g.add(this.lever);
    g.traverse((m) => { m.frustumCulled = false; });
  }
  update(a: number, k: number, dim: number) {
    this.lever.rotation.z = -a;
    const on = 1 - smooth((k - 0.35) / 0.3), off = smooth((k - 0.35) / 0.3);
    (this.lampOn.material as THREE.MeshBasicMaterial).color.set("#1e4a2a").lerp(new THREE.Color("#7dff9a"), on);
    (this.lampOff.material as THREE.MeshBasicMaterial).color.set("#4a1a1a").lerp(new THREE.Color("#ff5a4a"), off);
    (this.glowOn.material as THREE.SpriteMaterial).opacity = 0.75 * on * dim; (this.glowOff.material as THREE.SpriteMaterial).opacity = 0.85 * off * dim;
    this.glowOn.visible = on > 0.01; this.glowOff.visible = off > 0.01;
  }
}

// ============================================================ THE EYE-WINDOW + THE IRIS SHUTTER
const FRAG_IRIS = /* glsl */ `
uniform float uShut; uniform float uR; uniform sampler2D uPic; uniform float uPicK; uniform vec3 uLight; uniform vec3 uWarm; uniform sampler2D uView; uniform float uViewR;
uniform vec3 uDk; uniform vec3 uHi; uniform vec3 uBrass; uniform vec3 uInk;
void main() {
  vec2 p = vP.xy / uR; float r = length(p); if (r > 1.02) discard;
  float th = atan(p.y, p.x), seg = 6.2831853 / 8.0, rot = 0.25 + uShut * 0.95;
  // the octagonal aperture (inradius rho)
  float rho = 1.03 * (1.0 - uShut);
  float a8 = mod(th - rot, seg) - seg * 0.5, dEdge = r * cos(a8) - rho;
  float px = fwidth(r) * 1.5;
  float cover = smoothstep(-px, px, dEdge);
  // (QA A5 / B1) the LIVE VIEW is drawn by this same shader INSIDE the aperture (no separate picture layer that could composite over the
  // blades: the face can never float over the shut iris); outside the picture's circle the tunnel stays dark
  vec2 pv = vP.xy / uViewR; float rv = length(pv);
  vec3 view = texture2D(uView, pv * 0.5 + 0.5).rgb; view = view * view * 0.9;
  view *= 1.0 - smoothstep(0.97, 1.0, rv);
  // the blades: spiral seams
  float sw = th - rot + 1.9 * r;
  float bi = floor(sw / seg), bf = fract(sw / seg);
  float seam = 1.0 - smoothstep(0.0, px / max(r, 0.08) / seg * 9.0, min(bf, 1.0 - bf) * r * 6.0);
  float shade = 0.55 + 0.45 * bf;                       // lighter toward the leading edge
  shade *= 0.85 + 0.15 * mod(bi, 2.0);
  vec3 c = mix(uDk, uHi, shade * 0.6);
  c = mix(c, uBrass, smoothstep(0.75, 1.0, bf) * 0.35);  // a brass sheen on each edge
  c *= 1.0 - 0.35 * smoothstep(0.25, 0.0, bf);           // the overlap shadow under the next blade
  c = mix(c, uInk, seam * 0.85);
  c = mix(c, uInk, (1.0 - smoothstep(0.0, 0.018, dEdge)) * 0.9);   // the aperture's inked edge
  c *= uLight;
  // THE PROJECTED NEXT FRAME (warm, the seams showing through)
  vec3 pic = texture2D(uPic, p * 0.5 + 0.5).rgb;
  pic = pic * pic;                                        // sRGB-ish -> linear-ish
  vec3 proj = pic * uWarm * 1.3 * (0.9 + 0.1 * shade) * (1.0 - 0.22 * seam);
  vec3 lc = mix(s2l(c), proj, uPicK);
  gl_FragColor = vec4(mix(view, lc, cover), 1.0);
  #include <colorspace_fragment>
}`;
export class EyeWindow {
  root = new THREE.Group();
  private pic: THREE.Mesh; private U: Record<string, THREE.IUniform>; private views: Record<string, THREE.Texture>;
  constructor() {
    const g = this.root; g.position.set(EYE_L[0], EYE_L[1], BOOTH_BACK_Z);
    this.views = { "-1": viewTex(-1), "1": viewTex(1) };
    // (sets build the bezel, the dark tunnel (EYE_R + 0.01, 0.3 deep) + its backstop; the picture + the iris sit inside the tunnel)
    this.pic = new THREE.Mesh(new THREE.CircleGeometry(EYE_R, 72), new THREE.MeshBasicMaterial({ map: this.views["-1"], color: new THREE.Color(0.95, 0.95, 0.95) }));
    this.pic.position.z = -0.1; g.add(this.pic);
    this.U = {
      uShut: { value: 0 }, uR: { value: EYE_R + 0.004 }, uPic: { value: this.views["1"] }, uPicK: { value: 0 }, uLight: { value: new THREE.Vector3(1, 1, 1) },
      uWarm: { value: new THREE.Vector3(1.0, 0.82, 0.58) }, uView: { value: this.views["-1"] }, uViewR: { value: EYE_R }, uDk: { value: srgb("#2e2a36") }, uHi: { value: srgb("#9a96a8") }, uBrass: { value: srgb("#e8b850") }, uInk: { value: srgb(MI_PAL.ink) },
    };
    const iris = new THREE.Mesh(new THREE.CircleGeometry(EYE_R + 0.004, 96), flatMat(FRAG_IRIS, this.U, { transparent: true, depthWrite: true }));
    iris.position.z = -0.055; iris.layers.set(NOINK); g.add(iris);
    g.traverse((m) => { m.frustumCulled = false; });
  }
  /** shut 0..1, view -1/+1, picture 0..1 (the projected next frame), warm 0..1 (the room flood), f (the flicker) */
  update(shut: number, view: number, picture: number, warm: number, f: number) {
    (this.pic.material as THREE.MeshBasicMaterial).map = this.views[view > 0 ? "1" : "-1"];
    this.pic.visible = false;   // (QA A5 / B1) the live view is drawn inside the iris shader's aperture
    this.U.uView.value = this.views[view > 0 ? "1" : "-1"];
    this.U.uShut.value = shut;
    const fl = 0.9 + 0.1 * Math.abs(Math.sin(Math.floor(f / 4) * 12.9898) * 43758.5453 % 1);
    this.U.uPicK.value = Math.min(1, picture) * fl;
    this.U.uPic.value = this.views[view > 0 ? "-1" : "1"];
    const c = new THREE.Vector3(0.82, 0.86, 1.0).lerp(new THREE.Vector3(1.12, 0.96, 0.8), warm);
    this.U.uLight.value.copy(c);
  }
}

// ============================================================ THE PROJECTOR
/** the projector's yaw (its local +x = the lens axis, aimed at the eye-window) */
export const PROJ_YAW = Math.atan2(-(EYE_L[2] - PROJ_L[2]), EYE_L[0] - PROJ_L[0]);
const PROJ_FWD: V3 = [Math.cos(PROJ_YAW), 0, -Math.sin(PROJ_YAW)];
/** the lens centre (local to BOOTH) */
export const PROJ_LENS: V3 = [PROJ_L[0] + PROJ_FWD[0] * 0.42, PROJ_L[1] + 0.02, PROJ_L[2] + PROJ_FWD[2] * 0.42];
/** the ON lever's hub (local to BOOTH) on a bracket off the stand column, and its geometry: the grip = hub + L (cos phi hd + sin phi up) */
export const PLEV_HUB: V3 = [PROJ_L[0] + 0.02, 0.9, PROJ_L[2] + 0.2];
const PLEV_D: V3 = [PROJ_LEVER_L[0] - PLEV_HUB[0], PROJ_LEVER_L[1] - PLEV_HUB[1], PROJ_LEVER_L[2] - PLEV_HUB[2]];
const PLEV_HL = Math.hypot(PLEV_D[0], PLEV_D[2]);
export const PLEV_L = Math.hypot(PLEV_HL, PLEV_D[1]), PLEV_PHI0 = Math.atan2(PLEV_D[1], PLEV_HL);
export const PLEV_HD: V3 = [PLEV_D[0] / PLEV_HL, 0, PLEV_D[2] / PLEV_HL];
/** the lever grip (local to BOOTH) at angle phi */
export const plevGrip = (phi: number): V3 => [PLEV_HUB[0] + PLEV_L * Math.cos(phi) * PLEV_HD[0], PLEV_HUB[1] + PLEV_L * Math.sin(phi), PLEV_HUB[2] + PLEV_L * Math.cos(phi) * PLEV_HD[2]];

const reelGeo = (B: Batch, R: number) => {
  B.add(torusZ(R, 0.012, 0, 0, 0.022, 48, 8), STEEL, "chrome"); B.add(torusZ(R, 0.012, 0, 0, -0.022, 48, 8), STEEL, "chrome");
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU, c = Math.cos(a), s = Math.sin(a);
    for (const z of [0.022, -0.022]) B.add(rod3([c * 0.03, s * 0.03, z], [c * R, s * R, z], 0.009, 6), STEEL, "chrome");
  }
  B.add(cylZ(R * 0.66, 0.036, 0, 0, 0, 40), "#3a2414", "matte");     // the film coil
  B.add(cylZ(R * 0.2, 0.038, 0, 0, 0, 24), "#6a4a2a", "paint");
  B.add(cylZ(0.03, 0.07, 0, 0, 0, 16), MI_PAL.brass, "brass");
  B.add(boxG(R * 0.5, 0.012, 0.04, R * 0.42, 0, 0), "#d8a040", "gloss");   // a bright marker stripe on the coil (shows the spin)
};
export class Projector {
  root = new THREE.Group(); body = new THREE.Group();
  private reels: THREE.Group[] = []; private vents: THREE.Mesh; private lens: THREE.Mesh; private lever = new THREE.Group(); private lensGlow: THREE.Sprite;
  constructor() {
    const R = this.root; R.position.set(PROJ_L[0], 0, PROJ_L[2]);
    const Bd = this.body; Bd.position.set(0, PROJ_L[1], 0); Bd.rotation.y = PROJ_YAW; R.add(Bd);
    const B = new Batch(0.22), C = MI_PAL.projector, CH = MI_PAL.projectorHi;
    // the body
    B.add(rbox(0.56, 0.3, 0.24, 0.05), C);
    B.add(at(rbox(0.58, 0.035, 0.26, 0.012), 0, 0.15, 0), MI_PAL.brass, "brass");
    B.add(at(rbox(0.58, 0.035, 0.26, 0.012), 0, -0.15, 0), MI_PAL.brass, "brass");
    B.add(boxG(0.2, 0.16, 0.02, 0.04, 0, 0.125), CH);                        // the gate door
    B.add(cylZ(0.03, 0.03, 0.04, 0, 0.14, 18), MI_PAL.brass, "brass");      // its knob
    for (const sd of [-1, 1]) B.add(cylZ(0.022, 0.012, -0.16, 0.06 * sd, 0.126, 14), MI_PAL.brass, "brass");
    // the lens barrel
    B.add(cylX(0.064, 0.16, 0.34, 0.02, 0, 28), "#2e3644", "gloss");
    B.add(cylX(0.074, 0.03, 0.28, 0.02, 0, 28), MI_PAL.brass, "brass");
    B.add(cylX(0.074, 0.025, 0.415, 0.02, 0, 28), MI_PAL.brass, "brass");
    // the lamp house (rear) + chimney
    B.add(cylY(0.105, 0.32, -0.37, 0.02, 0, 28), CH);
    B.add(cylY(0.115, 0.03, -0.37, -0.14, 0, 28), MI_PAL.brass, "brass");
    B.add(cylY(0.06, 0.1, -0.37, 0.22, 0, 20), C);
    B.add(cylY(0.085, 0.022, -0.37, 0.28, 0, 22), MI_PAL.brass, "brass");
    // reel arms + the film path
    const rF: V3 = [0.2, 0.42, 0], rB: V3 = [-0.14, 0.43, 0];
    B.add(rod3([0.12, 0.15, 0], rF as [number, number, number], 0.014, 8), STEEL_DK, "chrome");
    B.add(rod3([-0.08, 0.15, 0], rB as [number, number, number], 0.014, 8), STEEL_DK, "chrome");
    B.add(rod3([0.2 + 0.1, 0.42 - 0.03, 0.03], [0.2, 0.15, 0.03], 0.006, 4), "#3a2414", "matte");
    B.add(rod3([-0.14 - 0.1, 0.43 - 0.03, 0.03], [-0.1, 0.15, 0.03], 0.006, 4), "#3a2414", "matte");
    // the stand: platform, column, tripod legs + feet (on the floor)
    const yF = -PROJ_L[1];
    B.add(cylY(0.13, 0.025, 0, -0.165, 0, 24), MI_PAL.brassDk, "brass");
    B.add(rod3([0, -0.17, 0], [0, yF + 0.36, 0], 0.03, 14), STEEL_DK, "chrome");
    B.add(cylY(0.045, 0.06, 0, yF + 0.36, 0, 16), MI_PAL.brass, "brass");
    for (let k = 0; k < 3; k++) {
      const a = PROJ_YAW + Math.PI / 2 + (k / 3) * TAU, fx = Math.cos(a) * 0.34, fz = Math.sin(a) * 0.34;
      // legs are built in the body's (rotated) frame; undo the yaw so the feet spread evenly in the world
      const lx = fx * Math.cos(PROJ_YAW) - fz * Math.sin(PROJ_YAW), lz = fx * Math.sin(PROJ_YAW) + fz * Math.cos(PROJ_YAW);
      B.add(rod3([0, yF + 0.38, 0], [lx, yF + 0.03, lz], 0.018, 8), STEEL_DK, "chrome");
      B.add(sph(0.04, lx, yF + 0.02, lz, 1, 0.5, 1, 12), "#2a2a34", "rubber");
    }
    B.build(Bd);
    for (const p of [rF, rB]) {
      const r = new THREE.Group(); r.position.set(...p); const Br = new Batch(0.22); reelGeo(Br, 0.15); Br.build(r); Bd.add(r); this.reels.push(r);
    }
    // vents (glow when lit) + the lens glass
    const vg: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const b = new THREE.BoxGeometry(0.1, 0.014, 0.01); b.translate(-0.37, -0.06 + k * 0.045, sd * 0.104); vg.push(b); }
    this.vents = new THREE.Mesh(mergeG(vg), new THREE.MeshBasicMaterial({ color: "#1a1418" })); Bd.add(this.vents);
    this.lens = new THREE.Mesh(new THREE.CircleGeometry(0.056, 28), new THREE.MeshBasicMaterial({ color: "#2a3440" }));
    this.lens.rotation.y = Math.PI / 2; this.lens.position.set(0.43, 0.02, 0); Bd.add(this.lens);
    this.lensGlow = glowSprite("mi_glow_lens", "rgba(255,250,230,1)", "rgba(255,200,120,0.6)"); this.lensGlow.position.set(0.47, 0.02, 0); this.lensGlow.scale.setScalar(0.32); Bd.add(this.lensGlow);
    // the ON lever: a bracket off the column + the hub (static), the lever (rotates)
    const H = new Batch(0.22);
    const hub: V3 = [PLEV_HUB[0] - PROJ_L[0], PLEV_HUB[1], PLEV_HUB[2] - PROJ_L[2]];
    H.add(rod3([0, hub[1], 0], hub as [number, number, number], 0.016, 8), STEEL_DK, "chrome");
    const hg = new THREE.CylinderGeometry(0.04, 0.04, 0.05, 18); hg.rotateX(Math.PI / 2); hg.rotateY(Math.atan2(PLEV_HD[0], PLEV_HD[2]) + Math.PI / 2); hg.translate(...hub);
    H.add(hg, MI_PAL.brass, "brass");
    H.build(R);
    const Lv = new Batch(0.22);
    Lv.add(cylY(0.016, PLEV_L - 0.06, 0, (PLEV_L - 0.06) / 2, 0, 12), STEEL, "chrome");
    Lv.add(cylY(0.03, 0.08, 0, PLEV_L - 0.04, 0, 16, 0.027), MI_PAL.grip, "rubber");
    Lv.add(sph(0.04, 0, PLEV_L, 0, 1, 1, 1, 18), MI_PAL.grip, "gloss");
    Lv.build(this.lever);
    this.lever.position.set(...hub); R.add(this.lever);
    R.traverse((m) => { m.frustumCulled = false; });
  }
  /** on (0..1.25 the lamp), reel (rad), phi (the lever angle), yank (envelope), f */
  update(on: number, reel: number, phi: number, yank: number, f: number) {
    for (const r of this.reels) r.rotation.z = -reel;
    const k = Math.min(1, on), hot = Math.max(0, on - 1) * 4;
    (this.vents.material as THREE.MeshBasicMaterial).color.set("#1a1418").lerp(new THREE.Color("#ffa040"), k).multiplyScalar(1 + hot * 0.3);
    (this.lens.material as THREE.MeshBasicMaterial).color.set("#2a3440").lerp(new THREE.Color("#fff6dc"), k);
    (this.lensGlow.material as THREE.SpriteMaterial).opacity = 0.9 * k; this.lensGlow.visible = k > 0.01; this.lensGlow.scale.setScalar(0.3 + 0.12 * hot);
    // the lever: aim its +y at the grip direction
    const d = new THREE.Vector3(Math.cos(phi) * PLEV_HD[0], Math.sin(phi), Math.cos(phi) * PLEV_HD[2]).normalize();
    this.lever.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    // the CLACK jolt
    const j = yank * Math.sin(Math.max(0, f - 644) * 2.2);
    this.body.rotation.z = 0.025 * j; this.body.position.y = PROJ_L[1] + 0.006 * j;
  }
}
const mergeG = (gs: THREE.BufferGeometry[]) => {
  const pos: number[] = [], idx: number[] = []; let o = 0;
  for (const g0 of gs) { const g = g0.index ? g0 : g0; const p = g.attributes.position.array; for (let i = 0; i < p.length; i++) pos.push(p[i]); const ix = g.index!.array; for (let i = 0; i < ix.length; i++) idx.push(ix[i] + o); o += p.length / 3; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
};

// ============================================================ THE LIGHTBOX + THE FILM STRIP + the bin
export const CELL_P = FILM_FW + 0.04, CELL_H = FILM_FH + 0.13;
const ringTex = (key: string, col: string) => clampT(ctex(`mi_ring_${key}`, 512, 512, (g) => {
  g.shadowColor = col; g.shadowBlur = 40; g.strokeStyle = col; g.lineWidth = 22;
  for (let k = 0; k < 3; k++) g.strokeRect(70, 70, 372, 372);
}));
/** a strip plane w x h whose u runs u0..u0 + w / CELL_P (so the sprockets keep their size) */
const stripPlane = (w: number, u0 = 0, x0 = -w / 2) => {
  const g = new THREE.PlaneGeometry(w, CELL_H); g.translate(x0 + w / 2, 0, 0);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setX(i, u0 + uv.getX(i) * (w / CELL_P));
  return g;
};
/** (QA2 B11) the cut frame's rotation (Euler XYZ) while it is lifted (0..1): it stands UP facing the lens (it used to tip back edge-on: a
 *  long thin black line), then tumbles over into the bin */
export const gapRot = (L: number): [number, number, number] => {
  const T = LIGHTBOX_TILT, flut = Math.sin(L * 9) * (1 - L) * 0.3;
  return [-T + 0.72 * smooth(L / 0.45) - 0.12 * smooth((L - 0.62) / 0.38), 0.25 * Math.sin(L * Math.PI), 0.4 * L + flut];
};
export class Lightbox {
  root = new THREE.Group(); top = new THREE.Group();
  private gap = new THREE.Group(); private copy = new THREE.Group(); private gapRing: THREE.Mesh; private copyRing: THREE.Mesh;
  private cuts: THREE.Mesh[] = []; private tapes: THREE.Mesh[] = [];
  constructor(booth: THREE.Group) {
    const R = this.root; R.position.set(LIGHTBOX_L[0], 0, LIGHTBOX_L[2]);
    const T = LIGHTBOX_TILT, ST = Math.sin(T), CT = Math.cos(T);
    // the slab: top-local y +-0.31 -> world (0, +-0.31 cos T, -+0.31 sin T)
    const yTop = LIGHTBOX_L[1], hy = 0.33;
    const yLo = yTop - hy * CT, zFront = hy * ST, yHi = yTop + hy * CT, zBack = -hy * ST;
    const B = new Batch(0.24), wood = MI_PAL.door, woodDk = MI_PAL.doorDk;
    // the desk body (behind + under the slab's front edge), drawers, knobs, feet
    const zb0 = zBack - 0.06, zb1 = zFront - 0.12, dz = zb1 - zb0;
    B.add(at(rbox(1.24, yLo - 0.06, dz, 0.025), 0, 0.06 + (yLo - 0.06) / 2, (zb0 + zb1) / 2), wood);
    for (const sx of [-0.3, 0.3]) {
      B.add(boxG(0.52, (yLo - 0.14) / 2 - 0.03, 0.02, sx, 0.1 + (yLo - 0.14) * 0.75, zb1 + 0.005), woodDk);
      B.add(boxG(0.52, (yLo - 0.14) / 2 - 0.03, 0.02, sx, 0.1 + (yLo - 0.14) * 0.25, zb1 + 0.005), woodDk);
      for (const yy of [0.1 + (yLo - 0.14) * 0.75, 0.1 + (yLo - 0.14) * 0.25]) B.add(sph(0.022, sx, yy, zb1 + 0.03, 1, 1, 0.8, 12), MI_PAL.brass, "brass");
    }
    for (const sx of [-0.56, 0.56]) for (const z of [zb0 + 0.05, zb1 - 0.05]) B.add(cylY(0.03, 0.06, sx, 0.03, z, 12), woodDk);
    // the back riser + the two side wedges under the tilted slab
    B.add(boxG(1.24, yHi - yLo + 0.02, 0.04, 0, (yHi + yLo) / 2 - 0.02, zBack - 0.03), woodDk);
    for (const sx of [-0.61, 0.61]) {
      const s = new THREE.Shape(); s.moveTo(zFront - 0.12, yLo); s.lineTo(zBack - 0.05, yLo); s.lineTo(zBack - 0.05, yHi - 0.02); s.closePath();
      const eg = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); eg.rotateY(-Math.PI / 2); eg.translate(sx + 0.015, 0, 0);
      B.add(eg.toNonIndexed(), wood);
    }
    B.build(R);
    // the tilted top: a wooden rim + the glowing milky glass
    const tp = this.top; tp.position.set(0, yTop, 0); tp.rotation.x = -T; R.add(tp);
    const Bt = new Batch(0.24);
    Bt.add(at(rbox(1.32, 2 * hy + 0.06, 0.05, 0.015), 0, 0, -0.03), wood);
    Bt.build(tp);
    const milk = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 2 * hy - 0.04), new THREE.MeshBasicMaterial({ map: milkTex(), color: new THREE.Color(0.97, 0.95, 0.9) }));
    milk.position.z = -0.004; tp.add(milk);
    // the strip: cells 0 (eyes-left) + 2 (eyes-right) fixed, leaders + droops at both ends
    const fwk = FILM_FW / CELL_P, fhk = FILM_FH / CELL_H, zc = 0.008;
    const cm = (k: "L" | "R" | "G" | "B") => tmat(cellTex(k, fwk, fhk), "paint", 0.55, { side: THREE.DoubleSide });
    for (const [i, k] of [[0, "L"], [2, "R"]] as [number, "L" | "R"][]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P, CELL_H), cm(k)); m.position.set((i - 1) * CELL_P, 0, zc); tp.add(m); }
    const e0 = 1.5 * CELL_P, edge = 0.665, lw = edge - e0;
    for (const sd of [-1, 1]) {
      const lead = new THREE.Mesh(stripPlane(lw, 0.5 - lw / CELL_P / 2), cm("B")); lead.position.set(sd * (e0 + lw / 2), 0, zc); tp.add(lead);
      const dg = stripPlane(0.24, 0.2, sd < 0 ? -0.24 : 0), droop = new THREE.Mesh(dg, cm("B"));
      const hinge = new THREE.Group(); hinge.position.set(sd * edge, 0, zc); hinge.rotation.y = sd * 1.15; hinge.add(droop); tp.add(hinge);
    }
    // the bright cut lines at the joins (grow with the snip) + the splice tapes (press down)
    for (const sd of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.008, CELL_H), new THREE.MeshBasicMaterial({ color: "#fffbe8", transparent: true, depthWrite: false }));
      c.geometry.translate(0, -CELL_H / 2, 0); c.position.set(sd * CELL_P / 2, CELL_H / 2, zc + 0.003); c.layers.set(NOINK); c.renderOrder = 3; tp.add(c); this.cuts.push(c);
      const tg = new THREE.PlaneGeometry(0.075, CELL_H + 0.03); tg.translate(0, -(CELL_H + 0.03) / 2, 0);
      const t = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ map: tapeTex(), transparent: true, depthWrite: false, opacity: 1 }));
      t.position.set(sd * CELL_P / 2, (CELL_H + 0.03) / 2, zc + 0.012); t.layers.set(NOINK); t.renderOrder = 4; tp.add(t); this.tapes.push(t);
    }
    // THE GAP cell + its cold pulse ring; THE COPY (eyes-right) + its warm ghost ring: positioned in BOOTH space each frame
    const gc = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P, CELL_H), cm("G")); this.gap.add(gc);
    this.gapRing = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P * 1.32, CELL_H * 1.2), new THREE.MeshBasicMaterial({ map: ringTex("cold", "#7ad8ff"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.gapRing.position.z = 0.003; this.gapRing.layers.set(NOINK); this.gapRing.renderOrder = 3; this.gap.add(this.gapRing);
    const cc = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P, CELL_H), cm("R")); this.copy.add(cc);
    this.copyRing = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P * 1.32, CELL_H * 1.2), new THREE.MeshBasicMaterial({ map: ringTex("warm", "#ffe8a0"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.copyRing.position.z = 0.003; this.copyRing.layers.set(NOINK); this.copyRing.renderOrder = 3; this.copy.add(this.copyRing);
    booth.add(this.gap, this.copy);
    // the tin bin, already stuffed with old black frames
    const bin = new THREE.Group(); bin.position.set(BIN_L[0], 0, BIN_L[2]); booth.add(bin);
    const Bb = new Batch(0.22);
    const wall = new THREE.CylinderGeometry(0.15, 0.12, 0.34, 28, 1, true); wall.translate(0, 0.17, 0); Bb.add(wall, MI_PAL.bin, "gloss", THREE.DoubleSide);
    Bb.add(torusZ(0.15, 0.012, 0, 0, 0, 32, 8).rotateX(Math.PI / 2).translate(0, 0.34, 0), STEEL, "chrome");
    Bb.add(cylY(0.12, 0.012, 0, 0.006, 0, 24), STEEL_DK, "paint");
    for (const yy of [0.1, 0.24]) Bb.add(torusZ(0.123 + yy * 0.08, 0.006, 0, 0, 0, 32, 6).rotateX(Math.PI / 2).translate(0, yy, 0), STEEL_DK, "chrome");
    Bb.build(bin);
    // (QA2 C22) the bin starts EMPTY (the gap frame is the first thing in it)
    const old = cm("G");
    for (let k = 0; k < 0; k++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(CELL_P * 0.8, CELL_H * 0.8), old);
      const a = k * 2.1;
      m.position.set(Math.cos(a) * 0.04, 0.22 + 0.025 * (k % 3), Math.sin(a) * 0.04); m.rotation.set(-1.1 + 0.3 * Math.sin(k * 1.7), a, 0.4 * Math.cos(k * 2.3)); bin.add(m);
    }
    R.traverse((m) => { m.frustumCulled = false; }); this.gap.traverse((m) => { m.frustumCulled = false; }); this.copy.traverse((m) => { m.frustumCulled = false; }); bin.traverse((m) => { m.frustumCulled = false; });
  }
  /** gapPos / copyPos (local to BOOTH), the splice state, f */
  update(S: { glow: number; tap: number; snip: number; lift: number; slide: number; tape: number }, gapPos: V3, copyPos: V3, f: number) {
    const T = LIGHTBOX_TILT, nrm = new THREE.Vector3(0, Math.sin(T), Math.cos(T));
    // the tap jiggle
    const tj = S.tap * Math.abs(Math.sin(Math.max(0, f - 700) * 1.1)) * 0.018;
    this.gap.position.set(gapPos[0], gapPos[1], gapPos[2]).addScaledVector(nrm, tj - 0.004);
    const r = gapRot(S.lift);
    this.gap.rotation.set(r[0], r[1], r[2]);
    // (QA2 C22) it crumples a little as it drops, so it lands INSIDE the bin (partly hidden by the rim), never as a card across the rim
    this.gap.scale.setScalar(1 - 0.42 * smooth((S.lift - 0.6) / 0.4));
    (this.gapRing.material as THREE.MeshBasicMaterial).opacity = S.glow * (0.55 + 0.45 * Math.sin((f - 690) * TAU / 14));
    this.gapRing.visible = S.glow > 0.01;
    this.copy.visible = S.slide > 0.001;
    this.copy.position.set(copyPos[0], copyPos[1], copyPos[2]);
    this.copy.rotation.set(-T, 0, 0.06 * Math.sin(Math.PI * S.slide));
    (this.copyRing.material as THREE.MeshBasicMaterial).opacity = 0.9 * Math.sin(Math.PI * Math.min(1, S.slide));
    for (const c of this.cuts) { c.scale.y = Math.max(0.001, S.snip); c.visible = S.snip > 0.01 && S.slide < 0.999; (c.material as THREE.MeshBasicMaterial).opacity = 0.9; }
    for (const t of this.tapes) {
      const k = S.tape, press = 1 + 0.08 * Math.sin(Math.PI * k);
      t.scale.set(press, Math.max(0.001, k), 1); t.visible = k > 0.001; (t.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.5 * k;
    }
  }
}

// ============================================================ THE CLOCK
const SH_N = 28, SH_T0 = -0.24;
export class Clock {
  root = new THREE.Group();
  private hand: THREE.Mesh; private hp: Float32Array;
  constructor() {
    const g = this.root; g.position.set(...CLOCK_L);
    const R = CLOCK_R, B = new Batch(0.25);
    B.add(cylZ(R, 0.05, 0, 0, -0.012, 56), MI_PAL.brassDk, "brass");
    B.add(torusZ(R * 0.97, 0.034, 0, 0, 0.018, 64, 12), MI_PAL.clockRim, "brass");
    // hour + minute hands: a smiling ten-past-ten (static: nothing moves but the second hand)
    const spade = (len: number, w: number) => { const s = new THREE.Shape(); s.moveTo(-w * 0.5, -len * 0.12); s.lineTo(w * 0.5, -len * 0.12); s.lineTo(w * 0.35, len * 0.7); s.lineTo(w * 1.1, len * 0.78); s.lineTo(0, len); s.lineTo(-w * 1.1, len * 0.78); s.lineTo(-w * 0.35, len * 0.7); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }); };
    const hh = spade(R * 0.5, 0.03); hh.rotateZ(-(-61.5 * Math.PI / 180)); hh.translate(0, 0, 0.022); B.add(hh.toNonIndexed(), MI_PAL.ink, "paint");
    const mh = spade(R * 0.74, 0.024); mh.rotateZ(-(-18 * Math.PI / 180)); mh.translate(0, 0, 0.03); B.add(mh.toNonIndexed(), MI_PAL.ink, "paint");
    B.add(cylZ(0.036, 0.012, 0, 0, 0.046, 20), MI_PAL.clockHand, "gloss");
    B.add(cylZ(0.012, 0.016, 0, 0, 0.05, 12), MI_PAL.brass, "brass");
    B.build(g);
    const face = new THREE.Mesh(new THREE.CircleGeometry(R * 0.95, 64), tmat(clockTex(), "paint", 0.3)); face.position.z = 0.014; g.add(face);
    // the live second hand ribbon
    this.hp = new Float32Array((SH_N + 1) * 2 * 3);
    const idx: number[] = [];
    for (let i = 0; i < SH_N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(this.hp, 3)); geo.setIndex(idx);
    this.hand = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: MI_PAL.clockHand, side: THREE.DoubleSide })); this.hand.position.z = 0.04; g.add(this.hand);
    g.traverse((m) => { m.frustumCulled = false; });
    this.update(0, 0, 0);
  }
  /** ang (rad clockwise from 12), bend (0..1 THE STALL), wob (-1..1) */
  update(ang: number, bend: number, wob: number) {
    const R = CLOCK_R, Lh = R * 0.86 * (1 + 0.2 * bend), P: [number, number][] = [];
    for (let i = 0; i <= SH_N; i++) {
      const s = SH_T0 + (1 - SH_T0) * (i / SH_N), u = smooth(Math.max(0, s));
      const th = ang + bend * (0.24 * (1 - u) - 0.12 * u) + bend * wob * 0.05 * Math.sin(Math.PI * Math.max(0, s));
      const r = s * Lh; P.push([r * Math.sin(th), r * Math.cos(th)]);
    }
    for (let i = 0; i <= SH_N; i++) {
      const s = SH_T0 + (1 - SH_T0) * (i / SH_N), a = P[Math.max(0, i - 1)], b = P[Math.min(SH_N, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w0 = s < 0 ? 0.034 : 0.026 - 0.012 * s, w = w0 * (1 - 0.5 * bend * Math.sin(Math.PI * Math.max(0, Math.min(1, s))));
      const nx = -ty * w / 2, ny = tx * w / 2, o = i * 6;
      this.hp[o] = P[i][0] + nx; this.hp[o + 1] = P[i][1] + ny; this.hp[o + 2] = 0;
      this.hp[o + 3] = P[i][0] - nx; this.hp[o + 4] = P[i][1] - ny; this.hp[o + 5] = 0;
    }
    (this.hand.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}
