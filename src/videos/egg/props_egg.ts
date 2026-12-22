// OWNER: agent b (props). THE EGGS: the giant painted egg (speckles, a painted dotted band, a cute face) and the two real speckled eggs (the bale's: hook .. 373; the last one the hen lays, 789).
// One painted map per egg; THE DRAIN washes map + face to the blank cream.
import * as THREE from "three";
import { lathe, Dyn, tmat, mesh, cl01 } from "./props_kit";
import { EG_PAL as P, IState, Item, hash2 } from "./story";
/** the drained egg: a pale lilac-cream, never pure white */
const BLANK = "#ddcdd2";
/** the unit egg (height 1, base at 0): fat below, narrower on top, front = the middle of the map */
const eggGeo = () => { const n = 40, pts: [number, number][] = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (Math.PI * i) / n, y = 0.5 + 0.5 * Math.sin(a); pts.push([0.385 * Math.cos(a) * (1 - 0.14 * Math.sin(a)), y]); } const g = lathe(pts, 56); g.rotateY(Math.PI); return g; };
export class Egg3D {
  g: THREE.Mesh; private dyn: Dyn;
  constructor(parent: THREE.Object3D, public q: Item, public big: boolean) { this.dyn = new Dyn(big ? 1024 : 512, big ? 1024 : 512); this.g = mesh(eggGeo(), tmat(this.dyn.tex, 0.24, { shininess: 60, specular: new THREE.Color(0.4, 0.4, 0.36) })); parent.add(this.g); }
  set(S: IState) {
    this.g.visible = S.on; if (!S.on) return; const h = this.q.h * S.s; this.g.position.set(...S.p); this.g.rotation.set(S.rx, S.ry, S.rz, "ZXY"); this.g.scale.set(h * S.sx, h * S.sy, h * S.sx);
    const q = (v: number) => Math.round(v * 16) / 16, b = q(cl01(S.blank)), F = S.face, key = [b, q(F.lid), q(F.look[0]), q(F.look[1]), q(F.mk), q(F.o)].join("|");
    this.dyn.set(key, (g) => { const W = this.dyn.w, base = new THREE.Color(this.q.col).lerp(new THREE.Color(BLANK), b).getStyle(); g.globalAlpha = 1; g.fillStyle = base; g.fillRect(0, 0, W, W); g.globalAlpha = 1 - b;
      if (this.big) { for (const [y, c] of [[0.27, "#ff7a5c"], [0.79, "#16b8a6"]] as [number, string][]) { g.fillStyle = c; g.fillRect(0, W * (y - 0.045), W, W * 0.09); for (let i = 0; i < 24; i++) { g.fillStyle = "#fff6dc"; g.beginPath(); g.ellipse((W * (i + 0.5)) / 24, W * y, W * 0.0105, W * 0.022, 0, 0, 7); g.fill(); } } }
      for (let i = 0; i < (this.big ? 60 : 46); i++) { const y = 0.08 + 0.84 * hash2(i, 4), x = hash2(i, 5), r = (0.007 + 0.011 * hash2(i, 6)) * (this.big ? 0.9 : 1.5); if (this.big && ((Math.abs(x - 0.5) < 0.15 && y > 0.32 && y < 0.73) || Math.abs(y - 0.27) < 0.06 || Math.abs(y - 0.79) < 0.06)) continue; g.fillStyle = i % 3 ? "#c98a5a" : "#a8623c"; g.beginPath(); g.ellipse(x * W, y * W, r * W * 0.62, r * W, 0, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.filter = "blur(2px)"; g.fillStyle = `rgba(255,255,255,${0.75 - 0.35 * b})`; for (const [x, y, rx, ry, a] of [[0.395, 0.2, 0.016, 0.062, 0.32], [0.372, 0.325, 0.009, 0.017, 0]]) { g.beginPath(); g.ellipse(x * W, y * W, rx * W, ry * W, a, 0, 7); g.fill(); } g.filter = "none"; g.globalAlpha = 1 - b;
      if (this.big && F.k > 0) { const E = (x: number, y: number, rx: number, ry: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x * W, y * W, rx * W, ry * W, 0, 0, 7); g.fill(); }; g.lineCap = "round"; g.strokeStyle = P.ink;
        for (const sd of [-1, 1]) { const x = 0.5 + sd * 0.068, y = 0.465; if (F.lid > 0.8) { g.lineWidth = W * 0.012; g.beginPath(); g.moveTo((x - 0.026) * W, y * W); g.quadraticCurveTo(x * W, (y + 0.04) * W, (x + 0.026) * W, y * W); g.stroke(); } else { E(x, y, 0.041, 0.075, P.ink); E(x, y, 0.035, 0.064, "#fff"); E(x + F.look[0] * 0.009, y + F.look[1] * 0.018, 0.022, 0.042, P.pupil); E(x - 0.006 + F.look[0] * 0.009, y - 0.012 + F.look[1] * 0.018, 0.0085, 0.0155, "#fff"); } E(0.5 + sd * 0.118, 0.575, 0.024, 0.028, "rgba(255,120,140,0.8)"); }
        g.lineWidth = W * 0.011; if (F.o > 0.15) E(0.5, 0.595, 0.012, 0.026, P.oMouth); else { g.beginPath(); g.moveTo(0.472 * W, (0.585 - 0.01 * F.mk) * W); g.quadraticCurveTo(0.5 * W, (0.59 + 0.045 * F.mk) * W, 0.528 * W, (0.585 - 0.01 * F.mk) * W); g.stroke(); } } });
  }
}
