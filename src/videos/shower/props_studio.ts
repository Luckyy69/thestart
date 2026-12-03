// OWNER: agent b (interior). THE MOODY STUDIO's gear (local to STUDIO; shots 7, 8; pure functions of (id, t) / the global frame):
//   THE MIXING DESK (DESK_L, DESK_W x DESK_D; the controls face +z): walnut side cheeks, a padded leather ARMREST (front top
//     DESK_Y), a FADER lane (24 faders), the sloped CONTROL SURFACE (24 channel strips: 96 coloured 3D knob caps, buttons, LEDs),
//     a meter BRIDGE whose front carries 24 bouncing LED ladders (vuAt), two near-field MONITORS on the bridge ends (toed in),
//     a gooseneck TALKBACK mic, a pair of HEADPHONES on a hook on the left cheek.
//   THE ECHO MODULE (the hero): a walnut wedge set into the desk at ECHO_L whose face tilts KNOB_TILT toward the camera; its face
//     = ONE crisp Dyn canvas (props_art drawEchoModule = fx_port drawKnob + a big cream "ECHO" plate ~0.09 m letters: >= 6 % of the
//     frame in C7knob), redrawn only when the quantised turn changes; THE KNOB is a real 3D skirt (0.19 m across, 4 cm tall) whose
//     top disc shows the same canvas (so the drawn pointer + LED arc are exact); turn = studioAt.knob (KNOB0 -> MAX with the
//     story's overshoot); the LED arc brightens as it turns; the tiny showerhead at MAX glints on the overshoot.
//   THE VU METERS (two warm backlit faces in one housing on the bridge, screen-left of the engineer's face: needles on story vuAt,
//     unlit amber <= 1.0, a glass sheen).
//   THE BOOTH WINDOW (BOOTHWIN_L, W x H): a chunky dark frame on the control-room face, reveal liners 6 mm inside the opening,
//     the GLASS at the wall's mid plane (NOINK), THE FOG on the control-room side at WIPE_C's z (a Dyn: props_art drawFog: milky
//     steam, droplets, drips; cleared along story wipeHand from 712 (WIPE_BRUSH, soft edge, a ridge, drips from the rim)).
//   THE BOOTH DOOR (BOOTHDOOR_L: a quilted teal padded door 3 cm proud of the wall, a casing, a long chrome pull bar) + THE REC
//     LAMP above it (RECLAMP_L: "REC" + a dot, saturated red, lit on studioAt.rec, a slow gentle breathing, never a strobe).
//   THE SHOWERHEAD MIC (in the booth, MIC_L: a chrome boom stand from behind the wall's right jamb, its head a SHOWERHEAD rose
//     angled at the singer's mouth with a pop-filter disc, a chrome shower HOSE looping down as the mic cable): screen-right of +
//     above the singer's face; hidden by the fog until the wipe.
import * as THREE from "three";
import {
  STUDIO, V3, DESK_L, DESK_W, DESK_D, DESK_Y, ECHO_L, ECHO_R, BOOTHWIN_L, BOOTHWIN_W, BOOTHWIN_H, BOOTHDOOR_L, RECLAMP_L, MIC_L, SINGER_L,
  KNOB0, studioAt, vuAt, clamp01, smooth, inStudio,
} from "./story";
import { Batch, tmat, glassMat, cylY, cylZ, sph, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { Dyn } from "./props_tex";
import {
  drawEchoModule, EM_W, EM_H, EM_R, EM_CX, EM_CY, drawVU, VU_W, VU_H, deskTex, faderTex, drawLadders, KNOB_ROWS, STRIPS, recTex, doorTex,
  drawFog, FOG_W, FOG_H, glassSheenTex, gadgetTex,
} from "./props_art";
import { KNOB_A0, KNOB_SPAN } from "./fx_port";

// ---------------- the ECHO module frame (local to STUDIO) ----------------
/** the knob face's tilt toward the camera (rad about x) */
export const KNOB_TILT = 0.6;
const NRM = new THREE.Vector3(0, Math.cos(KNOB_TILT), Math.sin(KNOB_TILT));    // the face normal
const UPS = new THREE.Vector3(0, Math.sin(KNOB_TILT), -Math.cos(KNOB_TILT));   // "up" the tilted face (= the canvas up)
const KH = 0.04;                                                              // the knob's height above the face
const FO = 0.014;                                                             // the face plane above the wedge's shape plane (its 8 mm bevel + 6 mm)
const PXM = EM_R / ECHO_R;                                                    // canvas px per metre
/** the knob's base centre on the module face (local) */
const PF = new THREE.Vector3(...ECHO_L).addScaledVector(NRM, -KH - FO);
/** the engineer's fingertip point ON the knob's cap rim at turn k (LOCAL; props.ts adds STUDIO): it starts on the knob's
 *  screen-RIGHT side (his arm comes from the right) and twists ~100 deg clockwise to the bottom as the knob cranks (the wrist
 *  twist; the drawing turns the full 238 deg): it never crosses the "ECHO" plate above the knob. */
export const gripLocal = (k: number): V3 => {
  // (QA-B A#5) the grip sits on the cap's BOTTOM-LEFT rim (~7 o'clock) and twists 12 deg: the pointer sweeps 9 -> 12 -> 3 -> 5 o'clock
  // and the LED arc leaves the bottom free, so his fingers never cover the pointer or the arc
  const u = clamp01((k - KNOB0) / (1 - KNOB0)), c = ((114 + 12 * u) * Math.PI) / 180, r = EM_R * 0.6 / PXM;
  const lx = Math.cos(c) * r, ly = -Math.sin(c) * r;
  return [ECHO_L[0] + lx, ECHO_L[1] + UPS.y * ly + NRM.y * 0.012, ECHO_L[2] + UPS.z * ly + NRM.z * 0.012];
};
/** the desk's levels (local): the fader lane height + the ECHO module's footprint in x (the wedge + its bevel) */
const LANE_Y = DESK_Y - 0.03, MX0 = ECHO_L[0] - EM_W / PXM / 2 - 0.03, MX1 = ECHO_L[0] + EM_W / PXM / 2 + 0.03;
/** the VU meters' housing centre (local): screen-left of the engineer's face */
export const VU_LOCAL: V3 = [0.36, 1.085, -1.24];
void KNOB_A0; void KNOB_SPAN;

export class StudioProps {
  root = new THREE.Group();
  private echo = new Dyn(EM_W, EM_H); private echoKey = "";
  private vu = new Dyn(VU_W, VU_H); private lad = new Dyn(2048, 96);
  private fog = new Dyn(FOG_W, FOG_H);
  private recMat: THREE.MeshBasicMaterial; private recOn: THREE.Texture; private recOff: THREE.Texture;
  private fogMat: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...STUDIO);
    const xa = DESK_L[0] - DESK_W / 2, xb = DESK_L[0] + DESK_W / 2, zf = DESK_L[2] + DESK_D / 2, zb = DESK_L[2] - DESK_D / 2;
    const walnut = "#5a3424", body = "#2a2632";
    const B = new Batch(0.3);
    // ================= THE DESK =================
    // the side cheeks (an extruded side profile: armrest nose, the slope, the bridge)
    const prof = new THREE.Shape();
    prof.moveTo(zf, 0); prof.lineTo(zf, 0.8); prof.quadraticCurveTo(zf, DESK_Y + 0.01, zf - 0.04, DESK_Y + 0.01); prof.lineTo(-0.72, DESK_Y - 0.03);
    prof.lineTo(-1.12, 0.97); prof.lineTo(-1.12, 1.02); prof.lineTo(zb, 1.02); prof.lineTo(zb, 0); prof.closePath();
    for (const x of [xa + 0.055, xb]) { const eg = new THREE.ExtrudeGeometry(prof, { depth: 0.055, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2 }); eg.rotateY(-Math.PI / 2); eg.translate(x, 0, 0); B.add(eg, walnut, "gloss"); }
    const ix0 = xa + 0.06, ix1 = xb - 0.06, iw = ix1 - ix0, icx = (ix0 + ix1) / 2;
    B.add(rbox(iw, 0.76, DESK_D - 0.02, 0.01).translate(icx, 0.42, DESK_L[2]), body, "paint");                     // the body
    B.add(rbox(iw, 0.05, 0.02, 0.006).translate(icx, 0.03, zf + 0.0), "#141218", "paint");                          // the kick plinth
    B.add(rbox(iw - 0.02, 0.62, 0.012, 0.006).translate(icx, 0.44, zf + 0.002), walnut, "gloss");                    // the walnut front
    for (const rx of [-0.55, 0.75]) {                                                                                  // two rack insets
      B.add(rbox(0.66, 0.3, 0.014, 0.008).translate(rx, 0.5, zf + 0.009), "#1c1a22", "gloss");
      for (let k = 0; k < 8; k++) { B.add(cylZ(0.014, 0.012, rx - 0.27 + k * 0.077, 0.57, zf + 0.018, 12), "#cfd4de", "chrome"); B.add(cylZ(0.006, 0.006, rx - 0.27 + k * 0.077, 0.43, zf + 0.018, 8), k % 3 ? "#58c27a" : "#ffb23a", "gloss"); }
      B.add(rbox(0.6, 0.012, 0.006, 0.002).translate(rx, 0.5, zf + 0.017), "#3a3846", "paint");
    }
    B.add(rbox(iw, 0.052, 0.078, 0.024, 3).translate(icx, DESK_Y - 0.026, zf - 0.037), "#6a3a26", "gloss");          // the ARMREST (leather)
    B.add(rbox(iw, 0.012, 0.01, 0.004).translate(icx, DESK_Y - 0.054, zf - 0.006), "#c8a050", "brass");             // a brass piping line
    // the bridge (top 1.0) + its LED front strip (a Dyn)
    B.add(rbox(iw, 0.2, -1.12 - zb, 0.01).translate(icx, 0.9, (zb - 1.12) / 2), body, "paint");
    // the monitors (on the bridge ends, toed in) + the talkback gooseneck + the headphone hook (left cheek)
    const mon = (x: number, ry: number) => {
      const g = new THREE.Group(); g.position.set(x, 1.0, -1.23); g.rotation.y = ry; R.add(g);
      const Bm = new Batch(0.3); Bm.add(rbox(0.2, 0.3, 0.22, 0.02).translate(0, 0.15, 0), "#2a1e18", "gloss"); Bm.add(rbox(0.16, 0.02, 0.16, 0.006).translate(0, 0.01, 0), "#141218", "paint"); Bm.build(g);
      const fc = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.27), tmat(gadgetTex("cabinet", 256, 384, false), "gloss", 0.3)); fc.position.set(0, 0.15, 0.111); fc.castShadow = false; g.add(fc);
    };
    mon(xa + 0.2, 0.3); mon(xb - 0.12, -0.35);
    B.add(cylY(0.02, 0.02, 0.06, 1.01, -1.17, 12), "#1c1a22", "gloss");
    { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0.06, 1.02, -1.17), new THREE.Vector3(0.06, 1.1, -1.12), new THREE.Vector3(0.05, 1.14, -1.04), new THREE.Vector3(0.04, 1.13, -0.98)]); B.add(new THREE.TubeGeometry(c, 20, 0.006, 8, false), "#3a3846", "gloss"); }
    B.add(cylZ(0.016, 0.06, 0.04, 1.125, -0.96, 14), "#1c1a22", "gloss"); B.add(sph(0.017, 0.04, 1.125, -0.928, 1, 1, 0.8, 12), "#e8453c", "gloss");
    B.add(rod3([xa - 0.005, 0.72, -0.8], [xa - 0.05, 0.72, -0.8], 0.007, 8), "#cfd4de", "chrome");
    B.add(new THREE.TorusGeometry(0.075, 0.012, 8, 24, Math.PI).rotateY(Math.PI / 2).translate(xa - 0.07, 0.72, -0.8), "#2a2834", "gloss");
    for (const dz of [-0.075, 0.075]) B.add(cylX2(0.042, 0.03, xa - 0.075, 0.64, -0.8 + dz), "#e8453c", "gloss");
    // the fader caps (24, skipping the module's footprint) + the 3D knob caps on the slope (24 x 4)
    const sw = iw / STRIPS, alpha = Math.atan2(0.97 - LANE_Y, 1.12 - 0.72), sl = Math.hypot(0.97 - LANE_Y, 1.12 - 0.72);
    const inModule = (x: number) => x > MX0 - 0.01 && x < MX1 + 0.01;
    const capCols = ["#3a8ae8", "#58c27a", "#e8453c", "#ffd23a"];
    for (let i = 0; i < STRIPS; i++) {
      const x = ix0 + (i + 0.5) * sw;
      if (inModule(x)) continue;
      const h = Math.sin(i * 12.9898) * 43758.5453, r = h - Math.floor(h);
      B.add(rbox(0.032, 0.024, 0.02, 0.006).translate(x, LANE_Y + 0.012, -0.668 - 0.036 * r), i % 6 === 5 ? "#e8453c" : "#d8d4c8", "gloss");
      KNOB_ROWS.forEach((p, k) => {
        const z = -0.72 - (1.12 - 0.72) * p, y = LANE_Y + (0.97 - LANE_Y) * p;
        B.add(cylY(0.016, 0.024, 0, 0.012, 0, 14, 0.014).rotateX(alpha).translate(x, y, z), "#1c1a22", "gloss");
        B.add(cylY(0.0145, 0.004, 0, 0.026, 0, 14).rotateX(alpha).translate(x, y, z), capCols[k], "gloss");
      });
    }
    B.build(R);
    // the textured surfaces: the fader lane (flat, y DESK_Y - 0.03) + the control slope + the bridge's LED face
    // (split round the ECHO module's footprint: the wedge rises out of a hole, so no surface ever covers its face)
    const seg = (x0: number, x1: number, d: number, map: THREE.Texture, glow: number) => {
      const g = new THREE.PlaneGeometry(x1 - x0, d), uv = g.getAttribute("uv");
      for (let i = 0; i < uv.count; i++) uv.setX(i, ((x0 - ix0) + uv.getX(i) * (x1 - x0)) / iw);
      const m = new THREE.Mesh(g, tmat(map, "gloss", glow)); m.receiveShadow = true; m.castShadow = false; return m;
    };
    for (const [x0, x1] of [[ix0, MX0], [MX1, ix1]]) {
      const lane = seg(x0, x1, 0.067, faderTex(), 0.3); lane.rotation.x = -Math.PI / 2; lane.position.set((x0 + x1) / 2, LANE_Y + 0.002, -0.6865); R.add(lane);
      const slope = seg(x0, x1, sl, deskTex(), 0.35); slope.rotation.x = -(Math.PI / 2 - alpha); slope.position.set((x0 + x1) / 2, (LANE_Y + 0.97) / 2 + 0.002, (-0.72 - 1.12) / 2 + 0.001); R.add(slope);
    }
    const ladMat = new THREE.MeshBasicMaterial({ map: this.lad.tex, toneMapped: false, fog: false, color: new THREE.Color(0.95, 0.95, 0.95) });
    const ladF = new THREE.Mesh(new THREE.PlaneGeometry(iw, 0.045), ladMat); ladF.position.set(icx, 0.975, -1.12 + 0.003); R.add(ladF);
    // ================= THE ECHO MODULE =================
    {
      const pw = EM_W / PXM, ph = EM_H / PXM, Pc = PF.clone().addScaledVector(UPS, (EM_CY - EM_H / 2) / PXM);
      const top = Pc.clone().addScaledVector(UPS, ph / 2), bot = Pc.clone().addScaledVector(UPS, -ph / 2);
      // the walnut wedge (side profile in (z, y), extruded along x)
      const s = new THREE.Shape();
      s.moveTo(bot.z + 0.012, bot.y - 0.008); s.lineTo(top.z - 0.012, top.y + 0.008); s.lineTo(top.z - 0.04, top.y + 0.008); s.lineTo(top.z - 0.04, DESK_Y - 0.06); s.lineTo(bot.z + 0.012, 0.74); s.closePath();
      const eg = new THREE.ExtrudeGeometry(s, { depth: pw + 0.04, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
      eg.rotateY(-Math.PI / 2); eg.translate(ECHO_L[0] + pw / 2 + 0.02, 0, 0);
      const Bw = new Batch(0.3); Bw.add(eg, "#6a3a22", "gloss"); Bw.build(R);
      // the face (one Dyn), 4 mm proud of the wedge's tilted face
      const mat = tmat(this.echo.tex, "gloss", 0.55);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph).rotateX(-Math.PI / 2), mat);
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), KNOB_TILT);
      face.quaternion.copy(q); face.position.copy(Pc).addScaledVector(NRM, FO); face.castShadow = false; face.receiveShadow = true; R.add(face);
      // the knob: a dark skirt (open cylinder) + a top disc that shows the canvas's knob drawing
      const kg = new THREE.Group(); kg.quaternion.copy(q); kg.position.copy(PF).addScaledVector(NRM, FO); R.add(kg);
      const Bk = new Batch(0.3); Bk.add(new THREE.CylinderGeometry(0.85 * ECHO_R, 0.9 * ECHO_R, KH, 48, 1, true).translate(0, KH / 2, 0), "#1c1a22", "gloss");
      for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; Bk.add(rbox(0.008, KH * 0.9, 0.01, 0.003).translate(Math.cos(a) * 0.88 * ECHO_R, KH / 2, Math.sin(a) * 0.88 * ECHO_R).rotateY(0), "#2e2c36", "gloss"); }
      Bk.build(kg);
      const disc = new THREE.CircleGeometry(0.85 * ECHO_R, 64), uv = disc.getAttribute("uv"), dp = disc.getAttribute("position");
      for (let i = 0; i < dp.count; i++) uv.setXY(i, (EM_CX + dp.getX(i) * PXM) / EM_W, 1 - (EM_CY - dp.getY(i) * PXM) / EM_H);
      disc.rotateX(-Math.PI / 2); disc.translate(0, KH + 0.0005, 0);
      const dm = new THREE.Mesh(disc, mat); dm.castShadow = false; kg.add(dm);
    }
    // ================= THE VU METERS =================
    {
      const g = new THREE.Group(); g.position.set(...VU_LOCAL); g.rotation.x = -0.18; R.add(g);
      const Bv = new Batch(0.3); Bv.add(rbox(0.47, 0.17, 0.12, 0.02).translate(0, 0, -0.04), "#1c1a22", "gloss");
      Bv.add(rbox(0.46, 0.012, 0.012, 0.004).translate(0, 0.078, 0.022), "#cfd4de", "chrome"); Bv.add(rbox(0.46, 0.012, 0.012, 0.004).translate(0, -0.078, 0.022), "#cfd4de", "chrome");
      Bv.add(rbox(0.012, 0.165, 0.012, 0.004).translate(-0.229, 0, 0.022), "#cfd4de", "chrome"); Bv.add(rbox(0.012, 0.165, 0.012, 0.004).translate(0.229, 0, 0.022), "#cfd4de", "chrome");
      Bv.add(rbox(0.008, 0.15, 0.01, 0.003).translate(0, 0, 0.022), "#1c1a22", "gloss");
      Bv.build(g);
      const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.155), new THREE.MeshBasicMaterial({ map: this.vu.tex, toneMapped: false, fog: false, color: new THREE.Color(0.96, 0.92, 0.86) })); fm.position.z = 0.023; g.add(fm);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.155), new THREE.MeshBasicMaterial({ map: glassSheenTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 0.8 })); gl.position.z = 0.032; gl.layers.set(NOINK); gl.renderOrder = 4; g.add(gl);
    }
    // ================= THE BOOTH WINDOW: frame + liners + glass + FOG =================
    {
      const W = BOOTHWIN_W, H = BOOTHWIN_H, C = BOOTHWIN_L, zc = -2.14, Bf = new Batch(0.3), fw = 0.085;
      for (const sy of [-1, 1]) Bf.add(rbox(W + 2 * fw, fw, 0.05, 0.014).translate(C[0], C[1] + sy * (H / 2 + fw / 2), zc + 0.025), "#2a1e18", "gloss");
      for (const sx of [-1, 1]) Bf.add(rbox(fw, H, 0.05, 0.014).translate(C[0] + sx * (W / 2 + fw / 2), C[1], zc + 0.025), "#2a1e18", "gloss");
      Bf.add(rbox(W + 2 * fw + 0.04, 0.03, 0.12, 0.01).translate(C[0], C[1] - H / 2 - fw - 0.015, zc + 0.06), "#2a1e18", "gloss");        // the sill
      // liners 6 mm inside the opening (never coplanar with the wall's reveal)
      const lz0 = -2.27, lz1 = zc + 0.004, ld = lz1 - lz0, lzc = (lz0 + lz1) / 2;
      for (const sy of [-1, 1]) Bf.add(rbox(W - 0.012, 0.008, ld, 0.002).translate(C[0], C[1] + sy * (H / 2 - 0.01), lzc), "#3a2c24", "paint");
      for (const sx of [-1, 1]) Bf.add(rbox(0.008, H - 0.012, ld, 0.002).translate(C[0] + sx * (W / 2 - 0.01), C[1], lzc), "#3a2c24", "paint");
      Bf.build(R);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.03, H - 0.03), glassMat("#cfe8f4", 0.08, 0.35, "shbooth")); glass.position.set(C[0], C[1], -2.2); glass.layers.set(NOINK); glass.renderOrder = 3; glass.frustumCulled = false; R.add(glass);
      // the fog WRITES depth (alpha-tested: the wiped patch does not): the booth's ink lines never draw through it
      this.fogMat = new THREE.MeshBasicMaterial({ map: this.fog.tex, transparent: true, depthWrite: true, alphaTest: 0.04, toneMapped: false, fog: false, color: new THREE.Color(0.8, 0.82, 0.88) });
      const fogM = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.028, H - 0.028), this.fogMat);
      { const uv = fogM.geometry.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.0108 + uv.getX(i) * (1 - 0.0216), 0.0132 + uv.getY(i) * (1 - 0.0264)); }
      fogM.position.set(C[0], C[1], -2.17); fogM.layers.set(NOINK); fogM.renderOrder = 1; fogM.frustumCulled = false; R.add(fogM);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.03, H - 0.03), new THREE.MeshBasicMaterial({ map: glassSheenTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 0.55 })); sh.position.set(C[0], C[1], -2.166); sh.layers.set(NOINK); sh.renderOrder = 6; R.add(sh);
    }
    // ================= THE BOOTH DOOR + THE REC LAMP =================
    {
      const D = BOOTHDOOR_L, dw = 0.82, dh = 2.04, Bd = new Batch(0.3), zc = -2.14;
      Bd.add(rbox(dw, dh, 0.05, 0.02).translate(D[0], dh / 2, zc + 0.005), "#1a3e46", "gloss");
      for (const sx of [-1, 1]) Bd.add(rbox(0.07, dh + 0.07, 0.04, 0.012).translate(D[0] + sx * (dw / 2 + 0.035), (dh + 0.07) / 2, zc + 0.02), "#2a1e18", "gloss");
      Bd.add(rbox(dw + 0.14, 0.07, 0.04, 0.012).translate(D[0], dh + 0.035, zc + 0.02), "#2a1e18", "gloss");
      const hx = D[0] - dw / 2 + 0.09;
      Bd.add(rod3([hx, 0.85, zc + 0.11], [hx, 1.28, zc + 0.11], 0.014, 12), "#e6eaf0", "chrome");
      for (const y of [0.88, 1.25]) Bd.add(rod3([hx, y, zc + 0.03], [hx, y, zc + 0.11], 0.01, 10), "#e6eaf0", "chrome");
      // the REC lamp housing
      const L = RECLAMP_L;
      Bd.add(rbox(0.4, 0.16, 0.07, 0.02).translate(L[0], L[1], zc + 0.035), "#241a20", "gloss");
      Bd.build(R);
      const df = new THREE.Mesh(new THREE.PlaneGeometry(dw - 0.04, dh - 0.04), tmat(doorTex(), "gloss", 0.22)); df.position.set(D[0], dh / 2, zc + 0.033); df.castShadow = false; R.add(df);
      this.recOn = recTex(true); this.recOff = recTex(false);
      this.recMat = new THREE.MeshBasicMaterial({ map: this.recOn, toneMapped: false, fog: false, color: new THREE.Color(1, 1, 1) });
      const rf = new THREE.Mesh(new THREE.PlaneGeometry(0.37, 0.145), this.recMat); rf.position.set(L[0], L[1], zc + 0.0715); R.add(rf);
    }
    // ================= THE SHOWERHEAD MIC (in the booth) =================
    {
      const M = new THREE.Vector3(...MIC_L), mouth = new THREE.Vector3(SINGER_L[0], 1.2, SINGER_L[2] + 0.05);
      const dir = new THREE.Vector3(-0.5, -0.82, 0.22).normalize();   // the rose's face: at the mouth, a little toward the room
      void mouth;
      const rose = new THREE.Group(); rose.position.copy(M); rose.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); R.add(rose);
      const Br = new Batch(0.32), prof: THREE.Vector2[] = [];
      for (let i = 0; i <= 14; i++) { const u = i / 14; prof.push(new THREE.Vector2(0.018 + 0.064 * Math.pow(u, 1.6), 0.06 - 0.052 * Math.pow(u, 0.7))); }
      prof.push(new THREE.Vector2(0.082, 0.0), new THREE.Vector2(0.08, -0.007));
      Br.add(new THREE.LatheGeometry(prof, 40), "#e8ecf2", "chrome", THREE.DoubleSide);
      Br.add(new THREE.CircleGeometry(0.078, 40).rotateX(Math.PI / 2).translate(0, -0.006, 0), "#3a4250", "gloss");
      for (let k = 0; k < 19; k++) { const a = (k / 19) * Math.PI * 2, rr = k === 0 ? 0 : k < 7 ? 0.028 : 0.055; Br.add(sph(0.006, Math.cos(a) * rr, -0.008, Math.sin(a) * rr, 1, 0.5, 1, 6), "#c8d0dc", "chrome"); }
      Br.add(new THREE.TorusGeometry(0.074, 0.005, 8, 40).rotateX(Math.PI / 2).translate(0, -0.04, 0), "#cfd4de", "chrome");   // the pop-filter ring
      Br.add(rod3([0.074, -0.04, 0], [0.08, -0.004, 0], 0.003, 6), "#cfd4de", "chrome");
      Br.build(rose);
      const pop = new THREE.Mesh(new THREE.CircleGeometry(0.071, 40).rotateX(Math.PI / 2).translate(0, -0.04, 0), new THREE.MeshBasicMaterial({ color: "#14121a", transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      pop.layers.set(NOINK); pop.renderOrder = 4; rose.add(pop);
      // the boom stand: a tripod behind the wall's right jamb, a pole, a boom to the rose's back + a chrome hose loop
      const back = M.clone().addScaledVector(dir, -0.07), Bs = new Batch(0.3), px = 0.18, pz = -3.0;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.4; Bs.add(rod3([px, 0.3, pz], [px + Math.cos(a) * 0.3, 0.01, pz + Math.sin(a) * 0.3], 0.01, 8), "#2a2834", "gloss"); }
      Bs.add(rod3([px, 0.0, pz], [px, 1.86, pz], 0.014, 10), "#cfd4de", "chrome");
      Bs.add(sph(0.026, px, 1.86, pz, 1, 1, 1, 12), "#2a2834", "gloss");
      Bs.add(rod3([px + 0.2, 1.94, pz - 0.02], [back.x, back.y, back.z], 0.01, 10), "#cfd4de", "chrome");
      Bs.add(sph(0.03, px + 0.24, 1.95, pz - 0.02, 1, 1, 1, 12), "#2a2834", "gloss");
      const hose = new THREE.CatmullRomCurve3([back, new THREE.Vector3(back.x + 0.06, back.y - 0.2, back.z - 0.05), new THREE.Vector3(-0.12, 1.05, -3.05), new THREE.Vector3(0.02, 0.6, -3.02), new THREE.Vector3(px - 0.02, 0.4, pz)]);
      Bs.add(new THREE.TubeGeometry(hose, 48, 0.008, 8, false), "#dfe4ec", "chrome");
      Bs.build(R);
    }
    R.traverse((o) => { o.frustumCulled = false; });
    this.update(7, 500 / 30, 500);
  }
  update(id: number, t: number, f: number) {
    const S = studioAt(id, t);
    // THE ECHO KNOB: redraw only when the quantised turn changes; the LED arc brightens as it cranks
    const turn = Math.round(S.knob * 400) / 400, glow = 0.55 + 0.45 * smooth((turn - KNOB0) / (1 - KNOB0));
    const key = `${turn}`;
    if (key !== this.echoKey) { this.echoKey = key; this.echo.set(key, (g) => drawEchoModule(g, turn, glow)); }
    // THE VU METERS + the LED ladders
    const l0 = Math.round(vuAt(f, 0) * 200) / 200, l1 = Math.round(vuAt(f, 1) * 200) / 200;
    this.vu.set(`${l0}_${l1}`, (g) => drawVU(g, [l0, l1]));
    this.lad.set(`${Math.round(f)}`, (g) => drawLadders(g, (i) => 0.12 + 0.85 * vuAt(f + i * 2.7, i % 2) * (0.7 + 0.3 * Math.sin(i * 1.3))));
    // THE FOG (the wipe), THE REC lamp (a slow breathing glow)
    const ff = inStudio(id) ? Math.round(f * 2) / 2 : 0;
    this.fog.set(`w${Math.min(ff, 800)}`, (g) => drawFog(g, ff));   // (QA-B A#8) the ghost sways: a redraw per frame
    const on = S.rec > 0.5;
    this.recMat.map = on ? this.recOn : this.recOff;
    this.recMat.color.setScalar(on ? 0.9 + 0.08 * Math.sin(t * 3.0) : 0.6);
  }
}
const cylX2 = (r: number, h: number, x: number, y: number, z: number) => { const g = new THREE.CylinderGeometry(r, r, h, 16); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
