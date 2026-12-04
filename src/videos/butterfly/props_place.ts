// OWNER: agent b (interior). The PROP builders, each LOCAL to its place (the roots are added to the place groups in props.ts):
//   BackProps   backstage dressing: spike-tape crosses (one on BEAN_L, 3 mm off the boards), the costume rail (a cape, a tutu, a
//               cardboard star suit on hangers) + the running-order clipboard on its post, sandbags + a coiled rope, the DRESSING
//               TABLE (a bulb-framed make-up mirror, a paper crown, a toy trumpet, a rubber chicken, a cardboard star on a stick), a
//               stool, a fire bucket. All in the wings (x < -0.45 or x > 0.95), clear of BEAN_OUT + BACKD's camera space.
//   HqProps     a hazard-striped rubber mat under the RUN! lever, a coffee mug on the console header, a cable spool.
//   GutProps    THE ROAD SIGNS at the fork (one A-frame gantry on the gore: "ARMS" + an arrow up-left on top, "LEGS" + an arrow
//               up-right below: the two words stacked so BOTH read big in one frame), THE "STOMACH" town banner on its own posts at
//               the gate, a café table + chairs (a teapot + cups), two flower tubs, a bench (no words; no bunting: it crossed the SUN LAMP in C8turn).
//   NerveProps  THE "SECOND BRAIN" hard-hat sign high on two hazard posts (hinged at its bottom edge: lies back FLAT, swings up on
//               sbSignAngle with an overshoot), the stomach's glowing cable-reel seat (TYPER_L), more reels, traffic cones, a barrier
//               with two slow amber blinkers, a red toolbox.
import * as THREE from "three";
import { V3, BEAN_L, RUNLEVER_L, CONSOLE_L, CONSOLE_W, CONSOLE_D, FORK_L, GATE_L, TYPER_L, BELLTOWER_L, BELLTOWER_W, FPS, nerveAt, keys, gutAt } from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, boxG } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hazardTex, INK, clampT } from "./body_art";
import { plane } from "./body_hq";
import { roadSignTex, ROADBOARD, townSignTex, TOWNBOARD, sbSignTex, sbBackTex, SBBOARD, clipTex, capeTex, tutuTex, starSuitTex, roadBackTex } from "./props_art";

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
const cutout = (w: number, h: number, map: THREE.Texture, glow = 0.3) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "matte", glow, { side: THREE.DoubleSide, alphaTest: 0.5 })); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; return m;
};

