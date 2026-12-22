// OWNER: agent a (sets). THE FAR VALLEY (NOINK, self-lit, hazy with distance): the sun disc, cloud cards, three rows of broad FACETED mountains, the turquoise lake, the cloud sea, THE FOG bank. Everything here
// is world-fixed (it never slides with the lens), only the sun disc is placed by angles from the lens.
import * as THREE from "three";
import { CE_PAL as P, sunDeg, shotAt, hash2, fogAt, smooth, cycSin } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_cekit";
export const SUN_D = 900;
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunDeg(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
const LAKE_Y = -34;
type Hill = [number, number, number, number, number];   // x, z, half width, height, seed
/** one mountain: a broad low faceted dome-ridge (never a tall rounded peak); every facet one flat colour: lit warm side (right, toward the sun) / cool shade side, snow on the high facets, haze at the foot */
const mountain = ([X, Z, W, H, sd]: Hill, base: string, lit: string, haze: string, hz: number, pos: number[], col: number[]) => {
  const N = 15, R = 7, V: THREE.Vector3[][] = []; const B = new THREE.Color(base), L = new THREE.Color(lit), S = new THREE.Color(P.snow), Hc = new THREE.Color(haze), c = new THREE.Color(), key = new THREE.Vector3(0.55, 0.62, 0.56).normalize();
  for (let j = 0; j <= R; j++) { V.push([]); for (let i = 0; i <= N; i++) { const u = (i / N) * 2 - 1, v = j / R, jx = (hash2(i + sd, j) - 0.5) * 0.9, crest = Math.pow(Math.max(0, 1 - Math.abs(u) ** 1.7), 0.8) * (0.78 + 0.3 * hash2(i * 1.7, sd) + 0.12 * Math.sin(i * 1.9 + sd)); V[j].push(new THREE.Vector3(X + (u + (j < R ? jx / N : 0)) * W, LAKE_Y - 2 + H * crest * Math.pow(v, 0.85) * (1 + (j > 0 && j < R ? 0.16 * (hash2(i, j + sd * 3) - 0.5) : 0)), Z - W * 0.34 * Math.sqrt(v) + (hash2(i + 9, j + sd) - 0.5) * W * 0.12)); } }
  const n = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), tri = (p: THREE.Vector3, q: THREE.Vector3, r: THREE.Vector3) => {
    n.crossVectors(a.subVectors(q, p), b.subVectors(r, p)).normalize(); const d = Math.max(0, n.dot(key)), h = ((p.y + q.y + r.y) / 3 - LAKE_Y) / H; c.copy(B).multiplyScalar(0.62 + 0.5 * d); c.lerp(L, 0.75 * smooth((d - 0.45) / 0.35)); if (h > 0.62) c.lerp(d > 0.5 ? S : new THREE.Color("#b9b6ee"), 0.85); c.lerp(Hc, Math.min(0.9, hz * (1.25 - 0.75 * Math.min(1, h * 1.3)))); for (const w of [p, q, r]) { pos.push(w.x, w.y, w.z); col.push(c.r, c.g, c.b); } };
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const p = V[j][i], q = V[j][i + 1], r = V[j + 1][i], s = V[j + 1][i + 1]; if ((i + j) % 2) { tri(p, q, r); tri(q, s, r); } else { tri(p, q, s); tri(p, s, r); } }
};
const far = (hills: Hill[], base: string, lit: string, haze: string, hz: number, parent: THREE.Object3D) => { const pos: number[] = [], col: number[] = []; hills.forEach((h) => mountain(h, base, lit, haze, hz, pos, col)); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }), m = new THREE.Mesh(g, mat); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return mat; };
const mistTex = () => ctex("ceMist", 512, 256, (g) => { for (let i = 0; i < 26; i++) { const x = 70 + 372 * hash2(i, 1), y = 100 + 80 * hash2(i, 2), r = 40 + 34 * hash2(i, 3), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,0.5)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 256); } });
export class Sky {
  g = new THREE.Group(); private sun: THREE.Mesh; private sunM: THREE.MeshBasicMaterial; private rows: THREE.MeshBasicMaterial[] = []; private lake: THREE.MeshBasicMaterial; private clouds: CloudCards; private sea: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial; x: number; y: number; k: number; fog: number }[] = []; private c = new THREE.Color(); private d = new THREE.Color();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g);
    this.sunM = new THREE.MeshBasicMaterial({ map: ctex("ceSun", 256, 256, (g) => { const r = g.createRadialGradient(118, 116, 0, 128, 128, 127); r.addColorStop(0, "#ffffee"); r.addColorStop(0.5, P.sunCore); r.addColorStop(0.84, "#ffdc6a"); r.addColorStop(0.955, "#ffb446"); r.addColorStop(0.985, P.sunRim); r.addColorStop(1, "rgba(255,154,58,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, fog: false }); this.sunM.color.setRGB(1.5, 1.35, 1.1);
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunM); this.sun.layers.set(NOINK); this.sun.frustumCulled = false; this.sun.renderOrder = -0.6; this.g.add(this.sun);
    this.clouds = new CloudCards(this.g, "ceDay", [[-26, 21, 20], [4, 27, 14], [31, 24, 17], [52, 18, 20], [-52, 19, 22], [-9, 33, 16]], 860, 0, "#fff8ee", "#ffdcca", "#f2b0b8");
    this.rows = [far([[-330, -760, 320, 360, 3], [40, -820, 350, 300, 11], [420, -760, 320, 380, 7]], "#8b86dc", "#ffc9a4", "#ffc9b4", 0.42, this.g), far([[-270, -520, 220, 220, 5], [260, -500, 220, 190, 13], [-560, -520, 230, 250, 17], [560, -520, 240, 250, 23]], P.mtB, P.mtLit, "#d8b8e0", 0.26, this.g), far([[-190, -330, 150, 96, 2], [205, -300, 135, 84, 9], [-420, -330, 190, 120, 29], [430, -300, 180, 116, 31]], P.mtC, "#c8d86a", "#9fc8dc", 0.12, this.g)];
    this.lake = new THREE.MeshBasicMaterial({ map: ctex("ceLake", 1024, 1024, (g) => { const r = g.createLinearGradient(0, 0, 0, 1024); r.addColorStop(0, "#f2dcc0"); r.addColorStop(0.14, "#9aeee0"); r.addColorStop(0.42, P.lake); r.addColorStop(1, P.lakeLo); g.fillStyle = r; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 190; i++) { const y = 1024 * Math.pow(hash2(i, 1), 1.2), x = 1024 * hash2(i, 2), w = (10 + 44 * hash2(i, 3)) * (0.5 + y / 900); g.fillStyle = hash2(i, 4) > 0.45 ? "rgba(255,250,226,0.42)" : "rgba(8,96,140,0.3)"; g.beginPath(); g.ellipse(x, y, w, w * 0.13, 0, 0, 7); g.fill(); } }), fog: false }); const lk = new THREE.Mesh(new THREE.PlaneGeometry(1500, 760), this.lake); lk.rotation.x = -Math.PI / 2; lk.position.set(0, LAKE_Y, -420); lk.layers.set(NOINK); lk.frustumCulled = false; this.g.add(lk);
    // the cloud sea along the shores + THE FOG bank (fog > 0: it only comes with the turn)
    for (const [x, y, z, w, fg] of [[-120, -27, -270, 170, 0], [130, -26, -250, 150, 0], [20, -22, -560, 330, 0], [-260, -10, -480, 260, 0], [250, -8, -470, 260, 0], [-34, -6, -70, 120, 1], [30, 0, -90, 130, 1], [4, 14, -150, 230, 1], [-90, 30, -260, 320, 1], [100, 34, -280, 320, 1], [0, 74, -420, 560, 1]]) { const mat = new THREE.MeshBasicMaterial({ map: mistTex(), transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.5), mat); m.position.set(x, y, z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; this.g.add(m); this.sea.push({ m, mat, x, y, k: hash2(x, z), fog: fg }); }
  }
  /** tint = the look's multiply colour of the far world; haze = the fog colour it dissolves into */
  update(f: number, cam: THREE.PerspectiveCamera, tint: THREE.Color, haze: THREE.Color) {
    const on = shotAt(f).place === "valley", S = sunNow(f, cam.position), F = fogAt(f); this.g.visible = on; if (!on) return;
    this.sun.position.copy(S.p); this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(S.r); this.sunM.opacity = 1 - 0.92 * smooth(F * 1.25); this.sun.visible = F < 0.95;
    this.rows.forEach((m) => m.color.copy(tint)); this.lake.color.copy(tint); this.clouds.update(f, this.c.copy(tint), 1 - 0.5 * F);
    for (const q of this.sea) { q.m.position.x = q.x + 5 * cycSin(f, 0.0625, q.k) + (q.fog ? (1 - F) * (q.k > 0.5 ? 130 : -130) : 0); q.mat.color.copy(this.d.set("#fff6f0").lerp(haze, 0.35 + 0.4 * F)); q.mat.opacity = q.fog ? 0.95 * smooth(F * 1.2) : 0.85; q.m.visible = q.mat.opacity > 0.01; }
  }
}
