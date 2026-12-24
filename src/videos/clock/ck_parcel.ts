// OWNER: lead (sets). THE GOLDEN PARCELS: the time as a priceless square golden box with a broad crimson band and a big white plate 8:43. A pool: every frame places as many as the story asks for. NO = a big red plate that smacks fully over the label.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { tintMat, cleanMat } from "./ck_mat";
import { canvasTex, rbox } from "./ck_pkit";
import { outline } from "./ck_line";
import { FONT } from "./ck_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ck_glow";
import { ParS, PAR, V3 } from "./story";
const GOLD = new THREE.Color("#ffb81f"), DULL = new THREE.Color("#a88a5c"), INK = "#1c1433";
const label = () => canvasTex("ckPar", 800, 400, (g) => { g.beginPath(); g.roundRect(14, 14, 772, 372, 60); g.fillStyle = "#fffaf0"; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.font = `900 300px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#a8143e"; g.fillText("8:43", 400, 214, 690); });
const no = () => canvasTex("ckNo", 800, 560, (g) => { g.beginPath(); g.roundRect(16, 16, 768, 528, 74); g.fillStyle = "#e8203e"; g.fill(); g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.lineWidth = 16; g.strokeStyle = "#ffffff"; g.beginPath(); g.roundRect(56, 56, 688, 448, 46); g.stroke(); g.font = `900 400px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("NO", 400, 300, 600); });
const sheen = () => canvasTex("ckSheen", 256, 256, (g) => { const l = g.createLinearGradient(0, 0, 256, 0); l.addColorStop(0, "rgba(255,255,240,0)"); l.addColorStop(0.5, "rgba(255,255,240,0.85)"); l.addColorStop(1, "rgba(255,255,240,0)"); g.fillStyle = l; g.fillRect(0, 0, 256, 256); });
type One = { g: THREE.Group; m: THREE.MeshLambertMaterial; b: THREE.MeshLambertMaterial; lab: THREE.MeshBasicMaterial; labM: THREE.Mesh; no: THREE.Mesh; sh: THREE.Mesh; sm: THREE.MeshBasicMaterial };
export class Parcels {
  private it: One[] = []; private gl: Glows;
  constructor(private parent: THREE.Object3D, world: THREE.Object3D) { this.gl = new Glows(world, Array.from({ length: 8 }, () => ({ p: new THREE.Vector3(), s: 1.9, bias: -0.3 })), 0.2, true); }
  private one(i: number): One { while (this.it.length <= i) {
    const g = new THREE.Group(), m = tintMat(), b = tintMat(), { w, h, d } = PAR, zf = d / 2; { const q = new Bat(); q.add(rbox(w, h, d, 0.045, 5), m, TRS(0, h / 2, 0)); outline(q.build(g, true), 0.004); const r = new Bat(); r.add(rbox(w + 0.016, h + 0.012, 0.19, 0.02, 3), b, TRS(0, h / 2, -0.02)); outline(r.build(g, false), 0.004); const e = new Bat(); e.add(rbox(w + 0.03, 0.1, d + 0.03, 0.03, 4), m, TRS(0, h - 0.045, 0)); outline(e.build(g, false), 0.004); }
    const flat = (map: THREE.Texture, W: number, H: number, y: number, z: number, o: number) => { const mt = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mt); q.position.set(0, y, z); q.layers.set(NOINK); q.renderOrder = o; g.add(q); return [q, mt] as [THREE.Mesh, THREE.MeshBasicMaterial]; };
    const [labM, lab] = flat(label(), 0.54, 0.27, 0.225, zf + 0.004, 2), [sh, sm] = flat(sheen(), 0.16, h * 0.8, 0.23, zf + 0.006, 3), [n] = flat(no(), 0.6, 0.42, 0.235, zf + 0.02, 5); sh.visible = false; this.parent.add(g); this.it.push({ g, m, b, lab, labM, no: n, sh, sm }); void cleanMat; } return this.it[i]; }
  update(list: ParS[], origin: V3, tint: [number, number, number]) {
    list.forEach((s, i) => { const o = this.one(i); o.g.visible = s.on; o.g.position.set(s.p[0] - origin[0], s.p[1] - origin[1], s.p[2] - origin[2]); o.g.rotation.set(s.rx, 0, -s.r, "ZYX"); o.g.scale.set(1 - 0.5 * s.sq, 1 + s.sq, 1 - 0.5 * s.sq); const k = Math.min(1.6, s.k); o.m.color.copy(GOLD).lerp(DULL, s.dull); o.m.emissive.set("#ff9a10").multiplyScalar(0.26 * k * (1 - s.dull)); o.b.color.set("#c8163e").lerp(new THREE.Color("#7a4a58"), s.dull); o.lab.color.setRGB(...tint).multiplyScalar(1 - 0.25 * s.dull); o.labM.visible = s.p[0] - origin[0] > -1.5; o.no.visible = s.no > 0.5; o.no.position.z = PAR.d / 2 + 0.02 + s.noZ; o.no.scale.setScalar(1 + 0.4 * s.noZ); o.sh.visible = s.gleam >= 0 && s.gleam <= 1; o.sh.position.x = (s.gleam - 0.5) * (PAR.w - 0.17); o.sh.rotation.z = 0; o.sm.opacity = 0.9 * Math.sin(Math.max(0, Math.min(1, s.gleam)) * Math.PI); if (i < 8) { this.gl.pos(i, new THREE.Vector3(s.p[0], s.p[1] + 0.26, s.p[2])); this.gl.col(i, new THREE.Color("#ffb020"), s.on ? 0.34 * k * (1 - s.dull) : 0); } });
    for (let i = list.length; i < this.it.length; i++) this.it[i].g.visible = false; for (let i = list.length; i < 8; i++) this.gl.col(i, GOLD, 0); this.gl.commit(list.length > 0);
  }
}
