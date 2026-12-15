// OWNER: agent a (sets). THE CONTROL ROOM (local to CTRL; shot 2, look "ctrl"): Brainy's cosy, CLOSED, ROUND retro-futuristic cockpit
// inside BEAN's head. Busy but readable; never anatomical (no folds, no pink tissue, no tubes, no pipes, no cables, no wires).
//   SHELL: the curved navy-plum PANEL wall (the back 234 degrees of a circle CT_R round CT_CENTER: rounded inset panels, rivet rows, a darker
//     wainscot below 0.78 m), brass bands (the skirting, the wainscot cap, the bulb trim at BULB_Y, the crown), a teal ringed FLOOR with a
//     brass inlay ring + a round brass-rimmed star MEDALLION under Brainy's chair, a shallow ribbed DOME ceiling with a glowing cream LIGHT
//     RING (the room's visible top light).
//   THE BIG ROUND WINDOW (CTWIN_C, CTWIN_R): a chunky brass PORTHOLE (a deep brass barrel from the wall + a fat ring + round bolts), its
//     VIEW a warm painted sunset of soft puffy clouds (NOINK, self-lit) + a faint glass sheen. Its face stands PORT_Z in front of the wall's
//     back point (the curved wall comes 0.12 m forward at the ring's sides).
//   THE WALL BULBS: round glowing bulbs, each in its own little brass cup on the bulb trim (no strings, no wires), twinkling softly.
//   DRESSING: two columns of round INDICATOR LAMPS in brass bezels between the porthole and the monitor stacks (green / amber / cyan / pink,
//     a slow blink), two little round wall GAUGES (painted needles, no text) on the wainscot either side of the console, a framed STAR
//     picture far left, a round GAUGE cluster far right.
//   Keep clear: THE MONITORS (MONITORS rects: body's), THE "ON" SIGN (body's), the console + chair (props'), the dial + meter (body's),
//   Brainy (cast), every camera, the watermark corner (inWatermarkCtrl: plain wall / dome there).
// Shot 2 has hard cuts both sides: t-based motion is fine here.
import * as THREE from "three";
import { CTRL, CT_CENTER, CT_R, CT_CEIL, CTWIN_C, CTWIN_R, BULB_Y, BRAINY_SEAT, MONITORS } from "./story";
import { inWatermarkCtrl } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { cornerGuard } from "./sets_dmkit";
import * as T from "./sets_entex";

const TH0 = Math.PI * 0.35, THL = Math.PI * 1.3;   // the wall's theta range (CylinderGeometry: x = r sin, z = r cos; pi = the back)
const CX = CT_CENTER[0], CZ = CT_CENTER[2], R0 = CT_R;
/** a point on the curved wall at x (its back half), height y, pushed `off` metres in from the wall */
export const wallPt = (x: number, y: number, off = 0) => { const zz = Math.sqrt(Math.max(0, (R0 - off) ** 2 - (x - CX) ** 2)); return V3(x, y, CZ - zz); };
/** the inward wall normal at x (toward the room centre) */
const wallN = (x: number) => { const p = wallPt(x, 0); return V3(CX - p.x, 0, CZ - p.z).normalize(); };
/** the porthole's face: how far in front of the wall's back point (the curved wall reaches CT_R - sqrt(CT_R^2 - CTWIN_R^2) ~ 0.12 m forward) */
export const PORT_Z = 0.17;
const W = (p: THREE.Vector3) => p.clone().add(V3(...CTRL));
const clear = (p: THREE.Vector3, r: number) => !inWatermarkCtrl(W(p), r);
/** the indicator lamps (local positions + colours) */
const LAMPS: [number, number, string][] = [];
for (const s of [-1, 1]) [1.1, 1.36, 2.04, 2.28].forEach((y, i) => LAMPS.push([s * 0.9, y, ["#7aff9a", "#ffc85a", "#5ad8ff", "#ff8ab0"][(i + (s > 0 ? 2 : 0)) % 4]]));

