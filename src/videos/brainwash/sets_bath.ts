// OWNER: agent a (sets). THE BATH (local to BATH; shot 2, looks "bath" -> "wash" (THE LAMP BUTTON 244)): Brainy's cosy, CLOSED, ROUND tiled
// bathhouse inside BEAN's head (see sets_layout BATHD). Never anatomical (no folds, no pink tissue, no tubes, no pipes, no plumbing).
//   THE WALL   the curved wall (radius BH_R round BH_CENTER, its back half; the front is behind every camera): a MINT tiled wainscot to
//              WAIN_Y with a teal + coral accent row and a rolled teal tile trim, CREAM glazed tiles above, a teal tiled skirting cove, a
//              mint cornice into the DOME (a shallow cap of little cream + mint mosaic) with a round glowing SKYLIGHT ring at its top.
//   THE FLOOR  teal square tiles + a round pastel MOSAIC medallion under the tub.
//   THE LAMPS  a ring at BH_LAMP_Y: warm frosted round globes in cream cups (BULBS: the cosy "bath" light; they dim to an ember after
//              244) with the bigger blue NIGHT-WASH globes between them in mint cups (WASH_LAMPS: dark blue glass until THE LAMP BUTTON,
//              then they CLICK ON with lampAt.on (+ its overshoot) and glow aqua: the visible cause of the look turn "bath" -> "wash").
//   THE OUTFLOW ARCH (OUTFLOW_C, OUTFLOW_W x OUTFLOW_H) at floor level in the back wall: a chunky round tiled arch surround (a coral keystone),
//              a soft deep-teal inside with an aqua glow at its foot (the wash + junk leave through it: NO pipe, NO grate bars).
//   THE PORTHOLE (BH_WIN_C, BH_WIN_R): a round brass-rimmed window, its view a painted cosy dusk sky of puffy clouds.
//   DRESSING   a brass towel knob + a fluffy striped towel (left, under the porthole), a round-leaved plant in a pot (right). No text.
// The watermark corner (inWatermarkBath) stays plain tiled wall / dome: no lamp, no glint there. Shot 2 has hard cuts both sides: t-based
// motion is fine.
import * as THREE from "three";
import { BATH, BH_CENTER, BH_R, BH_CEIL, BH_WIN_C, BH_WIN_R, BH_LAMP_Y, TUB_C, OUTFLOW_C, OUTFLOW_W, OUTFLOW_H, lampAt } from "./story";
import { inWatermarkBath } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rimMat, leafGeo, leafAt } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { cornerGuard } from "./sets_dmkit";
import * as T from "./sets_entex";
import { bwTileTex, bwMedalTex, bwArchTex, bwTowelTex } from "./sets_bwtex";

const TH0 = Math.PI * 0.35, THL = Math.PI * 1.3;   // the wall's theta range (Cylinder / Lathe: x = r sin, z = r cos; pi = the back)
const CX = BH_CENTER[0], CZ = BH_CENTER[2], R0 = BH_R, CEIL = BH_CEIL;
/** the wainscot height (the rolled trim) */
export const WAIN_Y = 1.0;
/** a point on the curved wall at x (its back half), height y, pushed `off` metres in from the wall */
export const wallPt = (x: number, y: number, off = 0) => { const zz = Math.sqrt(Math.max(0, (R0 - off) ** 2 - (x - CX) ** 2)); return V3(x, y, CZ - zz); };
/** the inward wall normal at x (toward the room centre) */
export const wallN = (x: number) => { const p = wallPt(x, 0); return V3(CX - p.x, 0, CZ - p.z).normalize(); };
/** the porthole's face: how far in front of the wall's back point (the curved wall reaches BH_R - sqrt(BH_R^2 - BH_WIN_R^2) ~ 0.12 m forward) */
export const PORT_Z = 0.17;
const W = (p: THREE.Vector3) => p.clone().add(V3(...BATH));
const clear = (p: THREE.Vector3, r: number) => !inWatermarkBath(W(p), r);
/** a wall point at theta a (cylinder convention), height y, `off` in from the wall */
const thPt = (a: number, y: number, off = 0) => V3(CX + Math.sin(a) * (R0 - off), y, CZ + Math.cos(a) * (R0 - off));
/** clear of the porthole (no lamp in front of it) */
const lampFree = (p: THREE.Vector3) => Math.hypot(p.x - BH_WIN_C[0], p.y - BH_WIN_C[1]) > BH_WIN_R + 0.26;

