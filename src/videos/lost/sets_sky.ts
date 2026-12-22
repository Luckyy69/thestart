// OWNER: agent a (sets). THE SUN DISC (story sunDeg: a WORLD bearing, deg right of north), THE BIG SLEEPY CLOUD (story cloudDeg) + the far cloud cards. NOINK, behind everything (depth-tested:
// crowns and hills really cover them; the sun never in front of anything).
import * as THREE from "three";
import { LO_PAL as P, sunDeg, cloudDeg, mistAt, segAt, BEAT, TOTAL } from "./story";
import { camB, fromNdc, ndc } from "./fx_cam";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_lokit";
export const SUN_D = 600;
/** where the sleepy cloud hangs in the other misty shots (screen x, y -1..1 at the middle of the shot, width as a part of the frame): the sky is never empty */
const HANG: Record<number, [number, number, number]> = { 457: [0.3, 0.62, 0.5], 512: [0.24, 0.6, 0.54], 546: [0.26, 0.62, 0.54] };
/** the faces + discs of the sky as directions: [unit vector, half angle (rad)] (the drifting leaves keep off them) */
export const skyDiscs = (f: number): [number[], number][] => {
  const o: [number[], number][] = [], dir = (az: number, el: number) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)]; }, h = hang(f), c = cloudDeg(f);
  if (h) o.push([h.d, h.w / 2]); if (c.k > 0) o.push([dir(c.az, c.el), (c.w * Math.PI) / 360]); if (f >= 268 && f < 457) { const s = sunDeg(f); o.push([dir(s[0], s[1]), (s[2] * Math.PI) / 180]); } return o;
};
const hang = (f: number) => { const s = segAt(f), h = HANG[s.a]; if (!h) return null; const B = camB(0, (s.a + s.b) / 2), p = fromNdc(B, h[0] - 0.05 + (0.1 * (f - s.a)) / (s.b - s.a), h[1], 1), d: [number, number, number] = [p[0] - B.C[0], p[1] - B.C[1], p[2] - B.C[2]], l = Math.hypot(...d); return { d: d.map((v) => v / l), w: (h[2] * 2 * B.th * 0.5625) / l }; };
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunDeg(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
const card = (map: THREE.Texture, parent: THREE.Object3D, w = 2, h = 2) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return { m, mat }; };
export class Sky {
  g = new THREE.Group(); private sun; private cl; private far: CloudCards; private bank: CloudCards; private c = new THREE.Color(); private seg = -99;
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.far = new CloudCards(this.g, [[-13, 34, 17], [21, 38, 19], [3, 48, 24], [-24, 19, 24], [6, 13, 17], [32, 12, 20], [44, 24, 20], [-46, 12, 22], [-62, 19, 24], [62, 13, 20], [80, 20, 26], [100, 13, 20], [118, 22, 24], [138, 13, 20], [155, 20, 26], [178, 14, 22], [-160, 23, 24], [-140, 12, 20], [-120, 18, 26], [-104, 12, 18], [-92, 25, 22], [-76, 11, 18], [-34, 44, 26], [58, 44, 26], [-3, 24, 15], [14, 26, 18], [-8, 58, 26], [24, 56, 24]], 640);
    this.bank = new CloudCards(this.g, [...Array.from({ length: 9 }, (_, i): [number, number, number] => [i * 40 + 12, 35 + 8 * (i % 2), 28]), ...Array.from({ length: 6 }, (_, i): [number, number, number] => [i * 60 + 30, 58, 38]), ...Array.from({ length: 7 }, (_, i): [number, number, number] => [i * 51 + 8, 68, 40]), ...Array.from({ length: 13 }, (_, i): [number, number, number] => [i * 27.7 + 5, 13 + 7 * (i % 2) + 2 * (i % 3), 25 + 5 * (i % 3)])], 620);
    this.sun = card(ctex("loSun", 256, 256, (g) => { const r = g.createRadialGradient(118, 116, 0, 128, 128, 127); r.addColorStop(0, "#fffff0"); r.addColorStop(0.5, "#fff2a0"); r.addColorStop(0.84, "#ffdc5a"); r.addColorStop(0.96, "#ffb03a"); r.addColorStop(1, "rgba(255,154,58,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), this.g); this.sun.mat.color.setRGB(1.5, 1.35, 1.1); this.sun.m.renderOrder = 1;
    // the sleepy cloud: one round pile of puffs, closed eyes, a tiny content smile, pink cheeks
    this.cl = card(ctex("loSleepy2", 1024, 640, (g) => {
      const L = [[190, 400, 130], [340, 290, 170], [540, 240, 200], [730, 310, 165], [850, 420, 120], [520, 430, 190], [340, 440, 140], [700, 450, 140]], pf = (dx: number, dy: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + dx + r * k, y + dy); g.arc(x + dx, y + dy, r * k, 0, 7); } g.fill(); };
      pf(0, 0, 1.05, P.ink); pf(0, 0, 0.99, "#7f74d0"); g.globalCompositeOperation = "source-atop"; pf(-6, -22, 0.97, "#a79cec"); pf(-10, -46, 0.92, "#cdc4fa");
      // soft puffs, one lit crown each: the white middle is never a flat plate
      for (const [x, y, r] of [[250, 330, 120], [420, 210, 130], [600, 170, 150], [760, 280, 120], [860, 385, 84], [180, 385, 92], [530, 330, 190], [360, 420, 110], [700, 430, 110]]) { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.08, x, y, r); q.addColorStop(0, "#fffdff"); q.addColorStop(0.55, "#ece6ff"); q.addColorStop(0.85, "rgba(214,204,252,0.85)"); q.addColorStop(1, "rgba(180,168,240,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      { const q = g.createLinearGradient(0, 420, 0, 620); q.addColorStop(0, "rgba(120,108,210,0)"); q.addColorStop(1, "rgba(104,92,200,0.75)"); g.fillStyle = q; g.fillRect(0, 420, 1024, 220); } g.globalCompositeOperation = "source-over"; g.strokeStyle = P.ink; g.lineCap = "round"; g.lineWidth = 17;
      for (const x of [420, 640]) { g.beginPath(); g.arc(x, 325, 44, 0.35, Math.PI - 0.35); g.stroke(); } g.lineWidth = 13; g.beginPath(); g.arc(530, 384, 28, 0.4, Math.PI - 0.4); g.stroke(); g.fillStyle = "rgba(255,120,165,0.62)"; for (const x of [398, 662]) { g.beginPath(); g.ellipse(x, 396, 46, 17, 0, 0, 7); g.fill(); }
    }), this.g, 1, 0.625); this.cl.m.renderOrder = 2;
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const S = sunNow(f, cam.position), C = cloudDeg(f), a = (C.az * Math.PI) / 180, e = (C.el * Math.PI) / 180, D = 560, under = f >= 457 && f < 690;
    this.sun.m.position.copy(S.p); this.sun.m.quaternion.copy(cam.quaternion); this.sun.m.scale.setScalar(S.r); this.sun.m.visible = (f >= BEAT.lift && f < 268) || (f >= 362 && f < 457);
    this.cl.m.visible = C.k > 0; this.cl.m.position.set(cam.position.x + Math.sin(a) * Math.cos(e) * D, cam.position.y + Math.sin(e) * D, cam.position.z - Math.cos(a) * Math.cos(e) * D); this.cl.m.quaternion.copy(cam.quaternion); this.cl.m.scale.setScalar(2 * D * Math.tan((C.w * Math.PI) / 360));
    const hg = C.k > 0 ? null : hang(f); if (hg) { this.cl.m.visible = true; this.cl.m.position.copy(cam.position).add(new THREE.Vector3(...(hg.d as [number, number, number])).multiplyScalar(D)); this.cl.m.scale.setScalar(hg.w * D); }
    const k = mistAt(f); this.c.setRGB(1 - 0.35 * k, 1 - 0.4 * k, 1); this.far.update(cam.position, f, !under && !(f >= 690 && f < 722), this.c); this.c.setRGB(0.6, 0.6, 1.12); this.bank.update(cam.position, f, under, this.c);
    const s = segAt(f); if (s.a !== this.seg) { this.seg = s.a; const cams = [0.02, 0.5, 0.98].map((u) => { const g = s.a + u * ((s.a === 229 ? 268 : s.a === 647 ? 664 : s.b) - s.a); return camB(0, g < 0 ? g + TOTAL : g); }); const ok = (d: THREE.Vector3, w: number) => s.a !== 457 && s.a !== 512 && !cams.some((B) => { const [x, y, z] = ndc(B, [B.C[0] + d.x, B.C[1] + d.y, B.C[2] + d.z]); if (z < 1) return false; const X = (x + 1) / 2, Y = (1 - y) / 2, hw = w / (4 * z * B.th * 0.5625), hh = hw * 0.5625 * 0.42; return X - hw * 0.8 < 0.47 && X + hw * 0.8 > -0.02 && Y - hh < 0.135 && Y + hh > 0.03; }); this.far.pick(ok); this.bank.pick(ok); }
  }
}
