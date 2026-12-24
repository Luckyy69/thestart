// OWNER: lead (sets). THE GRAND DINING CAR: emerald walls with broad gold frames, big square windows on the racing night, warm square lamps, the long table under one strong cloth; the towers of empty plates, the crumb, the crate marked 2, the new cloth that runs over the table as a wave, the tiny cheese.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat, glowMat } from "./ds_mat";
import { rbox } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { NOINK } from "../bridge/ink";
import { lined, LINE, longBar } from "./ds_line";
import { Glows } from "./ds_glow";
import { Pano } from "./ds_pano";
import { Cake, Plates, PCOL, dish, tinyTrolley, DishK } from "./ds_food";
import { Crate2 } from "./ds_crate";
import { DS_PAL as P, TABLE, WALLZ, WIN, PILES, PLATE, pilesOn, slideOf, trembleAt, plateAt, tiltAt, crumbAt, cakeAt, tunnelAt, lampAt, flipAt, cheeseAt, crate2At, hash2, hookSide, clockOf, ring, BEAT, pop, shotAt, win } from "./story";
/** a stretch of window wall: n windows centred on x = 0 (also used by the aisle picture) */
export const wallOf = (b: Bat, nb: Bat, glass: Bat, i0: number, i1: number, z: number) => {
  const C = cleanMat(), pw = WIN.p - WIN.w, top = 3.15, L = (i1 - i0 + 1) * WIN.p, cx = ((i0 + i1) / 2) * WIN.p;
  /* wall and pillars are outside the ink pass (their hidden edges shone through the frames as dashes): colour steps only */
  nb.add(ramp(rbox(L, WIN.y0 + 0.3, 0.16, 0.01), TRS(cx, (WIN.y0 - 0.3) / 2, z), "#0b6a58", "#15906c"), C); nb.add(ramp(rbox(L, top - WIN.y1, 0.16, 0.01), TRS(cx, (top + WIN.y1) / 2, z), "#17a078", "#0f7c60"), C);
  lined(nb, L, 0.055, 0.14, 0.02, cx, WIN.y0 - 0.12, z + 0.09, P.gold); lined(nb, L, 0.06, 0.16, 0.02, cx, 2.86, z + 0.09, P.gold); lined(nb, L, 0.034, 0.14, 0.012, cx, 2.745, z + 0.09, P.goldDk);
  for (let i = i0; i <= i1; i++) { const x = i * WIN.p, y = (WIN.y0 + WIN.y1) / 2, h = WIN.y1 - WIN.y0, t = 0.085;
    for (const s of [-1, 1]) { lined(nb, t, h + t * 2, 0.2, 0.025, x + s * (WIN.w / 2 + t / 2 - 0.01), y, z + 0.09, s < 0 ? P.gold : "#f0a830"); lined(nb, WIN.w + t * 2, t, 0.2, 0.025, x, y + s * (h / 2 + t / 2 - 0.01), z + 0.09, s > 0 ? P.gold : "#f0a830"); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) lined(nb, 0.15, 0.15, 0.14, 0.02, x + sx * (WIN.w / 2 + 0.02), y + sy * (h / 2 + 0.02), z + 0.15, P.gold);
    const px = x + WIN.p / 2; nb.add(ramp(rbox(pw - 0.12, top + 0.3, 0.2, 0.03, 3), TRS(px, (top - 0.3) / 2, z - 0.01), "#0d7058", "#1aae7c"), C); b.rbox(C, pw - 0.24, 0.5, 0.05, 0.02, TRS(px, 1.42, z + 0.1), P.goldDk, 3); b.rbox(C, pw - 0.31, 0.43, 0.05, 0.018, TRS(px, 1.42, z + 0.112), "#0f7a5e", 3);
    // the lamp: a plain gold plate, one warm square box
    b.rbox(C, 0.25, 0.36, 0.06, 0.03, TRS(px, 2.08, z + 0.11), P.gold, 4); glass.add(rbox(0.19, 0.28, 0.13, 0.03, 4), LAMP, TRS(px, 2.08, z + 0.18)); }
};
export const LAMP = new THREE.MeshBasicMaterial({ color: "#ffd890", fog: false });
const CLOTHS: [string, string, string][] = [[P.clothDk, P.cloth, "#ff6f9a"], [P.cloth2Dk, P.cloth2, "#7af0f0"]];
const NEWD: [DishK, number, number, number, string, string][] = [["layer", -1.02, 0.6, 0.2, "#ffffff", "#ffe0ee"], ["wedge", -0.46, 0.62, -0.12, "#ff7a2e", "#ffd8b0"], ["jelly", 0.48, 0.62, 0.1, "#ff4f9a", "#ffd0e0"], ["berry", 0.98, 0.6, -0.1, "#ffd23c", "#fff2b8"], ["layer", 1.6, 0.62, 0.1, "#ff4f8a", "#ffd0e0"], ["jelly", -1.6, 0.62, 0.1, "#ff7a2e", "#ffd8b0"]];
export class Car {
  root = new THREE.Group(); private pano: Pano; private cloth: THREE.Group[] = []; private marks: { o: THREE.Group; x: number; k: number }[] = []; private wave = new THREE.Group(); private plates: Plates; cake: Cake; private crumb: THREE.Group; private cheese = new THREE.Group(); private tunnel: THREE.Mesh; private lamps: Glows; private lampC = new THREE.Color("#ffb050"); private news: { g: THREE.Group; x: number; z: number; food: THREE.Group }[] = []; private c2: Crate2; private fill: Glows;
  constructor() {
    const R = this.root, C = cleanMat(), b = new Bat(), nb = new Bat(), gl = new Bat(); wallOf(b, nb, gl, -3, 3, WALLZ);
    // the ceiling: a calm deep vault with broad gold ribs; the floor
    b.add(ramp(rbox(14.7, 0.1, 5, 0.01), TRS(0, 3.2, 0.7), "#0f6a5c", "#0f6a5c"), C); for (let i = -4; i <= 3; i++) b.rbox(C, 0.16, 0.08, 5, 0.02, TRS((i + 0.5) * WIN.p, 3.13, 0.7), P.goldDk, 2); b.box(C, -7.5, -0.3, WALLZ, 7.5, -0.2, 3, "#7a1f4a"); const walls = b.build(R, true); walls.forEach((m) => (m.castShadow = true)); gl.build(R, false, NOINK); nb.build(R, true, NOINK);
    this.pano = new Pano(R, -14);
    const tm = new THREE.MeshBasicMaterial({ color: "#07061c", fog: false }); this.tunnel = new THREE.Mesh(new THREE.PlaneGeometry(40, 9), tm); this.tunnel.layers.set(NOINK); this.tunnel.frustumCulled = false; R.add(this.tunnel);
    // the table: two cloths (the old one, the new one), each scaled from its own end so that they meet under the wave
    const w = TABLE.x1 - TABLE.x0; CLOTHS.forEach(([dk, c, hi], k) => { const g = new THREE.Group(), q = new Bat(), qn = new Bat(), s = k ? -1 : 1, x = (s * w) / 2; /* the cloth itself is outside the ink pass too: its front edge gave a second, broken line under the strip; the line along its back edge is a real one */ qn.add(longBar(w, 0.04, 0.012, 0.003), LINE, TRS(x, TABLE.top - 0.0155, TABLE.z0 - 0.003)); qn.add(ramp(longBar(w, 0.055, TABLE.z1 - TABLE.z0, 0.024), TRS(x, TABLE.top - 0.0275, (TABLE.z0 + TABLE.z1) / 2), c, c), C); qn.add(ramp(longBar(w, 1.15, 0.05, 0.02), TRS(x, TABLE.top - 0.6, TABLE.z1 - 0.012), dk, c), C); lined(qn, w, 0.075, 0.06, 0.02, x, TABLE.top - 0.052, TABLE.z1 + 0.02, hi, 0.006); lined(qn, w, 0.06, 0.05, 0.02, x, TABLE.top - 0.36, TABLE.z1 + 0.03, P.gold, 0.006); for (let i = 0; i < 26; i++) { const o = new THREE.Group(), e = new Bat(), X0 = TABLE.x0 + (w / 26) * (i + 0.5); e.rbox(C, 0.17, 0.17, 0.05, 0.02, TRS(0, 0, 0, 0, 0, Math.PI / 4), P.gold, 3); e.build(o, true); o.position.set(X0, TABLE.top - 0.53, TABLE.z1 + 0.006); R.add(o); this.marks.push({ o, x: X0, k }); } qn.box(C, 0, TABLE.top - 1.1, TABLE.z0, s * w, TABLE.top - 0.05, TABLE.z0 + 0.03, dk); q.build(g, true); qn.build(g, false, NOINK); g.position.x = k ? TABLE.x1 : TABLE.x0; R.add(g); this.cloth.push(g); });
    { const q = new Bat(); q.add(ramp(rbox(1.0, 0.24, TABLE.z1 - TABLE.z0 + 0.14, 0.09, 8), TRS(0, TABLE.top + 0.0, (TABLE.z0 + TABLE.z1) / 2 + 0.03), P.cloth2, "#4ae4ec"), C); q.add(ramp(rbox(1.0, 1.2, 0.14, 0.05, 5), TRS(0, TABLE.top - 0.6, TABLE.z1 + 0.07), P.cloth2Dk, P.cloth2), C); q.rbox(C, 1.02, 0.06, 0.16, 0.02, TRS(0, TABLE.top - 0.3, TABLE.z1 + 0.08), P.gold, 3); q.rbox(C, 1.02, 0.05, 0.16, 0.02, TRS(0, TABLE.top - 0.16, TABLE.z1 + 0.08), "#7af0f0", 3); q.build(this.wave, true); R.add(this.wave); }
    this.plates = new Plates(R, 110); this.cake = new Cake(R); this.crumb = dish("crumb", 0.2); R.add(this.crumb); this.c2 = new Crate2(R);
    { const t = tinyTrolley(), c = dish("cheese", 0.7); c.position.y = 0.11; this.cheese.add(t, c); R.add(this.cheese); }
    for (const [k, x, z, ry, c, well] of NEWD) { const g = new THREE.Group(), q = new Bat(); q.rbox(C, 0.36, 0.036, 0.32, 0.016, TRS(0, 0.018, 0), c, 4); q.rbox(C, 0.27, 0.012, 0.23, 0.004, TRS(0, 0.037, 0), well, 2); q.build(g, true); const fd = dish(k); fd.position.y = 0.04; fd.scale.setScalar(0.86); g.add(fd); g.rotation.y = ry; g.position.set(x, TABLE.top, z); R.add(g); this.news.push({ g, x, z, food: fd }); }
    const lp: { p: THREE.Vector3; s: number }[] = []; for (let i = -3; i <= 3; i++) lp.push({ p: new THREE.Vector3((i + 0.5) * WIN.p, 2.08, WALLZ + 0.3), s: 1.5 }); this.lamps = new Glows(R, lp, 0.2, true); this.fill = new Glows(R, [{ p: new THREE.Vector3(0, 1.2, -1.2), s: 4 }], 0.2, true); void glowMat;
  }
  /** THE LOW SUN on the table: golden light with long clean shadows that run from him, the towers and the dessert straight to the lens */
  private sunPlane = (() => { const W = 3.6, D = TABLE.z1 - TABLE.z0, k = 340, cv = document.createElement("canvas"); cv.width = Math.round(W * k); cv.height = Math.round(D * k); const g = cv.getContext("2d")!, X = (x: number) => (x + 1.6) * k, Z = (z: number) => (z - TABLE.z0) * k; g.fillStyle = "#ffa83a"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = "#000"; const sh = (x: number, w: number, z: number) => { const e = 0.16 * (TABLE.z1 - z), q = 0.22 * (x - 0.2) * (TABLE.z1 - z); g.beginPath(); g.moveTo(X(x - w), Z(z)); g.lineTo(X(x + w), Z(z)); g.lineTo(X(x + w + e + q), Z(TABLE.z1)); g.lineTo(X(x - w - e + q), Z(TABLE.z1)); g.closePath(); g.fill(); g.strokeStyle = "#000"; g.lineWidth = 5; g.stroke(); /* (no hairline of light where two shadows meet) */ }; sh(0, 0.19, TABLE.z0);   /* (the dessert shines itself) */ for (const [x, z] of PILES) sh(x - 0.06, 0.14, z - 0.12);
    const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(0.2, TABLE.top + 0.003, (TABLE.z0 + TABLE.z1) / 2); m.layers.set(NOINK); return m; })();
  update(id: number, f: number, cam: THREE.PerspectiveCamera, pal: string[]) {
    const hk = hookSide(f), c = clockOf(f), sun = f >= 199 && f < 239, mor = f >= 625 && f < 803; this.pano.update(f, cam, pal, sun ? { x: 0.25, y: 1.75, r: 3.0, stars: 0 } : mor ? { x: -2.6, y: 1.9, r: 1.5, stars: 0 } : { x: -1.95, y: 2.75, r: 0.62, stars: 1 });
    const tx = tunnelAt(f); this.tunnel.visible = tx < 50; this.tunnel.position.set(tx < -50 ? 0 : tx + 20, 1.5, WALLZ - 0.5);
    // cloth
    const F = flipAt(f), x = !hk && (F.on ? true : F.done) ? (F.on ? F.x : TABLE.x0 + 1e-3) : TABLE.x1 - 1e-3, w = TABLE.x1 - TABLE.x0; this.cloth[0].scale.x = Math.max(1e-3, (x - TABLE.x0) / w); this.cloth[1].scale.x = Math.max(1e-3, (TABLE.x1 - x) / w); this.cloth[0].visible = x > TABLE.x0 + 0.01; this.cloth[1].visible = x < TABLE.x1 - 0.01; this.wave.visible = F.on; this.wave.position.x = x; for (const m of this.marks) m.o.visible = m.k ? m.x > x : m.x < x;
    // plates
    const q = this.plates; q.begin(); if (pilesOn(f)) { const sl = slideOf(f), tr = trembleAt(f), pl = plateAt(f), ti = tiltAt(f), lean = 0.04 * ti; PILES.forEach(([px, pz, n, set], i) => { const jolt = hk ? ring(c, BEAT.plate, i === 0 ? 0.014 : 0.008, 3, 1.1) : ring(f, BEAT.room, 0.03, 4, 1.1) * (f >= BEAT.room ? 1 : 0); for (let k = 0; k < n; k++) { const top = i === 0 && k === n - 1, h = (z: number) => hash2(i * 13 + k, z), [a, wl] = PCOL[(k + set) % 3]; q.put(px - sl - lean * k * 3 + 0.02 * (h(1) - 0.5) + tr * Math.sin(f * 2.1 + i * 2 + k * 0.4) * (0.3 + k * 0.12), TABLE.top + k * PLATE.step + Math.max(0, jolt) * (k + 1) * 0.35 + (top ? pl.y : 0) + tr * 0.5 * Math.abs(Math.sin(f * 1.9 + i)), pz, a, wl, (top ? pl.rot : 0) + tr * 0.8 * Math.sin(f * 2.3 + i), 0.16 * (h(2) - 0.5)); } }); } q.end();
    const cr = crumbAt(f); this.crumb.visible = cr.on; this.crumb.position.set(...cr.p); this.crumb.rotation.y = 0.35 + cr.rot; this.crumb.rotation.z = 0.3 * cr.rot;
    this.cake.update(cakeAt(f), [0, 0, 0], f < 199 ? 1 : 0.8); this.c2.update(crate2At(f));
    const ch = cheeseAt(f); this.cheese.visible = ch.on; this.cheese.position.set(...ch.p); this.cheese.scale.set(1.25 * (1 - 0.7 * ch.sq), 1.25 * (1 + ch.sq), 1.25);
    this.news.forEach((n) => { const at0 = BEAT.flip - 2 + ((1.9 - n.x) / 4.0) * (BEAT.flipEnd - BEAT.flip + 2) + 1, k = f >= 713 && f < 803 ? pop(f, at0, 6) : f >= 803 && f < 836 ? 1 : 0; n.g.visible = k > 0.02 && !hk; n.g.scale.setScalar(Math.max(0.01, k)); n.food.visible = f < 803; }); if (f >= 803) this.news[1].g.position.x = -0.44;
    const sp = this.sunPlane; if (!sp.parent) this.root.add(sp); sp.visible = sun && f >= BEAT.burst; (sp.material as THREE.MeshBasicMaterial).opacity = 0.9 * Math.min(1, (f - BEAT.burst + 1) / 3); const la = lampAt(f), night = !sun && !mor; LAMP.color.set("#ffd890").multiplyScalar(0.55 + 0.6 * la); for (let i = 0; i < this.lamps.n; i++) this.lamps.col(i, this.lampC, (night ? 0.42 : 0.16) * la); this.lamps.commit(true);
    this.fill.col(0, new THREE.Color("#ff9a3a"), sun && f > 207 ? 0.2 : 0); this.fill.commit(sun); void shotAt; void win; void id;
  }
}