/** THE WARM WALL LAMPS (LOCAL globe centres; those in the watermark corner or over the porthole are left out) + THE NIGHT-WASH LAMPS between
 *  them (bigger blue globes). Both rings sit at BH_LAMP_Y. */
const NW = 9;
const ringPts = (half: boolean) => {
  const out: THREE.Vector3[] = [];
  for (let i = 0; i < NW - (half ? 1 : 0); i++) {
    const a = TH0 + 0.12 + ((i + (half ? 0.5 : 0)) / (NW - 1)) * (THL - 0.24), p = thPt(a, BH_LAMP_Y, 0.15);
    if (lampFree(p) && !inWatermarkBath(W(p), 0.16)) out.push(p);
  }
  return out;
};
export const BULBS: THREE.Vector3[] = ringPts(false);
export const WASH_LAMPS: THREE.Vector3[] = ringPts(true);
/** the warm lamps' gentle candle-soft breathing (lightfx matches it) */
export const bulbK = (i: number, t: number) => 1 + 0.06 * Math.sin(t * 2.3 + i * 1.7) * Math.sin(t * 0.9 + i);
/** the night-wash lamps' level at t: lampAt.on (0 before 244, the click + overshoot, 1) x a slow soft shimmer once on */
export const washLampK = (i: number, t: number) => { const on = Math.max(0, lampAt(t).on); return on * (1 + 0.05 * Math.sin(t * 1.7 + i * 2.1)); };
/** the dome's skylight ring centre (LOCAL) */
const DOME_H = 0.38;
export const RING_C: [number, number, number] = [CX, CEIL + DOME_H - 0.06, CZ];

const lathe = (prof: [number, number][], seg = 120) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg, TH0, THL);

