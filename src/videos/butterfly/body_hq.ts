// OWNER: agent b (interior). BRAIN HQ machines (LOCAL to HQ: every builder's root is added to the HQ place group). Technique: deja's
// FINAL body_hq (the console, the CRT monitor through a scanline shader) + blush's FINAL body_lever (the plinth + the arm).
//   Console      the chunky retro console (an extruded rounded body, a slanted teal panel with toggles / breathing LEDs / a joystick /
//                two little gauges), a header with five big coloured lamps + knobs (NO words, no NEW / SEEN IT! buttons).
//   LiveMonitor  the chunky cream CRT on the front wall: THE STAGE FROM THE WINGS + rows of audience silhouettes with dozens of
//                staring white eyes (groups blink on frame pairs: Dyn, redrawn only when the blink mask changes), a soft roll band,
//                scanlines; the "LIVE" plate (a red dot that breathes slowly) in its bottom bezel.
//   RunLever     THE RUN! LEVER: a hazard-striped plinth, chrome cheek plates + an axle at LEVER_Y, a brass travel quadrant + a rubber
//                stop, a long chrome arm with red candy bands ending in a big red ball HANDLE (exactly at leverHandleL); the arm
//                swings on leverAng(hqAt.slam); the whole plinth jolts on the slam (127). The big red "RUN!" plate on the plinth front.
import * as THREE from "three";
import {
  FPS, V3, CONSOLE_L, CONSOLE_W, CONSOLE_D, CONSOLE_Y, MONITOR_L, MONITOR_W, MONITOR_H, HQ_FRONT, RUNLEVER_L, LEVER_Y, LEVER_LEN,
  hqAt, leverAng,
} from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, boxG, flatMat } from "./body_mat";
import { rbox, TAU, wig } from "./body_kit";
import { Dyn } from "./props_tex";
import { NOINK } from "../bridge/ink";
import { hazardTex, runPlateTex, RUNPLATE, liveBarTex, drawLive, LIVEW, LIVEH, LIVE_NG } from "./body_art";

const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
export const plane = (w: number, h: number, map: THREE.Texture, glow = 0.35, k: "matte" | "gloss" | "paint" = "matte", alphaTest = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, k, glow, { alphaTest })); m.frustumCulled = false; m.receiveShadow = true; return m;
};

