// OWNER: agent b (interior). BRAIN HQ machines (LOCAL to HQ: every builder's root is added to the HQ place group):
//   Console   the chunky retro console (an extruded rounded body, a slanted teal panel with toggles / LEDs / a joystick / two
//             little gauges), THE TWO BIG BUTTONS (chrome bezels + domes wearing fx_port drawBtn: Dyn faces, SEEN IT! sinks on
//             hqAt.press + glows amber on hqAt.seen), the backlit NAME PLATES behind them ("NEW" / "SEEN IT!", the SEEN IT! one
//             lights with the button), THE TICKET PRINTER annex (the "SEEN IT!" ticket rises out of its top slot on hqAt.ticket and
//             leans forward), and THE "NOW SHOWING" MONITOR (a chunky cream CRT housing on the front wall: the street corner picture
//             through a scanline shader, a slow soft roll band, never a strobe; the NOW SHOWING plate in its bottom bezel).
//   AlarmLamp the red beacon over the archive doorway WITH A FACE: calm until "false alarm"; on hqAt.lamp it droops forward, glows
//             a weak red and its reflector makes ONE slow sad turn ("wee-oo"); sheepish face on hqAt.sheep.
//   FaSign    THE FALSE ALARM lightbox on a ceiling bar: folded flat face-UP (only its plain back is seen) until 271, flips down on
//             signAngle with an overshoot + a small damped swing, lit softly once down.
//   Cabinets  the MEMORY ARCHIVE: four tall wooden filing cabinets (6 drawers each, brass cup pulls, doodle label cards: no words)
//             + THE HERO DRAWER (its label = the NEW MOMENT's face): an open wooden box that slides out on hqAt.drawer: EMPTY (bare
//             wood, one dust bunny, a cobweb in the corner), a dark slot behind it.
import * as THREE from "three";
import {
  FPS, V3, CONSOLE_L, CONSOLE_W, CONSOLE_D, CONSOLE_Y, NEWBTN_L, SEENBTN_L, BTN_R, PRINTER_L, MONITOR_L, MONITOR_W, MONITOR_H, HQ_FRONT, HQ_H,
  ALARM_L, FASIGN_L, FASIGN_W, FASIGN_H, CAB_X0, CAB_X1, CAB_Z, CAB_H, DRAWER_L, DRAWER_W, DRAWER_H, hqAt, clamp01, smooth,
} from "./story";
import { Batch, tmat, glassMesh, cylY, cylX, cylZ, sph, boxG, flatMat } from "./body_mat";
import { rbox, TAU, wig, merge } from "./body_kit";
import { Dyn } from "./props_tex";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import {
  monitorPicTex, nowShowingTex, btnPlateTex, drawBtnFace, signFaceTex, signBackTex, labelAtlasTex, LABEL_N, heroLabelTex, cobwebTex,
  drawerFloorTex, drawLampFace, ticketTex,
} from "./body_art";

const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.35, k: "matte" | "gloss" | "paint" = "matte") => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, k, glow)); m.frustumCulled = false; m.receiveShadow = true; return m;
};
const basic = (w: number, h: number, map: THREE.Texture) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false }));
  m.layers.set(NOINK); m.renderOrder = 3; m.frustumCulled = false; return m;
};
// ---------------- the console's slanted panel frame ----------------
/** the panel slope (rad) + its surface centre (local): controls are built in PANEL space (x along the console, y up off the
 *  panel, z toward the FRONT edge), the panel group sits at PANEL_C rotated PANEL_A about x */
