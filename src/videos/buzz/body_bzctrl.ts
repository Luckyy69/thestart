// OWNER: agent b (interior / props). THE MESSAGE CONTROL ROOM's gag machines (local to HEAD; shot 2):
//   MsgLamp   THE "NEW MESSAGE?" LAMP: a brass wall bracket + base ring, a big glass DOME facing the lens behind a brass cage (smoky grey while
//             off: the worker begs at it 247-290), the hot red-orange flash from the SLAM 330 (ctrlAt.lamp 0.55 / 1 at 3 Hz) + a glow;
//             under it the cream LABEL plate "NEW" / "MESSAGE?" (two lines: the biggest letters the wall allows).
//   BodyMap   THE BODY-MAP BOARD: a wood frame, BEAN's friendly front outline on a pale grid, little amber bulbs, THE ARM SPOT (a bigger bulb
//             in a red target ring on the map's UPPER ARM: sparks hot on "twitch" 312), a red wire up to THE TINY BELL (a brass bell on a wall
//             bracket: swings on ctrlAt.bell); every bulb flashes on the slam 330.
//   Console   THE CONSOLE (honey wood, a recessed button bay in the middle so the tilted cap clears the top, knobs, toggles, little lamp
//             buttons) + THE BIG "BUZZ!" BUTTON (a chrome column + collar, a glossy cherry cap with "BUZZ!" tilted to the lens; it sinks
//             ALONG ITS AXIS on ctrlAt.press 328-352) + the "BUZZ!" PLATE on the console front.
//   Monitor   the wall monitor: a chunky teal housing, a cool cyan chat-bubble feed (drawBubble rows) scrolling on cyc().
import * as THREE from "three";
import { BZ_PAL, V3, BUZZ_BTN_R, BUZZ_BTN_TILT, BELL_R, MON_W, MON_H, CONSOLE_W, CONSOLE_D, HD_BACK_Z } from "./story";
import { Batch, cylY, sph, sweep } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, extrude, rrShape, lathe, glowDot, glintSprite, mixHex } from "./body_bzkit";
import { msgLabelTex, bodyMapTex, MAP_BULBS, feedTex, capTopTex, plateTex } from "./body_bzart";

// ---------------------------------------------------------------- layout (HEAD-local metres; see body.ts CONTRACT NOTES)
/** the "NEW MESSAGE?" plate: centre + size (two lines; clear of the dome above and the monitor to its right) */
export const MSG_PLATE = { c: [-0.8, 1.41, HD_BACK_Z + 0.08] as V3, w: 1.2, h: 0.46 };
/** the dome glass radius */
export const DOME_R = 0.27;
/** the console-front "BUZZ!" plate: centre y + size (the console front z is CONSOLE_L z + CONSOLE_D / 2) */
export const PLATE = { y: 0.42, w: 0.92, h: 0.36 };
/** the recessed button bay in the console top (x0..x1, back z0..front z1, floor y) */
export const BAY = { x0: -0.3, x1: 0.4, z0: -0.525, z1: -0.125, y: 0.62 };
/** the cap's axis (unit, HEAD-local): the cap faces up + toward the lens */
export const BTN_AXIS: V3 = [0, Math.cos(BUZZ_BTN_TILT), Math.sin(BUZZ_BTN_TILT)];
const CAP_H = 0.07;
const LAMP_COLS = ["#ff6a3a", "#ffd23a", "#7af0ff"];

