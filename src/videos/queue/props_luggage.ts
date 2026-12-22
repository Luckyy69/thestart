// OWNER: agent b (props). LUGGAGE: flat SQUARE suitcases (no handles, nobody holds them): (1) stacks in the gaps between the planters, (2) a few cases that RIDE the carpets between the riders (they move with laneAt: a
// running line is seen at once), (3) THE TURTLE'S own broad flat case: it glides on a small soft glow, no wheels.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Batch, canvasTex, extrude, puff, rbox, T } from "./props_kit";
import { QU_PAL as P, T_CASE, LANE_X, FAR_Z, Lane, poseAt, laneAt, hookSide, clockOf, cycSin, FPS } from "./story";
const COL = [["#ff7a4a", "#c94a3a", "#ffe6b0"], ["#5ad8e8", "#2a86c0", "#fff6e0"], ["#ffc928", "#e07a1e", "#7a4ad8"], ["#b98aff", "#7040d0", "#ffd23a"], ["#ff8ab8", "#d04a90", "#fff0d8"], ["#6ad88a", "#2a9a78", "#fff3b0"]];
const star = (R: number) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i & 1 ? R * 0.52 : R; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } return extrude(s, 0.022, 0.004, 1); };
type Pat = "straps" | "band" | "stars" | "check" | "plain";
/** one case, its foot centre at (x, y, z), turned ry */
const suit = (b: Batch, w: number, h: number, d: number, x: number, y: number, z: number, c: string[], pat: Pat, ry = 0) => {
  const M = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y + h / 2, z), add = (g: THREE.BufferGeometry, col: string, k: "gloss" | "paint" = "paint") => b.add(g.applyMatrix4(M), col, k), F = d / 2;
  add(puff(w, h, d, 9, 12), c[0], "gloss"); add(puff(w + 0.016, Math.max(0.035, h * 0.1), d + 0.016, 9, 12), c[1], "gloss");
  for (const s of [-1, 1]) for (const t of [-1, 1]) add(T(puff(w * 0.17, h * 0.26, d + 0.02, 6, 8), s * w * 0.42, t * h * 0.375, 0), c[1], "gloss");
  if (pat === "straps") for (const s of [-1, 1]) add(T(rbox(w * 0.1, h + 0.02, d + 0.024, 0.012), s * w * 0.22, 0, 0), c[2]);
  if (pat === "band") add(T(rbox(w * 0.3, h + 0.012, d + 0.014, 0.012), 0, 0, 0), c[2]);
  if (pat === "check") for (let i = -1; i <= 1; i++) for (const j of [-1, 1]) if ((i + (j > 0 ? 1 : 0)) & 1) add(T(rbox(w * 0.19, h * 0.32, d + 0.014, 0.012), i * w * 0.2, j * h * 0.23, 0), c[2]);
  if (pat === "stars") for (const [u, v, r] of [[-0.2, 0.22, 0.2], [0.17, 0.2, 0.15], [-0.03, -0.25, 0.17]]) for (const s of [-1, 1]) add(T(star(h * r), u * w, v * h, s * (F + 0.004)), c[2]);
  for (const s of [-1, 1]) add(T(rbox(w * 0.085, h * 0.17, d + 0.034, 0.012), s * w * (pat === "straps" ? 0.22 : 0.1), 0, 0), "#ffe08a", "gloss");
};
/** the riding cases [lane, z at the shot's start, from, to, which]: always at least half a metre of air to a rider */
const RIDE: [Lane, number, number, number, number][] = [
  [2, FAR_Z - 1.7, -12, 89, 0], [1, FAR_Z - 5.4, -12, 89, 1], [2, FAR_Z - 5.4, -12, 89, 2], [1, FAR_Z - 4.7, 89, 123, 0], [2, FAR_Z - 2.3, 89, 123, 1],
  [0, FAR_Z - 3.95, 160, 202, 0], [0, FAR_Z - 5.0, 160, 202, 2], [0, FAR_Z - 6.2, 160, 202, 1], [2, FAR_Z - 2.6, 233, 269, 1], [2, FAR_Z - 5.4, 233, 269, 2],
  [0, FAR_Z - 4.6, 376, 430, 2], [2, FAR_Z - 3.9, 376, 430, 0], [0, FAR_Z - 7.6, 631, 747, 0], [0, FAR_Z - 5.2, 747, 806, 0],
];
export class Luggage {
  root = new THREE.Group(); private hall = new THREE.Group(); private tc = new THREE.Group(); private ride: THREE.Group[] = []; private glow: THREE.Mesh;
  constructor() {
    const b = new Batch(0.26), PT: Pat[] = ["straps", "stars", "band", "check"];
    // the stacks: in the gaps between the planters (every 3.1 m), turned toward the lines, three builds
    for (let i = 0; i < 10; i++) { if (i === 8) continue; const sd = i & 1 ? 1 : -1, z = -15.55 + (i >> 1) * 3.1, x = sd * 2.02, k = (i * 5 + (i >> 1)) % 6, c = COL[k], c2 = COL[(k + 1) % 6], c3 = COL[(k + 3) % 6], r = sd * -0.45; if (i % 3 === 0) { suit(b, 0.64, 0.46, 0.36, x, 0, z, c, PT[i % 4], r); suit(b, 0.5, 0.21, 0.34, x, 0.46, z, c2, PT[(i + 1) % 4], r * 0.4); } else if (i % 3 === 1) { suit(b, 0.66, 0.24, 0.42, x, 0, z, c, PT[i % 4], r); suit(b, 0.6, 0.22, 0.38, x, 0.24, z, c2, PT[(i + 2) % 4], r * 0.6); suit(b, 0.44, 0.18, 0.32, x, 0.46, z, c3, "band", r * 1.3); } else { suit(b, 0.7, 0.54, 0.34, x, 0, z, c, PT[i % 4], r); } }
    b.build(this.hall);
    ([[0.54, 0.3, 0.34, 1, "stars"], [0.5, 0.38, 0.3, 4, "check"], [0.58, 0.26, 0.36, 3, "straps"]] as [number, number, number, number, Pat][]).forEach(([w, h, d, c, p]) => { const g = new THREE.Group(), q = new Batch(0.28); suit(q, w, h, d, 0, 0, 0, COL[c], p, 0); q.build(g); this.ride.push(g); });
    this.rides = RIDE.map((r) => { const g = this.ride[r[4]].clone(); this.root.add(g); return g; });
    const t = new Batch(0.32); suit(t, T_CASE[0], T_CASE[1] - 0.045, T_CASE[2], 0, 0.04, 0, [P.tCase, P.tCaseDk, "#fff0d0"], "straps"); t.build(this.tc);
    const tex = canvasTex("quCaseGlow", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 20, 128, 128, 126); q.addColorStop(0, "rgba(255,252,220,1)"); q.addColorStop(0.6, "rgba(255,248,205,0.95)"); q.addColorStop(0.8, "rgba(255,236,170,0.42)"); q.addColorStop(1, "rgba(255,220,150,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
    this.glow = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.06).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); this.glow.position.y = 0.062; this.glow.layers.set(NOINK); this.glow.renderOrder = 4; this.glow.frustumCulled = false; this.tc.add(this.glow);
    this.root.add(this.hall, this.tc);
  }
  private rides: THREE.Group[] = [];
  update(f: number, hall: boolean) {
    this.hall.visible = hall; const o = poseAt("turtle", f / FPS); this.tc.visible = o.on; if (o.on) this.tc.position.set(o.p[0], o.p[1] - T_CASE[1], o.p[2]); (this.glow.material as THREE.MeshBasicMaterial).opacity = 0.84 + 0.1 * cycSin(f, 1);
    const hk = hookSide(f), g = hk ? clockOf(f) : f; this.rides.forEach((m, i) => { const [l, z0, a, b] = RIDE[i], on = hall && g >= a && g < b && hk === (b <= 89); m.visible = on; if (!on) return; const z = z0 + laneAt(l, f).s - (hk ? 0 : laneAt(l, a).s); m.visible = z < 1.5; m.position.set(LANE_X[l], 0.04, z); });
  }
}