const FRONT_Z = CONSOLE_L[2] + CONSOLE_D / 2, BACK_Z = CONSOLE_L[2] - CONSOLE_D / 2, BACK_Y = 1.25;
export const PANEL_A = Math.atan2(BACK_Y - CONSOLE_Y, CONSOLE_D);
const PANEL_C: V3 = [CONSOLE_L[0], (CONSOLE_Y + BACK_Y) / 2, CONSOLE_L[2]];
const PANEL_L = Math.hypot(CONSOLE_D, BACK_Y - CONSOLE_Y);
/** local -> panel space for a point lying ON the slope at world (x, z) */
const onPanel = (x: number, z: number): [number, number] => [x - PANEL_C[0], (z - PANEL_C[2]) / Math.cos(PANEL_A)];
/** the printed ticket: width (fx_port drawTicket h = 0.56 w), the slot height (local y) */
export const TICKET_W = 0.36, TICKET_H = TICKET_W * 0.56;   // QA fix: 1.2x (reads at phone size)
/** the ticket's lean once printed (rad, forward: it starts leaning only once it is fully out at 80) at (id, t) */
const ticketLean = (id: number, t: number) => { const f = t * FPS; return 0.26 * smooth((f - 80) / 10) + (id !== 5 && f > 80 ? 0.05 * wig((f - 80) / FPS, 11, 0.3) : 0); };
/** the printed ticket's centre (LOCAL to HQ) at (id, t): it rises out of the printer's top slot (hqAt.ticket), then leans forward */
export const ticketLocal = (id: number, t: number): V3 => {
  const k = hqAt(id, t).ticket, a = ticketLean(id, t);
  return [PRINTER_L[0], PRINTER_L[1] - TICKET_H * (1 - k) + (TICKET_H / 2) * Math.cos(a), PRINTER_L[2] + (TICKET_H / 2) * Math.sin(a)];
};

