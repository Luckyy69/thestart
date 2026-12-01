// OWNER: agent b (interior). THE STOP LEVER (shot 3; WORLD coords): a hazard-striped steel PLINTH (LEVER_L base, top just
// under the pivot), chrome cheek plates + an axle at LEVER_PIVOT_Y, a brass travel quadrant, and a big red octagon "STOP"
// sign standing at the plinth's front (0.54 m across: the letters ~6 % of the frame height in C3lever; the arm clears it at full
// pull). THE ARM swings toward +z with story leverHandleAt.ang. THE HANDLE (a red gloss ball r 0.09 + a black rubber collar + a
// chrome stub, drawn along the arm) sits EXACTLY at leverHandleAt.p while leverAt.snap = 0; from the snap (606) cast draws the
// same handle in the worker's hands at leverHandleAt.p and the arm ends in a JAGGED broken stump with a sprung COIL poking out;
// the freed arm boings back up (a damped spring) and the coil wobbles.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { HEAD, LEVER_L, LEVER_PIVOT_Y, LEVER_LEN, leverAt, leverHandleAt, BEAT, FPS } from "./story";
import { Batch, tmat, cylX, cylY, sph, rod3 } from "./body_mat";
import { rbox, TAU, spr, wig } from "./body_kit";

/** the handle grip ball radius + where the arm breaks (metres from the pivot) */
export const GRIP_R = 0.09, BREAK_AT = LEVER_LEN - 0.17;
const hazardTex = () => ctex("bl_hazard", 512, 512, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#1d1a20";
  for (let k = -4; k < 6; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 64, 0); g.lineTo(k * 128 + 64 + 512, 512); g.lineTo(k * 128 + 512, 512); g.closePath(); g.fill(); }
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 10; g.strokeRect(0, 0, 512, 512);
});
const stopTex = () => ctex("bl_stopsign", 1024, 1024, (g) => {
  const oct = (r: number) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * TAU; g.lineTo(512 + r * Math.cos(a), 512 + r * Math.sin(a)); } g.closePath(); };
  g.clearRect(0, 0, 1024, 1024);
  oct(505); g.fillStyle = "#241726"; g.fill();
  oct(480); g.fillStyle = "#ffffff"; g.fill();
  oct(440); const gr = g.createLinearGradient(0, 100, 0, 924); gr.addColorStop(0, "#ff3a3a"); gr.addColorStop(1, "#c8141e"); g.fillStyle = gr; g.fill();
  g.font = "900 300px 'Arial Black', 'Liberation Sans', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 26; g.strokeStyle = "#241726"; g.strokeText("STOP", 512, 530, 820); g.fillStyle = "#ffffff"; g.fillText("STOP", 512, 530, 820);
  g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.ellipse(380, 250, 230, 70, -0.35, 0, TAU); g.fill();
});

