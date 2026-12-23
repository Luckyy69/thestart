// OWNER: lead (sets). THE CLOCK BOXES: chunky square boxes with a dark screen (kind "box") and flat museum tiles (kind "tile"); instanced, one screen texture per time.
import * as THREE from "three";
import { cleanMat } from "./el_mat";
import { rbox, canvasTex, tint, merge, T as PL } from "./el_pkit";
import { NOINK } from "../bridge/ink";
import { drawTime } from "./el_digits";
import { BOX, EL_PAL as P } from "./story";
/** the screen of a clock: deep blue glass, big yellow digits */
export const timeTex = (t: string) => canvasTex("elT" + t, 512, 320, (g) => { const q = g.createLinearGradient(0, 0, 0, 320); q.addColorStop(0, "#1a1448"); q.addColorStop(1, "#2a1f6e"); g.fillStyle = q; g.fillRect(0, 0, 512, 320); const r = g.createRadialGradient(256, 160, 10, 256, 160, 280); r.addColorStop(0, "rgba(255,200,60,0.3)"); r.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 512, 320); drawTime(g, t, 256, 162, { h: 208, w: 452, on: P.digit }); g.fillStyle = "rgba(255,255,255,0.09)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(170, 0); g.lineTo(40, 320); g.lineTo(0, 320); g.fill(); });
export type Put = { p: [number, number, number]; e?: [number, number, number]; s?: number; sq?: number; col?: string; time: string; glow?: number };
const Z0 = new THREE.Matrix4().makeScale(0, 0, 0);
export class Clocks {
  private shell: THREE.InstancedMesh; private rim: THREE.InstancedMesh; private scr = new Map<string, THREE.InstancedMesh>(); private n = 0; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private c = new THREE.Color(); private cnt = new Map<string, number>(); private g: THREE.PlaneGeometry; private yf: number;
  constructor(private parent: THREE.Object3D, private max: number, kind: "box" | "tile" = "box", shadow = true) {
    const { w, h } = BOX, d = kind === "box" ? BOX.d : 0.075, L = cleanMat(), bot = kind === "box" ? 0.02 : 0;
    const parts = [tint(PL(rbox(w, h - bot, d, kind === "box" ? 0.035 : 0.022, 4), 0, (h + bot) / 2, 0), "#ffffff")]; if (kind === "box") for (const s of [-1, 1]) parts.push(tint(PL(rbox(0.09, 0.04, d * 0.8, 0.008, 2), s * w * 0.32, 0.02, 0), "#6a5a9a"));
    this.yf = (h + bot) / 2; this.shell = new THREE.InstancedMesh(merge(parts, true), L, max);
    this.rim = new THREE.InstancedMesh(tint(PL(rbox(w * 0.88, (h - bot) * 0.84, 0.044, 0.014, 3), 0, this.yf, d / 2), "#fff2d4"), L, max); this.g = new THREE.PlaneGeometry(w * 0.79, (h - bot) * 0.72); this.g.translate(0, this.yf, d / 2 + 0.0235);
    for (const m of [this.shell, this.rim]) { m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, this.c.set("#ffffff")); parent.add(m); } this.shell.instanceColor!.needsUpdate = true;
  }
  private screen(t: string) { let m = this.scr.get(t); if (!m) { m = new THREE.InstancedMesh(this.g, new THREE.MeshBasicMaterial({ map: timeTex(t), fog: false }), this.max); m.setColorAt(0, this.c.set("#ffffff")); m.frustumCulled = false; m.layers.set(NOINK); this.parent.add(m); this.scr.set(t, m); } return m; }
  begin() { this.n = 0; this.cnt.clear(); }
  put(o: Put) {
    if (this.n >= this.max) return; const i = this.n++, s = o.s ?? 1, q = o.sq ?? 0; this.e.set(...(o.e ?? [0, 0, 0])); this.q.setFromEuler(this.e); this.M.compose(new THREE.Vector3(...o.p), this.q, new THREE.Vector3(s * (1 - 0.75 * q), s * (1 + q), s));
    this.shell.setMatrixAt(i, this.M); this.rim.setMatrixAt(i, this.M); this.shell.setColorAt(i, this.c.set(o.col ?? P.shells[0])); const m = this.screen(o.time), k = this.cnt.get(o.time) ?? 0; m.setMatrixAt(k, this.M); m.setColorAt(k, this.c.set("#ffffff").multiplyScalar(o.glow ?? 1)); this.cnt.set(o.time, k + 1);
  }
  end() { for (let i = this.n; i < this.max; i++) { this.shell.setMatrixAt(i, Z0); this.rim.setMatrixAt(i, Z0); } for (const m of [this.shell, this.rim]) { m.count = this.n; m.visible = this.n > 0; m.instanceMatrix.needsUpdate = true; } this.shell.instanceColor!.needsUpdate = true; for (const [t, m] of this.scr) { const k = this.cnt.get(t) ?? 0; m.count = k; m.visible = k > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } }
}
