// OWNER: agent a (sets). THE SUN DISC (story sunDeg; 189-230 = sets_stagecraft SUNSET: big, low, it sinks between two tent roofs), soft round stars after dusk, painted cloud banks lit from below,
// THE FAR SHORE (a low hazy headland with tiny lights). NOINK, behind everything.
import * as THREE from "three";
import { BEAT, sunDeg, hash2, shotAt, cycSin, k1, smooth } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_phkit";
import { SUNSET, inCorner } from "./sets_stagecraft";
void inCorner;
export const SUN_D = 230;
const sunA = (f: number): [number, number, number] => (f >= SUNSET.a && f < SUNSET.b ? [SUNSET.az, k1(f, [[189, SUNSET.el0], [193, SUNSET.el0 - 0.4], [SUNSET.gone, SUNSET.el1]]), SUNSET.r] : sunDeg(f));
/** 1 = the sun is up, 0 = gone */
export const sunUp = (f: number) => (f >= BEAT.loopCut ? 1 : f < 204 ? 1 : f < SUNSET.b ? 1 - smooth((f - 204) / (SUNSET.gone - 204)) : 0);
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunA(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
/** 0 = golden hour, 1 = night-side (stars, violet clouds) */
export const nightK = (f: number) => (f < 189 || f >= BEAT.loopCut ? 0 : f < 270 ? k1(f, [[BEAT.sunset, 0], [BEAT.bulbs1, 1]]) : 1);
const card = (map: THREE.Texture, parent: THREE.Object3D) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return { m, mat }; };
const STARS: [number, number, number][] = Array.from({ length: 90 }, (_, i) => [-60 + 120 * hash2(i, 1), 16 + 34 * Math.pow(hash2(i, 2), 0.8), i % 7 === 0 ? 0.36 + 0.14 * hash2(i, 3) : 0.1 + 0.14 * hash2(i, 3)]);
/** [az, el, width]: low banks near the horizon, middle ones, two high ones */
const BANKS: [number, number, number][] = [[-46, 9, 30], [-15, 8, 30], [14, 8.5, 32], [44, 9, 30], [-33, 24, 24], [3, 20, 26], [29, 22, 26], [55, 20, 26], [-13, 33, 22], [16, 32, 21], [40, 34, 22], [-45, 36, 22]];
const shore = () => ctex("phShore", 2048, 256, (g) => { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(0, 256); for (let i = 0; i <= 200; i++) { const u = i / 200, h = 46 + 58 * Math.pow(Math.sin(u * 9.4 + 0.6), 2) + 34 * Math.sin(u * 5.1) * Math.sin(u * 2.4); g.lineTo(u * 2048, 236 - h * Math.min(1, Math.sin(u * Math.PI) * 3)); } g.lineTo(2048, 256); g.fill(); });
export class Sky {
  g = new THREE.Group(); private sun; private far; private stars: ReturnType<typeof card>[] = []; private day: CloudCards; private eve: CloudCards; private c = new THREE.Color("#ffffff"); private v = new THREE.Vector3();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g);
    this.sun = card(ctex("phSun2", 512, 512, (g) => { const r = g.createRadialGradient(236, 226, 0, 256, 256, 254); r.addColorStop(0, "#fffbe4"); r.addColorStop(0.5, "#ffee9e"); r.addColorStop(0.8, "#ffca54"); r.addColorStop(0.93, "#ff9a44"); r.addColorStop(0.985, "#ff7a48"); r.addColorStop(1, "rgba(255,122,74,0)"); g.fillStyle = r; g.fillRect(0, 0, 512, 512); }), this.g); this.sun.mat.color.setRGB(1.35, 1.16, 0.95);
    this.far = card(shore(), this.g); this.far.m.geometry = new THREE.PlaneGeometry(340, 26); this.far.mat.color.set("#c86aa0");
    const st = ctex("phStar", 64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, "#ffffff"); r.addColorStop(0.45, "#fff3c8"); r.addColorStop(0.62, "rgba(255,230,190,0.35)"); r.addColorStop(1, "rgba(255,230,190,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); for (let i = 0; i < STARS.length; i++) this.stars.push(card(st, this.g));
    this.day = new CloudCards(this.g, "phDayB", BANKS, 200, "#fff0c0", "#ffc49a", "#f08aa0"); this.eve = new CloudCards(this.g, "phEveB", BANKS, 200, "#ff8f8a", "#b84aae", "#6a38b0");
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const S = sunNow(f, cam.position), n = nightK(f), id = shotAt(f).id; this.g.visible = id !== 5; this.sun.m.visible = f < SUNSET.gone + 2 || f >= BEAT.loopCut; this.sun.m.position.copy(S.p); this.sun.m.quaternion.copy(cam.quaternion); this.sun.m.scale.setScalar(S.r); this.sun.mat.color.setRGB(1.35, 1.16 - 0.34 * (1 - sunUp(f)), 0.95 - 0.35 * (1 - sunUp(f)));
    this.far.m.position.set(cam.position.x, 9, cam.position.z - 215); this.far.mat.color.set("#e88a9c").lerp(this.c.set("#6a3aa4"), n); this.c.set("#ffffff");
    this.day.g.position.copy(cam.position); this.eve.g.position.copy(cam.position); this.day.update(this.c, 1 - n * n); this.eve.update(this.c, Math.min(1, n * 1.6) * (id === 6 ? 0.8 : 0.92));
    this.stars.forEach((s, i) => { s.m.visible = n > 0.3; if (n <= 0.3) return; const q = STARS[i], a = (q[0] * Math.PI) / 180, e = (q[1] * Math.PI) / 180, D = SUN_D; s.m.position.set(cam.position.x + Math.sin(a) * Math.cos(e) * D, cam.position.y + Math.sin(e) * D, cam.position.z - Math.cos(a) * Math.cos(e) * D); s.m.quaternion.copy(cam.quaternion); s.m.scale.setScalar(D * Math.tan((q[2] * (1 + 0.2 * cycSin(f, 0.5, hash2(i, 7))) * Math.PI) / 180)); const v = this.v.copy(s.m.position).project(cam), wx = v.x * 0.5 + 0.5, wy = 0.5 - v.y * 0.5; s.mat.opacity = n * Math.max(smooth((wx - 0.45) / 0.08), smooth((wy - 0.13) / 0.05)); });
  }
}