// ===================================================================== BACKSTAGE
const tapeCrossTex = (col: string, kind: "x" | "t") => clampT(ctex(`bfp_tapex_${kind}${col}`, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.fillStyle = col;
  g.save(); g.translate(128, 128);
  if (kind === "x") { for (const a of [Math.PI / 4, -Math.PI / 4]) { g.save(); g.rotate(a); g.fillRect(-120, -16, 240, 32); g.restore(); } }
  else { g.fillRect(-120, -100, 240, 32); g.fillRect(-16, -100, 32, 220); }
  g.restore();
  g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, 0, 256, 120); g.globalCompositeOperation = "source-over";
}));
export class BackProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    // ---- spike-tape marks (alpha planes 3 mm over the boards) ----
    for (const [x, z, col, kind, s, a] of [[BEAN_L[0], BEAN_L[2], "#ffd21e", "x", 0.34, 0.1], [-0.75, -1.55, "#4ac8ff", "t", 0.3, -0.3], [1.15, -1.2, "#ff6aa8", "x", 0.28, 0.4], [0.55, -3.3, "#ffffff", "x", 0.34, 0.0]] as [number, number, string, "x" | "t", number, number][]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), tmat(tapeCrossTex(col, kind), "matte", 0.2, { alphaTest: 0.5 }));
      m.rotation.set(-Math.PI / 2, 0, a); m.position.set(x, 0.003, z); m.receiveShadow = true; m.frustumCulled = false; noInk([m]); R.add(m);
    }
    const B = new Batch(0.28);
    // ---- the costume rail (screen-left wing) ----
    const rx0 = -1.95, rx1 = -0.75, rz = -1.98, rh = 1.62;
    for (const x of [rx0, rx1]) { B.add(cylY(0.022, rh, x, rh / 2, rz, 10), "#cfd4de", "chrome"); B.add(boxG(0.06, 0.04, 0.5, x, 0.02, rz), "#3a3440", "gloss"); for (const s of [-1, 1]) B.add(sph(0.03, x, 0.03, rz + s * 0.24, 1, 1, 1, 10), "#2a2630", "rubber"); }
    B.add(cylX(0.02, rx1 - rx0 + 0.06, (rx0 + rx1) / 2, rh, rz, 10), "#dfe4ee", "chrome");
    for (const x of [rx0, rx1]) B.add(sph(0.035, x, rh + 0.01, rz, 1, 1, 1, 10), "#e2b04a", "brass");
    [[capeTex(), -1.68, 0.18], [tutuTex(), -1.32, -0.12], [starSuitTex(), -1.0, 0.1]].forEach(([tx, x, yaw]) => {
      const c = cutout(0.5, 1.0, tx as THREE.Texture, 0.28); c.position.set(x as number, rh - 0.47, rz + 0.02); c.rotation.y = yaw as number; R.add(c);
    });
    const clip = plane(0.2, 0.275, clipTex(), 0.3); clip.position.set(rx1 + 0.03, 1.15, rz + 0.03); clip.rotation.z = -0.06; R.add(clip);
    // ---- sandbags + a coiled rope (by the curtain, left of the gap) ----
    const sx = -0.62, sz = -1.98;
    for (const [dx, dy, dz, r] of [[-0.12, 0.08, 0.02, 0], [0.14, 0.08, -0.03, 0.4], [0.01, 0.21, 0.0, -0.2]]) B.add(sph(0.16, sx + dx, dy, sz + dz, 1.1, 0.55, 0.75, 16).rotateY(0).translate(0, 0, 0), ["#c8a878", "#b89868", "#d4b488"][Math.round(r * 5 + 2) % 3], "matte");
    for (let k = 0; k < 4; k++) B.add(new THREE.TorusGeometry(0.15 - k * 0.012, 0.022, 8, 28).rotateX(Math.PI / 2).translate(sx - 0.62, 0.025 + k * 0.04, sz + 0.1), "#d8c090", "matte");
    // ---- the DRESSING TABLE (screen-right wing): a bulb-framed mirror + the prop pile ----
    const tx = 1.42, tz = -1.92, ty = 0.74;
    B.add(rbox(0.92, 0.05, 0.46, 0.015).translate(tx, ty, tz), "#8a5a3a", "paint");
    B.add(rbox(0.86, 0.16, 0.42, 0.015).translate(tx, ty - 0.11, tz), "#a8744a", "paint");
    for (const [dx, dz] of [[-0.41, -0.18], [0.41, -0.18], [-0.41, 0.18], [0.41, 0.18]]) B.add(cylY(0.022, ty - 0.03, tx + dx, (ty - 0.03) / 2, tz + dz, 8), "#6a4a30", "paint");
    B.add(sph(0.022, tx, ty - 0.11, tz + 0.215, 1, 1, 0.6, 8), "#e2b04a", "brass");
    // the mirror frame on two struts
    const mx = tx, my = ty + 0.47, mz = tz - 0.16, MW = 0.66, MH = 0.72;
    B.add(rbox(MW, MH, 0.04, 0.05).translate(mx, my, mz), "#f0e6d8", "gloss");
    for (const s of [-1, 1]) B.add(cylY(0.015, 0.14, mx + s * 0.22, ty + 0.07, mz, 8), "#cfd4de", "chrome");
    // the props on the table: a paper crown, a toy trumpet, a rubber chicken, a cardboard star on a stick
    const crown = new THREE.CylinderGeometry(0.085, 0.08, 0.1, 20, 1, true), cp = crown.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < cp.count; i++) if (cp.getY(i) > 0) { const a = Math.atan2(cp.getZ(i), cp.getX(i)); cp.setY(i, 0.05 + 0.045 * (Math.round((a / TAU) * 20) % 2 ? 1 : 0)); }
    crown.computeVertexNormals(); B.add(crown.translate(tx - 0.3, ty + 0.075, tz + 0.08), "#ffcc2a", "gloss", THREE.DoubleSide);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + 0.3; B.add(sph(0.012, tx - 0.3 + 0.083 * Math.cos(a), ty + 0.07, tz + 0.08 + 0.083 * Math.sin(a), 1, 1, 1, 8), ["#ff4a6a", "#4ac8ff", "#7ae08a"][k % 3], "gloss"); }
    const tr = new THREE.Group(); tr.position.set(tx + 0.02, ty + 0.05, tz + 0.12); tr.rotation.set(0, 0.5, 0.0); R.add(tr);
    const Bt = new Batch(0.3);
    Bt.add(cylX(0.016, 0.24, 0, 0, 0, 10), "#ffc84a", "brass"); Bt.add(new THREE.CylinderGeometry(0.075, 0.016, 0.13, 20, 1, true).rotateZ(Math.PI / 2).translate(0.18, 0, 0), "#ffc84a", "brass", THREE.DoubleSide);
    for (const dx of [-0.05, -0.01, 0.03]) Bt.add(cylY(0.011, 0.05, dx, 0.03, 0, 8), "#e2b04a", "brass");
    Bt.add(cylX(0.02, 0.03, -0.13, 0, 0, 10), "#e2b04a", "brass");
    Bt.build(tr);
    // the rubber chicken lying across the front edge (yellow body, long neck, red comb, orange beak + feet)
    const ch = new THREE.Group(); ch.position.set(tx + 0.27, ty + 0.06, tz + 0.1); ch.rotation.y = -0.45; R.add(ch);
    const Bc = new Batch(0.34);
    Bc.add(sph(0.075, 0, 0, 0, 1.7, 0.75, 0.85, 18), "#ffe14a", "gloss");
    Bc.add(new THREE.CylinderGeometry(0.022, 0.03, 0.17, 10).rotateZ(Math.PI / 2 - 0.25).translate(-0.18, 0.02, 0), "#ffe14a", "gloss");
    Bc.add(sph(0.04, -0.28, 0.04, 0, 1.1, 1, 1, 14), "#ffe14a", "gloss");
    Bc.add(new THREE.ConeGeometry(0.018, 0.06, 8).rotateZ(Math.PI / 2).translate(-0.34, 0.035, 0), "#ff8a1e", "gloss");
    for (const k of [0, 1, 2]) Bc.add(sph(0.016, -0.3 + k * 0.022, 0.085 - Math.abs(k - 1) * 0.008, 0, 1, 1, 0.7, 8), "#ef2a2a", "gloss");
    for (const s of [-1, 1]) { Bc.add(cylX(0.008, 0.12, 0.17, -0.02, s * 0.03, 6), "#ff8a1e", "gloss"); Bc.add(sph(0.022, 0.23, -0.02, s * 0.03, 1, 0.3, 1.2, 8), "#ff8a1e", "gloss"); }
    Bc.add(sph(0.008, -0.31, 0.055, 0.032, 1, 1, 1, 6), INK, "gloss");
    Bc.build(ch);
    // the cardboard star on a stick, leaning on the mirror (screen-left of it)
    const star = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k / 10) * TAU, r = k % 2 ? 0.055 : 0.13; if (k) star.lineTo(r * Math.cos(a), r * Math.sin(a)); else star.moveTo(r * Math.cos(a), r * Math.sin(a)); }
    const sg = new THREE.Group(); sg.position.set(tx - 0.12, ty + 0.03, tz + 0.02); sg.rotation.z = 0.2; R.add(sg);
    const Bs = new Batch(0.34);
    Bs.add(new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: false }).translate(0, 0.52, -0.006), "#ffd23a", "matte");
    Bs.add(cylY(0.008, 0.46, 0, 0.23, 0, 6), "#c8a878", "matte");
    Bs.build(sg);
    // ---- a stool + a fire bucket ----
    const stx = 1.2, stz = -1.42;
    B.add(cylY(0.17, 0.05, stx, 0.5, stz, 24), "#c8442a", "gloss");
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; B.add(new THREE.CylinderGeometry(0.015, 0.018, 0.5, 8).rotateX(0.1 * Math.cos(a)).rotateZ(0.1 * Math.sin(a)).translate(stx + 0.11 * Math.sin(a), 0.25, stz + 0.11 * Math.cos(a)), "#6a6070", "chrome"); }
    B.add(new THREE.TorusGeometry(0.12, 0.01, 6, 20).rotateX(Math.PI / 2).translate(stx, 0.2, stz), "#6a6070", "chrome");
    const fbx = 1.9, fbz = -1.55;
    B.add(new THREE.CylinderGeometry(0.15, 0.11, 0.26, 24, 1, true).translate(fbx, 0.13, fbz), "#e0242a", "gloss", THREE.DoubleSide);
    B.add(cylY(0.135, 0.02, fbx, 0.2, fbz, 24), "#e8d4a8", "matte");
    B.add(new THREE.TorusGeometry(0.15, 0.008, 6, 24, Math.PI).rotateY(Math.PI / 2).translate(fbx, 0.26, fbz), "#cfd4de", "chrome");
    B.build(R);
    // the mirror glass + its bulbs (warm, unlit-bright, NOINK)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(MW - 0.16, MH - 0.16), new THREE.MeshBasicMaterial({ map: mirrorTex(), fog: false })); glass.position.set(mx, my, mz + 0.022); noInk([glass]); R.add(glass);
    const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff0c8").multiplyScalar(1.05), toneMapped: false, fog: false });
    for (let k = 0; k < 12; k++) {
      const u = k / 12, per = 2 * (MW - 0.08) + 2 * (MH - 0.08), d = u * per; let x = 0, y = 0;
      const w = MW - 0.08, h = MH - 0.08;
      if (d < w) { x = -w / 2 + d; y = h / 2; } else if (d < w + h) { x = w / 2; y = h / 2 - (d - w); } else if (d < 2 * w + h) { x = w / 2 - (d - w - h); y = -h / 2; } else { x = -w / 2; y = -h / 2 + (d - 2 * w - h); }
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), bulbM); b.position.set(mx + x, my + y, mz + 0.035); b.layers.set(NOINK); R.add(b);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
const mirrorTex = () => clampT(ctex("bfp_mirror", 256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, "#c8d8e8"); gr.addColorStop(0.5, "#8aa0b8"); gr.addColorStop(1, "#6a7c94"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(50, 120); g.lineTo(120, 50); g.moveTo(80, 170); g.lineTo(170, 80); g.stroke();
}));

