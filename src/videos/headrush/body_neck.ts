// OWNER: agent b (interior). THE NECK club entrance props (local to BODY): the brass-stanchion + red VELVET ROPE gate with a
// hanging "VIP" plaque (the rope jiggles on the alarm), and the big round PRESSURE GAUGE on the back wall (the portal 1
// landing: a real brass bezel + a 2048 face + a real needle, centred EXACTLY on GAUGE_L; a glare crescent on a NOINK pane,
// the needle overshoots with a little spring after the drop) with its "BARORECEPTOR" plate.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { GATE_L, GAUGE_L, GAUGE_D, NECK_DECK, W, neckAt } from "./story";
import { Batch, tmat, pmat, boxG, cylY, cylZ, torusZ, sph, rod3 } from "./body_mat";
import * as X from "./body_tex";
import { needleGeo } from "./body_heart";
import { spr, wig, TAU } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const needleRad = (g: number) => -2.2 + 2.8 * g;
const glareTex = () => ctex("hr_glare", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512); g.save(); g.beginPath(); g.arc(256, 256, 236, 0, TAU); g.clip();
  const gr = g.createLinearGradient(80, 60, 330, 330); gr.addColorStop(0, "rgba(255,255,255,0.5)"); gr.addColorStop(0.55, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.moveTo(40, 256); g.bezierCurveTo(60, 120, 180, 50, 330, 62); g.bezierCurveTo(230, 130, 140, 200, 90, 360); g.closePath(); g.fill(); g.restore();
});
export class NeckProp {
  root = new THREE.Group();
  private rope: THREE.Mesh; private ropeKey = ""; private plaque: THREE.Group; private needle: THREE.Mesh; private px = 0.5; private ropeY = NECK_DECK + 0.78;
  constructor() {
    const R = this.root, B = new Batch(), G = GATE_L, gz = G[2];
    // stanchions: weighted base, pole with collars, brass ball top
    for (const sx of [-1, 1]) { const x = G[0] + sx * this.px; B.add(cylY(0.17, 0.05, x, G[1] + 0.025, gz, 24), "#d9a63a", "brass"); B.add(cylY(0.12, 0.04, x, G[1] + 0.07, gz, 24), "#f2d27a", "brass"); B.add(cylY(0.03, 0.78, x, G[1] + 0.46, gz, 12), "#d9a63a", "brass"); B.add(cylY(0.05, 0.05, x, G[1] + 0.3, gz, 14), "#f2d27a", "brass"); B.add(sph(0.065, x, G[1] + 0.86, gz, 1, 1, 1, 14), "#f2d27a", "brass"); B.add(torusZ(0.04, 0.012, x - sx * 0.04, this.ropeY, gz, 14, 6), "#d9a63a", "brass"); }
    // a velvet-rope-side "wait here" floor mat + the VIP plaque on a chain
    B.add(boxG(1.7, 0.012, 0.5, G[0], G[1] + 0.006, gz + 0.5), "#7a0f26", "matte");
    B.build(R);
    this.rope = new THREE.Mesh(new THREE.BufferGeometry(), pmat("matte")); this.rope.frustumCulled = false; this.rope.castShadow = true; R.add(this.rope);
    this.plaque = new THREE.Group(); const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.23), tmat(X.ropeSignTex(), "paint", 0.22, { side: THREE.DoubleSide })); pl.position.set(0, -0.2, 0.0); pl.frustumCulled = false; this.plaque.add(pl);
    const ch = new Batch(); ch.add(rod3([-0.05, 0, 0], [-0.1, -0.1, 0], 0.006, 5), "#d9a63a", "brass"); ch.add(rod3([0.05, 0, 0], [0.1, -0.1, 0], 0.006, 5), "#d9a63a", "brass"); ch.build(this.plaque);
    this.plaque.position.set(G[0], this.ropeY - 0.07, gz + 0.02); R.add(this.plaque);
    this.setRope(0);
    // ---- the PRESSURE gauge (back wall) ----
    const [gx, gy, gzz] = GAUGE_L, rF = GAUGE_D / 2 * 0.9, rO = GAUGE_D / 2;
    const gb = new Batch();
    gb.add(cylZ(rO * 1.08, 0.06, gx, gy, gzz - 0.03, 40), "#b8862a", "brass");
    gb.add(torusZ(rO * 0.97, rO * 0.12, gx, gy, gzz + 0.01, 56, 14), "#e8c35a", "brass");
    gb.add(cylZ(0.035, 0.1, gx, gy, gzz - 0.12, 12), "#9aa0ac", "chrome"); gb.add(cylZ(0.05, 0.03, gx, gy, gzz - 0.06, 12), "#d9a63a", "brass");
    for (let k = 0; k < 8; k++) { const a = (k * TAU) / 8 + 0.2; gb.add(cylZ(0.012, 0.03, gx + Math.cos(a) * rO * 1.0, gy + Math.sin(a) * rO * 1.0, gzz + 0.05, 8), "#fff0b0", "brass"); }
    gb.build(R);
    const face = new THREE.Mesh(new THREE.CircleGeometry(rF, 72), tmat(X.gaugeFaceTex(), "paint", 0.3)); face.position.set(gx, gy, gzz + 0.004); face.frustumCulled = false; R.add(face);
    this.needle = new THREE.Mesh(needleGeo(rF * 0.86, 0.014), pmat("matte")); this.needle.position.set(gx, gy, gzz + 0.012); this.needle.frustumCulled = false; R.add(this.needle);
    const hub = new Batch(); hub.add(cylZ(0.03, 0.04, gx, gy, gzz + 0.034, 14), "#d9a63a", "brass"); hub.add(sph(0.018, gx, gy, gzz + 0.056, 1, 1, 1, 8), "#f2d27a", "brass"); hub.build(R);
    const glare = new THREE.Mesh(new THREE.CircleGeometry(rF, 48), new THREE.MeshBasicMaterial({ map: glareTex(), transparent: true, depthWrite: false })); glare.layers.set(NOINK); glare.position.set(gx, gy, gzz + 0.064); glare.frustumCulled = false; glare.renderOrder = 5; R.add(glare);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.075), tmat(X.plateTex("baro", "BARORECEPTOR", "#d9a63a", "#3a2410", 512, 96), "brass", 0.15)); plate.position.set(gx, gy - rO - 0.12, gzz - 0.01); plate.frustumCulled = false; R.add(plate);
    void twoTone; void spr; void wig; void V; void W;
  }
  private setRope(sway: number) {
    const G = GATE_L, k = `${Math.round(sway * 200)}`; if (k === this.ropeKey) return; this.ropeKey = k;
    const a = V(G[0] - this.px + 0.02, this.ropeY, G[2]), b = V(G[0] + this.px - 0.02, this.ropeY, G[2]), m = V(G[0] + sway * 0.12, this.ropeY - 0.16, G[2] + sway * 0.1);
    const c = new THREE.CatmullRomCurve3([a, V((a.x + m.x) / 2, this.ropeY - 0.1, G[2] + sway * 0.05), m, V((b.x + m.x) / 2, this.ropeY - 0.1, G[2] + sway * 0.05), b]);
    const g = new THREE.TubeGeometry(c, 36, 0.03, 10); const col = new THREE.Color("#c8102e"), n = g.getAttribute("position").count, ca = new Float32Array(n * 3); for (let i = 0; i < n; i++) { ca[i * 3] = col.r; ca[i * 3 + 1] = col.g; ca[i * 3 + 2] = col.b; }
    g.setAttribute("color", new THREE.BufferAttribute(ca, 3)); this.rope.geometry.dispose(); this.rope.geometry = g;
    this.plaque.position.set(m.x, m.y + 0.02, m.z + 0.01);
  }
  update(id: number, t: number) {
    const N = neckAt(id, t);
    const tau = id === 4 ? t - (W.squeeze - 0.05) : -1;
    this.setRope(tau > 0 ? Math.sin(tau * 22) * Math.exp(-tau * 2.5) : 0);
    // needle: needleAng + a little spring overshoot right after the drop
    const td = id === 4 ? t - (W.drop - 0.1) : -1, ts = id === 4 ? t - W.shoots : -1;
    let a = needleRad(N.gauge);
    if (td > 0 && td < 1.2) a += -0.35 * Math.exp(-td * 5) * Math.cos(td * 20) * (N.gauge < 0.9 ? 1 : 0);
    if (ts > 1.0 && ts < 2.2) a += 0.1 * Math.exp(-(ts - 1.0) * 5) * Math.cos((ts - 1.0) * 20);
    a += 0.01 * Math.sin(t * 30) * (1 - N.gauge * 0.5);
    this.needle.rotation.z = -a;
    void NECK_DECK;
  }
}