// ===================================================================== THE CONSOLE
const FRONT_Z = CONSOLE_L[2] + CONSOLE_D / 2, BACK_Z = CONSOLE_L[2] - CONSOLE_D / 2, BACK_Y = 1.25;
const PANEL_A = Math.atan2(BACK_Y - CONSOLE_Y, CONSOLE_D);
const PANEL_C: V3 = [CONSOLE_L[0], (CONSOLE_Y + BACK_Y) / 2, CONSOLE_L[2]];
const PANEL_L = Math.hypot(CONSOLE_D, BACK_Y - CONSOLE_Y);
export class Console {
  root = new THREE.Group();
  private leds: { m: THREE.MeshBasicMaterial; c: THREE.Color; ph: number }[] = [];
  private lamps: { m: THREE.MeshBasicMaterial; c: THREE.Color; ph: number }[] = [];
  private needles: THREE.Group[] = [];
  constructor() {
    const R = this.root, x0 = CONSOLE_L[0] - CONSOLE_W / 2, B = new Batch(0.3);
    // ---- the body: a rounded extrusion of the side profile (front CONSOLE_Y high, back BACK_Y), a dark toe kick + a brass trim ----
    const bv = 0.03, sh = new THREE.Shape();
    const P: [number, number][] = [[-FRONT_Z + bv, 0.1], [-FRONT_Z + bv, CONSOLE_Y - bv - 0.02], [-BACK_Z - bv, BACK_Y - bv - 0.02], [-BACK_Z - bv, 0.1]];
    P.forEach(([a, b], i) => (i ? sh.lineTo(a, b) : sh.moveTo(a, b)));
    const body = new THREE.ExtrudeGeometry(sh, { depth: CONSOLE_W - 2 * bv, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelSegments: 3, curveSegments: 4 });
    body.rotateY(Math.PI / 2); body.translate(x0 + bv, 0, 0);
    B.add(body, "#3a6a78", "gloss");
    B.add(rbox(CONSOLE_W - 0.06, 0.1, CONSOLE_D - 0.1, 0.02).translate(CONSOLE_L[0], 0.05, CONSOLE_L[2] - 0.02), "#1e2a30", "paint");
    B.add(rbox(CONSOLE_W + 0.01, 0.04, 0.035, 0.012).translate(CONSOLE_L[0], 0.55, FRONT_Z + 0.004), "#e2b04a", "brass");
    for (let k = 0; k < 3; k++) B.add(rbox(0.44, 0.34, 0.03, 0.03).translate(x0 + 0.29 + k * 0.51, 0.3, FRONT_Z + 0.008), "#4a8090", "gloss");
    for (let k = 0; k < 3; k++) for (const [dx, dy] of [[-0.18, 0.13], [0.18, 0.13], [-0.18, -0.13], [0.18, -0.13]]) B.add(sph(0.012, x0 + 0.29 + k * 0.51 + dx, 0.3 + dy, FRONT_Z + 0.026, 1, 1, 0.6, 8), "#dfe4ee", "chrome");
    // ---- the header behind the panel: five big coloured lamps on chrome cups + three chunky knobs ----
    const HY0 = BACK_Y - 0.04, HY1 = 1.52, HZ = BACK_Z + 0.02;
    B.add(rbox(CONSOLE_W, HY1 - HY0, 0.14, 0.03).translate(CONSOLE_L[0], (HY0 + HY1) / 2, HZ - 0.07), "#2e5460", "gloss");
    const lampCols = ["#ff5a4a", "#ffcc1e", "#5aff7a", "#5ad8ff", "#ff8ad8"];
    lampCols.forEach((c, k) => {
      const x = x0 + 0.2 + k * 0.2, y = (HY0 + HY1) / 2;
      B.add(cylZ(0.06, 0.03, x, y, HZ + 0.015, 28), "#cfd4de", "chrome");
      const col = new THREE.Color(c), m = new THREE.MeshBasicMaterial({ color: col.clone(), toneMapped: false });
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.047, 20, 10, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), m); d.position.set(x, y, HZ + 0.03); R.add(d);
      this.lamps.push({ m, c: col, ph: k * 2.3 });
    });
    for (let k = 0; k < 3; k++) { const x = x0 + 1.18 + k * 0.14, y = (HY0 + HY1) / 2; B.add(cylZ(0.045, 0.05, x, y, HZ + 0.025, 20), ["#c8442a", "#e2b04a", "#3a3440"][k], "gloss"); B.add(boxG(0.01, 0.04, 0.012, x, y + 0.02, HZ + 0.054), "#ffffff", "matte"); }
    B.build(R);
    // ---- the slanted panel (PANEL space: x along, y up off the panel, z toward the FRONT edge) ----
    const pg = new THREE.Group(); pg.position.set(...PANEL_C); pg.rotation.x = PANEL_A; R.add(pg);
    const Bp = new Batch(0.32);
    Bp.add(rbox(CONSOLE_W - 0.02, 0.04, PANEL_L - 0.02, 0.015), "#1f3a44", "gloss");
    Bp.add(rbox(CONSOLE_W - 0.12, 0.012, PANEL_L - 0.12, 0.005).translate(0, 0.02, 0), "#28505c", "paint");
    for (const gx of [-0.35, 0.35]) Bp.add(cylY(0.095, 0.03, gx, 0.03, -0.12, 32), "#e2b04a", "brass");
    // a row of chunky square push keys (colour only)
    ["#ff6a5a", "#ffd25a", "#7ae08a", "#7ac8ff", "#ff6a5a", "#ffd25a"].forEach((c, k) => Bp.add(rbox(0.07, 0.04, 0.07, 0.012).translate(-0.62 + k * 0.1, 0.035, 0.12), c, "gloss"));
    Bp.build(pg);
    for (const gx of [-0.35, 0.35]) {
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.078, 32), new THREE.MeshBasicMaterial({ color: "#fff4dc", fog: false })); face.rotation.x = -Math.PI / 2; face.position.set(gx, 0.047, -0.12); pg.add(face);
      const nd = new THREE.Group(); nd.position.set(gx, 0.05, -0.12); nd.add(new THREE.Mesh(boxG(0.007, 0.004, 0.065, 0, 0, -0.032), new THREE.MeshBasicMaterial({ color: "#d02a2a" }))); pg.add(nd); this.needles.push(nd);
      noInk([face, nd]);
    }
    const Bs = new Batch(0.4);
    for (let k = 0; k < 5; k++) { const x = 0.12 + k * 0.055; Bs.add(cylY(0.014, 0.02, x, 0.03, 0.14, 10), "#cfd4de", "chrome"); Bs.add(new THREE.CylinderGeometry(0.006, 0.008, 0.06, 8).rotateX(k % 2 ? 0.5 : -0.5).translate(x, 0.06, 0.14), "#eef2f8", "chrome"); }
    Bs.add(cylY(0.045, 0.03, 0.62, 0.03, 0.12, 20), "#2a2630", "gloss"); Bs.add(cylY(0.011, 0.11, 0.62, 0.09, 0.12, 8), "#cfd4de", "chrome"); Bs.add(sph(0.032, 0.62, 0.16, 0.12, 1, 1, 1, 14), "#e8242c", "gloss");
    noInk(Bs.build(pg));
    ["#5aff7a", "#ffcc1e", "#ff4a3a", "#5ad8ff", "#5aff7a", "#ffcc1e", "#ff4a3a"].forEach((c, k) => {
      const col = new THREE.Color(c), m = new THREE.MeshBasicMaterial({ color: col.clone(), toneMapped: false });
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), m); s.position.set(-0.18 + k * 0.06, 0.03, 0.25); s.layers.set(NOINK); pg.add(s);
      this.leds.push({ m, c: col, ph: k * 1.7 });
    });
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    // everything breathes softly (no on/off steps); the gauges jump on the slam
    for (const L of this.leds) { const k = 0.55 + 0.45 * Math.sin(t * 2.2 + L.ph); L.m.color.copy(L.c).multiplyScalar(0.35 + 0.75 * k); }
    const alarm = hqAt(id, t).nervous;
    for (const L of this.lamps) { const k = 0.5 + 0.5 * Math.sin(t * (1.3 + 2.2 * alarm) + L.ph); L.m.color.copy(L.c).multiplyScalar(0.45 + 0.55 * k); }
    const jolt = f >= 127 ? wig((f - 127) / FPS, 20, 0.25) : 0;
    this.needles.forEach((n, i) => { n.rotation.y = 0.5 * Math.sin(t * (0.9 + i * 0.4) + i) + 0.9 * alarm * Math.sin(t * 7 + i) * 0.3 + 0.9 * jolt; });
  }
}

