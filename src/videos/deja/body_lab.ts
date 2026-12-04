// OWNER: agent b (interior). THE LAB machines (LOCAL to LAB: every builder's root is added to the LAB place group):
//   Scanner    a big friendly white DONUT gantry (a lathed rounded ring on a plinth, a sky-blue band, a soft front trim, a tiny
//              control pad: no maker's mark) with a cyan RING LIGHT inside the bore lip (dark until labAt.screen), the padded BED on
//              a fixed pedestal: its cushion top runs from the bed end (BED_END_L, the volunteer's seat) straight into the bore and
//              slides in on labAt.bed (bedEnd = its seat point). The gantry is yawed so the bed line points at the bore centre.
//   Blinds     the VENETIAN BLINDS in the screen-left window: a headrail, 26 slats (instanced) + a bottom rail + two ladder tapes;
//              raised = a neat tight stack under the headrail; on labAt.blinds (432-440) they DROP with a little bounce and tilt
//              SHUT; the pull CORD hangs at the window's camera-side edge (it jerks down on labAt.yank).
//   ScanScreen the giant wall display: a dark bezel; dark glossy glass until 438, then a top-down power-up wipe (438-452) onto THE
//              SCAN (a shader over three painted layers: the cool side-view brain, the HOT frontal lobe (labAt.front), the "MEMORY"
//              label (from 516)), a slow sweep line (labAt.scan), fine scanlines. Colours capped (never blown white).
import * as THREE from "three";
import {
  FPS, V3, SCANNER_L, BORE_Y, GANTRY_R, BED_END_L, WIN_L, WIN_W, WIN_H, LAB_HW, LAB_H, SCI_L, SCREEN_L, SCREEN_W, SCREEN_H, LAB_BACK, labAt, smooth, clamp01,
} from "./story";
import { Batch, cylY, cylZ, boxG, sph, flatMat, pmat } from "./body_mat";
import { rbox, tint } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { scanBaseTex, scanHotTex, scanMemTex } from "./body_art";

const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
// ---------------- the bed line (local to LAB): from the bed end straight at the bore centre ----------------
const BX = SCANNER_L[0] - BED_END_L[0], BZ = SCANNER_L[2] - BED_END_L[2], BL = Math.hypot(BX, BZ);
/** unit direction INTO the bore along the bed (x, z) */
export const BED_DIR: [number, number] = [BX / BL, BZ / BL];
/** the gantry yaw (its open face points back along the bed, toward camera-left) */
export const GANTRY_YAW = Math.atan2(-BED_DIR[0], -BED_DIR[1]);
/** how far the bed slides in at bed = 1 (m) */
export const BED_TRAVEL = 1.25;
/** the volunteer's seat on the bed end (LOCAL to LAB) at bed fraction k */
export const bedSeatLocal = (k: number): V3 => [BED_END_L[0] + BED_DIR[0] * BED_TRAVEL * k, BED_END_L[1], BED_END_L[2] + BED_DIR[1] * BED_TRAVEL * k];
const RI = 0.56, DEPTH = 0.72;