// ===================================================================== HQ
const matTex = () => clampT(ctex("bfp_hqmat", 512, 512, (g) => {
  const hz = hazardTex().image as HTMLCanvasElement; g.drawImage(hz, 0, 0, 512, 512);
  g.fillStyle = "#2a2630"; g.fillRect(48, 48, 416, 416);
  g.strokeStyle = "#3a3640"; g.lineWidth = 10; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(70 + k * 46, 70); g.lineTo(70 + k * 46, 442); g.stroke(); }
}));
export class HqProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.05), tmat(matTex(), "matte", 0.25)); mat.rotation.x = -Math.PI / 2; mat.position.set(RUNLEVER_L[0], 0.004, RUNLEVER_L[2] + 0.1); mat.receiveShadow = true; noInk([mat]); R.add(mat);
    const B = new Batch(0.3);
    // a coffee mug on the console header (screen-left end), steam-free
    const hx = CONSOLE_L[0] - CONSOLE_W / 2 + 0.14, hy = 1.52 + 0.02, hz = CONSOLE_L[2] - CONSOLE_D / 2 - 0.05;
    B.add(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 18, 1, true).translate(hx, hy + 0.05, hz), "#ff8a5a", "gloss", THREE.DoubleSide);
    B.add(cylY(0.04, 0.01, hx, hy + 0.005, hz, 18), "#ff8a5a", "gloss");
    B.add(cylY(0.04, 0.005, hx, hy + 0.085, hz, 18), "#4a2a1a", "matte");
    B.add(new THREE.TorusGeometry(0.028, 0.009, 6, 14).translate(hx + 0.055, hy + 0.05, hz), "#ff8a5a", "gloss");
    // a cable spool on the floor beside the lever
    const sx = 0.62, sz = -2.3;
    for (const dy of [0.02, 0.4]) B.add(cylY(0.24, 0.04, sx, dy, sz, 24), "#a8744a", "paint");
    B.add(cylY(0.13, 0.36, sx, 0.21, sz, 20), "#8a5a3a", "paint");
    for (let k = 0; k < 6; k++) B.add(new THREE.TorusGeometry(0.17, 0.025, 8, 24).rotateX(Math.PI / 2).translate(sx, 0.08 + k * 0.05, sz), "#2a2430", "rubber");
    B.build(R);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

