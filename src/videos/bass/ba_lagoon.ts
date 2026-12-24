// OWNER: lead (sets). THE LAGOON FESTIVAL: the water (ba_water.ts), everybody's own square raft, the stage of coloured blocks with its square music lights and flat square flags, four square speakers as high as houses, the BASS desk with its button,
// the boxy rock islands far away. No palms, no poles, no cables. The laboratory raft, the ON / OFF sign, the two bars of the scale and the tiers of the group picture float further along the same water.
import * as THREE from "three";
import { Bat, TRS } from "./ba_bat";
import { landMat, cleanMat } from "./ba_mat";
import { rbox, canvasTex } from "./ba_pkit";
import { mixH, ramp, CloudCards } from "./ba_skit";
import { NOINK } from "../bridge/ink";
import { untone } from "../bridge/shade";
import { word } from "./ba_geo";
import { blk } from "./ba_blk";
import { Water } from "./ba_water";
import { LookDef } from "./ba_looks";
import { RAFTS, Raft, raftAt, raftOf, STAGE, HIP, DESK, WL, COUNTER, WALL, TIER, BAR, MORE, buttonAt, lightsAt, flipAt, onAt, moreAt, pulse, beatOf, sunAt, heightAt, hash2, hookSide, SHOTS, V3, swellAt } from "./story";
/** where the sun's disc stands when it goes down (el in degrees) */
export const SUNP = (el: number): V3 => { const a = (-52.5 * Math.PI) / 180, D = 840, e = (el * Math.PI) / 180; return [HIP.x + Math.cos(a) * D, Math.tan(e) * D, HIP.z + Math.sin(a) * D]; };
/** a raft's colours: the pontoon (foot, top), the deck (two tones), the accent */
const RC: [string, string, string, string, string][] = [
  ["#3a2aa8", "#5a48e0", "#ffd890", "#ffc06a", "#ffd23a"], ["#c02a86", "#f0559e", "#ffe6c0", "#ffd0a0", "#ffd23a"], ["#0c7a8c", "#1cb4b0", "#ffe0a0", "#ffca7a", "#ff7a4a"],
  ["#d85a1e", "#ff9a3a", "#d8f4d0", "#b4e4bc", "#3a62f0"], ["#5a2ab0", "#8a58e8", "#ffe6c0", "#ffd0a0", "#38d0b8"], ["#1a8a50", "#3ac878", "#ffe8b0", "#ffd48a", "#ff4f8a"],
];
const basic = (map?: THREE.Texture, color = "#ffffff") => new THREE.MeshBasicMaterial({ map, color, fog: false });
const plane = (w: number, h: number, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.layers.set(NOINK); return o; };
/** a word on a flat square panel */
export const wordTex = (key: string, W: number, H: number, s: string, bg: string, fg: string, frame: string, mw = 0.84, mh = 0.6) => canvasTex(key, W, H, (g) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = frame; g.lineWidth = H * 0.07; g.strokeRect(H * 0.035, H * 0.035, W - H * 0.07, H - H * 0.07); word(g, s, W / 2, H / 2, W * mw, H * mh, fg, "#241736", 0.13); });
export class Lagoon {
  root = new THREE.Group(); private water: Water; private raft: { r: Raft; g: THREE.Group }[] = []; private tiles: { m: THREE.MeshBasicMaterial; c: THREE.Color; i: number }[] = []; private mem: THREE.Group[] = []; private memL: THREE.MeshBasicMaterial[] = [];
  private sun: THREE.Mesh; private btn: THREE.Group; private btnM: THREE.MeshBasicMaterial; private bassM: THREE.MeshBasicMaterial; private desk: THREE.Group; private flip!: THREE.Group; private box!: THREE.Mesh; private bars: THREE.Group[] = []; private clouds: CloudCards; private cc = new THREE.Color(); private side = new THREE.Group(); private front = new THREE.Group(); private moon!: THREE.Mesh;
  constructor() {
    const R = this.root, L = landMat(), C = cleanMat(); this.water = new Water(R);
    for (const r of RAFTS) { const g = this.mkRaft(r); R.add(g); this.raft.push({ r, g }); }
    // ---- the stage: three broad steps of coloured blocks, a wall of square music lights, a row of flat square flags
    { const B = new Bat(), z = STAGE.z; blk(B, -13, 13, WL - 1.2, 0.5, z - 5, z + 6, ["#3a2aa8", "#5a48e0"], 0.12); blk(B, -5.2, 5.2, 0.4, 1.15, z - 4, z + 4.6, ["#e8386a", "#ff6a7a"], 0.1); blk(B, -4.6, 4.6, 1.05, 1.8, z - 4, z + 3.2, ["#ff8a2a", "#ffc04a"], 0.1); blk(B, -5.9, 5.9, 0.5, 6.4, z - 3.4, z - 0.6, ["#3a2a98", "#5a3ec0"], 0.12); blk(B, -6.2, 6.2, 6.2, 7.1, z - 3.6, z + 1.6, ["#e8386a", "#ff7a6a"], 0.12);
      B.build(R, true); const P = ["#ffd23a", "#ff5a8a", "#2ad8d0", "#ff9a2a", "#7ad84a", "#6a8aff"]; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const m = basic(), o = plane(2.25, 1.8, m, (i - 1.5) * 2.5, 2.85 + j * 2.05, z - 0.56); R.add(o); this.tiles.push({ m, c: new THREE.Color(P[(i * 2 + j * 3) % 6]), i: (i + j) % 2 }); }
      const F = new Bat(); for (let i = 0; i < 7; i++) blk(F, (i - 3) * 1.72 - 0.72, (i - 3) * 1.72 + 0.72, 5.2, 6.4, z + 1.5, z + 1.68, [mixH(P[i % 6], "#5a2a7a", 0.25), P[i % 6]], 0.05); F.build(R, true); }
    // ---- the speakers: one square box, one square membrane
    R.add(this.side); [[-STAGE.spk, STAGE.z], [STAGE.spk, STAGE.z], [-27, -48], [27, -48]].forEach(([x, z], i) => { const R = i > 1 ? this.side : this.root; const B = new Bat(), w = STAGE.w / 2, h = STAGE.h; blk(B, x - w - 0.5, x + w + 0.5, WL - 1.4, 0.5, z - 3, z + 3.4, ["#d82a6a", "#ff5a86"], 0.12); blk(B, x - w, x + w, 0.4, h, z - 2.4, z + 2.4, i % 2 ? ["#2a2590", "#4a46d8"] : ["#2a2590", "#4a46d8"], 0.2); blk(B, x - w + 0.45, x + w - 0.45, 0.95, h - 0.5, z + 2.2, z + 2.62, ["#1c1660", "#2c2488"], 0.16); B.build(R, true);
      const g = new THREE.Group(), b = new Bat(); blk(b, -1.95, 1.95, -1.95, 1.95, -0.3, 0.34, ["#e8901a", "#ffd23a"], 0.22, C); blk(b, -1.35, 1.35, -1.35, 1.35, 0.2, 0.56, ["#d82a6a", "#ff5a8a"], 0.18, C); b.build(g, true); const m = basic(undefined, "#ffffff"); g.add(plane(1.5, 1.5, m, 0, 0, 0.575)); g.position.set(x, (0.95 + h - 0.5) / 2, z + 2.6); R.add(g); this.mem.push(g); this.memL.push(m); });
    // ---- the BASS desk behind the hippo, the big square button under its chin
    { const g = new THREE.Group(), b = new Bat(), w = DESK.w / 2; blk(b, -w - 0.16, w + 0.16, WL - 0.6, WL + 0.2, -0.75, 0.62, ["#0c7a8c", "#1cb4b0"], 0.05, C); blk(b, -w, w, WL + 0.16, WL + DESK.h, -0.6, 0.4, ["#e85a2a", "#ffa03a"], 0.06, C); blk(b, -w - 0.08, w + 0.1, WL + DESK.h - 0.1, WL + DESK.h + 0.08, -0.7, 0.62, ["#ffc04a", "#ffe08a"], 0.04, C); b.build(g, true);
      this.bassM = basic(wordTex("baBass", 1024, 416, "BASS", "#2a2590", "#ffffff", "#ffd23a", 0.8, 0.62)); g.add(plane(1.76, 0.715, this.bassM, 0, WL + 1.14, 0.412)); const P = ["#ffd23a", "#2ad8d0", "#ff5a8a", "#7ad84a", "#6a8aff"]; void P;
      g.position.set(DESK.x, 0, DESK.z); R.add(g); this.desk = g;
      const q = new THREE.Group(), c = new Bat(); blk(c, -0.66, 0.66, -0.6, 0.05, 0.12, 1.02, ["#c87a1a", "#ffc83a"], 0.04, C); c.build(q, true); this.btn = new THREE.Group(); const e = new Bat(); blk(e, -0.54, 0.54, -0.3, 0.17, 0.22, 0.92, ["#d8184a", "#ff4a72"], 0.05, C); e.build(this.btn, true); this.btnM = basic(undefined, "#ff6a8a"); const t = plane(0.9, 0.52, this.btnM, 0, 0.173, 0.57); t.rotation.x = -Math.PI / 2; this.btn.add(t); q.add(this.btn); q.position.set(HIP.x, WL, HIP.z); q.name = "pad"; R.add(q); }
    // ---- the rock islands: big square mesas in the haze, flat green caps
    { const B = new Bat(), isl = (x: number, z: number, w: number, h: number, sd: number) => { const A: [string, string] = ["#a05a8a", "#e89a80"]; for (let i = 0; i < 3; i++) { const q = (n: number) => hash2(sd + i * 3.1, n), ww = w * (0.36 + 0.3 * q(1)), hh = h * (i === 0 ? 1 : 0.35 + 0.45 * q(2)), xx = x + (i === 0 ? 0 : (q(3) - 0.5) * w * 0.95), zz = z + (q(4) - 0.5) * w * 0.4 + (i ? 4 : 0), k = w * 0.018; B.add(ramp(rbox(ww, hh + 3, ww * 0.7, k, 2), TRS(xx, hh / 2 - 1.5, zz, 0.12 * (q(5) - 0.5)), A[0], A[1]), L); B.add(ramp(rbox(ww * 1.05, h * 0.1, ww * 0.75, k * 0.7, 2), TRS(xx, hh + h * 0.03, zz, 0.12 * (q(5) - 0.5)), "#3a9a78", "#8ad86a"), L); } };
      isl(-62, -190, 46, 20, 3); isl(38, -230, 60, 26, 7); isl(-150, -240, 70, 34, 11); isl(120, -210, 50, 18, 15); isl(-14, -300, 60, 8, 19); isl(170, -330, 80, 40, 23); isl(-240, -300, 90, 30, 27);
      isl(160, -222, 74, 24, 31); isl(262, -60, 60, 16, 35); const g = new THREE.Group(); B.build(g, false, NOINK); R.add(g); }
    this.clouds = new CloudCards(R, "ba", [[-26, 11, 26], [16, 15, 30], [-4, 24, 24], [48, 9, 30], [76, 14, 30], [-60, 12, 34]], 900, 0, "#fffdf0", "#ffe8d0", "#ffc4b4", "#d8a0c8");
    this.moon = plane(150, 150, new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false, map: canvasTex("baMoon", 512, 512, (g) => { const q = g.createRadialGradient(256, 256, 90, 256, 256, 256); q.addColorStop(0, "rgba(190,170,255,.5)"); q.addColorStop(1, "rgba(150,130,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); g.fillStyle = "#e8e0ff"; g.beginPath(); g.arc(256, 256, 118, 0, 7); g.fill(); g.fillStyle = "#cfc4fa"; for (const [x, y, r] of [[215, 225, 26], [290, 285, 34], [285, 205, 16]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }) }), 0, 0, 0); this.moon.renderOrder = -0.6; R.add(this.moon);
    const o = plane(1, 1, basic(canvasTex("baSun", 512, 512, (g) => { const q = g.createRadialGradient(256, 256, 0, 256, 256, 250); q.addColorStop(0, "#fffbe0"); q.addColorStop(0.75, "#ffe88a"); q.addColorStop(1, "#ffc04a"); g.fillStyle = q; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); })), 0, 0, 0); (o.material as THREE.MeshBasicMaterial).transparent = true; o.scale.setScalar(120); o.renderOrder = -0.5; R.add(o); this.sun = o;
  }
  private mkRaft(r: Raft) {
    const g = new THREE.Group(), B = new Bat(), C = cleanMat(), K = RC[r.c], w = r.w / 2, d = r.d / 2;
    blk(B, -w, w, WL - 0.55, -0.05, -d, d, [K[0], K[1]], 0.06, C); blk(B, -w - 0.03, w + 0.03, -0.075, 0, -d - 0.03, d + 0.03, [K[3], K[2]], 0.025, C);
    if (r.kind === "plain") { const T = new Bat(), n = Math.max(1, Math.round(r.w / 0.75)); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { const a = -w + (r.w * i) / n, b = a + r.w / n, z0 = -d + d * j; T.box(C, a + 0.03, -0.02, z0 + 0.03, b - 0.03, 0.002, z0 + d - 0.03, K[3]); } T.build(g, false, NOINK); }
    if (r.kind === "wall") { blk(B, -w, w, -0.12, WALL.top, WALL.z0, WALL.z1, [K[0], K[1]], 0.05, C); blk(B, -w - 0.03, w + 0.03, WALL.top - 0.05, WALL.top + 0.03, WALL.z0 - 0.03, WALL.z1 + 0.03, [K[4], K[4]], 0.02, C); }
    if (r.kind === "counter") { const ct = r.id === "post" ? COUNTER.post : COUNTER.top, n = r.id === "post" ? 1 : 2, u = r.w / (2 * n + 1); for (let i = 0; i < 2 * n + 1; i++) if (i !== n) blk(B, -w + u * i + 0.05, -w + u * (i + 1) - 0.05, 0.22, ct - 0.16, COUNTER.z1 - 0.05, COUNTER.z1 + 0.05, [mixH(K[0], K[4], 0.3), mixH(K[1], K[4], 0.3)], 0.04, C); blk(B, -w, w, -0.12, ct - 0.04, COUNTER.z0 + 0.05, COUNTER.z1, [K[0], K[1]], 0.05, C); blk(B, -w - 0.03, w + 0.03, -0.02, 0.13, COUNTER.z0 + 0.1, COUNTER.z1 + 0.05, [K[4], K[4]], 0.03, C); blk(B, -w - 0.05, w + 0.05, ct - 0.08, ct, COUNTER.z0, COUNTER.z1 + 0.06, r.id === "post" ? ["#d8701a", "#ffa03a"] : ["#d8e4ff", "#ffffff"], 0.03, C); }
    if (r.kind === "tier") { blk(B, -w, w, -0.12, 0.56, 0.62, 0.86, [K[0], K[1]], 0.05, C); blk(B, -w - 0.03, w + 0.03, 0.5, 0.6, 0.59, 0.89, [K[4], K[4]], 0.025, C); blk(B, -w, w, 0, TIER.y + 0.78, TIER.z + 0.36, TIER.z + 0.66, ["#3a2aa8", "#5a48e0"], 0.05, C); blk(B, -w - 0.03, w + 0.03, TIER.y + 0.72, TIER.y + 0.82, TIER.z + 0.33, TIER.z + 0.69, ["#ffc04a", "#ffd23a"], 0.025, C); }
    if (r.id === "test") {              // the sign ON / OFF turns over on a square speaker
      const x = 0.12; blk(B, x - 0.29, x + 0.29, 0, 0.72, -0.42, 0.12, ["#2a2590", "#4a46d8"], 0.05, C); this.box = new THREE.Mesh(ramp(rbox(0.4, 0.4, 0.07, 0.03, 3), TRS(0, 0, 0), "#e8901a", "#ffd23a"), C); this.box.position.set(x, 0.36, 0.13); this.box.castShadow = true; g.add(this.box);
      const f = new THREE.Group(), b = new Bat(); blk(b, -0.32, 0.32, -0.25, 0.25, -0.1, 0.1, ["#c8cdf4", "#ffffff"], 0.04, C); b.build(f, true); f.add(plane(0.58, 0.44, basic(wordTex("baOn", 850, 644, "ON", "#12b86a", "#ffffff", "#ffe04a", 0.72, 0.6)), 0, 0, 0.103)); const k = plane(0.58, 0.44, basic(wordTex("baOff", 850, 644, "OFF", "#e0244e", "#ffffff", "#ffc4d0", 0.8, 0.56)), 0, 0, -0.103); k.rotation.x = Math.PI; f.add(k); f.position.set(x, 1.06, -0.14); g.add(f); this.flip = f;
    }
    B.build(g, true); g.position.set(r.x, 0, r.z);
    if (r.id === "sc0") for (const s of [0, 1]) { const q = new THREE.Group(), b = new Bat(); blk(b, -0.43, 0.43, -3, BAR, -0.2, 0.2, s ? ["#c0206a", "#ff5a9a"] : ["#2a3aa8", "#5a7af0"], 0.05, C); blk(b, -0.45, 0.45, BAR - 0.1, BAR, -0.22, 0.24, s ? ["#ffd23a", "#ffe88a"] : ["#a8c4ff", "#d8e6ff"], 0.03, C); b.build(q, true); const o = raftOf(s ? "sc1" : "sc0"); q.position.set(o.x, 0, o.z - 1.05); this.root.add(q); this.bars.push(q); if (!s) { const b2 = new Bat(); blk(b2, 20.3, 23.7, -1.2, 0.56, 0.8, 1.0, ["#3a2aa8", "#5a48e0"], 0.05, C); blk(b2, 20.3, 23.7, 0.34, 0.58, 0.77, 1.05, ["#1cb4b0", "#38d0c8"], 0.03, C); for (const x of [21.42, 22.58]) blk(b2, x - 0.21, x + 0.21, 0.0, 0.28, 0.96, 1.05, ["#3a4ad0", "#4a68f0"], 0.04, C); blk(b2, 20.3, 23.7, -0.3, -0.07, 0.9, 1.08, ["#e8901a", "#ffb03a"], 0.03, C); b2.build(this.front, true); this.root.add(this.front); } }
    return g;
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, focus: THREE.Vector3, LK: LookDef) {
    const night = LK.water.glow; this.water.update(f, cam.position, focus, LK.water);
    for (const { r, g } of this.raft) { const o = raftAt(r, f); g.position.set(r.x, o.y, r.z); g.rotation.set(o.rx, 0, o.rz); g.visible = o.y > -4; }
    const l = lightsAt(f), p = pulse(f), k = Math.floor(beatOf(f) + 1e-6), u = 0.35 * l * (0.35 + 0.65 * p); const odd = ((k % 2) + 2) % 2, mv = Math.min(1, (beatOf(f) - k) / 0.3), e = mv * mv * (3 - 2 * mv);
    for (const t of this.tiles) { const a = odd === t.i ? 1 : 0, w = a * e + (1 - a) * (1 - e); this.cc.copy(t.c).multiplyScalar(0.3 + l * (0.42 + 0.55 * w) * (night > 0.3 ? 1.15 : 0.9)); t.m.color.copy(this.cc); }
    this.mem.forEach((g) => { g.position.z = (g.position.x < -20 || g.position.x > 20 ? -48 : STAGE.z) + 2.55 + u; }); for (const m of this.memL) m.color.set("#2ad8d0").multiplyScalar(0.4 + l * (0.5 + 0.55 * p));
    const b = buttonAt(f), hy = 0.5 * heightAt(HIP.x, HIP.z, f); this.btn.position.y = -0.075 * b.k; this.btn.parent!.position.y = WL + hy; this.btn.parent!.rotation.y = Math.atan2(cam.position.x - HIP.x, cam.position.z - HIP.z); this.desk.position.y = 0.4 * heightAt(DESK.x, DESK.z, f); this.btnM.color.set("#ff4a72").lerp(new THREE.Color("#ffb0c4"), b.lamp).multiplyScalar(0.8 + 0.55 * b.lamp); this.bassM.color.setScalar(0.62 + 0.55 * b.lamp);
    const fl = flipAt(f); this.flip.rotation.x = Math.PI * fl; this.box.position.z = 0.12 + 0.05 * onAt(f) * p; this.bars.forEach((g, i) => { g.position.y = i ? MORE * moreAt(f) : 0; g.visible = id === 15; }); this.front.visible = id === 15;
    const el = sunAt(f), s = SUNP(el); this.sun.position.set(s[0], s[1], s[2]); this.sun.lookAt(cam.position); this.side.visible = id !== 6; this.sun.visible = id === 6 && !hookSide(f) && el > -5; (this.sun.material as THREE.MeshBasicMaterial).color.setScalar(1.3);
    { const a = (id === 16 || id === 9 || id === 11 || id === 18 || id === 23 ? 0.03 : id === 15 ? 0.0 : 0.12); this.moon.position.set(cam.position.x + Math.sin(a) * 900, cam.position.y + 215, cam.position.z - 900); this.moon.lookAt(cam.position); this.moon.visible = night > 0.3 && id !== 6; } this.clouds.g.position.set(cam.position.x, 0, cam.position.z); untone(LK.sky.c[1], this.cc); this.cc.lerp(new THREE.Color("#ffffff"), night > 0.3 ? 0.05 : 0.45); this.clouds.update(0, this.cc, night > 0.3 ? 0.5 : 0.9); void SHOTS; void swellAt;
  }
}