// ===================================================================== THE SCANNER + BED
export class Scanner {
  root = new THREE.Group();
  private cushion = new THREE.Group(); private ring: THREE.MeshBasicMaterial; private pads: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root;
    // the gantry, built along +z (its open face) then yawed about the bore centre
    const gan = new THREE.Group(); gan.position.set(SCANNER_L[0], BORE_Y, SCANNER_L[2]); gan.rotation.y = GANTRY_YAW; R.add(gan);
    const prof: THREE.Vector2[] = [], rc = 0.12, h = DEPTH / 2, RO = GANTRY_R;
    // a rounded rectangle (r, y) profile: lathe axis y -> then turned so the axis is z
    const corner = (cr: number, cy: number, a0: number) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * (Math.PI / 2); prof.push(new THREE.Vector2(cr + rc * Math.cos(a), cy + rc * Math.sin(a))); } };
    corner(RO - rc, -h + rc, -Math.PI / 2); corner(RO - rc, h - rc, 0); corner(RI + rc, h - rc, Math.PI / 2); corner(RI + rc, -h + rc, Math.PI);
    prof.push(prof[0].clone());
    const B = new Batch(0.34);
    B.add(new THREE.LatheGeometry(prof, 96).rotateX(Math.PI / 2), "#f4f2ee", "gloss");
    // a sky-blue band round the outside + the soft grey front trim ring
    B.add(new THREE.CylinderGeometry(RO + 0.006, RO + 0.006, 0.16, 96, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.08), "#5ab8e8", "gloss");
    B.add(new THREE.TorusGeometry((RO + RI) / 2, 0.025, 10, 96).translate(0, 0, h + 0.005), "#d8dce4", "gloss");
    // the plinth
    B.add(rbox(1.3, 0.16, DEPTH * 0.9, 0.05).translate(0, -BORE_Y + 0.08, 0), "#c8ccd4", "gloss");
    B.build(gan);
    // the cyan ring light inside the bore lip + a small control pad (NOINK lights)
    this.ring = new THREE.MeshBasicMaterial({ color: "#1a2a3a", toneMapped: false });
    const rg = new THREE.Mesh(new THREE.TorusGeometry(RI + 0.004, 0.018, 10, 96).translate(0, 0, h - 0.05), this.ring); rg.layers.set(NOINK); gan.add(rg);
    const pad = new THREE.Group(); pad.position.set(0.62, 0.42, h + 0.01); pad.rotation.z = -0.6; gan.add(pad);
    const Bp = new Batch(0.3); Bp.add(rbox(0.2, 0.09, 0.02, 0.02), "#3a4458", "gloss"); noInk(Bp.build(pad));
    ["#5aff9a", "#ffcc3a"].forEach((c, i) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); const s = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), m); s.position.set(-0.05 + i * 0.07, 0, 0.012); s.layers.set(NOINK); pad.add(s); this.pads.push(m); });
    // the bed: a fixed pedestal + the sliding cushion (frame: origin = the bed end at seat height, +x... built along +z then yawed)
    const yawBed = Math.atan2(BED_DIR[0], BED_DIR[1]);   // local +z -> into the bore
    const ped = new THREE.Group(); ped.position.set(BED_END_L[0], 0, BED_END_L[2]); ped.rotation.y = yawBed; R.add(ped);
    const Bd = new Batch(0.32), seat = BED_END_L[1];
    Bd.add(rbox(0.34, seat - 0.2, 0.75, 0.06).translate(0, (seat - 0.2) / 2 + 0.05, 0.62), "#d8dce4", "gloss");
    Bd.add(rbox(0.5, 0.06, 0.9, 0.03).translate(0, 0.03, 0.6), "#a8b0bc", "gloss");
    Bd.add(rbox(0.5, 0.06, 1.05, 0.02).translate(0, seat - 0.17, 0.75), "#9aa4b4", "chrome");    // the rail tray (stays)
    Bd.build(ped);
    this.cushion.position.set(BED_END_L[0], 0, BED_END_L[2]); this.cushion.rotation.y = yawBed; R.add(this.cushion);
    const Bc = new Batch(0.34), L = 1.35;
    Bc.add(rbox(0.5, 0.08, L, 0.03).translate(0, seat - 0.1, L / 2 - 0.15), "#e8eaf0", "gloss");
    Bc.add(rbox(0.46, 0.05, L - 0.04, 0.025).translate(0, seat - 0.035, L / 2 - 0.15), "#7ac8e8", "paint");
    Bc.add(rbox(0.36, 0.06, 0.22, 0.03).translate(0, seat + 0.02, L - 0.32), "#ffffff", "paint");                 // the pillow (far end)
    Bc.build(this.cushion);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const L = labAt(id, t);
    const s = bedSeatLocal(L.bed); this.cushion.position.set(s[0], 0, s[2]);
    const on = L.screen, br = 0.08 + 0.92 * on * (0.92 + 0.08 * Math.sin(t * 3.0));
    this.ring.color.setRGB(0.1 + (0.16 - 0.1) * on * br, 0.16 + (0.82 - 0.16) * on * br, 0.24 + (1.0 - 0.24) * on * br);
    this.pads.forEach((m, i) => m.color.set(i ? "#ffcc3a" : "#5aff9a").multiplyScalar(0.3 + 0.7 * (i ? 1 - 0.6 * on : on)));
    void f;
  }
}