/** THE WALL BULBS (LOCAL bulb centres; the ones that would show in the watermark corner are left out) + their twinkle (lightfx matches it) */
export const BULBS: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [], n = 23;
  for (let i = 0; i < n; i++) {
    const a = TH0 + 0.06 + (i / (n - 1)) * (THL - 0.12), p = V3(CX + Math.sin(a) * (R0 - 0.04), BULB_Y, CZ + Math.cos(a) * (R0 - 0.04));
    if (!inWatermarkCtrl(W(p), 0.08)) out.push(p);
  }
  return out;
})();
export const bulbK = (i: number, t: number) => 1 + 0.12 * Math.sin(t * 2.3 + i * 1.7) * Math.sin(t * 0.9 + i);
/** the dome's light ring centre (LOCAL) */
const DOME_H = 0.38;
export const RING_C: [number, number, number] = [CX, CT_CEIL + DOME_H - 0.06, CZ];

export class CtrlShell {
  root = new THREE.Group();
  private bulbs: THREE.MeshBasicMaterial[] = []; private lamps: [THREE.MeshBasicMaterial, string][] = []; private ring: THREE.MeshBasicMaterial;
  private needles: THREE.Object3D[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...CTRL);
    const B = new Bat();
    const brass = "#dcaa44", brassDk = "#a87a2a";
    const mBrass = hp("enCtBrass", { vertexColors: true, shininess: 80, specular: "#fff0c0" });
    const mPaint = hm("enCtPaint", { vertexColors: true });
    // ---------------- the curved PANEL wall (15 panels round the arc)
    const wallTex = T.repT(T.ctWallTex(), 15, 1);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, CT_CEIL, 120, 1, true, TH0, THL), hm("enCtWall", { map: wallTex, side: THREE.BackSide }));
    wall.position.set(CX, CT_CEIL / 2, CZ); wall.receiveShadow = true; R.add(wall);
    // the brass bands (BackSide open cylinders just inside the wall)
    const band = (y: number, h: number, inset: number, col: string) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(R0 - inset, R0 - inset, h, 120, 1, true, TH0, THL), hp("enCtBand" + col, { color: col, side: THREE.DoubleSide, shininess: 80, specular: "#fff0c0" }));
      m.position.set(CX, y, CZ); m.receiveShadow = true; R.add(m);
    };
    band(0.07, 0.14, 0.012, brass); band(0.795, 0.035, 0.01, brass); band(BULB_Y, 0.1, 0.016, brass); band(CT_CEIL - 0.03, 0.06, 0.01, brassDk);
    // ---------------- the FLOOR + the MEDALLION under the chair
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R0 + 1.5, 96), hm("enCtFloor", { map: T.ctFloorTex() }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(CX, 0, CZ); floor.receiveShadow = true; R.add(floor);
    const med = new THREE.Mesh(new THREE.CircleGeometry(0.62, 64), hm("enCtMedal", { map: T.medallionTex(), transparent: true }));
    med.rotation.x = -Math.PI / 2; med.position.set(BRAINY_SEAT[0], 0.004, BRAINY_SEAT[2]); med.receiveShadow = true; R.add(med);
    // ---------------- the DOME ceiling (a shallow ribbed cap) + its glowing LIGHT RING
    const h = DOME_H, Rs = (R0 * R0 + h * h) / (2 * h), cap = Math.asin(R0 / Rs);
    const domeTex = T.repT(T.ctDomeTex(), 1, 1);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(Rs, 96, 12, 0, Math.PI * 2, 0, cap), hm("enCtDome", { map: domeTex, side: THREE.BackSide }));
    dome.position.set(CX, CT_CEIL + h - Rs, CZ); dome.receiveShadow = true; R.add(dome);
    const ringY = RING_C[1], ringR = 0.26;
    this.ring = cornerGuard(new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff2d0").multiplyScalar(1.25), fog: false }), 0.85);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.035, 12, 64), this.ring);
    ring.rotation.x = Math.PI / 2; ring.position.set(CX, ringY, CZ); ring.layers.set(NOINK); R.add(ring);
    B.torus(mBrass, ringR, 0.02, TRS(CX, ringY + 0.035, CZ, 0, Math.PI / 2), brass);
    B.cyl(mPaint, 0.22, 0.22, 0.01, 48, TRS(CX, ringY + 0.04, CZ), "#fff6e0");
    // ---------------- THE ROUND WINDOW: a deep brass barrel from the wall, a fat ring, round bolts, the painted view + glass
    {
      const c = V3(CTWIN_C[0], CTWIN_C[1], CTWIN_C[2] - 0.02 + PORT_Z), r = CTWIN_R;
      B.cyl(mBrass, r + 0.03, r + 0.03, 0.26, 64, TRS(c.x, c.y, c.z - 0.13, 0, Math.PI / 2), brassDk, true);
      B.torus(mBrass, r + 0.05, 0.07, TRS(c.x, c.y, c.z), brass, Math.PI * 2, 14);
      B.torus(mBrass, r - 0.02, 0.022, TRS(c.x, c.y, c.z - 0.02), "#f0c860");
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; B.sph(mBrass, TRS(c.x + Math.cos(a) * (r + 0.05), c.y + Math.sin(a) * (r + 0.05), c.z + 0.065, 0, 0, 0, 0.022), 10, "#ffe090"); }
      const view = new THREE.Mesh(new THREE.CircleGeometry(r, 64), cornerGuard(new THREE.MeshBasicMaterial({ map: T.ctViewTex(), color: new THREE.Color(1.08, 1.04, 1.0), fog: false }), 0.5));
      view.position.set(c.x, c.y, c.z - 0.05); view.layers.set(NOINK); R.add(view);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ map: T.glassTex(), transparent: true, depthWrite: false, opacity: 0.3, fog: false }));
      glass.position.set(c.x, c.y, c.z - 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; R.add(glass);
    }
    // ---------------- THE WALL BULBS: round bulbs in little brass cups on the bulb trim (no strings)
    for (const p of BULBS) {
      const nx = (CX - p.x), nz = (CZ - p.z), nl = Math.hypot(nx, nz), ux = nx / nl, uz = nz / nl, yaw = Math.atan2(ux, uz);
      B.cyl(mBrass, 0.045, 0.03, 0.06, 16, TRS(p.x - ux * 0.05, BULB_Y, p.z - uz * 0.05, yaw, Math.PI / 2), brass);
      const mb = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff0c0"), fog: false });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 10), mb); b.position.copy(p); b.layers.set(NOINK); R.add(b);
      this.bulbs.push(mb);
    }
    // ---------------- DRESSING: indicator lamp columns, wainscot gauges, a star picture, a gauge cluster
    for (const [x, y, col] of LAMPS) {
      if (MONITORS.some(([mx, my, mw, mh]) => Math.abs(x - mx) < mw / 2 + 0.06 && Math.abs(y - my) < mh / 2 + 0.06)) continue;
      const p = wallPt(x, y, 0.01), nrm = wallN(x), yaw = Math.atan2(nrm.x, nrm.z);
      if (!clear(p, 0.06)) continue;
      B.cyl(mBrass, 0.055, 0.06, 0.03, 24, TRS(p.x, p.y, p.z, yaw, Math.PI / 2), brass);
      const ml = new THREE.MeshBasicMaterial({ color: new THREE.Color(col), fog: false });
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), ml);
      s.position.copy(p).addScaledVector(nrm, 0.012); s.lookAt(p.clone().addScaledVector(nrm, 1)); s.rotateX(Math.PI / 2); s.layers.set(NOINK); R.add(s);
      this.lamps.push([ml, col]);
    }
    const gauge = (x: number, y: number, r: number, off = 0.02) => {
      const p = wallPt(x, y, off), nrm = wallN(x), yaw = Math.atan2(nrm.x, nrm.z);
      if (!clear(p, r + 0.05)) return;
      B.cyl(mBrass, r + 0.025, r + 0.03, 0.04, 32, TRS(p.x, p.y, p.z, yaw, Math.PI / 2), brass);
      const face = new THREE.Mesh(new THREE.CircleGeometry(r, 32), hm("enCtGaugeFace", { color: "#fff6e2" }));
      face.position.copy(p).addScaledVector(nrm, 0.021); face.lookAt(p.clone().addScaledVector(nrm, 2)); R.add(face);
      // the painted ticks (a flat ring of little dashes) + the needle (a flat tapered blade) + its hub
      for (let k = 0; k <= 6; k++) {
        const a = Math.PI * (1.15 - (k / 6) * 1.3), tk = new THREE.Mesh(new THREE.PlaneGeometry(0.008, r * 0.22), hm("enCtTick", { color: "#3a2c50" }));
        const q = new THREE.Object3D(); q.position.copy(face.position).addScaledVector(nrm, 0.001); q.lookAt(face.position.clone().addScaledVector(nrm, 2)); R.add(q);
        tk.position.set(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, 0); tk.rotation.z = a - Math.PI / 2; q.add(tk);
      }
      const nd = new THREE.Object3D(); nd.position.copy(face.position).addScaledVector(nrm, 0.003); nd.lookAt(face.position.clone().addScaledVector(nrm, 2)); R.add(nd);
      const blade = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.008, 0), new THREE.Vector2(0.008, 0), new THREE.Vector2(0.002, r * 0.8), new THREE.Vector2(-0.002, r * 0.8)])), hm("enCtNeedle", { color: "#e8403a", side: THREE.DoubleSide }));
      const piv = new THREE.Object3D(); nd.add(piv); piv.add(blade); this.needles.push(piv);
      const hub = new THREE.Mesh(new THREE.CircleGeometry(0.014, 16), hm("enCtHub", { color: "#3a2c50" })); hub.position.z = 0.001; nd.add(hub);
    };
    gauge(-1.18, 0.46, 0.1); gauge(1.18, 0.46, 0.1);
    gauge(1.72, 1.62, 0.09); gauge(1.86, 1.32, 0.07); gauge(1.66, 1.12, 0.06);
    {   // a framed STAR picture far left
      const x = -1.74, y = 1.5, p = wallPt(x, y, 0.02), nrm = wallN(x);
      if (clear(p, 0.25)) {
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), hm("enCtStarPic", { map: T.starPicTex() }));
        pic.position.copy(p).addScaledVector(nrm, 0.016); pic.lookAt(p.clone().addScaledVector(nrm, 2)); pic.receiveShadow = true; R.add(pic);
        B.rbox(mBrass, 0.39, 0.39, 0.025, 0.01, new THREE.Matrix4().lookAt(V3(0, 0, 0), nrm.clone().negate(), V3(0, 1, 0)).setPosition(p.clone().addScaledVector(nrm, 0.004)), brassDk);
      }
    }
    B.build(R, true);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    // the bulbs twinkle softly (per-bulb phases), the dome ring hums, the lamps blink slowly, the wall gauges' needles wander
    this.bulbs.forEach((m, i) => m.color.set("#fff0c0").multiplyScalar(1.45 * bulbK(i, t)));
    this.ring.color.set("#fff2d0").multiplyScalar(1.05 + 0.04 * Math.sin(t * 2.0));
    this.lamps.forEach(([m, col], i) => { const on = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1.3 + 0.37 * i) + i * 2.1)); m.color.set(col).multiplyScalar(0.7 + 0.8 * on); });
    this.needles.forEach((n, i) => { n.rotation.z = 0.5 * Math.sin(t * (0.6 + 0.2 * i) + i) + 0.15 * Math.sin(t * 3.1 + i * 2); });
  }
}