// ===================================================================== THE CONSOLE
class BigButton {
  dome = new THREE.Group(); dyn = new Dyn(512, 512); mat: THREE.MeshPhongMaterial;
  constructor(parent: THREE.Group, kind: "new" | "seen", px: number, pz: number) {
    const g = new THREE.Group(); g.position.set(px, 0.02, pz); parent.add(g);
    const B = new Batch(0.34);
    B.add(cylY(BTN_R, 0.035, 0, 0.0175, 0, 48), "#d8dce6", "chrome");
    B.add(new THREE.TorusGeometry(BTN_R * 0.86, 0.012, 10, 48).rotateX(Math.PI / 2).translate(0, 0.036, 0), "#f0f2f8", "chrome");
    B.build(g);
    const R = BTN_R * 0.8, geo = new THREE.SphereGeometry(R, 48, 16, 0, TAU, 0, Math.PI / 2); geo.scale(1, 0.55, 1);
    const p = geo.getAttribute("position"), uv = geo.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / (2 * BTN_R), 0.5 - p.getZ(i) / (2 * BTN_R));
    this.dyn.set("init", (c) => drawBtnFace(c, 512, kind, 0, 0));
    this.mat = twoTone(new THREE.MeshPhongMaterial({ map: this.dyn.tex, emissive: new THREE.Color(1, 1, 1), emissiveMap: this.dyn.tex, emissiveIntensity: 0.22, specular: new THREE.Color(0.9, 0.9, 0.9), shininess: 90 }));
    const m = new THREE.Mesh(geo, this.mat); m.castShadow = true; m.receiveShadow = true; this.dome.add(m); this.dome.position.y = 0.03; g.add(this.dome);
    this.kind = kind;
  }
  kind: "new" | "seen";
  update(lit: number, press: number) {
    const L = Math.round(lit * 20) / 20, P = Math.round(press * 20) / 20;
    this.dyn.set(`${L}_${P}`, (c) => drawBtnFace(c, 512, this.kind, L, P));
    this.dome.position.y = 0.03 - 0.02 * press; this.dome.scale.set(1 + 0.05 * press, 1 - 0.3 * press, 1 + 0.05 * press);
    this.mat.emissiveIntensity = 0.22 + 0.78 * lit;
  }
}
export class Console {
  root = new THREE.Group();
  private btn: { new: BigButton; seen: BigButton };
  private seenLit!: THREE.Mesh; private ticket = new THREE.Group(); private leds: { m: THREE.MeshBasicMaterial; c: THREE.Color; ph: number }[] = [];
  private mon: THREE.ShaderMaterial; private needles: THREE.Group[] = [];
  constructor() {
    const R = this.root, x0 = CONSOLE_L[0] - CONSOLE_W / 2, x1 = CONSOLE_L[0] + CONSOLE_W / 2, B = new Batch(0.3);
    // ---- the body: a rounded extrusion of the side profile (front 1.0 high, back 1.25), a dark toe kick + a brass trim ----
    const bv = 0.03, sh = new THREE.Shape();
    const P: [number, number][] = [[-FRONT_Z + bv, 0.1], [-FRONT_Z + bv, CONSOLE_Y - bv - 0.02], [-BACK_Z - bv, BACK_Y - bv - 0.02], [-BACK_Z - bv, 0.1]];
    P.forEach(([a, b], i) => (i ? sh.lineTo(a, b) : sh.moveTo(a, b)));
    const body = new THREE.ExtrudeGeometry(sh, { depth: CONSOLE_W - 2 * bv, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelSegments: 3, curveSegments: 4 });
    body.rotateY(Math.PI / 2); body.translate(x0 + bv, 0, 0);
    B.add(body, "#3a6a78", "gloss");
    B.add(rbox(CONSOLE_W - 0.06, 0.1, CONSOLE_D - 0.1, 0.02).translate(CONSOLE_L[0], 0.05, CONSOLE_L[2] - 0.02), "#1e2a30", "paint");
    B.add(rbox(CONSOLE_W + 0.01, 0.04, 0.035, 0.012).translate(CONSOLE_L[0], 0.55, FRONT_Z + 0.004), "#e2b04a", "brass");
    // the front apron: three riveted service panels (big shapes, no words)
    for (let k = 0; k < 3; k++) B.add(rbox(0.44, 0.34, 0.03, 0.03).translate(x0 + 0.29 + k * 0.51, 0.3, FRONT_Z + 0.008), "#4a8090", "gloss");
    // ---- the header behind the panel: carries the two backlit NAME PLATES ----
    const HY0 = BACK_Y - 0.04, HY1 = 1.66, HZ = BACK_Z + 0.02;   // cam pass: taller plates
    B.add(rbox(CONSOLE_W, HY1 - HY0, 0.14, 0.03).translate(CONSOLE_L[0], (HY0 + HY1) / 2, HZ - 0.07), "#2e5460", "gloss");
    B.build(R);
    const PW = 0.74, PH = 0.36, PY = (HY0 + HY1) / 2 + 0.01;
    for (const kind of ["new", "seen"] as const) {
      const x = (kind === "new" ? NEWBTN_L : SEENBTN_L)[0];
      const pl = plane(PW, PH, btnPlateTex(kind, false), kind === "new" ? 0.55 : 0.4); pl.position.set(x, PY, HZ + 0.004); R.add(pl);
      if (kind === "seen") { this.seenLit = basic(PW, PH, btnPlateTex("seen", true)); this.seenLit.position.set(x, PY, HZ + 0.008); R.add(this.seenLit); }
    }
    // ---- the slanted panel (PANEL space) ----
    const pg = new THREE.Group(); pg.position.set(...PANEL_C); pg.rotation.x = PANEL_A; R.add(pg);
    const Bp = new Batch(0.32);
    Bp.add(rbox(CONSOLE_W - 0.02, 0.04, PANEL_L - 0.02, 0.015), "#1f3a44", "gloss");
    Bp.add(rbox(CONSOLE_W - 0.12, 0.012, PANEL_L - 0.12, 0.005).translate(0, 0.02, 0), "#28505c", "paint");
    // two round gauge cups (between and beside the buttons, upslope)
    for (const gx of [0.0, 0.66]) Bp.add(cylY(0.085, 0.03, gx, 0.03, -0.2, 32), "#e2b04a", "brass");
    Bp.build(pg);
    const [nx, nz] = onPanel(NEWBTN_L[0], NEWBTN_L[2]), [sx2, sz2] = onPanel(SEENBTN_L[0], SEENBTN_L[2]);
    this.btn = { new: new BigButton(pg, "new", nx, nz), seen: new BigButton(pg, "seen", sx2, sz2) };
    // the gauge faces + needles (NOINK: small)
    for (const gx of [0.0, 0.66]) {
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.07, 32), new THREE.MeshBasicMaterial({ color: "#fff4dc", fog: false })); face.rotation.x = -Math.PI / 2; face.position.set(gx, 0.047, -0.2); pg.add(face);
      const nd = new THREE.Group(); nd.position.set(gx, 0.05, -0.2); const nm = new THREE.Mesh(boxG(0.006, 0.004, 0.06, 0, 0, -0.03), new THREE.MeshBasicMaterial({ color: "#d02a2a" })); nd.add(nm); pg.add(nd); this.needles.push(nd);
      noInk([face, nd]);
    }
    // toggles, LEDs, a stubby joystick along the front strip (NOINK)
    const Bs = new Batch(0.4);
    for (let k = 0; k < 5; k++) { const x = -0.76 + k * 0.05; Bs.add(cylY(0.014, 0.02, x, 0.03, 0.26, 10), "#cfd4de", "chrome"); Bs.add(new THREE.CylinderGeometry(0.006, 0.008, 0.06, 8).rotateX(k % 2 ? 0.5 : -0.5).translate(x, 0.06, 0.26), "#eef2f8", "chrome"); }
    Bs.add(cylY(0.04, 0.03, 0.7, 0.03, 0.29, 20), "#2a2630", "gloss"); Bs.add(cylY(0.01, 0.1, 0.7, 0.09, 0.29, 8), "#cfd4de", "chrome"); Bs.add(sph(0.028, 0.7, 0.15, 0.29, 1, 1, 1, 14), "#e8242c", "gloss");
    noInk(Bs.build(pg));
    const ledCols = ["#5aff7a", "#ffcc1e", "#ff4a3a", "#5ad8ff", "#5aff7a", "#ffcc1e"];
    ledCols.forEach((c, k) => {
      const col = new THREE.Color(c), m = new THREE.MeshBasicMaterial({ color: col.clone(), toneMapped: false });
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), m); s.position.set(-0.16 + k * 0.06, 0.03, 0.27); s.layers.set(NOINK); pg.add(s);
      this.leds.push({ m, c: col, ph: k * 1.7 });
    });
    // ---- THE TICKET PRINTER (the console's screen-right annex) ----
    const Bq = new Batch(0.3), px = PRINTER_L[0], pz = PRINTER_L[2], top = PRINTER_L[1];
    Bq.add(rbox(0.4, top - 0.02, 0.44, 0.04).translate(px, (top - 0.02) / 2, pz), "#d8c8a8", "gloss");
    Bq.add(rbox(0.42, 0.05, 0.46, 0.02).translate(px, top - 0.02, pz), "#3a6a78", "gloss");
    Bq.add(rbox(Math.min(0.4, TICKET_W + 0.03), 0.012, 0.035, 0.005).translate(px, top + 0.006, pz), "#1a1418", "paint");
    // a little paper-roll window on its front + a feed light
    Bq.add(cylZ(0.07, 0.02, px, top - 0.22, pz + 0.22, 28), "#e2b04a", "brass");
    Bq.build(R);
    const roll = new THREE.Mesh(new THREE.CircleGeometry(0.058, 28), new THREE.MeshBasicMaterial({ color: "#fff8e8" })); roll.position.set(px, top - 0.22, pz + 0.232); roll.layers.set(NOINK); R.add(roll);
    const tk = new THREE.Mesh(new THREE.PlaneGeometry(TICKET_W, TICKET_H).translate(0, TICKET_H / 2, 0), tmat(ticketTex(0), "matte", 0.45, { side: THREE.DoubleSide, alphaTest: 0.5 }));
    tk.castShadow = true; tk.frustumCulled = false; this.ticket.add(tk); this.ticket.position.set(px, top, pz); R.add(this.ticket);
    // ---- THE "NOW SHOWING" MONITOR (on the front wall) ----
    const wz = HQ_FRONT, HW = MONITOR_W + 0.24, HB = MONITOR_L[1] - MONITOR_H / 2 - 0.3, HT = MONITOR_L[1] + MONITOR_H / 2 + 0.12, HD = 0.22, fz = wz + HD;
    const Bm = new Batch(0.3);
    Bm.add(rbox(HW, HT - HB, HD, 0.08, 4).translate(MONITOR_L[0], (HB + HT) / 2, wz + HD / 2), "#e8d8b8", "gloss");
    // the dark bezel round the glass (4 bars proud of the housing)
    const bw = 0.05, cx = MONITOR_L[0], cy = MONITOR_L[1];
    Bm.add(rbox(MONITOR_W + 2 * bw, bw, 0.04, 0.012).translate(cx, cy + MONITOR_H / 2 + bw / 2, fz + 0.01), "#2a2830", "gloss");
    Bm.add(rbox(MONITOR_W + 2 * bw, bw, 0.04, 0.012).translate(cx, cy - MONITOR_H / 2 - bw / 2, fz + 0.01), "#2a2830", "gloss");
    for (const s of [-1, 1]) Bm.add(rbox(bw, MONITOR_H, 0.04, 0.012).translate(cx + s * (MONITOR_W / 2 + bw / 2), cy, fz + 0.01), "#2a2830", "gloss");
    // two chunky knobs at the bottom-right of the housing + wall bracket arms
    for (const k of [0, 1]) Bm.add(cylZ(0.045, 0.05, cx + HW / 2 - 0.13 - k * 0.12, HB + 0.13, fz + 0.02, 20), "#c8442a", "gloss");
    for (const s of [-1, 1]) Bm.add(rbox(0.08, 0.3, 0.06, 0.02).translate(cx + s * (HW / 2 - 0.2), HB - 0.1, wz + 0.03), "#6a6070", "chrome");
    Bm.build(R);
    this.mon = flatMat(/* glsl */ `
      uniform sampler2D tPic; uniform float uT;
      void main() {
        vec2 uv = vUv; vec2 d = uv - 0.5; uv = 0.5 + d * (1.0 - 0.03 * dot(d, d));          // a hint of CRT bulge
        vec3 c = s2l(texture2D(tPic, uv).rgb) * 0.86;
        float sl = 0.9 + 0.1 * sin(vUv.y * 420.0);                                         // scanlines (fine, static)
        float band = smoothstep(0.12, 0.0, abs(fract(vUv.y - uT * 0.12) - 0.5) - 0.38);      // a soft slow roll band
        c *= sl * (1.0 + 0.06 * band);
        float vig = smoothstep(0.75, 0.3, length(d * vec2(1.0, 1.25)));
        c *= 0.55 + 0.45 * vig;
        c += vec3(0.02, 0.03, 0.04) * (1.0 - vig);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`, { tPic: { value: monitorPicTex() }, uT: { value: 0 } });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(MONITOR_W, MONITOR_H), this.mon); scr.position.set(cx, cy, fz + 0.004); scr.frustumCulled = false; R.add(scr);
    const ns = plane(0.92, 0.18, nowShowingTex(), 0.5); ns.position.set(cx, HB + 0.15, fz + 0.004); R.add(ns);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const H = hqAt(id, t);
    this.btn.new.update(0, 0);
    this.btn.seen.update(H.seen, H.press);
    (this.seenLit.material as THREE.MeshBasicMaterial).opacity = H.seen; this.seenLit.visible = H.seen > 0.002;
    this.ticket.visible = H.ticket > 0.002;
    this.ticket.position.y = PRINTER_L[1] - TICKET_H * (1 - H.ticket); this.ticket.rotation.x = ticketLean(id, t);
    // LEDs breathe softly (no on/off steps), the gauge needles wobble; a jolt on the press
    for (const L of this.leds) { const k = 0.55 + 0.45 * Math.sin(t * 2.2 + L.ph); L.m.color.copy(L.c).multiplyScalar(0.35 + 0.75 * k); }
    const jolt = f >= 57 && id !== 5 ? wig((f - 57) / FPS, 20, 0.25) : 0;
    this.needles.forEach((n, i) => { n.rotation.y = 0.6 * Math.sin(t * (0.9 + i * 0.4) + i) + 0.8 * jolt; });
    this.mon.uniforms.uT.value = t;
  }
}

