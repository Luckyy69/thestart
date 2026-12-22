// OWNER: agent a (sets). OUTSIDE the windows: painted space (nebula), the giant ringed planet that slides over the sun when the station turns (story spinAt), a small second moon, stars (night), broad toy islands with
// lit domes on the horizon, chubby shuttles. RULES: the sun never in front of the planet; the planet is always banded + cut by its ring; shuttles are wide + flat-bottomed, never near a head or in the watermark corner.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { puff, T, Batch } from "./props_kit";
import { spaceMat, spaceU, planetMat, PlanetU } from "./sets_fx";
import { Glows } from "./lightfx_kit";
import { QU_PAL as P, PLANET, PLANET_R, spinAt, nightAt, slowAt, hash2, cycSin } from "./story";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string, k = 1) => new THREE.Color(h).multiplyScalar(k);
const DAY = { uH: C("#ffb49a", 1.5), uM: C("#ff8fb4", 1.25), uT: C("#8f7cff", 1.2), uN: C("#ffb2a4", 1.45), uN2: C("#c88cff", 1.25), uSd: C("#58c8ff", 1.25) }, NIGHT = { uH: C("#ff58b0", 1.15), uM: C("#8a3ae6", 1.05), uT: C("#2c2aa8", 1.0), uN: C("#e04ad8", 1.0), uN2: C("#3a5af0", 1.1), uSd: C("#2a5cf0", 1.1) };
/** [from, to, x0, x1, y, z, scale, colour]: a shuttle crosses the window only in these shots (found with the head boxes: it stays clear of every face and of the watermark) */
export const SHIPS: [number, number, number, number, number, number, number, number][] = [[89, 123, -0.7, 2.2, 6.4, -48, 0.8, 1], [160, 202, -10.4, -13.2, 9.9, -48, 0.85, 0], [202, 233, 6.4, 5.2, 13.6, -48, 0.8, 2], [376, 430, 6.3, -0.9, 5, -48, 0.8, 1]];
export class Sky {
  root = new THREE.Group(); space = spaceU(); private pu: PlanetU = { uNi: { value: 0 }, uRo: { value: 0 }, uSun: { value: V(0, 0, 0) }, uHalo: { value: 0 } }; private pl = new THREE.Group(); private moon = new THREE.Group(); private isl = new THREE.Group(); private sun = new THREE.Group(); private stars: THREE.InstancedMesh; private sm: THREE.MeshBasicMaterial; private ships: THREE.Group[] = []; private halo: Glows; private rm: THREE.MeshBasicMaterial; private c = new THREE.Color();
  constructor() {
    this.root.add(this.pl, this.sun, this.moon, this.isl); const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 24), spaceMat(this.space)); dome.layers.set(NOINK); dome.frustumCulled = false; dome.renderOrder = -0.5; this.root.add(dome);
    // the planet: soft bands; its ring in two broad bands with a gap
    const ball = new THREE.Mesh(new THREE.SphereGeometry(PLANET_R, 96, 64), planetMat(this.pu, PLANET_R, ["#ffcf8a", "#ff8a5a", "#ffe8c8", "#ff6a80", "#d84a9a", "#ffc8a0", "#a848d0", "#ff86ac", "#7a3ad0", "#ffb07a", "#e0508c"])); this.pl.add(ball); this.rm = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false });
    const RC = ["#fff0e2", "#ffc0b0", "#fff4ea", "#ff9ac0", "#ffe2dc"]; for (const [a, z] of [[1.28, 1.58], [1.64, 1.86]]) { const g = new THREE.RingGeometry(PLANET_R * a, PLANET_R * z, 128, 8), p = g.getAttribute("position"), cl = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)) / PLANET_R, t = ((r - 1.28) / 0.58) * (RC.length - 1), k = Math.min(RC.length - 2, Math.floor(t)); this.c.set(RC[k]).lerp(C(RC[k + 1]), t - k).multiplyScalar(1.35); cl.set([this.c.r, this.c.g, this.c.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(cl, 3)); const m = new THREE.Mesh(g, this.rm); m.rotation.x = -1.32; m.frustumCulled = false; this.pl.add(m); }
    this.pl.rotation.z = 0.32;
    // a small second moon (turquoise, banded)
    this.moon.add(new THREE.Mesh(new THREE.SphereGeometry(3, 48, 32), planetMat(this.pu, 3, ["#8df0e0", "#4ac8d8", "#c8fff0", "#5a9af0", "#8ae0ff"], 1.6))); this.moon.rotation.z = -0.5;
    this.sun.add(new THREE.Mesh(new THREE.CircleGeometry(4.4, 64), new THREE.MeshBasicMaterial({ color: C("#fff0b8", 1.7), fog: false }))); this.sun.position.set(-7, 26, -95); this.sun.traverse((o) => o.layers.set(NOINK));
    this.halo = new Glows(this.root, [{ p: V(-7, 26, -96), s: 58 }, { p: V(-7, 26, -96), s: 24 }], 1, true);
    this.sm = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false, fog: false }); this.stars = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), this.sm, 190); const M = new THREE.Matrix4(); for (let i = 0; i < 190; i++) { const s = 0.16 + 0.5 * Math.pow(hash2(i, 3), 4); this.stars.setMatrixAt(i, M.makeScale(s, s, s).setPosition(-75 + 150 * hash2(i, 1), -4 + 62 * hash2(i, 2), -130)); this.stars.setColorAt(i, this.c.set(["#fff3c8", "#ffd0ee", "#c8e4ff"][i % 3])); } this.stars.layers.set(NOINK); this.stars.frustumCulled = false; this.root.add(this.stars);
    // toy islands: broad flat decks with low wide domes + rows of lit square windows
    const b = new Batch(0.42), isle = (x: number, y: number, z: number, w: number, c: string, c2: string, sd: number) => { b.add(T(puff(w, 2.6, 5, 5), x, y - 1.2, z), c, "paint"); b.add(T(puff(w * 1.05, 0.5, 5.4, 6), x, y, z), "#fff0d8", "paint"); for (let i = 0; i < 3; i++) { const dw = w * (0.2 + 0.1 * hash2(i, sd)), dx = x + (i - 1) * w * 0.31, dh = dw * (0.42 + 0.14 * hash2(sd, i)); b.add(T(puff(dw, dh * 1.6, 2.6, 2.6), dx, y + 0.2 + dh * 0.3, z), [c2, "#ffd23a", "#5ad8e8"][(i + sd) % 3], "gloss"); for (let k = -1; k < 2; k++) b.add(T(puff(dw * 0.16, dw * 0.13, 0.2, 5), dx + k * dw * 0.24, y + 0.2 + dh * 0.42, z + 1.32), "#fff2b8", "matte"); } };
    isle(-15, 0.6, -46, 13, "#c060d8", "#ff8fb0", 1); isle(15, -0.4, -50, 15, "#7a5ae8", "#ff9a6a", 2); isle(0, -1.6, -56, 17, "#e8609a", "#b98aff", 3); b.build(this.isl, false);
    P.shuttle.forEach((c, i) => { const s = new THREE.Group(), q = new Batch(0.4); q.add(T(puff(4.0, 2.0, 2.2, 4), 0, 0, 0), c, "gloss"); q.add(T(puff(4.3, 0.56, 2.4, 6), 0, -0.8, 0), "#fff4e2", "paint"); for (let k = -1; k < 2; k++) { q.add(T(puff(0.94, 0.86, 0.24, 4.5), k * 1.12, 0.24, 0.98), "#fff4e2", "paint"); q.add(T(puff(0.72, 0.64, 0.3, 4.5), k * 1.12, 0.24, 1.02), "#ffe08a", "matte"); } q.add(T(puff(2.2, 0.36, 1.5, 4), 0, 1.02, 0), "#fff4e2", "paint"); q.build(s, false); this.ships.push(s); this.root.add(s); void i; });
  }
  update(f0: number) {
    const f = f0 >= 834 ? f0 - 846 : f0, s = spinAt(f0), k = s <= 1 ? s : 2 - s, n = nightAt(f0), dim = 1 - 0.55 * slowAt(f0); this.pl.position.set(PLANET[0] + 13 - 18 * k, PLANET[1] + 2 * k, PLANET[2]);
    for (const q of ["uH", "uM", "uT", "uN", "uN2", "uSd"] as const) this.space[q].value.copy(DAY[q]).lerp(NIGHT[q], n); this.space.uA.value = 0.55 * k + 0.0003 * f; this.space.uK.value = dim; this.space.uE.value.set(0.17, 0.48);
    this.pu.uNi.value = n; this.pu.uRo.value = 0.6 * s + f * 0.0012; this.sun.position.x = -7 - 3 * k; this.pu.uSun.value.copy(this.sun.position); this.pu.uHalo.value = Math.max(0, 1 - Math.abs(k - 0.72) / 0.34) * 1 + 0.22 * n; this.rm.color.setScalar((1 - 0.12 * n) * dim);
    this.halo.pos(0, V(this.sun.position.x, 26, -96)); this.halo.pos(1, V(this.sun.position.x, 26, -96)); this.halo.col(0, this.c.set("#ffb070").lerp(C("#ff5ac0"), n), 0.42 * dim); this.halo.col(1, this.c.set("#ffe6a0"), 0.5 * (1 - 0.6 * n) * dim); this.halo.commit(true);
    this.moon.position.set(19 - 34 * k, 24 - 9.5 * k, -78); this.sm.opacity = n * (0.86 + 0.14 * cycSin(f0, 0.5)); this.stars.visible = n > 0.01; this.stars.position.x = 9 * (1 - k);
    this.ships.forEach((g) => (g.visible = false)); for (const [a, b, x0, x1, y, z, sc, i] of SHIPS) if (f >= a && f < b) { const u = (f - a) / (b - a), g = this.ships[i]; g.visible = true; g.position.set(x0 + (x1 - x0) * u, y + 0.3 * cycSin(f0, 0.5, i * 0.3), z); g.scale.setScalar(sc); g.rotation.z = 0.05 * cycSin(f0, 0.5, i * 0.3 + 0.2); }
  }
}