// ===================================================================== GUT TOWN
/** the fork gantry: the gore point (between the two roads just past the fork), the boards' bottom edge, the lean back */
export const GANTRY: V3 = [FORK_L[0], 0, FORK_L[2] - 1.2];
export const GANTRY_Y0 = 1.25, GANTRY_TILT = 0.25, GANTRY_GAP = 0.08;
/** a board's face centre (local to GUT): row 0 = LEGS (lower), 1 = ARMS (upper) */
export const roadBoardL = (row: 0 | 1): V3 => {
  const ly = (row + 0.5) * ROADBOARD.h + row * GANTRY_GAP, lz = 0.036;
  return [GANTRY[0], GANTRY_Y0 + ly * Math.cos(GANTRY_TILT) + lz * Math.sin(GANTRY_TILT), GANTRY[2] + 0.04 - ly * Math.sin(GANTRY_TILT) + lz * Math.cos(GANTRY_TILT)];
};
/** the town banner: face centre (local to GUT), tilted back a little to the high map camera */
/** the banner's bottom edge stands on the gate lintel's top (y TOWN_Y0, sets: keep the lintel top there) */
export const TOWN_Y0 = 2.32;
// QA-A A#2: the banner stands 0.3 m in FRONT of the left turret (on two brass brackets jutting from the lintel), shifted left so all 7
// letters clear the turret and the frame edges in C2square / C5 / C6square / C8turn
export const TOWN_C: V3 = [GATE_L[0] - 0.2, TOWN_Y0 + 0.28, GATE_L[2] + 0.6];
export const TOWN_TILT = 0.15;
export class GutProps {
  root = new THREE.Group();
  private stack = new THREE.Group();
  private townMat: THREE.MeshPhongMaterial | null = null;
  /** QA-A B#4/#16: the ARMS / LEGS boards lie FACE-DOWN on their posts until the map glide brings them in (no early gag reveal, no
   *  readable text sliding through the watermark corner), then SNAP UP 239-245 (a little overshoot, settled ON "ARMS" 248; the glide lands at 244) */
  update(id: number, t: number) {
    const u = id === 5 ? keys(t * FPS, [[239, 1], [245, -0.07], [248, 0]])[0] : 0;
    this.stack.rotation.x = -GANTRY_TILT + u * (Math.PI / 2 + GANTRY_TILT);
    // QA-A C#21: the banner's self-glow dies with the sun lamp (it no longer stays paper-white in the night look)
    if (this.townMat) this.townMat.emissive.setScalar(0.42 * (0.25 + 0.75 * gutAt(id, t).lamp));
  }
  constructor() {
    const R = this.root, B = new Batch(0.14);
    // ---- THE ROAD SIGN GANTRY on the gore ----
    const [gx, , gz] = GANTRY;
    const stack = this.stack; stack.position.set(gx, GANTRY_Y0, gz + 0.04); stack.rotation.x = -GANTRY_TILT; R.add(stack);
    const Bk = new Batch(0.14), H2 = 2 * ROADBOARD.h + GANTRY_GAP;
    Bk.add(rbox(ROADBOARD.w + 0.08, H2 + 0.08, 0.05, 0.03).translate(0, H2 / 2, 0.005), "#5a606c", "gloss");
    for (const s of [-1, 1]) Bk.add(boxG(0.08, H2 + 0.1, 0.06, s * 0.45, H2 / 2, -0.05), "#6a707c", "gloss");
    Bk.build(stack);
    for (const row of [0, 1] as const) {
      const p = plane(ROADBOARD.w, ROADBOARD.h, roadSignTex(row ? "arms" : "legs"), 0.4, "gloss", 0.5);
      p.position.set(0, (row + 0.5) * ROADBOARD.h + row * GANTRY_GAP, 0.036); p.castShadow = true; stack.add(p);
    }
    const back = plane(ROADBOARD.w, H2, roadBackTex(), 0.15, "matte"); back.rotation.y = Math.PI; back.position.set(0, H2 / 2, -0.026); stack.add(back);
    // the two posts under the stack + two back struts down to the ground (an A-frame)
    for (const s of [-1, 1]) {
      B.add(cylY(0.05, GANTRY_Y0 + 0.04, gx + s * 0.45, (GANTRY_Y0 + 0.04) / 2, gz + 0.04, 12), "#6a707c", "gloss");
      B.add(cylY(0.09, 0.08, gx + s * 0.45, 0.04, gz + 0.04, 14), "#4a505c", "gloss");
      const top = v(0, H2 * 0.7, -0.08).applyAxisAngle(v(1, 0, 0), -GANTRY_TILT).add(v(gx + s * 0.45, GANTRY_Y0, gz + 0.04));
      B.add(new THREE.CylinderGeometry(0.035, 0.035, 1, 10).applyMatrix4(new THREE.Matrix4().makeScale(1, top.distanceTo(v(gx + s * 0.45, 0, gz - 0.9)), 1)).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v(0, 1, 0), top.clone().sub(v(gx + s * 0.45, 0, gz - 0.9)).normalize())).translate((top.x + gx + s * 0.45) / 2, top.y / 2, (top.z + gz - 0.9) / 2), "#6a707c", "gloss");
    }
    // ---- THE "STOMACH" town banner standing ON the gate's lintel (two brass feet; no posts: C8turn's view of the SUN LAMP stays clear) ----
    const [tx, ty, tz] = TOWN_C;
    for (const sd of [-1, 1]) B.add(rbox(0.12, 0.08, 0.62, 0.02).translate(tx + sd * (TOWNBOARD.w / 2 - 0.35), TOWN_Y0 - 0.03, tz - 0.27), "#e2b04a", "brass");
    const tb = new THREE.Group(); tb.position.set(tx, ty, tz); tb.rotation.x = -TOWN_TILT; R.add(tb); void BELLTOWER_L; void BELLTOWER_W;
    const Bt = new Batch(0.14);
    Bt.add(rbox(TOWNBOARD.w + 0.06, TOWNBOARD.h + 0.06, 0.04, 0.03).translate(0, 0, -0.024), "#7a3a50", "gloss");
    Bt.build(tb);
    const tp = plane(TOWNBOARD.w, TOWNBOARD.h, townSignTex(), 0.42, "gloss", 0.5); tp.castShadow = true; tb.add(tp); this.townMat = tp.material as THREE.MeshPhongMaterial;
    // ---- the café corner: a round table, two chairs, a teapot + two cups ----
    const cx = 1.85, cz = -3.05;
    B.add(cylY(0.32, 0.04, cx, 0.72, cz, 28), "#f4ead8", "gloss"); B.add(cylY(0.03, 0.7, cx, 0.36, cz, 10), "#5a4a5a", "gloss"); B.add(cylY(0.18, 0.03, cx, 0.015, cz, 20), "#5a4a5a", "gloss");
    for (const [dx, dz, yaw] of [[-0.48, 0.1, Math.PI / 2], [0.42, 0.2, -Math.PI / 2]] as [number, number, number][]) {
      const chx = cx + dx, chz = cz + dz;
      B.add(cylY(0.17, 0.035, chx, 0.46, chz, 20), "#ff8aa8", "gloss");
      for (const [lx, lz] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) B.add(cylY(0.014, 0.45, chx + lx, 0.225, chz + lz, 6), "#5a4a5a", "gloss");
      const bx = chx + 0.15 * Math.sin(yaw + Math.PI), bz = chz + 0.15 * Math.cos(yaw + Math.PI);
      B.add(rbox(0.3, 0.3, 0.03, 0.08).rotateY(yaw).translate(bx, 0.68, bz), "#ff8aa8", "gloss");
    }
    B.add(sph(0.075, cx - 0.06, 0.8, cz, 1, 0.85, 1, 16), "#7ac8e8", "gloss"); B.add(sph(0.022, cx - 0.06, 0.875, cz, 1, 1, 1, 8), "#7ac8e8", "gloss");
    B.add(new THREE.CylinderGeometry(0.012, 0.02, 0.09, 8).rotateZ(-0.9).translate(cx + 0.04, 0.82, cz), "#7ac8e8", "gloss");
    for (const [dx, dz] of [[0.14, 0.12], [0.1, -0.15]]) { B.add(cylY(0.03, 0.045, cx + dx, 0.765, cz + dz, 12, 0.025), "#ffffff", "gloss"); }
    // ---- flower tubs (round planters with bobbly flowers) ----
    for (const [fx, fz, k] of [[-1.12, -2.45, 0], [2.08, -2.4, 1]] as [number, number, number][]) {
      B.add(cylY(0.22, 0.32, fx, 0.16, fz, 22, 0.18), "#c8704a", "paint");
      B.add(cylY(0.2, 0.03, fx, 0.32, fz, 22), "#5a3a2a", "matte");
      for (let j = 0; j < 7; j++) { const a = (j / 7) * TAU + k, r = j ? 0.12 : 0; B.add(sph(0.065, fx + r * Math.cos(a), 0.4 + (j ? 0 : 0.05), fz + r * Math.sin(a), 1, 0.9, 1, 10), "#5aa860", "matte"); B.add(sph(0.035, fx + r * Math.cos(a), 0.47 + (j ? 0 : 0.05), fz + r * Math.sin(a), 1, 1, 1, 8), ["#ffd23a", "#ff6aa8", "#ffffff", "#b88aff"][(j + k) % 4], "gloss"); }
    }
    // ---- a bench at the square's screen-left edge, facing in ----
    const bx = -2.15, bz = -1.15;
    B.add(rbox(0.32, 0.05, 1.1, 0.02).translate(bx, 0.45, bz), "#c8844a", "paint");
    B.add(rbox(0.05, 0.3, 1.1, 0.02).rotateZ(-0.15).translate(bx - 0.17, 0.66, bz), "#c8844a", "paint");
    for (const s of [-1, 1]) { B.add(boxG(0.3, 0.43, 0.05, bx, 0.215, bz + s * 0.48), "#4a3a5a", "gloss"); }
    B.build(R);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