// ---------------------------------------------------------------- THE "NEW MESSAGE?" LAMP
export class MsgLamp {
  root = new THREE.Group();
  private off: THREE.Mesh; private on: THREE.Mesh; private glow: THREE.Sprite; private filament: THREE.Mesh;
  /** c = the dome's centre (MSG_LAMP_C): the dome stands UP on a brass base on a wall shelf bracket (a classic alarm beacon: its
   *  silhouette reads as "a lamp" from the front cameras) */
  constructor(c: V3) {
    const r = this.root, R = DOME_R, baseY = -R * 0.55, zc = c[2], wallZ = HD_BACK_Z - zc;
    r.position.set(c[0], c[1], zc);
    const B = new Batch(0.25);
    // the wall shelf bracket (brass): a back plate, a shelf disc, a curved strut under it
    B.add(rbox(0.22, 0.22, 0.03, 0.012).translate(0, baseY - 0.1, wallZ + 0.015), BZ_PAL.brass, "brass");
    B.add(cylY(R + 0.07, 0.035, 0, baseY - 0.07, 0, 48), BZ_PAL.bellDk, "brass");
    const strut = new THREE.CatmullRomCurve3([[0, baseY - 0.26, wallZ + 0.03], [0, baseY - 0.2, wallZ * 0.45], [0, baseY - 0.1, -0.02]].map((p) => new THREE.Vector3(...(p as V3))));
    const prof: [number, number][] = []; for (let k = 0; k < 8; k++) { const q = (k / 8) * Math.PI * 2; prof.push([Math.cos(q) * 0.018, Math.sin(q) * 0.018]); }
    B.add(sweep(strut, 16, prof, true), BZ_PAL.bellDk, "brass");
    // the base (a stepped brass drum) + the cage: 5 meridian ribs over the dome, a top knob
    B.add(lathe([[0, baseY - 0.055], [R + 0.05, baseY - 0.055], [R + 0.055, baseY - 0.03], [R + 0.03, baseY - 0.01], [R + 0.02, baseY + 0.012], [0, baseY + 0.012]], 48), BZ_PAL.brass, "brass");
    const rib: [number, number][] = []; for (let k = 0; k < 8; k++) { const q = (k / 8) * Math.PI * 2; rib.push([Math.cos(q) * 0.012, Math.sin(q) * 0.012]); }
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + ((i + 0.5) / 5) * Math.PI, pts: THREE.Vector3[] = [];   // the front half only (the back half hides in the wall's shade)
      for (let j = 0; j <= 14; j++) { const t = (j / 14) * (Math.PI / 2) * 0.97, Rr = R + 0.016; pts.push(new THREE.Vector3(Math.sin(a) * Math.cos(t) * Rr, baseY + 0.012 + Math.sin(t) * Rr, Math.cos(a) * Math.cos(t) * Rr)); }
      B.add(sweep(new THREE.CatmullRomCurve3(pts), 24, rib, true), BZ_PAL.brass, "brass");
    }
    B.add(sph(0.035, 0, baseY + 0.012 + R + 0.02, 0, 1, 0.8, 1, 16), BZ_PAL.brass, "brass");
    B.build(r);
    // the dome: OFF = smoky glossy grey (opaque, ink-lined); ON = hot red-orange
    const dome = new THREE.SphereGeometry(R, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2); dome.translate(0, baseY + 0.012, 0);
    this.off = mk(dome, colMat(BZ_PAL.msgLamp, { shininess: 120, specular: new THREE.Color(1, 0.95, 0.95) }, 0.08), false); r.add(this.off);
    this.on = mk(dome.clone(), hotMat(BZ_PAL.msgLampOn, 2), false); this.on.visible = false; r.add(this.on);
    // a dead bulb shape faintly showing inside the smoke (a darker round blob low in the dome)
    this.filament = mk(sph(R * 0.36, 0, baseY + R * 0.42, R * 0.62, 1, 1.1, 0.35, 20), hotMat("#4a3e46", 1), false); r.add(this.filament);
    this.glow = glowDot("msglamp", "rgba(255,200,150,1)", "rgba(255,90,40,0.45)"); this.glow.position.set(0, baseY + R * 0.45, 0.12); r.add(this.glow);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(lit: number) {
    const on = lit > 0.01;
    this.off.visible = !on; this.on.visible = on; this.filament.visible = !on;
    if (on) (this.on.material as THREE.MeshBasicMaterial).color.copy(mixHex("#ff3a1a", BZ_PAL.msgLampOn, lit)).multiplyScalar(0.8 + 2.2 * lit);
    this.glow.visible = on; (this.glow.material as THREE.SpriteMaterial).opacity = 0.9 * lit; this.glow.scale.setScalar(0.9 + 1.0 * lit);
  }
}
export class MsgPlate {
  root = new THREE.Group();
  constructor() {
    const r = this.root, { c, w, h } = MSG_PLATE; r.position.set(...c);
    const back = mk(extrude(rrShape(w + 0.04, h + 0.04, 0.05), 0.03, 0.008), colMat(BZ_PAL.bellDk, { shininess: 70 }, 0.1)); back.position.z = -0.01; r.add(back);
    const face = mk(new THREE.PlaneGeometry(w, h), texMat(msgLabelTex(), 0.34), false); face.position.z = 0.0075; r.add(face);
  }
}