// ===================================================================== THE ALARM LAMP (with a face)
export class AlarmLamp {
  root = new THREE.Group();
  private head = new THREE.Group(); private rotor = new THREE.Group(); private glass: THREE.MeshPhongMaterial; private bulb: THREE.MeshBasicMaterial;
  private face = new Dyn(256, 256); private faceMesh: THREE.Mesh;
  constructor() {
    const [ax, ay, az] = ALARM_L, wz = HQ_FRONT, B = new Batch(0.3);
    // a wall plate + a short arm under the beacon
    B.add(rbox(0.3, 0.16, 0.03, 0.01).translate(ax, ay - 0.16, wz + 0.015), "#3a3440", "gloss");
    B.add(rbox(0.08, 0.05, az - wz, 0.012).translate(ax, ay - 0.19, (az + wz) / 2), "#6a6070", "chrome");
    B.build(this.root);
    // the head pivots at the base's back edge (the droop)
    this.head.position.set(ax, ay - 0.16, az - 0.12); this.root.add(this.head);
    const hb = new Batch(0.3);
    hb.add(cylY(0.17, 0.07, 0, 0.035, 0.12, 36), "#2a2630", "gloss");
    hb.add(cylY(0.175, 0.018, 0, 0.075, 0.12, 36), "#cfd4de", "chrome");
    hb.build(this.head);
    this.glass = new THREE.MeshPhongMaterial({ color: "#ff2a1a", transparent: true, opacity: 0.78, emissive: new THREE.Color("#5a0604"), shininess: 120, specular: new THREE.Color(1, 1, 1), depthWrite: false });
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.155, 0.16, 40).translate(0, 0.16, 0.12), this.glass);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 40, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.75, 1).translate(0, 0.24, 0.12), this.glass);
    for (const m of [dome, cap]) { m.layers.set(NOINK); m.renderOrder = 4; this.head.add(m); }
    // the ink silhouette ring at the glass base + top (so the dome still reads as drawn)
    const Bi = new Batch(0.3); Bi.add(new THREE.TorusGeometry(0.152, 0.008, 8, 40).rotateX(Math.PI / 2).translate(0, 0.085, 0.12), "#cfd4de", "chrome"); Bi.build(this.head);
    const Br = new Batch(0.5);
    Br.add(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 24, 1, true, 0, Math.PI), "#eef2f8", "chrome");
    Br.build(this.rotor); this.rotor.position.set(0, 0.17, 0.12); this.head.add(this.rotor); noInk([this.rotor]);
    this.bulb = new THREE.MeshBasicMaterial({ color: "#ffd0a0", toneMapped: false });
    const bm = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 10), this.bulb); bm.position.set(0, 0.16, 0.12); bm.layers.set(NOINK); this.head.add(bm);
    // the face: a clear card on the dome front
    this.face.set("init", (g) => drawLampFace(g, 256, 0, 0));
    this.faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), new THREE.MeshBasicMaterial({ map: this.face.tex, transparent: true, depthWrite: false, fog: false }));
    this.faceMesh.position.set(0, 0.19, 0.12 + 0.158); this.faceMesh.layers.set(NOINK); this.faceMesh.renderOrder = 5; this.head.add(this.faceMesh);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const H = hqAt(id, t), on = id === 5 ? H.lamp : 0, sheep = id === 5 ? H.sheep : 0;
    // the sad droop (forward + a little sideways sag) with the weak glow; ONE slow reflector turn 272-300
    this.head.rotation.x = 0.32 * on + 0.12 * sheep; this.head.rotation.z = 0.08 * on;
    this.rotor.rotation.y = id === 5 ? TAU * smooth((f - 272) / 28) * 1.0 : 0;
    this.glass.emissive.setRGB(0.35 + 0.6 * on, 0.02 + 0.02 * on, 0.02); this.glass.opacity = 0.78 + 0.14 * on;
    this.bulb.color.setRGB(0.45 + 1.0 * on, 0.3 + 0.12 * on, 0.25);
    const w = Math.round(on * 10) / 10, s = Math.round(sheep * 10) / 10;
    this.face.set(`${w}_${s}`, (g) => drawLampFace(g, 256, w, s));
  }
}