// ===================================================================== THE SECOND BRAIN
/** the SECOND BRAIN sign: the hinge (its bottom edge, local to NERVE) high on two posts (heads + the stomach stay visible under it) */
export const SB_HINGE: V3 = [-0.8, 1.52, -1.9];
export const SB_D = 0.05;
export const SB_FACE: V3 = [SB_HINGE[0], SB_HINGE[1] + SBBOARD.h / 2, SB_HINGE[2] + SB_D + 0.004];
export class NerveProps {
  root = new THREE.Group();
  private hinge = new THREE.Group(); private blink: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root, B = new Batch(0.26), [hx, hy, hz] = SB_HINGE, PH = hy + SBBOARD.h + 0.14;
    // ---- the two hazard posts + the hinge bar ----
    const hzm = tmat(hazardTex(), "paint", 0.3);
    for (const s of [-1, 1]) {
      const px = hx + s * (SBBOARD.w / 2 + 0.1);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, PH, 16), hzm); post.position.set(px, PH / 2, hz + 0.02); post.castShadow = true; R.add(post);
      B.add(cylY(0.13, 0.1, px, 0.05, hz + 0.02, 16), "#2a2e48", "gloss");
      B.add(sph(0.075, px, PH + 0.03, hz + 0.02, 1, 1, 1, 12), "#ffcc1e", "gloss");
    }
    B.add(cylX(0.028, SBBOARD.w + 0.2, hx, hy, hz + 0.02, 12), "#cfd4de", "chrome");
    // ---- the board (hinged: local y up from the hinge, face toward +z) ----
    this.hinge.position.set(hx, hy, hz); R.add(this.hinge);
    const Bb = new Batch(0.26);
    Bb.add(rbox(SBBOARD.w + 0.05, SBBOARD.h + 0.05, SB_D, 0.025).translate(0, SBBOARD.h / 2, SB_D / 2), "#3a3440", "gloss");
    for (const s of [-1, 1]) Bb.add(cylX(0.04, 0.16, s * (SBBOARD.w / 2 - 0.3), 0.0, 0.02, 12), "#cfd4de", "chrome");
    Bb.build(this.hinge);
    const face = plane(SBBOARD.w, SBBOARD.h, sbSignTex(), 0.5, "gloss", 0.5); face.position.set(0, SBBOARD.h / 2, SB_D + 0.004); face.castShadow = true; this.hinge.add(face);
    const bk = plane(SBBOARD.w, SBBOARD.h, sbBackTex(), 0.25); bk.rotation.y = Math.PI; bk.position.set(0, SBBOARD.h / 2, -0.004); this.hinge.add(bk);
    // ---- the stomach's seat: an upright cable reel with glowing cable wound on it (top = TYPER_SEAT_AT) ----
    const reel = (x: number, z: number, h: number, r: number) => {
      B.add(cylY(r, 0.04, x, 0.02, z, 28), "#a8744a", "paint"); B.add(cylY(r, 0.04, x, h - 0.02, z, 28), "#b8844e", "paint");
      B.add(cylY(r * 0.5, h - 0.08, x, h / 2, z, 20), "#8a5a3a", "paint");
      const n = Math.max(2, Math.round((h - 0.1) / 0.05));
      for (let k = 0; k < n; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, 0.026, 8, 28).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: k % 2 ? "#3ae0ff" : "#1aa8d8", toneMapped: false })); m.position.set(x, 0.07 + k * ((h - 0.14) / (n - 1)), z); R.add(m); }
    };
    reel(TYPER_L[0], TYPER_L[2], 0.42, 0.28);
    reel(-2.25, -2.45, 0.5, 0.32); reel(2.5, -3.4, 0.44, 0.3);
    // ---- traffic cones ----
    for (const [x, z, a] of [[-1.25, -0.95, 0], [-0.95, -0.75, 0.3], [1.55, -1.05, 0], [-1.95, -1.7, 0.5]]) {
      B.add(new THREE.ConeGeometry(0.12, 0.42, 20).rotateY(a).translate(x, 0.25, z), "#ff7a1e", "gloss");
      B.add(new THREE.CylinderGeometry(0.075, 0.09, 0.07, 20).translate(x, 0.24, z), "#ffffff", "gloss");
      B.add(rbox(0.3, 0.04, 0.3, 0.015).translate(x, 0.02, z), "#3a2e48", "gloss");
    }
    // ---- the barrier (an A-frame with a striped board) + two slow amber blinkers ----
    const brx = 2.6, brz = -2.15;
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 0.04), [hzm, hzm, hzm, hzm, hzm, hzm]); board.position.set(brx, 0.72, brz); R.add(board);
    for (const s of [-1, 1]) for (const d of [-1, 1]) B.add(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 8).rotateX(d * 0.25).translate(brx + s * 0.45, 0.43, brz + d * 0.11), "#e8e8f0", "gloss");
    for (const s of [-1, 1]) {
      B.add(cylY(0.05, 0.05, brx + s * 0.4, 0.845, brz, 14), "#2a2630", "gloss");
      const m = new THREE.MeshBasicMaterial({ color: "#ffb23a", toneMapped: false, fog: false }); this.blink.push(m);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 10, 0, TAU, 0, Math.PI / 2), m); l.position.set(brx + s * 0.4, 0.87, brz); R.add(l);
    }
    // ---- a red toolbox ----
    const tbx = -1.12, tbz = -2.5;
    B.add(rbox(0.42, 0.2, 0.22, 0.02).translate(tbx, 0.1, tbz), "#e0242a", "gloss");
    B.add(rbox(0.42, 0.06, 0.22, 0.02).translate(tbx, 0.23, tbz), "#c81c22", "gloss");
    B.add(new THREE.TorusGeometry(0.08, 0.014, 6, 16, Math.PI).translate(tbx, 0.26, tbz), "#cfd4de", "chrome");
    B.add(boxG(0.06, 0.03, 0.01, tbx, 0.17, tbz + 0.112), "#cfd4de", "chrome");
    B.add(cylZ(0.01, 0.01, tbx, 0.1, tbz + 0.11, 6), "#cfd4de", "chrome");
    B.build(R);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, ang: number) {
    this.hinge.rotation.x = -Math.PI / 2 + ang;
    // the blinkers alternate on a slow soft sine (never a strobe)
    const f = t * FPS;
    this.blink.forEach((m, i) => { const k = 0.5 + 0.5 * Math.sin((f / 30) * Math.PI * 1.4 + i * Math.PI); m.color.set("#ffb23a").multiplyScalar(0.35 + 0.8 * k); });
  }
}
void nerveAt;