export class BathShell {
  root = new THREE.Group();
  private bulbs: THREE.MeshBasicMaterial[] = []; private wash: THREE.MeshBasicMaterial[] = []; private ring: THREE.MeshBasicMaterial;
  private sky: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...BATH);
    const B = new Bat();
    const brass = "#dcaa44", brassDk = "#a87a2a";
    const mBrass = hp("bwbBrass", { vertexColors: true, shininess: 80, specular: "#fff0c0" });
    const mGlaze = hp("bwbGlaze", { vertexColors: true, shininess: 60, specular: "#ffffff", side: THREE.DoubleSide });
    const mPaint = hm("bwbPaint", { vertexColors: true, side: THREE.DoubleSide });
    // ---------------- THE WALL: the mint wainscot + the cream tiles above (1 m texture tiles round the arc)
    const arc = R0 * THL;
    const sec = (y0: number, y1: number, kind: "cream" | "mint") => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, y1 - y0, 160, 1, true, TH0, THL), hm("bwbWall" + kind, { map: T.repT(bwTileTex(kind), Math.round(arc), y1 - y0), side: THREE.BackSide }));
      m.position.set(CX, (y0 + y1) / 2, CZ); m.receiveShadow = true; R.add(m);
    };
    sec(0, WAIN_Y, "mint"); sec(WAIN_Y, CEIL, "cream");
    // the teal skirting cove, the rolled teal trim on the wainscot, a slim coral pin-line, the mint cornice into the dome
    B.add(lathe([[R0 + 0.01, 0], [R0 - 0.07, 0], [R0 - 0.07, 0.06], [R0 - 0.045, 0.12], [R0 - 0.015, 0.15], [R0 + 0.01, 0.16]]), mGlaze, undefined, "#3aa8a8");
    const roll: [number, number][] = [];
    for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + (k / 10) * Math.PI; roll.push([R0 + 0.01 - 0.05 * Math.cos(a), WAIN_Y + 0.05 * Math.sin(a)]); }
    B.add(lathe(roll), mGlaze, undefined, "#4ab4a8");
    B.add(lathe([[R0 + 0.01, WAIN_Y + 0.07], [R0 - 0.012, WAIN_Y + 0.07], [R0 - 0.012, WAIN_Y + 0.095], [R0 + 0.01, WAIN_Y + 0.095]]), mPaint, undefined, "#ff9a8a");
    B.add(lathe([[R0 + 0.01, CEIL - 0.16], [R0 - 0.03, CEIL - 0.14], [R0 - 0.09, CEIL - 0.07], [R0 - 0.13, CEIL - 0.01], [R0 - 0.12, CEIL + 0.02]]), mGlaze, undefined, "#bfe8d8");
    // the lamp ledge: a slim cream shelf under the lamp ring
    B.add(lathe([[R0 + 0.01, BH_LAMP_Y - 0.13], [R0 - 0.09, BH_LAMP_Y - 0.12], [R0 - 0.1, BH_LAMP_Y - 0.095], [R0 + 0.01, BH_LAMP_Y - 0.09]]), mGlaze, undefined, "#fff4e4");
    // ---------------- THE FLOOR (teal tiles) + THE MEDALLION under the tub
    const FR = R0 + 1.5;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(FR, 96), hm("bwbFloor", { map: T.repT(bwTileTex("floor"), FR * 2, FR * 2) }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(CX, 0, CZ); floor.receiveShadow = true; R.add(floor);
    const med = new THREE.Mesh(new THREE.CircleGeometry(1.08, 64), hm("bwbMedal", { map: bwMedalTex(), transparent: true }));
    med.rotation.x = -Math.PI / 2; med.position.set(TUB_C[0], 0.004, TUB_C[2]); med.receiveShadow = true; R.add(med);
    // ---------------- THE DOME (a shallow mosaic cap) + THE SKYLIGHT (a soft glowing round pane in a brass ring)
    const h = DOME_H, Rs = (R0 * R0 + h * h) / (2 * h), cap = Math.asin(R0 / Rs);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(Rs, 96, 16, 0, Math.PI * 2, 0, cap), hm("bwbDome", { map: T.repT(bwTileTex("dome"), 24, Math.round((Rs * cap) / (cap / Math.PI) / 2)), side: THREE.BackSide }));
    dome.position.set(CX, CEIL + h - Rs, CZ); dome.receiveShadow = true; R.add(dome);
    const ringY = RING_C[1], ringR = 0.32;
    this.sky = cornerGuard(new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffe8c0"), fog: false }), 0.85);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(ringR, 48), this.sky);
    sky.rotation.x = Math.PI / 2; sky.position.set(CX, ringY + 0.02, CZ); sky.layers.set(NOINK); R.add(sky);
    this.ring = cornerGuard(new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff2d0"), fog: false }), 0.85);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR + 0.02, 0.028, 12, 64), this.ring);
    ring.rotation.x = Math.PI / 2; ring.position.set(CX, ringY, CZ); ring.layers.set(NOINK); R.add(ring);
    B.torus(mBrass, ringR + 0.07, 0.03, TRS(CX, ringY + 0.01, CZ, 0, Math.PI / 2), brass);
    // ---------------- THE PORTHOLE: a deep brass barrel from the wall, a fat ring, round bolts, the painted dusk view + glass
    {
      const c = V3(BH_WIN_C[0], BH_WIN_C[1], BH_WIN_C[2] - 0.02 + PORT_Z), r = BH_WIN_R;
      B.cyl(mBrass, r + 0.03, r + 0.03, 0.26, 64, TRS(c.x, c.y, c.z - 0.13, 0, Math.PI / 2), brassDk, true);
      B.torus(mBrass, r + 0.05, 0.07, TRS(c.x, c.y, c.z), brass, Math.PI * 2, 14);
      B.torus(mBrass, r - 0.02, 0.022, TRS(c.x, c.y, c.z - 0.02), "#f0c860");
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.31; B.sph(mBrass, TRS(c.x + Math.cos(a) * (r + 0.05), c.y + Math.sin(a) * (r + 0.05), c.z + 0.065, 0, 0, 0, 0.022), 10, "#ffe090"); }
      const view = new THREE.Mesh(new THREE.CircleGeometry(r, 64), cornerGuard(new THREE.MeshBasicMaterial({ map: T.ctViewTex(), color: new THREE.Color(1.05, 1.02, 1.0), fog: false }), 0.5));
      view.position.set(c.x, c.y, c.z - 0.05); view.layers.set(NOINK); R.add(view);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ map: T.glassTex(), transparent: true, depthWrite: false, opacity: 0.3, fog: false }));
      glass.position.set(c.x, c.y, c.z - 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; R.add(glass);
    }
    // ---------------- THE LAMPS: warm frosted globes in cream cups + the blue NIGHT-WASH globes in mint cups (no strings, no wires)
    const lamp = (p: THREE.Vector3, rr: number, cup: string, col: string, list: THREE.MeshBasicMaterial[]) => {
      const nx = CX - p.x, nz = CZ - p.z, nl = Math.hypot(nx, nz), ux = nx / nl, uz = nz / nl, yaw = Math.atan2(ux, uz);
      B.lathe(mGlaze, [[0, 0], [rr * 0.75, 0], [rr * 1.05, rr * 0.55], [rr * 1.12, rr * 0.9], [rr * 0.95, rr * 0.92], [0, rr * 0.4]], new THREE.Matrix4().compose(V3(p.x - ux * (rr + 0.03), p.y, p.z - uz * (rr + 0.03)), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), V3(ux, 0, uz)), V3(1, 1, 1)), 24, cup);
      B.cyl(mBrass, rr * 0.5, rr * 0.5, 0.02, 16, TRS(p.x - ux * (rr + 0.035), p.y, p.z - uz * (rr + 0.035), yaw, Math.PI / 2), brass);
      const mb = new THREE.MeshBasicMaterial({ color: new THREE.Color(col), fog: false });
      const b = new THREE.Mesh(new THREE.SphereGeometry(rr, 20, 12), mb); b.position.copy(p); b.layers.set(NOINK); R.add(b);
      // a soft round glass highlight (a cream dot up on the globe, facing the room)
      const hl = new THREE.Mesh(new THREE.CircleGeometry(rr * 0.24, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.75, fog: false, depthWrite: false }));
      hl.position.set(p.x + ux * rr * 0.92 - uz * rr * 0.3, p.y + rr * 0.38, p.z + uz * rr * 0.92 + ux * rr * 0.3); hl.lookAt(p.x + ux * 3, p.y, p.z + uz * 3); hl.layers.set(NOINK); R.add(hl);
      list.push(mb);
    };
    for (const p of BULBS) lamp(p, 0.095, "#fff4e4", "#ffe6a8", this.bulbs);
    for (const p of WASH_LAMPS) lamp(p, 0.12, "#bfe8d8", "#2a4a7a", this.wash);
    // ---------------- THE OUTFLOW ARCH: a chunky tiled round surround (tangent to the wall at its centre), the soft deep-teal inside
    {
      const ax = OUTFLOW_C[0], n = wallN(ax), base = wallPt(ax, 0), yaw = Math.atan2(n.x, n.z);
      const tW = OUTFLOW_W / 2, spring = OUTFLOW_H - tW, bw = 0.13;
      const archPts = (hw: number, top: number, sp: number) => {
        const pts = [new THREE.Vector2(-hw, 0), new THREE.Vector2(hw, 0)];
        for (let k = 0; k <= 24; k++) { const a = (k / 24) * Math.PI; pts.push(new THREE.Vector2(Math.cos(a) * hw, sp + Math.sin(a) * (top - sp))); }
        return pts;
      };
      const outer = new THREE.Shape(archPts(tW + bw, OUTFLOW_H + bw, spring)), hole = new THREE.Path(archPts(tW, OUTFLOW_H, spring).reverse());
      outer.holes.push(hole);
      const D0 = 0.16;   // the surround's depth (its back face sinks into the wall)
      const ringG = new THREE.ExtrudeGeometry(outer, { depth: D0, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 3, curveSegments: 32 });
      const M = new THREE.Matrix4().makeRotationY(yaw).setPosition(base.x, 0, base.z);
      B.add(ringG, mGlaze, M.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.02)), "#fff4e4");
      // a coral keystone + two teal springer blocks
      B.rbox(mGlaze, 0.16, 0.18, D0 + 0.08, 0.03, M.clone().multiply(TRS(0, OUTFLOW_H + bw * 0.55, D0 / 2)), "#ff9a8a");
      for (const s of [-1, 1]) B.rbox(mGlaze, bw + 0.05, 0.12, D0 + 0.06, 0.025, M.clone().multiply(TRS(s * (tW + bw / 2), spring, D0 / 2)), "#4ab4a8");
      // the inside: a soft painted deep-teal opening (lit rim, an aqua glow at its foot)
      const inner = new THREE.ShapeGeometry(new THREE.Shape(archPts(tW + 0.01, OUTFLOW_H + 0.01, spring)), 24);
      const uv = inner.getAttribute("uv") as THREE.BufferAttribute, ps = inner.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + tW) / (2 * tW), ps.getY(i) / OUTFLOW_H);
      const im = new THREE.Mesh(inner, cornerGuard(new THREE.MeshBasicMaterial({ map: T.clampT(bwArchTex()), fog: false }), 0.5));
      im.matrixAutoUpdate = false; im.matrix.copy(M).multiply(new THREE.Matrix4().makeTranslation(0, 0.002, 0.07)); im.layers.set(NOINK); R.add(im);
    }
    // ---------------- THE TOWEL (left, under the porthole): a brass knob + a fluffy striped towel hanging flat on the tiles
    {
      const x = -1.3, p = wallPt(x, 1.16, 0.02), n = wallN(x), yaw = Math.atan2(n.x, n.z);
      if (clear(p, 0.4)) {
        const M = new THREE.Matrix4().makeRotationY(yaw).setPosition(p);
        B.sph(mBrass, M.clone().multiply(TRS(0, 0.06, 0.04, 0, 0, 0, [0.035, 0.035, 0.03])), 14, brass);
        const mT = hm("bwbTowel", { map: bwTowelTex(), vertexColors: true });
        B.rbox(mT, 0.42, 0.66, 0.07, 0.035, M.clone().multiply(TRS(0, -0.3, 0.045)), "#ffffff", 4);
        B.rbox(mT, 0.44, 0.16, 0.1, 0.05, M.clone().multiply(TRS(0, 0.01, 0.07)), "#fff4f0", 4);
      }
    }
    // ---------------- A PLANT (right of the arch, on the floor near the wall): a round terracotta pot + broad round-ended leaves
    {
      const qx = 1.5, qz = wallPt(qx, 0, 0.3).z;
      const mPot = hp("bwbPot", { vertexColors: true, shininess: 20, specular: "#604030" });
      B.lathe(mPot, [[0, 0], [0.13, 0], [0.16, 0.26], [0.175, 0.28], [0.175, 0.31], [0, 0.31]], TRS(qx, 0, qz), 28, "#ff9a7a");
      B.cyl(mPot, 0.16, 0.16, 0.01, 28, TRS(qx, 0.305, qz), "#5a3a2a");
      const mL = rimMat("bwbLeaf", { vertexColors: true, side: THREE.DoubleSide, rim: 0.6, trans: 0.3 });
      const lg = leafGeo(0.34, 0.24, 10, 0.2, 0.16);
      const q = (i: number) => { const s = Math.sin(i * 51.3) * 43758.5; return s - Math.floor(s); };
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * Math.PI * 2 + q(i) * 0.4, up = 0.55 + 0.45 * q(i + 7), s = 0.8 + 0.35 * q(i + 3);
        const dir = V3(Math.cos(a) * (1 - up * 0.6), up, Math.sin(a) * (1 - up * 0.6)), base = V3(qx + Math.cos(a) * 0.04, 0.33, qz + Math.sin(a) * 0.04);
        B.add(lg, mL, leafAt(base, dir, V3(Math.cos(a) * 0.2, 1, Math.sin(a) * 0.2 + 0.5), s), i % 3 === 0 ? "#4ea86a" : i % 3 === 1 ? "#5ab874" : "#44985c");
      }
    }
    B.build(R, false);   // no cast shadows from the shell (the lamps' cups would streak the curved tiles)
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    const on = Math.max(0, lampAt(t).on);
    // the warm globes: a soft candle breath, dimming to a low ember once the night-wash lamps are on
    this.bulbs.forEach((m, i) => m.color.set("#ffe6a8").multiplyScalar(1.3 * bulbK(i, t) * (1 - 0.45 * Math.min(1, on))));
    // the night-wash globes: dark blue glass -> bright aqua ON the click (lampAt.on: the overshoot reads as the click)
    this.wash.forEach((m, i) => { const k = washLampK(i, t); m.color.set("#2a4a7a").lerp(new THREE.Color("#6aeaff"), Math.min(1, k)).multiplyScalar(1 + 1.1 * k); });
    this.ring.color.set("#fff2d0").lerp(new THREE.Color("#c8f4ff"), Math.min(1, on)).multiplyScalar(1.1 + 0.04 * Math.sin(t * 2.0));
    this.sky.color.set("#ffe0b0").lerp(new THREE.Color("#a8f0ff"), Math.min(1, on)).multiplyScalar(1.05);
  }
}