// ===================================================================== THE FALSE ALARM SIGN
/** the sign's flip angle (0 = folded flat under its bar, face UP .. PI/2 = hanging down, face +z) incl. the overshoot + swing */
export const signFlip = (id: number, t: number) => {
  const f = t * FPS;
  return (Math.PI / 2) * hqAt(id, t).sign + (id === 5 && f > 281 ? 0.05 * wig((f - 281) / FPS, 9, 0.3) : 0);
};
export class FaSign {
  root = new THREE.Group();
  private pivot = new THREE.Group(); private lit: THREE.Mesh;
  constructor() {
    const [sx, sy, sz] = FASIGN_L, hy = sy + FASIGN_H / 2, B = new Batch(0.3);
    // the ceiling bar on two rods
    B.add(cylX(0.022, FASIGN_W + 0.2, sx, hy + 0.03, sz, 16), "#cfd4de", "chrome");
    for (const s of [-1, 1]) { B.add(cylY(0.012, HQ_H - hy - 0.03, sx + s * (FASIGN_W / 2 - 0.1), (HQ_H + hy + 0.03) / 2, sz, 8), "#9aa0aa", "chrome"); B.add(cylY(0.05, 0.02, sx + s * (FASIGN_W / 2 - 0.1), HQ_H - 0.01, sz, 16), "#6a6070", "chrome"); }
    B.build(this.root);
    this.pivot.position.set(sx, hy + 0.03, sz); this.root.add(this.pivot);
    const Bp = new Batch(0.3), D = 0.08;
    Bp.add(rbox(FASIGN_W + 0.06, FASIGN_H + 0.06, D, 0.03, 3).translate(0, -0.03 - FASIGN_H / 2, 0), "#3a2a30", "gloss");
    for (const s of [-1, 1]) Bp.add(cylX(0.03, 0.12, s * (FASIGN_W / 2 - 0.1), 0, 0, 14), "#cfd4de", "chrome");   // the hinge knuckles round the bar
    Bp.build(this.pivot);
    const face = plane(FASIGN_W, FASIGN_H, signFaceTex(false), 0.42); face.position.set(0, -0.03 - FASIGN_H / 2, D / 2 + 0.003); this.pivot.add(face);
    this.lit = basic(FASIGN_W, FASIGN_H, signFaceTex(true)); this.lit.position.set(0, -0.03 - FASIGN_H / 2, D / 2 + 0.008); this.pivot.add(this.lit);
    const back = plane(FASIGN_W, FASIGN_H, signBackTex(), 0.3); back.rotation.y = Math.PI; back.position.set(0, -0.03 - FASIGN_H / 2, -D / 2 - 0.003); this.pivot.add(back);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const a = signFlip(id, t), down = hqAt(id, t).sign;
    this.pivot.rotation.x = -(Math.PI / 2 - a);
    const k = clamp01((down - 0.85) / 0.15);
    (this.lit.material as THREE.MeshBasicMaterial).opacity = 0.85 * k; this.lit.visible = k > 0.002;
  }
}