// ===================================================================== THE LIVE MONITOR
/** the glass is GLASS_Z (local) in front of the front wall */
export const MON_HD = 0.16;
export const MON_GLASS_Z = HQ_FRONT + MON_HD + 0.004;
export class LiveMonitor {
  root = new THREE.Group();
  private dyn = new Dyn(LIVEW, LIVEH); private mat: THREE.ShaderMaterial; private dot: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, wz = HQ_FRONT, HW = MONITOR_W + 0.22, HB = MONITOR_L[1] - MONITOR_H / 2 - 0.26, HT = MONITOR_L[1] + MONITOR_H / 2 + 0.1, fz = wz + MON_HD;
    const cx = MONITOR_L[0], cy = MONITOR_L[1], B = new Batch(0.3);
    B.add(rbox(HW, HT - HB, MON_HD, 0.07, 4).translate(cx, (HB + HT) / 2, wz + MON_HD / 2 + 0.002), "#e8d8b8", "gloss");
    const bw = 0.045;
    B.add(rbox(MONITOR_W + 2 * bw, bw, 0.03, 0.012).translate(cx, cy + MONITOR_H / 2 + bw / 2, fz + 0.01), "#2a2830", "gloss");
    B.add(rbox(MONITOR_W + 2 * bw, bw, 0.03, 0.012).translate(cx, cy - MONITOR_H / 2 - bw / 2, fz + 0.01), "#2a2830", "gloss");
    for (const s of [-1, 1]) B.add(rbox(bw, MONITOR_H, 0.03, 0.012).translate(cx + s * (MONITOR_W / 2 + bw / 2), cy, fz + 0.01), "#2a2830", "gloss");
    for (const k of [0, 1]) B.add(cylZ(0.04, 0.05, cx + HW / 2 - 0.14 - k * 0.11, HB + 0.13, fz + 0.02, 20), "#c8442a", "gloss");
    for (const s of [-1, 1]) B.add(rbox(0.08, 0.26, 0.06, 0.02).translate(cx + s * (HW / 2 - 0.22), HB - 0.09, wz + 0.035), "#6a6070", "chrome");
    // a stubby antenna pair on top (cartoon TV)
    for (const s of [-1, 1]) B.add(new THREE.CylinderGeometry(0.008, 0.012, 0.42, 8).translate(0, 0.21, 0).rotateZ(s * 0.5).translate(cx + s * 0.08, HT - 0.01, wz + 0.08), "#cfd4de", "chrome");
    for (const s of [-1, 1]) B.add(sph(0.022, cx + s * (0.08 + 0.42 * Math.sin(0.5)), HT - 0.01 + 0.42 * Math.cos(0.5), wz + 0.08, 1, 1, 1, 10), "#e8242c", "gloss");
    B.add(sph(0.06, cx, HT, wz + 0.08, 1.2, 0.6, 1, 16), "#3a3440", "gloss");
    B.build(R);
    this.dyn.set("init", (g) => drawLive(g, new Array(LIVE_NG).fill(0), 0.5));
    this.mat = flatMat(/* glsl */ `
      uniform sampler2D tPic; uniform float uT;
      void main() {
        vec2 uv = vUv; vec2 d = uv - 0.5; uv = 0.5 + d * (1.0 - 0.03 * dot(d, d));
        vec3 c = s2l(texture2D(tPic, uv).rgb) * 0.92;
        float sl = 0.9 + 0.1 * sin(vUv.y * 460.0);
        float band = smoothstep(0.12, 0.0, abs(fract(vUv.y - uT * 0.1) - 0.5) - 0.38);
        c *= sl * (1.0 + 0.07 * band);
        float vig = smoothstep(0.78, 0.3, length(d * vec2(1.0, 1.3)));
        c *= 0.6 + 0.4 * vig;
        c += vec3(0.015, 0.02, 0.04) * (1.0 - vig);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`, { tPic: { value: this.dyn.tex }, uT: { value: 0 } });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(MONITOR_W, MONITOR_H), this.mat); scr.position.set(cx, cy, MON_GLASS_Z); scr.frustumCulled = false; R.add(scr);
    const lb = plane(0.6, 0.225, liveBarTex(), 0.5); lb.position.set(cx - 0.2, HB + 0.13, fz + 0.004); R.add(lb);
    this.dot = new THREE.MeshBasicMaterial({ color: "#ff3a2a", toneMapped: false, transparent: true, depthWrite: false, fog: false });
    const dm = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), this.dot); dm.position.set(cx - 0.2 - 0.3 + (112 / 512) * 0.6, HB + 0.13 + 0.1125 - (98 / 192) * 0.225, fz + 0.008); dm.layers.set(NOINK); R.add(dm);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number) {
    // the eyes blink in groups: a group is shut for one frame PAIR every ~46 frames (staggered): never a strobe
    const shut = Array.from({ length: LIVE_NG }, (_, g) => (Math.floor((f + g * 9) / 2) % 23 === 0 ? 1 : 0));
    const pulse = Math.round((0.5 + 0.5 * Math.sin(t * 2.0)) * 6) / 6;
    this.dyn.set(shut.join("") + pulse, (g) => drawLive(g, shut, pulse));
    this.mat.uniforms.uT.value = t;
    this.dot.opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.2));
  }
}

