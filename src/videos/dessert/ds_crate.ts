// OWNER: lead (sets). The square crates of the stomach (warm wood boxes with a pale frame) and the one marked 2 whose walls fall open: empty.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat, texMat } from "./ds_mat";
import { rbox, canvasTex, tint } from "./ds_pkit";
import { mixH } from "./ds_skit";
import { TABLE } from "./story";
import { sign } from "./ds_geo";
export const crateParts = (b: Bat, s: number, m: THREE.Matrix4, c: string) => { const C = cleanMat(), t = s * 0.13, k = mixH(c, "#fff0c8", 0.55); b.rbox(C, s - 0.012, s - 0.012, s - 0.012, 0.012, m, c, 2); for (const y of [-1, 1]) b.rbox(C, s, t, s, 0.012, TRS(0, (y * (s - t)) / 2, 0).premultiply(m), k, 3); for (const x of [-1, 1]) b.rbox(C, t, s, s, 0.012, TRS((x * (s - t)) / 2, 0, 0).premultiply(m), k, 3); };
export class Crate2 {
  g = new THREE.Group(); private fl: THREE.Group[] = []; private S = 0.27;
  constructor(parent: THREE.Object3D) {
    const S = this.S, t = 0.02, C = cleanMat(), c = "#ff9a3a", k = "#ffe0a0"; parent.add(this.g); const base = new Bat(); base.rbox(C, S - 0.05, t, S - 0.05, 0.006, TRS(0, t / 2, 0), k, 2); base.build(this.g, true);
    const wall = (face: THREE.Texture | null) => { const b = new Bat(); b.rbox(C, S - 0.012, S - 0.012, t, 0.006, TRS(0, S / 2, 0), c, 2); for (const y of [0.022, S - 0.022]) b.rbox(C, S, 0.044, t + 0.012, 0.008, TRS(0, y, 0), k, 2); for (const x of [-1, 1]) b.rbox(C, 0.044, S, t + 0.012, 0.008, TRS(x * (S / 2 - 0.022), S / 2, 0), k, 2); const o = new THREE.Group(); b.build(o, true); if (face) { const m = new THREE.Mesh(new THREE.PlaneGeometry(S - 0.09, S - 0.09), texMat(face)); m.position.set(0, S / 2, t / 2 + 0.002); m.receiveShadow = true; o.add(m); } return o; };
    const two = canvasTex("dsTwo", 256, 256, (g) => { g.fillStyle = "#ff9a3a"; g.fillRect(0, 0, 256, 256); sign(g, "2", 128, 136, 230, "#ffffff", "#5a1f6a", 0.17); });
    for (let i = 0; i < 4; i++) { const h = new THREE.Group(), w = wall(i === 0 ? two : null), a = (i * Math.PI) / 2; h.position.set(Math.sin(a) * (S / 2 - t / 2), 0, Math.cos(a) * (S / 2 - t / 2)); h.rotation.order = "YXZ"; h.rotation.y = a; h.add(w); this.g.add(h); this.fl.push(h); }
    const lid = new THREE.Group(); lid.position.set(0, S, 0); lid.add(wall(null)); this.fl[2].add(lid); this.fl.push(lid); this.g.position.set(-0.52, TABLE.top, 0.54); void rbox; void tint;
  }
  update(o: { on: boolean; y: number; sq: number; open: number }) { this.g.visible = o.on; if (!o.on) return; this.g.position.y = TABLE.top + o.y; this.g.scale.set(1 - 0.7 * o.sq, 1 + o.sq, 1); const a = Math.min(1.08, Math.max(0, o.open)) * (Math.PI / 2); for (let i = 0; i < 4; i++) this.fl[i].rotation.x = i === 0 ? Math.min(a, 1.5) : i === 1 ? -Math.min(a, Math.PI / 2) : Math.min(a, 1.45);   /* (the wall on his side folds INWARD, flat on the bottom: nothing comes near his mitten) */ const dn = Math.min(1, a / 1.5); this.fl[1].position.y = 0.046 * dn; this.fl[0].position.y = 0.017 * dn; this.fl[4].rotation.x = -Math.PI / 2 + Math.min(a, 1.5); }
}