// ===================================================================== THE FILING CABINETS + THE HERO DRAWER
const COLS = 4, ROWS = 6, PITCH = 0.325, DW = 0.55, DH = PITCH - 0.035;
const rowY = (r: number) => DRAWER_L[1] + (r - 3) * PITCH;            // r 3 = the hero drawer's row
const colX = (c: number) => CAB_X0 + ((CAB_X1 - CAB_X0) / COLS) * (c + 0.5);
export const HERO = { col: 1, row: 3 };
/** the hero drawer's box depth (m) */
const HD_D = 0.46;
/** the hero drawer's pose (LOCAL to HQ) at (id, t): pulled out DRAWER_OUT * hqAt.drawer, and once it is nearly out it SAGS nose-down
 *  on its runners (tipped about its back end) so the camera sees right into it: EMPTY. front = the front face centre. */
export const heroPose = (id: number, t: number) => {
  const k = hqAt(id, t).drawer, a = 0.3 * smooth((k - 0.7) / 0.3), Lb = HD_D + 0.035, pz = DRAWER_L[2] + 0.45 * k - Lb;
  return { a, front: [DRAWER_L[0], DRAWER_L[1] - Lb * Math.sin(a), pz + Lb * Math.cos(a)] as V3 };
};
export class Cabinets {
  root = new THREE.Group();
  private hero = new THREE.Group();
  constructor() {
    const B = new Batch(0.3), Bn = new Batch(0.4), CW = (CAB_X1 - CAB_X0) / COLS, depth = CAB_Z - HQ_FRONT;
    const labels: THREE.BufferGeometry[] = [];
    for (let c = 0; c < COLS; c++) {
      const x = colX(c);
      // the carcass (front face 2 cm behind the drawer fronts), a top cap + a plinth
      B.add(rbox(CW - 0.02, CAB_H - 0.06, depth - 0.02, 0.02).translate(x, (CAB_H - 0.06) / 2 + 0.03, HQ_FRONT + depth / 2 - 0.02), "#7a5232", "paint");
      B.add(rbox(CW + 0.01, 0.06, depth + 0.03, 0.02).translate(x, CAB_H - 0.03, HQ_FRONT + depth / 2), "#5a3a22", "paint");
      B.add(rbox(CW - 0.04, 0.05, depth - 0.02, 0.01).translate(x, 0.025, HQ_FRONT + depth / 2 - 0.04), "#3a2616", "paint");
      for (let r = 0; r < ROWS; r++) {
        const y = rowY(r);
        if (y - DH / 2 < 0.06 || y + DH / 2 > CAB_H - 0.06) continue;
        if (c === HERO.col && r === HERO.row) continue;
        B.add(rbox(DW, DH, 0.035, 0.015).translate(x, y, CAB_Z - 0.0175), (r + c) % 2 ? "#b07c4c" : "#a8744a", "paint");
        // brass cup pull + label frame (NOINK: small)
        Bn.add(new THREE.CylinderGeometry(0.032, 0.032, 0.11, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(x, y - 0.045, CAB_Z + 0.003), "#e2b04a", "brass");
        Bn.add(rbox(0.17, 0.11, 0.012, 0.004).translate(x, y + 0.06, CAB_Z + 0.004), "#c89a3a", "brass");
        const lg = new THREE.PlaneGeometry(0.15, 0.09), uv = lg.getAttribute("uv") as THREE.BufferAttribute, li = (r * 3 + c * 5) % LABEL_N;
        for (let i = 0; i < uv.count; i++) uv.setX(i, (li + uv.getX(i)) / LABEL_N);
        lg.translate(x, y + 0.06, CAB_Z + 0.0115); labels.push(lg);
      }
    }
    // the dark slot behind the hero drawer
    const hx = DRAWER_L[0], hy = DRAWER_L[1];
    Bn.add(boxG(DW + 0.01, DH + 0.01, 0.004, hx, hy, CAB_Z - 0.019), "#140c0a", "matte");
    B.build(this.root); noInk(Bn.build(this.root));
    const lm = new THREE.Mesh(merge(labels), tmat(labelAtlasTex(), "matte", 0.4)); lm.layers.set(NOINK); this.root.add(lm);
    // ---- THE HERO DRAWER (local frame: origin = the front face centre, the box runs back along -z) ----
    this.hero.position.set(DRAWER_L[0], DRAWER_L[1], DRAWER_L[2]); this.root.add(this.hero);
    const Bh = new Batch(0.3), Bhn = new Batch(0.4), iw = DRAWER_W - 0.04, ih = DRAWER_H - 0.06, wall = 0.018;
    Bh.add(rbox(DW, DH, 0.035, 0.015).translate(0, 0, -0.0175), "#b8844e", "paint");
    for (const s of [-1, 1]) Bh.add(boxG(wall, ih, HD_D, s * (iw / 2 - wall / 2), -0.02, -0.035 - HD_D / 2), "#c8965e", "paint");
    Bh.add(boxG(iw, ih, wall, 0, -0.02, -0.035 - HD_D + wall / 2), "#c8965e", "paint");
    Bh.add(boxG(iw, wall, HD_D, 0, -0.02 - ih / 2 + wall / 2, -0.035 - HD_D / 2), "#a87a4a", "paint");
    Bh.build(this.hero);
    Bhn.add(new THREE.CylinderGeometry(0.034, 0.034, 0.13, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(0, -0.045, 0.003), "#ffcc4a", "brass");
    Bhn.add(rbox(0.19, 0.12, 0.012, 0.004).translate(0, 0.06, 0.004), "#e2b04a", "brass");
    // the dust bunny (a fuzzy grey puff in the back corner) + a few dust specks
    Bhn.add(sph(0.032, iw / 2 - 0.08, -0.02 - ih / 2 + wall + 0.018, -0.035 - HD_D + 0.1, 1.3, 0.7, 1, 12), "#a8a29a", "matte");
    Bhn.add(sph(0.02, iw / 2 - 0.12, -0.02 - ih / 2 + wall + 0.014, -0.035 - HD_D + 0.08, 1.2, 0.7, 1, 10), "#b8b2aa", "matte");
    noInk(Bhn.build(this.hero));
    const fl = plane(iw - 2 * wall, HD_D - wall, drawerFloorTex(), 0.35); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -0.02 - ih / 2 + wall + 0.002, -0.035 - (HD_D - wall) / 2); this.hero.add(fl);
    const hl = plane(0.165, 0.1, heroLabelTex(), 0.5); hl.position.set(0, 0.06, 0.0115); hl.layers.set(NOINK); this.hero.add(hl);
    // a cobweb across the back-left inside corner
    const cw = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: cobwebTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    cw.position.set(-iw / 2 + wall + 0.06, -0.02 + ih / 2 - 0.07, -0.035 - HD_D + wall + 0.06); cw.rotation.y = Math.PI / 4; cw.layers.set(NOINK); cw.renderOrder = 3; this.hero.add(cw);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const k = hqAt(id, t).drawer, f = t * FPS;
    const P = heroPose(id, t); void k;
    this.hero.position.set(...P.front); this.hero.rotation.x = P.a;
    this.hero.rotation.z = id === 5 && f > 232 ? 0.012 * wig((f - 232) / FPS, 22, 0.15) : 0;   // a little rattle as it bangs open
  }
}