// ===================================================================== THE VENETIAN BLINDS
const NS = 26;
export class Blinds {
  root = new THREE.Group();
  private slats: THREE.InstancedMesh; private bottom: THREE.Mesh; private tapes: THREE.Mesh[] = []; private cord = new THREE.Group(); private tassel = new THREE.Group();
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private one = new THREE.Vector3(1, 1, 1);
  private top: number; private x: number; private len: number;
  constructor() {
    const R = this.root, x = -LAB_HW + 0.13, top = WIN_L[1] + WIN_H / 2 + 0.03, len = WIN_W + 0.06;
    this.top = top; this.x = x; this.len = len;
    const B = new Batch(0.34);
    B.add(rbox(0.07, 0.06, len + 0.06, 0.015).translate(x, top + 0.03, WIN_L[2]), "#f4efe4", "gloss");
    B.build(R);
    this.slats = new THREE.InstancedMesh(tint(boxG(0.07, 0.005, len), "#f2ead8"), pmat("paint", THREE.FrontSide, 0.3), NS);
    this.slats.castShadow = true; this.slats.receiveShadow = true; this.slats.frustumCulled = false; R.add(this.slats);
    const Bb = new Batch(0.34); Bb.add(rbox(0.075, 0.022, len, 0.008), "#e8dcc4", "gloss"); const tmp = new THREE.Group(); Bb.build(tmp);
    this.bottom = tmp.children[0] as THREE.Mesh; R.add(this.bottom);
    for (const s of [-1, 1]) { const tp = new THREE.Mesh(tint(boxG(0.004, 1, 0.022), "#e8e0cc").translate(0, -0.5, 0), pmat("matte", THREE.FrontSide, 0.3)); tp.position.set(x + 0.036, top, WIN_L[2] + s * len * 0.3); tp.layers.set(NOINK); R.add(tp); this.tapes.push(tp); }
    // the pull cord + its wooden tassel at the camera-side end
    const Bc = new Batch(0.34); Bc.add(boxG(0.006, 1, 0.006).translate(0, -0.5, 0), "#f0e8d8", "matte"); noInk(Bc.build(this.cord));
    const Bt = new Batch(0.34); Bt.add(sph(0.022, 0, -0.03, 0, 0.8, 1.6, 0.8, 12), "#c8945a", "paint"); noInk(Bt.build(this.tassel));
    this.cord.position.set(x + 0.04, top, WIN_L[2] + len / 2 - 0.04); R.add(this.cord); R.add(this.tassel);
    this.cord.visible = false; this.tassel.visible = false;   // cam pass: the scientist pulls his own ceiling cord (cast CORD_AT + fx); no duplicate
    // QA fix: that ceiling cord is ATTACHED to the blinds: it runs from the headrail's camera-side end up to a wall pulley, along the
    // ceiling to a second pulley right above the scientist's toggle (cast CORD_AT = SCI_L + (0.44, *, 0.12)), where fx's cord drops
    const yC = LAB_H - 0.03, p0 = new THREE.Vector3(x + 0.04, top + 0.06, WIN_L[2] - len / 2 + 0.04), p1 = new THREE.Vector3(x + 0.04, yC, p0.z);
    const pc = new THREE.Vector3(x + 0.04, yC, -2.45), p2 = new THREE.Vector3(SCI_L[0] + 0.44, yC, -2.45);
    const rope = (a: THREE.Vector3, b: THREE.Vector3) => {
      const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, d.length(), 6), pmat("matte", THREE.FrontSide, 0.3));
      (m.geometry as THREE.BufferGeometry).computeVertexNormals(); tint(m.geometry as THREE.BufferGeometry, "#efe4cc");
      m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.layers.set(NOINK); R.add(m);
    };
    rope(p0, p1); rope(p1, pc); rope(pc, p2);
    const Bp = new Batch(0.34);
    for (const P of [p1, pc, p2]) { Bp.add(cylY(0.035, 0.03, P.x, P.y - 0.01, P.z, 16), "#5a5a66", "gloss"); Bp.add(boxG(0.012, 0.03, 0.012).translate(P.x, P.y + 0.015, P.z), "#3a3a44", "matte"); }
    Bp.build(R);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const L = labAt(id, t), b = L.blinds, top = this.top;
    const sp = 0.008 + (WIN_H / NS - 0.008) * b, tilt = 1.25 * clamp01(b);
    for (let i = 0; i < NS; i++) {
      this.v.set(this.x, top - 0.035 - (i + 1) * sp, WIN_L[2]); this.e.set(0, 0, tilt); this.q.setFromEuler(this.e);
      this.slats.setMatrixAt(i, this.m4.compose(this.v, this.q, this.one));
    }
    this.slats.instanceMatrix.needsUpdate = true;
    const yb = top - 0.035 - (NS + 1) * sp - 0.01; this.bottom.position.set(this.x, yb, WIN_L[2]);
    for (const tp of this.tapes) tp.scale.y = top - yb;
    // the cord: long while the blinds are up, short once they are down (+ the yank)
    const cl = 1.25 - 0.45 * clamp01(b) + 0.12 * L.yank; this.cord.scale.y = cl;
    this.tassel.position.set(this.cord.position.x, top - cl, this.cord.position.z);
  }
}
/** the blinds cord's tassel (LOCAL to LAB) at (id, t): the scientist's yank target */
export const cordLocal = (id: number, t: number): V3 => {
  const L = labAt(id, t), top = WIN_L[1] + WIN_H / 2 + 0.03, cl = 1.25 - 0.45 * clamp01(L.blinds) + 0.12 * L.yank;
  return [-LAB_HW + 0.17, top - cl - 0.03, WIN_L[2] + (WIN_W + 0.06) / 2 - 0.04];
};

