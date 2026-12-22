// OWNER: agent a (sets). THE DREAM SPACE (at dreamO(id): behind BEAN in shot 1, behind PAL in shots 4 + 5): a deep violet -> teal night (the sky = the "dream"
// look) in FIVE depths so nothing is flat: a glossy floor of round ripple rings with a soft moon path; big round moon-lit orb clouds; two ranks of
// DISTANT STACKS (straight runs only, dim violet / teal, no faces); far cloud banks; a HUGE round moon with halo rings; round stars in three sizes. It
// RISES / swells in with dreamAt (never pops). The bright crates + the far rain are props'.
import * as THREE from "three";
import { BX_PAL, dreamO, dreamAt, hash2, cycSin, smooth } from "./story";
import { Bat, TRS } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import { rbox, sph } from "./props_kit";
import { CloudCards, mixH, mul, ramp } from "./sets_bxkit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
const P = BX_PAL;
/** the moon (local to dreamO): shot 1 it hangs low on the screen-right beside BEAN, clear of the hook text */
export const moonAt = (id: number): [number, number, number, number] => (id === 1 ? [0.95, 2.35, -17, 4.9] : [3.1, 5.6, -17, 8.6]);
export class DreamShell {
  root = new THREE.Group(); private moon: THREE.Mesh; private stars = new THREE.Group(); private floor: THREE.Mesh; private orbs = new THREE.Group(); private st: THREE.Group[] = []; private sx: number[] = []; private cl: CloudCards; private path: THREE.Mesh;
  constructor() {
    const fl = ctex("bxDreamFloor2", 2048, 2048, (g) => {
      const C = 1024, gr = g.createRadialGradient(C, C, 40, C, C, C); gr.addColorStop(0, "#7a52e0"); gr.addColorStop(0.22, "#5638c4"); gr.addColorStop(0.5, "#2f56b8"); gr.addColorStop(0.8, "#1f7fa0"); gr.addColorStop(1, "#2a2f98"); g.fillStyle = gr; g.fillRect(0, 0, 2048, 2048);
      for (let i = 0, r = 90; r < 1010; i++, r += 96 + i * 9) { for (const [w, a] of [[74, 0.1], [50, 0.1], [26, 0.1]]) { g.strokeStyle = i % 2 ? `rgba(120,240,235,${a})` : `rgba(226,160,255,${a * 1.2})`; g.lineWidth = w; g.beginPath(); g.arc(C, C, r, 0, 7); g.stroke(); } }
      for (let i = 0; i < 120; i++) { const a = hash2(i, 1) * 6.283, d = 70 + 900 * hash2(i, 2), r = 5 + 15 * hash2(i, 3); g.fillStyle = i % 3 ? "rgba(255,200,255,0.2)" : "rgba(140,255,240,0.24)"; g.beginPath(); g.arc(C + Math.cos(a) * d, C + Math.sin(a) * d, r, 0, 7); g.fill(); }
    });
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(17, 96), hp("bxDreamFloor2", { color: "#ffffff", map: fl, shininess: 60, specular: "#5a5080" })); this.floor.rotation.x = -Math.PI / 2; this.floor.receiveShadow = true; this.root.add(this.floor);
    // the moon's soft path on the floor (round discs, additive)
    this.path = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ctex("bxMoonPath", 256, 1024, (g) => { g.fillStyle = "#000000"; g.fillRect(0, 0, 256, 1024); for (let i = 0; i < 13; i++) { const y = 70 + i * 74, w = 60 + 58 * Math.sin((i / 12) * Math.PI) * (0.7 + 0.4 * hash2(i, 8)), gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, "rgba(255,226,180,0.34)"); gr.addColorStop(0.6, "rgba(230,170,240,0.18)"); gr.addColorStop(1, "rgba(120,80,220,0)"); g.save(); g.translate(128 + (hash2(i, 2) - 0.5) * 26, y); g.scale(w, 56); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    this.path.rotation.x = -Math.PI / 2; this.path.layers.set(NOINK); this.path.renderOrder = 2; this.root.add(this.path);
    const mt = ctex("bxMoon2", 1024, 1024, (g) => {
      const C = 512, gr = g.createRadialGradient(C, C, 240, C, C, 512); gr.addColorStop(0, "rgba(255,226,170,0.8)"); gr.addColorStop(0.22, "rgba(214,150,255,0.42)"); gr.addColorStop(1, "rgba(120,90,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
      g.strokeStyle = "rgba(255,214,240,0.22)"; g.lineWidth = 10; for (const r of [362, 424]) { g.beginPath(); g.arc(C, C, r, 0, 7); g.stroke(); }
      const b = g.createRadialGradient(420, 410, 30, C, C, 300); b.addColorStop(0, "#fffbe6"); b.addColorStop(0.62, P.moon); b.addColorStop(1, "#ffc890"); g.fillStyle = b; g.beginPath(); g.arc(C, C, 300, 0, 7); g.fill();
      for (const [x, y, r] of [[400, 420, 56], [600, 600, 78], [622, 390, 34], [420, 642, 30], [520, 500, 20], [690, 500, 24]]) { g.fillStyle = "rgba(240,160,110,0.42)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = "rgba(255,236,190,0.75)"; g.beginPath(); g.arc(x + r * 0.13, y + r * 0.16, r * 0.82, 0, 7); g.fill(); }
    });
    this.moon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: mt, transparent: true, depthWrite: false, fog: false })); this.moon.layers.set(NOINK); this.root.add(this.moon, this.stars, this.orbs);
    const sm = ["#fff3c8", "#bff4ff", "#ffc8ec"].map((c) => new THREE.MeshBasicMaterial({ color: c, fog: false }));
    for (let i = 0; i < 110; i++) { const big = i % 9 === 0, s = new THREE.Mesh(new THREE.CircleGeometry(big ? 0.13 : 0.035 + 0.05 * hash2(i, 4), 20), sm[i % 3]); s.layers.set(NOINK); s.position.set((hash2(i, 1) - 0.5) * 30, 1.5 + 15 * hash2(i, 2), -19.5); this.stars.add(s); }
    this.cl = new CloudCards(this.root, "bxD", [[-13, 12, 13], [9, 8.5, 13], [-3, 22, 9], [16, 24, 9], [-19, 25, 10], [22, 13, 12], [2, 33, 8]], 19, 1.2, "#8f6cf0", "#6a48d8", "#3f2fae");
    // big round orb clouds at the horizon
    const om = hm("bxOrb2", { color: "#ffffff", vertexColors: true });
    for (let i = 0; i < 13; i++) { const s = new THREE.Mesh(ramp(new THREE.SphereGeometry(1, 36, 22), TRS(0, 0, 0), i % 2 ? "#1c5f9a" : "#3a2aa8", i % 2 ? "#54d0cc" : "#a07cff", 1.7), om), a = i / 12 - 0.5; s.position.set(a * 23, -0.5, -13.5 - 2 * hash2(i, 6)); s.scale.setScalar(1.3 + 1.1 * hash2(i, 5)); this.orbs.add(s); }
    // the distant stacks: straight runs (1-3) of dim soft crates in towers beside the lane, never a lone odd shape
    const tone = ["#5a3fd0", "#2a7fb8", "#7a45c8", "#2f9aa4", "#4a4fd8"];
    const tower = (x: number, z: number, u: number, rows: number[], seed: number) => { const g = new THREE.Group(), b = new Bat(); let y = 0; rows.forEach((n, j) => { const c = tone[Math.floor(hash2(j, seed) * 5) % 5], w = n * u, ox = (hash2(j, seed + 2) - 0.5) * 0.08 * u; b.add(ramp(rbox(w * 0.975, u * 0.96, u * 0.9, u * 0.17, 4), TRS(ox, y + u / 2, 0), mixH(mul(c, 0.7), "#4038b0", 0.45), mixH(c, "#5a50d0", 0.4)), om); for (let i = 0; i < n; i++) b.add(ramp(rbox(u * 0.72, u * 0.7, u * 0.08, u * 0.035, 3), TRS(ox + (i - (n - 1) / 2) * u, y + u * 0.52, u * 0.44), mixH(c, "#5a50d0", 0.4), mixH(c, "#b8a8ff", 0.3)), om); y += u; }); b.build(g, false, NOINK); g.position.set(x, 0, z); this.root.add(g); this.st.push(g); this.sx.push(x); };
    tower(-4.6, -6.4, 0.8, [3, 2, 2, 1], 1); tower(4.9, -6.8, 0.82, [3, 3, 1], 2); tower(-1.9, -9.6, 0.9, [2, 2], 3); tower(2.2, -10.2, 0.9, [3, 1], 4); tower(-7.4, -10.4, 1, [3, 3, 2, 2, 1], 5); tower(7.8, -10.6, 1, [3, 2, 2, 2], 6);
  }
  update(id: number, t: number) {
    const k = dreamAt(t); this.root.visible = k > 0.01; if (!this.root.visible) return;
    this.root.position.set(...dreamO(id)); const [mx, my, mz, ms] = moonAt(id), f = t * 30;
    this.moon.position.set(mx, my - 5 * (1 - k), mz); this.moon.visible = id !== 1 || k > 0.82; this.moon.scale.setScalar((id === 1 ? smooth((k - 0.82) / 0.18) : 1) * ms * (512 / 300) * 0.62 * (1 + 0.012 * cycSin(f, 0.5)));
    this.path.position.set(mx * 0.62, 0.004 - 2.5 * (1 - k), -7.4); this.path.scale.set(4.6, 11, 1); this.path.rotation.z = -Math.atan2(mx * 0.5, 11) * 0.9; (this.path.material as THREE.MeshBasicMaterial).opacity = k;
    this.floor.position.y = -0.012 - 2.5 * (1 - k); this.orbs.position.y = -5 * (1 - k); this.orbs.children.forEach((o, i) => { o.position.y = -0.5 + 0.15 * cycSin(f, 0.5, i * 0.21); });
    // (shot 1: no tower right behind BEAN's head: only the outer four stand)
    this.st.forEach((s, i) => { s.visible = id !== 1 || i < 2 || i > 3; s.position.x = this.sx[i] * (id === 1 && i < 2 ? 0.92 : 1); const u = Math.max(0, Math.min(1, k * 1.5 - 0.09 * i)), e = 1 - Math.pow(1 - u, 3); s.position.y = -4.6 * (1 - e); s.scale.y = 1 + 0.018 * cycSin(f, 1, i * 0.17); });
    this.cl.update(0, new THREE.Color(1, 1, 1), 0.9 * k); this.cl.g.position.x = 0.25 * cycSin(f, 0.5, 0.2);
    this.stars.children.forEach((s, i) => { s.visible = !(s.position.x < 0.5 && (id === 1 ? s.position.y > 6.2 && s.position.y < 9.5 : s.position.y > 9.5)); });   // (no star dots in the watermark)
    this.stars.children.forEach((s, i) => s.scale.setScalar(Math.max(0.01, k * (1 + 0.35 * cycSin(f, 1, hash2(i, 9))))));
  }
}
void sph;
