// OWNER: agent a (sets). THE CONTROL ROOM in the brain: a cosy round hall in plum, coral and gold. A quiet wall of big round cushions (three near tones, set like bubbles), warm round lamps and
// a few round machines; the round windows (story WINS: real holes, the giant chick stands outside in a pale morning) and the meter are the clear stars. The wall bends softly into the sides and
// the ceiling. Below: a low padded console with one neat row of lamps, the round stage. Round and soft everywhere: no sticks, no levers, no pipes.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph, lathe, ringZ, ringY, cylZ } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { CU_PAL as P, ROOM, STAGE_R, WALL_Z, WINS, METER_P, METER_R, hash2, cycSin, pressAt, pomLevel, clamp01, k1 } from "./story";
import { sm } from "./sets_mat";
import { landMat, iceMat, ramp, mixH } from "./sets_cukit";
import { twoTone } from "../bridge/shade";
const XB = 3.42, YB = 5.4, RR = 2.4, Y0 = -1.2;
/** the wall unrolled: (x, y) on the paper -> the point + a frame that looks into the room (flat in the middle, bent into the sides and the ceiling) */
const wallAt = (x: number, y: number, out = 0) => {
  const sx = Math.sign(x), ax = Math.max(0, Math.abs(x) - XB), a = Math.min(Math.PI / 2, ax / RR), run = Math.max(0, ax - (RR * Math.PI) / 2), ay = Math.max(0, y - YB), b = Math.min(1.35, ay / RR);
  const px = sx * (Math.min(Math.abs(x), XB) + RR * Math.sin(a)), pz = WALL_Z + RR * (1 - Math.cos(a)) + run, n = new THREE.Vector3(-sx * Math.sin(a) * Math.cos(b), -Math.sin(b), Math.cos(a) * Math.cos(b)).normalize(), h = new THREE.Vector3(-sx * Math.sin(a), 0, Math.cos(a));
  const p = new THREE.Vector3(px, Math.min(y, YB) + RR * Math.sin(b), pz).addScaledVector(h, RR * (1 - Math.cos(b))).addScaledVector(n, out), m = new THREE.Matrix4().lookAt(n, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)).setPosition(p); return { p, n, m };
};
type Pad = { x: number; y: number; r: number; k: "pad" | "lamp" | "dial" };
/** lamps + machines by hand (clear of the windows, the meter and the watermark corner's busiest spots), then cushions packed round them */
const LAMP: [number, number, number][] = [[-3.45, 2.62, 0.24], [3.62, 3.12, 0.24], [1.42, 4.35, 0.26], [-1.62, 5.55, 0.28], [2.0, 5.75, 0.3], [0.62, 6.6, 0.34], [-3.6, 4.55, 0.26], [4.0, 5.0, 0.28], [-0.9, 7.6, 0.34], [2.6, 7.4, 0.34], [-3.2, 6.6, 0.32], [4.6, 1.7, 0.26], [-4.7, 1.6, 0.26], [4.9, 6.8, 0.32], [-5.1, 3.6, 0.28], [5.3, 3.6, 0.28]];
const DIAL: [number, number, number][] = [[-1.75, 4.42, 0.26], [3.55, 1.12, 0.3], [-3.55, 0.98, 0.3], [0.2, 5.62, 0.3], [3.62, 6.2, 0.36], [-2.35, 7.5, 0.4], [1.2, 8.2, 0.4], [4.6, 4.1, 0.34], [-4.5, 5.6, 0.36]];
const pads = (() => {
  const L: Pad[] = [...LAMP.map(([x, y, r]): Pad => ({ x, y, r, k: "lamp" })), ...DIAL.map(([x, y, r]): Pad => ({ x, y, r, k: "dial" }))], mx = METER_P[0] - ROOM[0], my = METER_P[1];
  const free = (x: number, y: number, r: number) => WINS.every(([a, q, w]) => Math.hypot(a - x, q - y) > w + r + 0.24) && Math.hypot(mx - x, my - y) > METER_R + r + 0.24 && L.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + r + 0.075);
  let s = 1; for (const r of [0.62, 0.5, 0.4, 0.31, 0.24]) for (let i = 0; i < 1500; i++) { s++; const x = -7.4 + 14.8 * hash2(s, 1.7), y = 0.3 + 8.4 * hash2(s, 5.3); if (free(x, y, r)) L.push({ x, y, r, k: "pad" }); } return L;
})();
const LN = 5, ROW: number[] = Array.from({ length: LN }, (_, i) => -2.48 + i * 1.24), LC = ["#ffd45a", "#fff0d0", "#ffb52e", "#8fe3d4"];
export class RoomShell {
  root = new THREE.Group(); private lamp: THREE.MeshBasicMaterial[] = []; private warm = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); private wallM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })); private aura: THREE.MeshBasicMaterial; private sky: THREE.MeshBasicMaterial;
  constructor() {
    this.root.position.set(...ROOM); const b = new Bat(), M = this.wallM, G = iceMat(), C = landMat(), wl = new Bat();
    // THE WALL: one colour field (deep plum above and at the sides, warmer and lighter round the window and low down), the flat middle has the real window holes
    const cA = new THREE.Color("#3f1660"), cB = new THREE.Color("#7a2c80"), cC = new THREE.Color("#a63a78"), q = new THREE.Color(), cL = new THREE.Color("#ff9a48"), shade = (x: number, y: number) => { q.copy(cA).lerp(cB, sm(1.12 - Math.hypot((x - 0.2) / 6.2, (y - 1.9) / 5.6))); return q.lerp(cC, 0.55 * sm(1 - (y + 0.3) / 2.3)); };
    const sh = new THREE.Shape([[-XB, Y0], [XB, Y0], [XB, YB], [-XB, YB]].map(([x, y]) => new THREE.Vector2(x, y))); for (const [x, y, r] of WINS) { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); sh.holes.push(h); }
    const paint = (g: THREE.BufferGeometry) => { const p = g.getAttribute("position"), c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { shade(p.getX(i), p.getY(i)); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; };
    b.add(paint(new THREE.ShapeGeometry(sh, 56).applyMatrix4(TRS(0, 0, WALL_Z))), M); for (const [x, y, r] of WINS) b.add(new THREE.LatheGeometry([new THREE.Vector2(r, 0.36), new THREE.Vector2(r, 0)], 72), M, TRS(x, y, WALL_Z - 0.36, 0, Math.PI / 2), "#8a3468");
    const sheet = (x0: number, x1: number, y0: number, y1: number, nx: number, ny: number) => { const pos: number[] = [], nor: number[] = [], col: number[] = [], idx: number[] = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = x0 + ((x1 - x0) * i) / nx, y = y0 + ((y1 - y0) * j) / ny, o = wallAt(x, y); pos.push(o.p.x, o.p.y, o.p.z); nor.push(o.n.x, o.n.y, o.n.z); shade(x, y); col.push(q.r, q.g, q.b); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, d = a + nx + 1; idx.push(a, a + 1, d, a + 1, d + 1, d); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); b.add(g, M); };
    sheet(-11.5, -XB + 0.1, Y0, YB, 60, 4); sheet(XB - 0.1, 11.5, Y0, YB, 60, 4); sheet(-11.5, 11.5, YB - 0.1, YB + RR * 1.35, 120, 24);
    // the windows: a fat gold rim, a soft coral cushion ring round it, a thin inner lip
    for (const [x, y, r] of WINS) { b.add(ringZ(r + 0.13, 0.075, 0, 0, 0, 80, 16), M, TRS(x, y, WALL_Z - 0.005, 0, 0, 0, [1, 1, 0.8]), "#a03f92"); b.add(ringZ(r + 0.03, 0.082, 0, 0, 0, 80, 18), G, TRS(x, y, WALL_Z + 0.03), P.gold); b.add(ringZ(r - 0.045, 0.026, 0, 0, 0, 80, 10), G, TRS(x, y, WALL_Z - 0.03), P.goldLo); }
    b.add(ringZ(METER_R + 0.17, 0.08, 0, 0, 0, 80, 16), M, TRS(METER_P[0] - ROOM[0], METER_P[1], WALL_Z, 0, 0, 0, [1, 1, 0.8]), "#a03f92");
    // cushions, lamps, round machines
    pads.forEach(({ x, y, r, k }, i) => { const o = wallAt(x, y), put = (g: THREE.BufferGeometry, m: THREE.Material, c: string) => b.add(g, m, o.m, c), dn = sm((y - 2) / 6);
      if (k === "pad") { const h = hash2(i, 9), c = mixH(h > 0.86 ? "#b8487c" : h > 0.5 ? "#8a3a92" : h > 0.2 ? "#74307f" : "#642a7c", "#4a1c6a", 0.6 * dn); put(sph(r, 0, 0, 0, 1, 1, 0.22, 44), M, c); put(ringZ(r * 0.985, 0.022, 0, 0, 0.012, 56, 10), M, mixH(c, "#ffb0a0", 0.28)); }
      else if (k === "lamp") { put(ringZ(r + 0.02, 0.055, 0, 0, 0.02, 56, 14), G, P.gold); const g = sph(r, 0, 0, 0, 1, 1, 0.42, 40), a = g.getAttribute("position"), cl = new Float32Array(a.count * 3); for (let j = 0; j < a.count; j++) { q.set("#fff4d2").lerp(cL, sm(Math.hypot(a.getX(j) + 0.12 * r, a.getY(j) - 0.16 * r) / (1.15 * r))); cl.set([q.r, q.g, q.b], j * 3); } g.setAttribute("color", new THREE.BufferAttribute(cl, 3)); wl.add(g, this.warm, o.m); }
      else { put(cylZ(r, 0.1, 0, 0, 0.03, 48), M, P.coral); put(ringZ(r, 0.05, 0, 0, 0.08, 56, 14), G, P.gold); put(cylZ(r * 0.98, 0.02, 0, 0, 0.09, 48), M, P.cream);   // a small round machine: a disc with a calm coloured level in it
        const lv = new THREE.Shape(), a0 = Math.PI + 0.25 - 0.5 * hash2(i, 4), a1 = 2 * Math.PI - 0.25 + 0.5 * hash2(i, 5); lv.absarc(0, 0, r * 0.97, a0, a1, false); lv.closePath(); put(new THREE.ShapeGeometry(lv, 40).translate(0, 0, 0.106), M, ["#6fd6c8", "#ffc14d", "#8f8ce8"][i % 3]); } });
    // the low console: a padded coral front of soft round-cornered cushions under a fat gold lip, one neat row of lamps
    b.rbox(M, 6.7, 0.95, 0.62, 0.28, TRS(0, 0.2, WALL_Z + 0.44), mixH(P.coral, P.coralLo, 0.55), 6); for (let i = 0; i < 5; i++) b.rbox(C, 1.2, 0.6, 0.2, 0.1, TRS(-2.48 + i * 1.24, 0.24, WALL_Z + 0.71), i % 2 ? "#ff8468" : P.coral, 5);
    b.rbox(C, 6.9, 0.16, 0.8, 0.08, TRS(0, 0.73, WALL_Z + 0.44), P.gold, 5); for (const x of ROW) b.add(ringZ(0.145, 0.034, 0, 0, 0, 36, 12), G, TRS(x, 0.24, WALL_Z + 0.815), P.gold);
    // THE STAGE: round inlays (cream, peach, rose), a ring of small gold studs, a fat gold rim, a soft skirt; the moat round it
    b.add(lathe([[0.62, 0], [0.001, 0]], 72), C, undefined, "#ffe2bc"); b.add(lathe([[0.7, 0], [0.62, 0]], 72), C, undefined, "#f0a24e"); b.add(lathe([[1.12, 0], [0.7, 0]], 72), C, undefined, "#ffb79a"); b.add(lathe([[1.19, 0], [1.12, 0]], 72), C, undefined, "#e8607a"); b.add(lathe([[STAGE_R - 0.04, 0], [1.19, 0]], 72), C, undefined, "#ffe2bc");
    for (let i = 0; i < 26; i++) { const a = ((i + 0.5) / 26) * Math.PI * 2; b.add(sph(0.042, 0, 0, 0, 1, 0.22, 1, 16), G, TRS(Math.cos(a) * 1.285, 0.002, Math.sin(a) * 1.285), "#ff8a7a"); }
    b.add(ringY(STAGE_R, 0.075, 0, -0.03, 0, 80, 16), G, undefined, P.gold); b.add(ramp(lathe([[STAGE_R, -0.05], [STAGE_R, -0.5], [STAGE_R - 0.25, -1.2]], 72), TRS(0, 0, 0), P.plumLo, P.coralLo), M);
    b.add(new THREE.PlaneGeometry(24, 16).rotateX(-Math.PI / 2), M, TRS(0, -1.1, 0), P.plumLo); b.build(this.root, true); wl.build(this.root, false, NOINK);
    ROW.forEach((x, i) => { const m = new THREE.MeshBasicMaterial({ color: LC[i % 4], fog: false }), o = new THREE.Mesh(sph(0.13, 0, 0, 0, 1, 1, 0.4, 32), m); o.position.set(x, 0.24, WALL_Z + 0.83); o.layers.set(NOINK); this.root.add(o); this.lamp.push(m); });
    // warm light on the wall round every lamp (one soft card each, lying on the wall)
    this.aura = new THREE.MeshBasicMaterial({ map: ctex("cuAura", 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 10; i++) r.addColorStop(i / 10, `rgba(255,170,110,${(0.62 * Math.pow(1 - i / 10, 2)).toFixed(3)})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    for (const [x, y, r] of LAMP) { const o = new THREE.Mesh(new THREE.PlaneGeometry(r * 6.4, r * 6.4), this.aura); o.applyMatrix4(wallAt(x, y, 0.14 + (y > YB - 0.6 ? 0.3 : 0)).m); o.layers.set(NOINK); o.renderOrder = 3; o.frustumCulled = false; this.root.add(o); }
    // OUTSIDE: a pale sunny ice morning behind the giant chick
    this.sky = new THREE.MeshBasicMaterial({ fog: false, map: ctex("cuOut", 1024, 1024, (g) => { const r = g.createLinearGradient(0, 0, 0, 1024); r.addColorStop(0, "#8fc4fa"); r.addColorStop(0.45, "#c4e4ff"); r.addColorStop(0.72, "#ffe6e4"); r.addColorStop(1, "#ffd6c4"); g.fillStyle = r; g.fillRect(0, 0, 1024, 1024); const puff = (x: number, y: number, s: number) => { for (const [dy, c] of [[14, "#dfe4ff"], [0, "#ffffff"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); for (const [a, e, k] of [[-70, 12, 34], [-28, -8, 48], [26, -14, 54], [74, 8, 38]]) { g.moveTo(x + a * s + k * s, y + e * s + dy * s); g.arc(x + a * s, y + e * s + dy * s, k * s, 0, 7); } g.fill(); } }; puff(230, 330, 0.8); puff(620, 180, 0.9); puff(860, 420, 0.8); puff(420, 90, 0.7); puff(110, 120, 0.6); }) });
    const out = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), this.sky); out.position.set(0, 4.6, -8.6); out.layers.set(NOINK); out.frustumCulled = false; this.root.add(out);
  }
  update(f: number) {
    const hot = clamp01((pomLevel(f) - 0.3) / 0.8), cool = k1(f, [[562, 0], [582, 1]]), pr = pressAt(f);
    this.lamp.forEach((m, i) => m.color.set(LC[i % 4]).multiplyScalar(0.82 + 0.5 * Math.max(0, cycSin(f, 1 + (i % 3), hash2(i, 1))) * (0.35 + 0.65 * pr)));
    this.warm.color.setRGB(1.1 + 0.25 * hot, 1.06, 1.0 - 0.1 * hot + 0.25 * cool); this.aura.color.setRGB(1 + 0.5 * hot - 0.75 * cool, 1 - 0.25 * hot, 1 + 0.1 * hot + 0.35 * cool); this.wallM.emissive.setRGB(0.0, 0.36 * cool, 0.12 * cool); this.wallM.color.setRGB(1 - 0.62 * cool, 1 + 0.3 * cool, 1 + 0.2 * cool); this.sky.color.setRGB(1.0 - 0.1 * cool, 1, 1);
  }
}