// ===================================================================== THE SCAN SCREEN
export class ScanScreen {
  root = new THREE.Group();
  private mat: THREE.ShaderMaterial;
  constructor() {
    const [cx, cy, cz] = SCREEN_L, W = SCREEN_W, H = SCREEN_H, bw = 0.07, wz = LAB_BACK, B = new Batch(0.3);
    B.add(rbox(W + 2 * bw, H + 2 * bw, 0.03, 0.02).translate(cx, cy, wz + 0.015), "#1a1c24", "gloss");
    B.add(rbox(W + 2 * bw, bw, 0.05, 0.015).translate(cx, cy + H / 2 + bw / 2, cz + 0.005), "#23262f", "gloss");
    B.add(rbox(W + 2 * bw, bw, 0.05, 0.015).translate(cx, cy - H / 2 - bw / 2, cz + 0.005), "#23262f", "gloss");
    for (const s of [-1, 1]) B.add(rbox(bw, H + 2 * bw, 0.05, 0.015).translate(cx + s * (W / 2 + bw / 2), cy, cz + 0.005), "#23262f", "gloss");
    B.build(this.root);
    this.mat = flatMat(/* glsl */ `
      uniform sampler2D tBase, tHot, tMem; uniform float uOn, uScan, uFront, uMem, uT;
      void main() {
        vec2 uv = vUv;
        // the switched-off glass: near-black blue, a soft diagonal reflection streak (nothing readable)
        vec3 glass = mix(vec3(0.006, 0.008, 0.016), vec3(0.02, 0.026, 0.045), uv.y);
        glass += vec3(0.035, 0.04, 0.05) * smoothstep(0.09, 0.0, abs(uv.x * 0.8 + uv.y - 1.05)) + vec3(0.015) * smoothstep(0.05, 0.0, abs(uv.x * 0.8 + uv.y - 1.22));
        vec3 c = s2l(texture2D(tBase, uv).rgb) * 0.9;
        // the sweep line (left -> right, off-screen at the wrap)
        float sx = uScan * 1.3 - 0.15, dx = uv.x - sx;
        vec4 m = texture2D(tMem, uv);
        c += vec3(0.25, 0.75, 1.0) * (exp(-dx * dx / 0.00006) * 0.45 + step(dx, 0.0) * exp(dx / 0.07) * 0.08) * (1.0 - m.a * uMem);   // QA-B: the sweep stays off the MEMORY label
        vec4 h = texture2D(tHot, uv);
        vec3 hot = s2l(h.rgb) * (0.88 + 0.08 * sin(uT * 7.0)) * 0.92;
        c *= 1.0 - 0.75 * h.a * smoothstep(0.0, 0.35, uFront);   // cam pass: darken the blue first: no mauve/red mid-blend
        c = mix(c, hot, h.a * uFront);
        c = mix(c, s2l(m.rgb), m.a * uMem);
        c *= 0.95 + 0.05 * sin(uv.y * 380.0);
        // the power-up: a bright line wipes down from the top, the picture behind it
        float vy = 1.0 - uv.y, rv = uOn * 1.15 - 0.05;
        float shown = smoothstep(rv + 0.002, rv - 0.03, vy);
        float edge = exp(-(vy - rv) * (vy - rv) / 0.00012) * step(0.001, uOn) * (1.0 - smoothstep(0.85, 1.0, uOn));
        c = mix(glass, c, shown) + vec3(0.35, 0.8, 1.0) * edge * 0.7;
        gl_FragColor = vec4(min(c, vec3(1.0)), 1.0);
        #include <colorspace_fragment>
      }`, {
      tBase: { value: scanBaseTex() }, tHot: { value: scanHotTex() }, tMem: { value: scanMemTex() },
      uOn: { value: 0 }, uScan: { value: 0 }, uFront: { value: 0 }, uMem: { value: 0 }, uT: { value: 0 },
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.mat); scr.position.set(cx, cy, cz + 0.01); scr.frustumCulled = false; this.root.add(scr);   // cam pass: 1 cm proud of the back plate (its face sat exactly on cz: z-fighting at 520-522)
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const L = labAt(id, t), u = this.mat.uniforms;
    u.uOn.value = L.screen; u.uScan.value = L.scan; u.uFront.value = L.front; u.uT.value = t;
    // "MEMORY" labelled from 516 (memory 534), held to the wipe
    u.uMem.value = id === 7 ? smooth((f - 516) / 6) * (1 - smooth((f - 566) / 8)) : 0;   // QA-B: MEMORY fades as the FRONT takes over (it slid under the caption in the push)
    void FPS; void cylY; void cylZ;
  }
}