export class Lever {
  root = new THREE.Group();
  private arm = new THREE.Group(); private top = new THREE.Group(); private stump = new THREE.Group(); private coil = new THREE.Group(); private handle = new THREE.Group();
  private piv: THREE.Vector3;
  constructor() {
    const R = this.root, x = HEAD[0] + LEVER_L[0], z = HEAD[2] + LEVER_L[2], py = HEAD[1] + LEVER_PIVOT_Y, B = new Batch(0.3);
    this.piv = new THREE.Vector3(x, py, z);
    // ---- the plinth: hazard sides, a dark steel top, a brass kick plate ----
    const pw = 0.66, ph = LEVER_PIVOT_Y - 0.06, pd = 0.56;
    const hz = tmat(hazardTex(), "paint", 0.25), steel = tmat(ctex("bl_steeltop", 64, 64, (g) => { g.fillStyle = "#4a4652"; g.fillRect(0, 0, 64, 64); }), "gloss", 0.2);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pd), [hz, hz, steel, steel, hz, hz]); plinth.position.set(x, ph / 2, z); plinth.castShadow = plinth.receiveShadow = true; R.add(plinth);
    B.add(rbox(pw + 0.06, 0.05, pd + 0.06, 0.015).translate(x, 0.025, z), "#2e2a33", "paint");
    B.add(rbox(pw + 0.04, 0.035, pd + 0.04, 0.012).translate(x, ph + 0.0175, z), "#3a3640", "gloss");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(sph(0.022, x + sx * (pw / 2 - 0.05), ph + 0.04, z + sz * (pd / 2 - 0.05), 1, 0.6, 1, 10), "#dfe4ee", "chrome");
    // the cheek plates + the axle + brass end caps
    for (const sx of [-1, 1]) B.add(rbox(0.035, 0.2, 0.22, 0.012).translate(x + sx * 0.085, py - 0.02, z), "#cfd4de", "chrome");
    B.add(cylX(0.035, 0.24, x, py, z, 18), "#9aa0ac", "chrome");
    for (const sx of [-1, 1]) B.add(cylX(0.05, 0.03, x + sx * 0.12, py, z, 18), "#e2b04a", "brass");
    // the STOP sign on a bracket at the plinth's front
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.54), tmat(stopTex(), "gloss", 0.42, { alphaTest: 0.5 })); sg.position.set(x, 0.3, z + pd / 2 + 0.035); sg.rotation.x = -0.08; sg.castShadow = true; R.add(sg);
    const back = new THREE.Mesh(new THREE.CircleGeometry(0.25, 8, Math.PI / 8), tmat(ctex("bl_stopback", 64, 64, (g) => { g.fillStyle = "#8a8f9a"; g.fillRect(0, 0, 64, 64); }), "paint", 0.2)); back.position.set(x, 0.3, z + pd / 2 + 0.03); back.rotation.x = -0.08; back.rotation.y = Math.PI; R.add(back);
    for (const sx of [-1, 1]) B.add(rbox(0.04, 0.04, 0.05, 0.01).translate(x + sx * 0.18, 0.3, z + pd / 2 + 0.012), "#9aa0ac", "chrome");
    B.build(R);
    // ---- the arm (pivot at the axle): chrome rod with red/white candy bands, the top piece (breaks off), the stump + coil ----
    const Ba = new Batch(0.32);
    Ba.add(cylY(0.055, 0.1, 0, 0, 0, 20).rotateZ(Math.PI / 2), "#cfd4de", "chrome");
    Ba.add(cylY(0.032, BREAK_AT - 0.02, 0, (BREAK_AT - 0.02) / 2 + 0.02, 0, 16), "#e4e8f0", "chrome");
    for (const s of [0.3, 0.46, 0.62]) Ba.add(cylY(0.036, 0.07, 0, s, 0, 16), "#e8302a", "gloss");
    Ba.build(this.arm);
    // the piece above the break: drawn as the HANDLE group (it follows leverHandleAt exactly)
    const Bh = new Batch(0.34);
    Bh.add(sph(GRIP_R, 0, 0, 0, 1, 1, 1, 28), "#ef2a2a", "gloss");
    Bh.add(cylY(0.045, 0.075, 0, -GRIP_R - 0.03, 0, 18), "#2a2630", "rubber");
    Bh.add(cylY(0.032, LEVER_LEN - BREAK_AT - GRIP_R - 0.02, 0, -(LEVER_LEN - BREAK_AT + GRIP_R) / 2 - 0.01, 0, 14), "#e4e8f0", "chrome");
    Bh.add(sph(0.026, -0.03, 0.035, 0.065, 1, 0.7, 0.5, 10), "#ffd0d0", "gloss");   // a painted gloss spot (reads as a shiny ball)
    Bh.build(this.handle); R.add(this.handle);
    // the stump: a jagged torn tip + a sprung coil
    const Bs = new Batch(0.32), jag = new THREE.CylinderGeometry(0.034, 0.034, 0.05, 12, 1, false), P = jag.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < P.count; i++) if (P.getY(i) > 0) P.setY(i, P.getY(i) + (Math.round(Math.atan2(P.getZ(i), P.getX(i)) / (TAU / 12)) % 2 ? 0.035 : -0.01));
    jag.computeVertexNormals(); jag.translate(0, BREAK_AT, 0); Bs.add(jag, "#bfc4ce", "chrome");
    Bs.add(cylY(0.022, 0.04, 0, BREAK_AT + 0.015, 0, 10), "#5a5660", "matte");
    Bs.build(this.stump); this.stump.visible = false; this.arm.add(this.stump);
    const helix = new THREE.CatmullRomCurve3(Array.from({ length: 145 }, (_, k) => { const u = k / 144; return new THREE.Vector3(0.026 * Math.cos(u * TAU * 6), u * 0.16, 0.026 * Math.sin(u * TAU * 6)); }));
    const Bc = new Batch(0.34); Bc.add(new THREE.TubeGeometry(helix, 160, 0.006, 6), "#e8ecf4", "chrome"); Bc.build(this.coil);
    this.coil.position.y = BREAK_AT + 0.01; this.coil.visible = false; this.arm.add(this.coil);
    this.arm.position.copy(this.piv); R.add(this.arm);
    R.traverse((o) => { o.frustumCulled = false; });
    void rod3;
  }
  update(id: number, t: number) {
    const L = leverAt(id, t), Hd = leverHandleAt(id, t), f = t * FPS;
    if (!L.snap) {
      this.arm.rotation.x = Hd.ang; this.handle.visible = true;
      this.handle.position.set(...Hd.p); this.handle.rotation.set(Hd.ang, 0, 0);
      this.stump.visible = this.coil.visible = false;
      // a strain tremble while he yanks (596-606)
      if (L.pull > 0 && L.pull < 1) this.arm.rotation.z = 0.012 * Math.sin(f * 2.1) * L.pull;
      else this.arm.rotation.z = 0;
      return;
    }
    // after the SNAP: no handle (cast has it), the jagged stump, the freed arm boings back up, the coil wobbles
    const tau = t - BEAT.snap / FPS, a0 = 0.15 + 0.85 * leverAt(id, BEAT.snap / FPS).pull;
    this.arm.rotation.set(a0 - (a0 - 0.32) * spr(tau, 4.2, 13), 0, 0);
    this.handle.visible = false; this.stump.visible = this.coil.visible = true;
    const w = wig(tau, 34, 0.35);
    this.coil.scale.set(1, 1 + 0.5 * Math.max(-0.8, w) + 0.25 * Math.min(1, tau * 8), 1); this.coil.rotation.set(0.35 * w, 0, 0.25 * wig(tau, 27, 0.4));
  }
}
