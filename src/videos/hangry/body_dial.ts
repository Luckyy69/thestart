// OWNER: agent b (interior). THE DIAL UNIT, shared by PORTAL 1's two faces so the dissolve reads as ONE dial: the café
// HANGRY-METER (props, kind "hangry", METER_D) and the sugar tank's BLOOD SUGAR dial (body, kind "sugar", TDIAL_D). Local frame:
// origin = the dial face centre, facing +z. The face = fx_port drawDial on a crisp 2048 Dyn (R = the canvas half = D / 2: the
// drawing's bezel edge is the disc edge), redrawn only when the quantised needle / ping changes; unlit (a backlit gauge:
// identical brightness on both sides of the dissolve). Round it: a chunky chrome torus (the same relative size on both),
// a housing drum behind, and a glass dome sheen >= 1 cm in front of the face (NOINK: no ink line through the glass).
import * as THREE from "three";
import { Dyn } from "./props_tex";
import { drawDial } from "./fx_port";
import { Batch, cylZ, sph } from "./body_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2;
const sheenTex = () => { const t = ctex("hg_dialsheen", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.ellipse(180, 150, 96, 38, -0.65, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(160, 132, 40, 14, -0.65, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.arc(256, 256, 226, Math.PI * 1.08, Math.PI * 1.4); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 8; g.beginPath(); g.arc(256, 256, 226, Math.PI * 0.1, Math.PI * 0.3); g.stroke();
}); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** a shallow front dome (pole +z) with planar UV over its disc */
const domeGeo = (r: number, depth: number) => {
  const g = new THREE.SphereGeometry(r, 64, 12, 0, TAU, 0, Math.PI / 2);
  g.rotateX(Math.PI / 2); g.scale(1, 1, depth / r);
  const P = g.getAttribute("position"), U = g.getAttribute("uv");
  for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) / (2 * r), 0.5 + P.getY(i) / (2 * r));
  U.needsUpdate = true; g.computeVertexNormals(); return g;
};

export class DialUnit {
  root = new THREE.Group();
  private dyn = new Dyn(2048, 2048);
  private mat: THREE.MeshBasicMaterial;
  constructor(public kind: "hangry" | "sugar", public D: number, housing = 0.08) {
    const R = D / 2, tube = D * 0.045;
    this.mat = new THREE.MeshBasicMaterial({ map: this.dyn.tex, toneMapped: false, fog: false });
    const face = new THREE.Mesh(new THREE.CircleGeometry(R, 128), this.mat); face.position.z = 0; this.root.add(face);
    const B = new Batch(0.34);
    // the chrome ring (overlaps the drawn bezel edge a hair) + the housing drum behind + 4 rivets on the drum's flank
    B.add(new THREE.TorusGeometry(R + tube * 0.55, tube, 18, 96).translate(0, 0, tube * 0.15), "#aab0bc", "chrome");
    const Rh = R + tube * 3.4, e = Math.min(0.014, housing * 0.3);
    B.add(cylZ(Rh, housing - e, 0, 0, -housing / 2 - 0.004 - e / 2, 96), "#d0342c", "gloss");
    B.add(cylZ(Rh - e, e, 0, 0, -e / 2 - 0.004, 96), "#d0342c", "gloss");
    B.add(new THREE.TorusGeometry(Rh - e, e, 10, 96).translate(0, 0, -0.004 - e), "#d0342c", "gloss");
    B.add(cylZ(R + tube * 0.4, 0.012, 0, 0, -housing - 0.01, 64), "#3a3440", "gloss");
    for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + TAU / 8; B.add(sph(tube * 0.32, Math.cos(a) * (R + tube * 2.6), Math.sin(a) * (R + tube * 2.6), 0.0, 1, 1, 0.6, 10), "#f4f6fa", "chrome"); }
    B.build(this.root);
    // the glass (>= 1 cm in front of the face)
    const gl = new THREE.Mesh(domeGeo(R * 0.985, Math.max(0.012, D * 0.05)), new THREE.MeshBasicMaterial({ map: sheenTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    gl.position.z = 0.011; gl.layers.set(NOINK); gl.renderOrder = 3; this.root.add(gl);
    this.root.traverse((o) => { o.frustumCulled = false; });
    face.castShadow = false; gl.castShadow = false;
  }
  /** needle 0..1 (story meterAt / hqAt.dial), ping 0..1, k = a brightness multiplier per look */
  set(needle: number, ping: number, k = 1, bare = 0) {
    const n = Math.round(needle * 600) / 600, p = Math.round(ping * 24) / 24, b = Math.round(bare * 16) / 16;
    this.dyn.set(`${this.kind}_${n}_${p}_${b}`, (g) => drawDial(g, 1024, 1024, 1024, { kind: this.kind, needle: n, ping: p, bare: b }));
    this.mat.color.setScalar(k);
  }
}