// ===================================================================== THE RUN! LEVER
export const GRIP_R = 0.11;
const PL = { w: 0.8, d: 0.6, h: LEVER_Y - 0.08 };
export class RunLever {
  root = new THREE.Group();
  private plinth = new THREE.Group(); private head = new THREE.Group(); private arm = new THREE.Group();
  constructor() {
    const R = this.root, x = RUNLEVER_L[0], z = RUNLEVER_L[2], py = LEVER_Y;
    R.add(this.plinth); this.plinth.position.set(x, 0, z);
    const B = new Batch(0.3), hz = tmat(hazardTex(), "paint", 0.25);
    const pm = new THREE.Mesh(new THREE.BoxGeometry(PL.w, PL.h, PL.d), hz); pm.position.set(0, PL.h / 2, 0); pm.castShadow = pm.receiveShadow = true; this.plinth.add(pm);
    B.add(rbox(PL.w + 0.06, 0.05, PL.d + 0.06, 0.015).translate(0, 0.025, 0), "#2e2a33", "paint");
    B.add(rbox(PL.w + 0.04, 0.04, PL.d + 0.04, 0.012).translate(0, PL.h + 0.02, 0), "#3a3640", "gloss");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(sph(0.022, sx * (PL.w / 2 - 0.05), PL.h + 0.045, sz * (PL.d / 2 - 0.05), 1, 0.6, 1, 10), "#dfe4ee", "chrome");
    B.build(this.plinth);
    // QA-A A#1: the lever HEAD (cheeks, axle, quadrant, arm) is turned 90 deg about y so the arm swings in the picture plane (its local
    // +z = world +x: screen-right); the brass quadrant (local -x) now faces the camera
    this.head.rotation.y = Math.PI / 2; this.plinth.add(this.head);
    const Bh = new Batch(0.3);
    // the cheek plates + the axle + brass end caps (grey plates: QA-A C#22, they no longer read as a white glove)
    for (const sx of [-1, 1]) Bh.add(rbox(0.04, 0.24, 0.26, 0.014).translate(sx * 0.1, py - 0.02, 0), "#7c828e", "paint");
    Bh.add(cylX(0.04, 0.28, 0, py, 0, 18), "#9aa0ac", "chrome");
    for (const sx of [-1, 1]) Bh.add(cylX(0.058, 0.03, sx * 0.14, py, 0, 18), "#e2b04a", "brass");
    // the brass travel quadrant (an arc on the screen-left cheek, from leaning back to thrown) + a rubber stop at the far end
    const a0 = leverAng(0), a1 = leverAng(1);
    // (a flat brass sector plate on the screen-left cheek: the lever's travel gauge, tick dots along its rim)
    const arc = new THREE.RingGeometry(0.17, 0.25, 32, 1, Math.PI / 2 + a0, a1 - a0).rotateY(Math.PI / 2).translate(-0.13, py, 0);
    Bh.add(arc, "#e2b04a", "brass", THREE.DoubleSide);
    for (let k = 0; k <= 6; k++) { const a = a0 + ((a1 - a0) * k) / 6; Bh.add(sph(0.014, -0.145, py + 0.21 * Math.cos(a), 0.21 * Math.sin(a), 0.6, 1, 1, 8), k === 6 ? "#ff3a2a" : "#3a2a20", "gloss"); }
    Bh.build(this.head);
    // the RUN! plate on standoffs at the plinth front, tilted back a little toward the high camera
    const plate = plane(RUNPLATE.w, RUNPLATE.h, runPlateTex(), 0.42, "gloss", 0.5);
    plate.position.set(0.03, 0.47, PL.d / 2 + 0.035); plate.rotation.x = -0.1; plate.castShadow = true; this.plinth.add(plate);
    const Bk = new Batch(0.3);
    Bk.add(rbox(RUNPLATE.w - 0.04, RUNPLATE.h - 0.04, 0.012, 0.03).rotateX(-0.1).translate(0.03, 0.47, PL.d / 2 + 0.022), "#7a8090", "paint");
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) Bk.add(boxG(0.04, 0.04, 0.03, 0.03 + sx * 0.36, 0.47 + sy * 0.14, PL.d / 2 + 0.008), "#9aa0ac", "chrome");
    Bk.build(this.plinth);
    // ---- the arm (pivot at the axle): a hub, a chrome rod with red candy bands, a rubber collar, THE RED BALL HANDLE ----
    const Ba = new Batch(0.34);
    Ba.add(cylX(0.065, 0.12, 0, 0, 0, 22), "#cfd4de", "chrome");
    Ba.add(cylY(0.034, LEVER_LEN - GRIP_R - 0.05, 0, (LEVER_LEN - GRIP_R - 0.05) / 2 + 0.02, 0, 16), "#e4e8f0", "chrome");
    for (const s of [0.22, 0.36, 0.5]) Ba.add(cylY(0.038, 0.06, 0, s, 0, 16), "#e8302a", "gloss");
    Ba.add(cylY(0.05, 0.08, 0, LEVER_LEN - GRIP_R - 0.03, 0, 18), "#2a2630", "rubber");
    Ba.add(sph(GRIP_R, 0, LEVER_LEN, 0, 1, 1, 1, 30), "#ef2a2a", "gloss");
    Ba.add(sph(0.03, -0.035, LEVER_LEN + 0.045, 0.075, 1, 0.7, 0.5, 10), "#ffd0d0", "gloss");
    Ba.build(this.arm);
    this.arm.position.set(0, py, 0); this.head.add(this.arm);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const H = hqAt(id, t), f = t * FPS;
    this.arm.rotation.x = leverAng(H.slam);
    // a strain tremble while he heaves (118-121), the whole plinth jolts on the slam (127)
    this.arm.rotation.z = H.grab > 0.5 && f >= 116 && f < 121 ? 0.01 * Math.sin(f * 2.1) : 0;
    const j = f >= 127 ? wig((f - 127) / FPS, 30, 0.12) : 0;
    this.plinth.position.y = 0.004 * Math.abs(j); this.plinth.rotation.z = 0.004 * j;
  }
}
export const leverPivotLocal = (): V3 => [RUNLEVER_L[0], LEVER_Y, RUNLEVER_L[2]];
void MON_HD; void cylY;
