// OWNER: agent b (interior). BRAIN HQ props (HEAD place, shot 3; WORLD coords), pure functions of (id, t):
//   the operator's DESK (OPDESK_AT, base centre; top 0.74): a retro teal console (toggles, a lamp bank: calm green -> RED ALERT
//     red frame-pair blink), a hazard "FIRE!" plate on its front under the button, a mug + a clipboard on the left;
//   THE BIG RED FIRE BUTTON (FIRE_AT = the dome's top centre): a hazard-striped pedestal, a chrome collar, a glossy red dome under
//     a flip-up amber safety cover (it flips open on the alarm, 346-353, springy); the dome SQUASHES on hqAt.press (366-376) and
//     the whole desk jolts;
//   THE ALARM BEACON (ALARM_AT = the dome's centre): a wall bracket, a chrome base, a red glass dome with a spinning chrome
//     reflector + bulb inside a wire cage: dark -> spinning + glowing HDR red on hqAt.alarm (brighter as the reflector faces us);
//   THE EYES SCREEN (EYES_AT, EYES_W x EYES_H, on the back wall): what BEAN sees: the hall audience STARING (props_draw
//     drawEyes); RED ALERT: a red wash + a flashing red frame + a warning triangle (redraws only on change).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { HEAD, HQ_FLOOR, HQ_BACK, EYES_W, EYES_H, hqAt, FPS } from "./story";
import { Dyn } from "./props_tex";
import { drawEyes, firePlateTex } from "./props_draw";
import { Batch, tmat, glassMat, pmat, cylY, cylZ, cylX, sph, rod3, boxG } from "./body_mat";
import { rbox, TAU, spr, hash, sm } from "./body_kit";

export type HqAt = { DESK: [number, number, number]; FIRE: [number, number, number]; ALARM: [number, number, number]; EYES: [number, number, number] };
const DESK_H = 0.74;
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.45) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow)); m.frustumCulled = false; return m; };