// ---------------------------------------------------------------- THE BODY-MAP BOARD + THE ARM SPOT + THE TINY BELL
export class BodyMap {
  root = new THREE.Group();
  private bulbs: THREE.Mesh[] = []; private spot: THREE.Mesh; private spotGlow: THREE.Sprite; private glint: THREE.Sprite; bell = new THREE.Group();
  /** C = the board centre, spot = THE ARM SPOT, bellC = the bell's pivot (HEAD-local), W x H */
  constructor(C: V3, W: number, H: number, spot: V3, bellC: V3) {
    const r = this.root;
    const g = new THREE.Group(); g.position.set(...C); r.add(g);
    const spotL: [number, number] = [spot[0] - C[0], spot[1] - C[1]];
    // the wood frame + the face
    const fr = rrShape(W + 0.09, H + 0.09, 0.05); fr.holes.push(rrShape(W - 0.01, H - 0.01, 0.02));
    g.add(mk(extrude(fr, 0.05, 0.012), colMat(BZ_PAL.consoleDk, { shininess: 50 }, 0.12)));
    const face = mk(new THREE.PlaneGeometry(W, H), texMat(bodyMapTex(spotL), 0.3), false); face.position.z = -0.004; g.add(face);
    // the little bulbs (amber; off = dull)
    for (const [x, y] of MAP_BULBS) { const b = mk(sph(0.021, 0, 0, 0, 1, 1, 0.7, 14), hotMat(BZ_PAL.bulbOff, 1), false); b.position.set(x, y, 0.012); g.add(b); this.bulbs.push(b); }
    // THE ARM SPOT (a bigger bulb + a brass socket ring)
    const sock = mk(new THREE.TorusGeometry(0.036, 0.01, 8, 28), colMat(BZ_PAL.brass, { shininess: 90 }, 0.15), false); sock.position.set(spot[0], spot[1], spot[2] - 0.004); r.add(sock);
    this.spot = mk(sph(0.032, 0, 0, 0, 1, 1, 0.75, 18), hotMat(BZ_PAL.bulbOff, 1), false); this.spot.position.set(...spot); r.add(this.spot);
    this.spotGlow = glowDot("armspot", "rgba(255,255,230,1)", "rgba(255,200,60,0.5)"); this.spotGlow.position.set(spot[0], spot[1], spot[2] + 0.03); r.add(this.spotGlow);
    this.glint = glintSprite(); this.glint.position.set(spot[0], spot[1], spot[2] + 0.04); r.add(this.glint);
    // the red wire: from the spot up the board face, over the frame top, up the wall to the bell bracket
    const top = C[1] + H / 2 + 0.05, wz = HD_BACK_Z + 0.02, fz = C[2] + 0.02;
    const brY = bellC[1] + 0.07;
    const path = new THREE.CatmullRomCurve3([
      [spot[0] + 0.03, spot[1] + 0.03, fz], [spot[0] + 0.045, spot[1] + 0.12, fz], [spot[0] + 0.03, top - 0.08, fz], [spot[0] + 0.01, top + 0.01, fz - 0.01],
      [bellC[0] - 0.02, top + 0.05, wz + 0.02], [bellC[0] - 0.04, brY - 0.02, wz],
    ].map((p) => new THREE.Vector3(...(p as V3))));
    const prof: [number, number][] = []; for (let k = 0; k < 8; k++) { const q = (k / 8) * Math.PI * 2; prof.push([Math.cos(q) * 0.006, Math.sin(q) * 0.006]); }
    const B = new Batch(0.25);
    B.add(sweep(path, 48, prof, true), "#e0303a", "rubber");
    // the bell bracket: a wall rosette + an arm out to the pivot
    B.add(cylY(0.035, 0.02, 0, 0, 0, 20).rotateX(Math.PI / 2).translate(bellC[0], brY, HD_BACK_Z + 0.01), BZ_PAL.brass, "brass");
    B.add(new THREE.CylinderGeometry(0.009, 0.009, bellC[2] - HD_BACK_Z, 10).rotateX(Math.PI / 2).translate(bellC[0], brY, (bellC[2] + HD_BACK_Z) / 2), BZ_PAL.bellDk, "brass");
    B.add(new THREE.CylinderGeometry(0.008, 0.008, brY - bellC[1], 10).translate(bellC[0], (brY + bellC[1]) / 2, bellC[2]), BZ_PAL.bellDk, "brass");
    B.build(r);
    // THE TINY BELL (pivot at bellC; swings about z)
    this.bell.position.set(...bellC); r.add(this.bell);
    const R = BELL_R, Bb = new Batch(0.3);
    Bb.add(sph(0.014, 0, -0.004, 0, 1, 1, 1, 12), BZ_PAL.bellDk, "brass");
    Bb.add(lathe([[0, -0.012], [R * 0.32, -0.016], [R * 0.52, -0.04], [R * 0.66, -0.08], [R * 0.86, -0.115], [R, -0.13], [R * 0.98, -0.138], [0, -0.138]], 36), BZ_PAL.bell, "brass");
    Bb.add(sph(0.017, 0, -0.148, 0, 1, 1, 1, 12), BZ_PAL.bellDk, "brass");
    Bb.build(this.bell);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** spark (0..1 the arm spot), flash (0..1 every bulb: the slam), swing (rad) */
  update(spark: number, flash: number, swing: number) {
    for (const b of this.bulbs) (b.material as THREE.MeshBasicMaterial).color.copy(mixHex(BZ_PAL.bulbOff, BZ_PAL.bulbOn, flash)).multiplyScalar(1 + 2.2 * flash);
    const k = Math.max(spark, flash);
    (this.spot.material as THREE.MeshBasicMaterial).color.copy(mixHex(BZ_PAL.bulbOff, "#fff6c0", k)).multiplyScalar(1 + 4 * k);
    this.spotGlow.visible = k > 0.01; (this.spotGlow.material as THREE.SpriteMaterial).opacity = k; this.spotGlow.scale.setScalar(0.12 + 0.34 * k);
    this.glint.visible = spark > 0.05; (this.glint.material as THREE.SpriteMaterial).opacity = spark; this.glint.scale.setScalar(0.08 + 0.3 * spark); this.glint.material.rotation = 0.4 * spark;
    this.bell.rotation.z = swing;
  }
}

// ---------------------------------------------------------------- THE CONSOLE + THE BUZZ! BUTTON + THE PLATE
export class Console {
  root = new THREE.Group();
  private cap = new THREE.Group(); private capTop: THREE.MeshPhongMaterial; private capSide: THREE.MeshPhongMaterial; private lamps: THREE.Mesh[] = [];
  /** foot = CONSOLE_L (front-centre foot line; its z is the console's centre z), C0 = the cap's top centre at rest */
  constructor(foot: V3, C0: V3) {
    const r = this.root, W = CONSOLE_W, D = CONSOLE_D, cz = foot[2], z0 = cz - D / 2, z1 = cz + D / 2, TOP = 0.8, LOW = BAY.y;
    const B = new Batch(0.2), wood = BZ_PAL.console, dark = BZ_PAL.consoleDk;
    const box = (w: number, h: number, d: number, x: number, y: number, z: number, col: string, rad = 0.025, k: "paint" | "gloss" | "matte" = "paint") => B.add(rbox(w, h, d, rad).translate(x, y, z), col, k);
    box(W + 0.03, 0.07, D + 0.03, 0, 0.035, cz, dark, 0.02);                                     // the kick plinth
    box(W, LOW - 0.06, D, 0, 0.06 + (LOW - 0.06) / 2, cz, wood, 0.035);                           // the lower body
    const lx0 = -W / 2, rx1 = W / 2, h = TOP - LOW + 0.03, yc = LOW - 0.03 + h / 2;
    box(BAY.x0 - lx0, h, D, (lx0 + BAY.x0) / 2, yc, cz, wood);                                     // the left bank
    box(rx1 - BAY.x1, h, D, (BAY.x1 + rx1) / 2, yc, cz, wood);                                     // the right bank
    box(BAY.x1 - BAY.x0 + 0.02, h, z1 - BAY.z1, (BAY.x0 + BAY.x1) / 2, yc, (BAY.z1 + z1) / 2, wood); // the front rail
    box(BAY.x1 - BAY.x0 + 0.02, h, BAY.z0 - z0, (BAY.x0 + BAY.x1) / 2, yc, (z0 + BAY.z0) / 2, wood); // the back rail
    box(BAY.x1 - BAY.x0, 0.02, BAY.z1 - BAY.z0, (BAY.x0 + BAY.x1) / 2, LOW + 0.005, (BAY.z0 + BAY.z1) / 2, "#3a2a3a", 0.008, "matte"); // the bay floor
    // inlaid dark-wood tops on the banks + a trim strip along the front top edge
    box(BAY.x0 - lx0 - 0.07, 0.012, D - 0.07, (lx0 + BAY.x0) / 2, TOP + 0.003, cz, dark, 0.005);
    box(rx1 - BAY.x1 - 0.07, 0.012, D - 0.07, (BAY.x1 + rx1) / 2, TOP + 0.003, cz, dark, 0.005);
    box(W + 0.01, 0.035, 0.03, 0, TOP - 0.02, z1 - 0.005, dark, 0.012);
    // the right bank: 3 round knobs (front) + 2 little dials; the left bank: 2 toggles at the back (the mug + biscuits are props)
    for (let i = 0; i < 3; i++) {
      const x = 0.5 + i * 0.12, z = cz + 0.13;
      B.add(cylY(0.038, 0.04, x, TOP + 0.03, z, 24), "#f4e4c8", "gloss");
      B.add(cylY(0.03, 0.012, x, TOP + 0.055, z, 24), ["#e0303a", "#4ad86a", "#3a84c0"][i], "gloss");
    }
    for (let i = 0; i < 2; i++) {
      const x = 0.55 + i * 0.16, z = cz - 0.1;
      B.add(cylY(0.055, 0.018, x, TOP + 0.012, z, 28), "#3a3448", "gloss");
      B.add(cylY(0.045, 0.006, x, TOP + 0.024, z, 28), "#fff4dc", "paint");
      B.add(rbox(0.008, 0.004, 0.04, 0.002).translate(x, TOP + 0.03, z - 0.012), BZ_PAL.ink, "paint");
    }
    for (let i = 0; i < 2; i++) {
      const x = -0.75 + i * 0.1, z = cz - 0.17;
      B.add(rbox(0.06, 0.02, 0.08, 0.008).translate(x, TOP + 0.012, z), "#c8ccd8", "chrome");
      B.add(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 10).rotateX(-0.5).translate(x, TOP + 0.04, z + 0.012), "#c8ccd8", "chrome");
      B.add(sph(0.016, x, TOP + 0.062, z + 0.024, 1, 1, 1, 12), i ? "#4ad86a" : "#e0303a", "gloss");
    }
    // THE BUTTON's column + housing (chrome) rising out of the bay
    const [cx, , czb] = C0;
    B.add(cylY(0.1, 0.22, cx, LOW + 0.11, czb - 0.06, 32), "#b8bcc8", "chrome");
    B.build(r);
    // the little lamp buttons along the right bank's back edge (they blink on the slam)
    for (let i = 0; i < 3; i++) { const m = mk(sph(0.022, 0, 0, 0, 1, 0.6, 1, 14), hotMat(["#ff6a3a", "#ffd23a", "#7af0ff"][i], 0.7), false); m.position.set(0.5 + i * 0.12, TOP + 0.012, cz - 0.2); r.add(m); this.lamps.push(m); }
    // the tilted head (origin = the cap's top centre at rest; +y = the cap axis)
    const head = new THREE.Group(); head.position.set(...C0); head.rotation.x = BUZZ_BTN_TILT; r.add(head);
    const R = BUZZ_BTN_R, Bh = new Batch(0.2);
    Bh.add(lathe([[R + 0.012, -CAP_H - 0.005], [R + 0.035, -CAP_H - 0.012], [R + 0.04, -CAP_H - 0.03], [R + 0.03, -CAP_H - 0.045], [0.11, -CAP_H - 0.06], [0.0, -CAP_H - 0.06]], 56), "#d8dce6", "chrome");
    Bh.add(lathe([[R + 0.004, -CAP_H - 0.04], [R + 0.012, -CAP_H - 0.04], [R + 0.012, -CAP_H + 0.01], [R + 0.004, -CAP_H + 0.01]], 56), "#2a1a2a", "matte");
    Bh.add(cylY(0.1, 0.05, 0, -CAP_H - 0.085, 0, 28), "#b8bcc8", "chrome");
    Bh.build(head);
    // THE CAP (sinks along the axis)
    head.add(this.cap);
    this.capSide = colMat(BZ_PAL.btn, { shininess: 90, specular: new THREE.Color(0.6, 0.55, 0.55) }, 0.14);
    this.cap.add(mk(lathe([[0, -CAP_H], [R, -CAP_H], [R, -0.012], [R - 0.004, -0.003], [R - 0.014, 0]], 64), this.capSide));
    this.capTop = texMat(capTopTex(), 0.3, { shininess: 90, specular: new THREE.Color(0.5, 0.45, 0.45) });
    const tg = new THREE.CircleGeometry(R - 0.013, 64); tg.rotateX(-Math.PI / 2);
    const tm = mk(tg, this.capTop, false); tm.position.y = 0.0004; this.cap.add(tm);
    // THE PLATE on the console front
    const pg = new THREE.Group(); pg.position.set(C0[0], PLATE.y, z1 + 0.004); r.add(pg);
    pg.add(mk(extrude(rrShape(PLATE.w + 0.03, PLATE.h + 0.03, 0.05), 0.016, 0.005), colMat(BZ_PAL.ink, {}, 0.05)));
    const pf = mk(new THREE.PlaneGeometry(PLATE.w, PLATE.h), texMat(plateTex(), 0.42, { shininess: 60 }), false); pf.position.z = 0.0085; pg.add(pf);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** press (0..1 the cap sinks 0.05 m along its axis), slam (envelope: the cap + the little lamps flash), lit (the msg lamp: the lamps blink with it) */
  update(press: number, slam: number, lit: number) {
    this.cap.position.y = -0.05 * press;
    this.cap.scale.set(1 + 0.04 * slam, 1 - 0.12 * slam, 1 + 0.04 * slam);
    const e = 0.3 + 0.9 * slam; this.capTop.emissive.setRGB(e, e, e); this.capSide.emissive.set(BZ_PAL.btn).multiplyScalar(0.14 + 0.6 * slam);
    this.lamps.forEach((m, i) => { const on = lit <= 0 ? 0 : (i % 2 === 0) === (lit > 0.8) ? 1 : 0.2; (m.material as THREE.MeshBasicMaterial).color.set(LAMP_COLS[i]).multiplyScalar(0.7 + 2 * on); });
  }
}

// ---------------------------------------------------------------- THE MONITOR
export class Monitor {
  root = new THREE.Group();
  private tex = feedTex();
  constructor(c: V3) {
    const r = this.root; r.position.set(...c);
    const B = new Batch(0.2);
    B.add(rbox(MON_W, MON_H, 0.09, 0.045).translate(0, 0, -0.005), "#1e4a5a", "gloss");
    B.add(rbox(0.05, 0.03, 0.03, 0.01).translate(MON_W * 0.36, -MON_H / 2 + 0.035, 0.045), "#4ad86a", "gloss");
    B.build(r);
    const sw = MON_W - 0.09, sh = MON_H - 0.09;
    this.tex.repeat.set(1, (sh / sw) * (512 / 1024));
    const scr = mk(new THREE.PlaneGeometry(sw, sh), hotMat("#ffffff", 1.05, { map: this.tex }), false); scr.position.z = 0.0405; r.add(scr);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** u = the scroll phase (0..1 per strip; loop-safe when fed cyc()) */
  update(u: number) { this.tex.offset.y = -u; }
}
