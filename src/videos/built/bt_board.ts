// OWNER: lead. THE FLIP BOARDS (the judge's score, the price): one broad square board with huge digits; the number turns over like a flap about its middle line. Digits exactly 0.0, 0.1, 5 cents, 23 cents.
import * as THREE from "three";
import { Bat, TRS } from "./bt_bat";
import { cleanMat } from "./bt_mat";
import { Dyn } from "./bt_pkit";
import { card, sign } from "./bt_geo";
export type BoardLook = { w: number; h: number; rim: string; rim2: string; bg: string; fg: string; ink: string };
export class Board {
  g = new THREE.Group(); private flap = new THREE.Group(); private dyn = new Dyn(1024, 640);
  constructor(parent: THREE.Object3D, private L: BoardLook) {
    const G = cleanMat(), b = new Bat(), { w, h } = L; b.rbox(G, w + 0.16, h + 0.16, 0.1, 0.04, TRS(0, 0, -0.05), L.rim, 4); b.rbox(G, w + 0.05, h + 0.05, 0.03, 0.02, TRS(0, 0, 0.005), "#241736", 3); for (const x of [-1, 1]) for (const y of [-1, 1]) b.rbox(G, 0.11, 0.11, 0.05, 0.02, TRS(x * (w / 2 + 0.03), y * (h / 2 + 0.03), 0.01), L.rim2, 3); b.build(this.g, true);
    this.dyn.tex.needsUpdate = true; const c = card(w, h, this.dyn.tex); this.flap.add(c); this.flap.position.z = 0.03; this.g.add(this.flap); parent.add(this.g);
  }
  set(q: { s: string; k: number; was: string }) {
    const back = q.k > 0.5, s = back ? q.s : q.was, L = this.L; this.flap.scale.y = Math.max(0.03, Math.abs(Math.cos(Math.PI * q.k)));
    this.dyn.set(s, (g) => { g.fillStyle = L.bg; g.fillRect(0, 0, 1024, 640); g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(0, 0, 1024, 320); g.strokeStyle = "rgba(36,23,54,0.35)"; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 320); g.lineTo(1024, 320); g.stroke(); sign(g, s, 512, 344, 520, L.fg, L.ink, 0.1, 930); });
  }
}
