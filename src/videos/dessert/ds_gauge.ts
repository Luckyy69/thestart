// OWNER: lead (sets). THE GAUGE: one broad golden board: five big square lamps and one word. FULL (red) or EMPTY (green). The same board in the stomach and in the control room.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat } from "./ds_mat";
import { rbox, Dyn } from "./ds_pkit";
import { NOINK } from "../bridge/ink";
import { sign } from "./ds_geo";
import { gaugeAt } from "./story";
export class Gauge {
  g = new THREE.Group(); private d = new Dyn(900, 330); 
  constructor(parent: THREE.Object3D, p: [number, number, number], w: number) {
    const b = new Bat(), C = cleanMat(), h = (w * 330) / 900; b.rbox(C, w + 0.1, h + 0.1, 0.1, 0.05, TRS(0, 0, 0), "#ffc23a", 5); b.rbox(C, w + 0.02, h + 0.02, 0.05, 0.03, TRS(0, 0, 0.04), "#d8862a", 4); b.build(this.g, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false })); m.position.z = 0.07; m.layers.set(NOINK); this.g.add(m); this.g.position.set(...p); parent.add(this.g); void rbox;
  }
  update(f: number) {
    const o = gaugeAt(f), n = Math.round(o.k * 5), full = o.word === "FULL"; this.g.scale.set(1 + 0.5 * Math.abs(o.sq) * Math.sign(o.sq), 1 + o.sq, 1); this.g.rotation.z = 0.12 * o.sq;
    this.d.set(`${n}|${o.word}`, (g) => { g.fillStyle = "#1d1450"; g.fillRect(0, 0, 900, 330); const C = ["#4ade5a", "#b8e03a", "#ffd02e", "#ff8a2a", "#ff3b4e"]; for (let i = 0; i < 5; i++) { const x = 38 + i * 168, on = i < n; g.fillStyle = "#0e0830"; g.beginPath(); g.roundRect(x, 34, 152, 92, 16); g.fill(); g.fillStyle = on ? C[i] : "#3a2f7a"; g.beginPath(); g.roundRect(x + 7, 41, 138, 78, 11); g.fill(); if (on) { g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.roundRect(x + 18, 50, 116, 14, 7); g.fill(); } }
      sign(g, o.word || "...", 450, 232, 178, full ? "#ff5a5f" : o.word ? "#5af07a" : "#6a5cc0", full || o.word ? "#ffffff" : "#1d1450", full || o.word ? 0.07 : 0); });
  }
}
