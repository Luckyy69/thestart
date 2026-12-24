// OWNER: lead (sets). THE WAITING ROOM IN THE HEAD: grey violet walls, a huge square clock whose hand hardly moves. Then HIS button comes up under his feet: one enormous red square, and everything lights up. The clock still says the same.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat, glowMat } from "./bu_mat";
import { canvasTex, rbox } from "./bu_pkit";
import { blk } from "./bu_blk";
import { outline, card } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { sheet, lampMat } from "./bu_cab";
import { strip } from "./bu_city";
import { Glows } from "./bu_glow";
import { BRAIN, BEAT, clockHand, deskY, deskPress, signOn, shotAt, ring, DESK_H } from "./story";
const signTex = (on: boolean) => canvasTex("buControl" + on, 1600, 300, (g) => { g.fillStyle = on ? "#ff2a4a" : "#2c2258"; g.fillRect(0, 0, 1600, 300); g.font = "900 236px 'Inter Display', 'Inter', 'Liberation Sans', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 34; g.strokeStyle = on ? "#7a0c34" : "#2c2258"; if (on) { g.strokeText("CONTROL", 800, 160); g.fillStyle = "#fff6c0"; g.fillText("CONTROL", 800, 160); } });
export class Brain {
  root = new THREE.Group(); private hand = new THREE.Group(); private desk = new THREE.Group(); private plate = new THREE.Group(); private sign = new THREE.Group(); private s0: THREE.Mesh; private s1: THREE.Mesh; private tile = new THREE.Group(); private panels: { g: THREE.Group; x: number }[] = []; private gl: Glows; private pm = lampMat("#f0283c", 0.2);
  constructor() {
    const R = this.root, C = cleanMat(), G = glowMat(0.2), f = new Bat(), b = new Bat(); R.position.set(...BRAIN); strip(f, -6, 6, -1.7, 5, 0, "#9484c4"); strip(f, -1.35, 1.35, -0.75, 1.5, 0.002, "#a898d6"); { const w = new THREE.PlaneGeometry(12, 8, 8, 5); w.translate(0, 4, -1.68); f.add(w, C, undefined, "#7a68b0"); } f.build(R, false, NOINK); blk(b, -6, 6, 0, 0.34, -1.72, -1.6, ["#5a4890", "#6e5ca6"], 0.03, C, 3); outline(b.build(R, true), 0.006, 1);
    // broad coloured wall boards (pale while he waits: the mood takes their colour)
    [[-1.5, "#ff8a3c"], [-0.5, "#22c4b0"], [0.5, "#ffc61e"], [1.5, "#ff5a8a"]].forEach(([x, c]) => { const g = new THREE.Group(), q = new Bat(); blk(q, -0.47, 0.47, 0.4, 3.9, -0.05, 0.03, c as string, 0.03, C, 3); outline(q.build(g, true), 0.006, 1); g.position.set(x as number, 0, -1.62); R.add(g); this.panels.push({ g, x: x as number }); });
    // THE CLOCK
    { const g = new THREE.Group(), q = new Bat(), s = new Bat(); blk(q, -0.46, 0.46, -0.46, 0.46, -0.08, 0.05, ["#3a2c70", "#5a48a0"], 0.06, G, 5); outline(q.build(g, true), 0.006); sheet(s, 0.76, 0.76, 0.06, 0, 0, 0.052, "#fff8ec", 0.012, G); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; s.add(card(i % 2 ? 0.1 : 0.05, i % 2 ? 0.05 : 0.1, 0.012), G, TRS(Math.sin(a) * 0.3, Math.cos(a) * 0.3, 0.058), "#5a48a0"); } s.build(g, false, NOINK); const hb = new Bat(), h1 = new Bat(); h1.add(card(0.052, 0.17, 0.014), G, TRS(0, 0.07, 0.062, 0, 0, 0), "#3a2c70"); { const hh = new THREE.Group(); h1.build(hh, false, NOINK); hh.rotation.z = 2.0; g.add(hh); } hb.add(card(0.042, 0.27, 0.012), G, TRS(0, 0.115, 0.066), "#f0283c"); hb.add(card(0.075, 0.075, 0.02), G, TRS(0, 0, 0.068), "#3a2c70"); hb.build(this.hand, false, NOINK); g.add(this.hand); g.position.set(0.57, 1.93, -1.5); R.add(g); }
    // his square plate, later THE CONTROL DESK with the button on top
    { const q = new Bat(); blk(q, -0.5, 0.5, 0, 0.1, -0.36, 0.36, ["#5a48a0", "#8a78cc"], 0.03, C, 4); outline(q.build(this.tile, true), 0.005); R.add(this.tile); }
    { const q = new Bat(), s = new Bat(); blk(q, -0.72, 0.72, -0.75, 0.0, -0.4, 0.42, ["#e8901a", "#ffc61e"], 0.05, C, 5); blk(q, -0.76, 0.76, -0.07, 0.03, -0.44, 0.46, ["#e8751c", "#ff9c2a"], 0.03, C, 4); outline(q.build(this.desk, true), 0.005); void s; const m = new THREE.Mesh(rbox(1.16, 0.12, 0.72, 0.04, 5), this.pm); m.castShadow = m.receiveShadow = true; m.position.y = 0.04; outline([m], 0.005); this.plate.add(m); this.desk.add(this.plate); R.add(this.desk); }
    // THE SIGN
    { const q = new Bat(); blk(q, -0.61, 0.61, -0.135, 0.135, -0.03, 0.02, ["#3a2c70", "#5a48a0"], 0.02, G, 4); outline(q.build(this.sign, true), 0.004); const mk = (on: boolean) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.214), new THREE.MeshBasicMaterial({ map: signTex(on), fog: false })); m.position.z = 0.0225; m.layers.set(NOINK); this.sign.add(m); return m; }; this.s0 = mk(false); this.s1 = mk(true); this.sign.position.set(0, -0.225, 0.42); this.desk.add(this.sign); }
    this.gl = new Glows(R, [{ p: new THREE.Vector3(0, DESK_H - 0.225, 0.5), s: 1.9 }], 0.2, true);
  }
  update(f: number) {
    const s13 = shotAt(f).id === 13, y = deskY(f), on = signOn(f), g = f - BEAT.control; this.hand.rotation.z = clockHand(f); this.desk.visible = s13; this.desk.position.y = 0.1 - 0.1 + y; this.tile.visible = !s13 || y < 0.09; this.plate.position.y = -0.045 * deskPress(f); this.pm.emissiveIntensity = 0.2 + 0.5 * on * Math.exp(-Math.max(0, g) / 9); this.desk.position.y = y; 
    this.s0.visible = on < 0.5; this.s1.visible = on >= 0.5; const pk = 1 + ring(f, BEAT.control + 1, 0.09, 4, 0.8) * (s13 ? 1 : 0); this.sign.scale.set(Math.min(pk, 1.05), pk, 1); this.gl.col(0, new THREE.Color("#ff6a4a"), 0.22 * on); this.gl.commit(on > 0.01); this.panels.forEach((p, i) => { const k = s13 ? ring(f, BEAT.control + 1 + (i % 2), 0.05, 4, 0.8) : 0; p.g.scale.set(1, 1 + k, 1); });
  }
}