export class HqProps {
  root = new THREE.Group();
  private desk = new THREE.Group(); private dome = new THREE.Group(); private cover = new THREE.Group();
  private lamps: THREE.MeshPhongMaterial[] = []; private refl = new THREE.Group(); private domeM: THREE.MeshBasicMaterial; private bulbM: THREE.MeshBasicMaterial;
  private eyes = new Dyn(1024, 672);
  private A: HqAt;
  constructor(A: HqAt) {
    this.A = A;
    const R = this.root, D = A.DESK, B = new Batch(0.3), dx = 0, dz = 0, TOP = DESK_H;
    // ================= the DESK (built local to its group at OPDESK_AT) =================
    B.add(rbox(1.64, 0.06, 0.74, 0.025).translate(dx, TOP - 0.03, dz), "#c98542", "gloss");
    B.add(rbox(1.64, 0.02, 0.03, 0.01).translate(dx, TOP - 0.012, dz + 0.37), "#e8b84a", "brass");
    B.add(rbox(1.52, 0.62, 0.1, 0.05).translate(dx, 0.38, dz + 0.27), "#2f7f86", "gloss");
    for (const sx of [-1, 1]) B.add(rbox(0.06, 0.7, 0.66, 0.02).translate(dx + sx * 0.78, 0.36, dz), "#a86a34", "gloss");
    B.add(rbox(1.56, 0.06, 0.62, 0.02).translate(dx, 0.04, dz), "#8a5a2a", "paint");
    // the toggle row + the lamp bank on the console's sloped back riser (operator side faces -z; we see its back: put them on the front panel)
    const Fz = dz + 0.325;
    for (let i = 0; i < 12; i++) {
      const x = dx - 0.66 + i * 0.12, y = 0.56, tilt = hash(i, 3.3) > 0.5 ? 0.55 : -0.25;
      if (Math.abs(x - (dx + 0.45)) < 0.32) continue;   // the FIRE plate sits there
      B.add(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 12).rotateX(Math.PI / 2).translate(x, y, Fz), "#e8c56a", "brass");
      const stem = new THREE.CylinderGeometry(0.01, 0.012, 0.065, 8); stem.translate(0, 0.0325, 0); stem.rotateX(Math.PI / 2 + tilt); stem.translate(x, y, Fz + 0.008); B.add(stem, "#dfe4ee", "chrome");
      B.add(new THREE.SphereGeometry(0.018, 10, 8).translate(x, y + 0.06 * Math.sin(-tilt) * 0.5, Fz + 0.06 * Math.cos(tilt) + 0.01), ["#ff5a4a", "#ffd23a", "#58d27a", "#5a9aff"][i % 4], "gloss");
    }
    for (let i = 0; i < 7; i++) {
      const x = dx - 0.66 + i * 0.12, y = 0.3;
      B.add(new THREE.TorusGeometry(0.04, 0.011, 8, 18).translate(x, y, Fz + 0.005), "#e8c56a", "brass");
      const m = new THREE.MeshPhongMaterial({ color: "#2c2c34", specular: new THREE.Color(1, 1, 1), shininess: 100 });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), m); l.position.set(x, y, Fz + 0.003); this.desk.add(l); this.lamps.push(m);
    }
    for (let i = 0; i < 5; i++) B.add(rbox(0.6, 0.016, 0.012, 0.006).translate(dx - 0.36, 0.12 + i * 0.03, Fz + 0.002), "#1f5a60", "matte");
    // the FIRE! plate on the front under the button
    const fp = plane(0.56, 0.197, firePlateTex(), 0.5); fp.position.set(A.FIRE[0] - D[0], 0.38, Fz + 0.006); this.desk.add(fp);
    // a mug (with a little heart) + a clipboard on the left of the desk top
    B.add(cylY(0.05, 0.11, dx - 0.6, TOP + 0.055, dz + 0.05, 20), "#fff6ea", "gloss");
    B.add(new THREE.TorusGeometry(0.032, 0.01, 8, 16).translate(dx - 0.6 - 0.055, TOP + 0.06, dz + 0.05).rotateY(0), "#fff6ea", "gloss");
    B.add(cylY(0.044, 0.006, dx - 0.6, TOP + 0.1, dz + 0.05, 20), "#5a3420", "matte");
    B.add(sph(0.016, dx - 0.6, TOP + 0.06, dz + 0.1, 1, 1, 0.3, 8), "#e8302a", "gloss");
    B.add(rbox(0.24, 0.012, 0.32, 0.01).rotateY(0.2).translate(dx - 0.25, TOP + 0.006, dz - 0.05), "#a8743a", "paint");
    B.add(rbox(0.2, 0.006, 0.26, 0.003).rotateY(0.2).translate(dx - 0.25, TOP + 0.015, dz - 0.04), "#fffaf0", "paint");
    B.add(rbox(0.09, 0.014, 0.03, 0.005).rotateY(0.2).translate(dx - 0.22, TOP + 0.02, dz - 0.19), "#cfd4de", "chrome");
    // ================= the FIRE BUTTON pedestal (local to the desk) =================
    const fx = A.FIRE[0] - D[0], fz = A.FIRE[2] - D[2];
    for (let k = 0; k < 12; k++) B.add(new THREE.CylinderGeometry(0.16, 0.17, 0.04, 6, 1, false, (k / 12) * TAU, TAU / 12).translate(fx, TOP + 0.02, fz), k % 2 ? "#1d1a20" : "#ffcc1e", "gloss");
    B.add(cylY(0.125, 0.02, fx, TOP + 0.05, fz, 28), "#dfe4ee", "chrome");
    B.add(rbox(0.32, 0.03, 0.03, 0.01).translate(fx, TOP + 0.055, fz - 0.16), "#3a3640", "paint");   // the cover's hinge bar
    B.build(this.desk);
    const Bd = new Batch(0.36); Bd.add(sph(0.11, 0, 0, 0, 1, 0.55, 1, 32), "#ff2620", "gloss"); Bd.add(sph(0.03, -0.035, 0.04, 0.03, 1, 0.5, 1, 10), "#ffb0a8", "gloss"); Bd.build(this.dome);
    this.dome.position.set(fx, TOP + 0.06, fz); this.desk.add(this.dome);
    // the amber flip-up safety cover (hinged on its back edge)
    const cg = new THREE.Mesh(rbox(0.3, 0.13, 0.3, 0.03), glassMat("#ffcf5a", 0.32, 0.5, "blcover")); cg.layers.set(NOINK); cg.renderOrder = 4; cg.position.set(0, 0.065, 0.15); this.cover.add(cg);
    const Bk = new Batch(0.3); Bk.add(rbox(0.3, 0.012, 0.012, 0.004).translate(0, 0.125, 0.29), "#ffcc1e", "gloss"); Bk.build(this.cover);
    this.cover.position.set(fx, TOP + 0.04, fz - 0.15); this.cover.visible = false; this.desk.add(this.cover);   // (qa) dropped: the flipped-up cover read as a floating block + hid her fist
    this.desk.position.set(...D); R.add(this.desk);
    // ================= THE ALARM BEACON =================
    const Al = A.ALARM, Ba = new Batch(0.3), yb = Al[1] - 0.2, wz = HEAD[2] + HQ_BACK + 0.04;
    Ba.add(rbox(0.36, 0.3, 0.04, 0.02).translate(Al[0], yb - 0.12, wz), "#3a3640", "paint");
    Ba.add(rod3([Al[0], yb - 0.12, wz + 0.02], [Al[0], yb - 0.12, Al[2]], 0.035, 12), "#9aa0ac", "chrome");
    Ba.add(rod3([Al[0], yb - 0.12, Al[2]], [Al[0], yb - 0.02, Al[2]], 0.035, 12), "#9aa0ac", "chrome");
    Ba.add(cylY(0.21, 0.09, Al[0], yb, Al[2], 32, 0.23), "#cfd4de", "chrome");
    Ba.add(new THREE.TorusGeometry(0.205, 0.016, 8, 36).rotateX(Math.PI / 2).translate(Al[0], yb + 0.05, Al[2]), "#ffcc1e", "gloss");
    for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; Ba.add(rod3([Al[0] + Math.cos(a) * 0.205, yb + 0.05, Al[2] + Math.sin(a) * 0.205], [Al[0] + Math.cos(a) * 0.205, yb + 0.43, Al[2] + Math.sin(a) * 0.205], 0.011, 6), "#dfe4ee", "chrome"); }
    Ba.add(new THREE.TorusGeometry(0.205, 0.013, 8, 36).rotateX(Math.PI / 2).translate(Al[0], yb + 0.43, Al[2]), "#dfe4ee", "chrome");
    Ba.add(rod3([Al[0] - 0.205, yb + 0.43, Al[2]], [Al[0] + 0.205, yb + 0.43, Al[2]], 0.011, 6), "#dfe4ee", "chrome");
    Ba.add(rod3([Al[0], yb + 0.43, Al[2] - 0.205], [Al[0], yb + 0.43, Al[2] + 0.205], 0.011, 6), "#dfe4ee", "chrome");
    Ba.build(R);
    this.domeM = new THREE.MeshBasicMaterial({ color: "#a8141c", transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false });   // (qa) self-lit red glass (the phong dome read white / unlit)
    const dg = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.12, 10, 32), this.domeM); dg.position.set(Al[0], yb + 0.05 + 0.06 + 0.06, Al[2]); dg.scale.set(1, 1, 1); dg.renderOrder = 4; dg.layers.set(NOINK); R.add(dg);
    this.bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 0.15, 0.1), toneMapped: false });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 10), this.bulbM); bulb.position.set(0, 0.0, 0); this.refl.add(bulb);
    const Br = new Batch(0.4); Br.add(new THREE.CylinderGeometry(0.13, 0.13, 0.2, 20, 1, true, Math.PI / 2, Math.PI).translate(0, 0, 0), "#f4f6fa", "chrome"); Br.build(this.refl);
    (this.refl.children[this.refl.children.length - 1] as THREE.Mesh).material = pmat("chrome", THREE.DoubleSide, 0.4);
    this.refl.position.set(Al[0], yb + 0.17, Al[2]); R.add(this.refl);
    // ================= THE EYES SCREEN =================
    const E = A.EYES, Be = new Batch(0.3);
    Be.add(rbox(EYES_W + 0.22, EYES_H + 0.22, 0.08, 0.05).translate(E[0], E[1], E[2] - 0.02), "#3a4256", "gloss");
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) Be.add(sph(0.026, E[0] + sx * (EYES_W / 2 + 0.07), E[1] + sy * (EYES_H / 2 + 0.07), E[2] + 0.025, 1, 1, 1, 10), "#dfe4ee", "chrome");
    Be.add(cylZ(0.05, 0.05, E[0] + EYES_W / 2 + 0.03, E[1] + EYES_H / 2 + 0.2, E[2], 20), "#cfd4de", "chrome");   // a little camera eye on top
    Be.add(sph(0.028, E[0] + EYES_W / 2 + 0.03, E[1] + EYES_H / 2 + 0.2, E[2] + 0.03, 1, 1, 0.6, 12), "#1a1424", "gloss");
    Be.build(R);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(EYES_W, EYES_H), new THREE.MeshBasicMaterial({ map: this.eyes.tex, toneMapped: false })); scr.position.set(E[0], E[1], E[2] + 0.025); scr.frustumCulled = false; R.add(scr);
    R.traverse((o) => { o.frustumCulled = false; });
    void cylX; void boxG; void HQ_FLOOR;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const Hq = hqAt(id, t), al = Hq.alarm;
    // lamp bank: calm green -> RED ALERT red, alternating on 6-frame pairs
    const blk = Math.floor(f / 6) % 2, gr = new THREE.Color("#3ad86a"), rd = new THREE.Color("#ff2a2a");
    this.lamps.forEach((m, i) => { const on = al > 0.5 ? ((i + blk) % 2 ? 1 : 0.25) : 0.85; m.color.copy(gr).lerp(rd, al).multiplyScalar(0.4 + 0.6 * on); m.emissive.copy(gr).lerp(rd, al).multiplyScalar(0.9 * on); });
    // the safety cover flips open on the alarm (springy), the dome squashes on the press, the desk jolts
    const tc = t - 346 / FPS; this.cover.rotation.x = id === 3 && tc > 0 ? -1.95 * Math.min(1.08, spr(tc, 5, 15)) : 0;
    this.dome.scale.set(1 + 0.18 * Hq.press, 1 - 0.62 * Hq.press, 1 + 0.18 * Hq.press);
    const tp = t - 368 / FPS, jolt = id === 3 && tp > 0 ? Math.exp(-tp * 12) * Math.sin(tp * 60) : 0;
    this.desk.position.set(this.A.DESK[0], this.A.DESK[1] - 0.012 * Math.abs(jolt), this.A.DESK[2]);
    // the beacon: spins up on the alarm; the dome glows brighter as the reflector faces the camera
    const ta = Math.max(0, t - 335 / FPS), spin = 13 * (ta - 0.12 * (1 - Math.exp(-ta / 0.12))) * sm(al * 3);
    this.refl.rotation.y = spin;
    const Al = this.A.ALARM, toCam = Math.atan2(cam.position.x - Al[0], cam.position.z - Al[2]), face = Math.max(0, Math.cos(spin - toCam));
    const k = al * (0.55 + 0.45 * face);
    this.domeM.color.setRGB(0.3 + 0.4 * k, 0.0, 0.015);   // (qa) a saturated RED glass, brighter when the reflector faces us (HDR values washed out to pink-white under the alarm grade)
    this.bulbM.color.setRGB(0.6 + 0.5 * al, 0.15 + 0.75 * al, 0.1 + 0.25 * al);   // (qa) a hot yellow-white filament inside the deep red glass
    // the EYES screen: calm -> alarm (frame-pair flash every 6 frames)
    const flash = al > 0.05 ? Math.floor(f / 6) % 2 : 0, ak = Math.round(al * 4) / 4;
    this.eyes.set(`${ak}|${flash}`, (g) => drawEyes(g, 1024, 672, ak, flash));
  }
}
