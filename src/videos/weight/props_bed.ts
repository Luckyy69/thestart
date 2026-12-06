// OWNER: agent b (interior). THE BEDROOM's props (roots LOCAL to BED; props.ts adds them to the bed group).
//   BedProps    THE BED side-on against the back wall (a honey-wood frame on legs high enough to peer under, the mattress, a LOW
//               headboard at the screen-right pillow end (its top stays under the curtains' hem), a footboard), THE PILLOW (PILLOW_L),
//               two duvets: MADE (shots 1-6: a puffy patchwork duvet, a smooth rounded front edge and a smooth DRAPE down to 0.24 m
//               off the floor: the droplets walk its front edge + slide down it on CONGA_PATH) and THROWN BACK (shots 7 + 10: bunched at
//               the foot end, the bare striped sheet where BEAN stands at TURN_STAND). Under the bed: a lone striped sock + a dust bunny
//               (what the flashlight finds in shot 3). A teddy leaning on the footboard (floor), a laundry basket, slippers.
//   Curtains    two navy STAR-PRINT curtains on a brass rail at CURTAIN_Y: ONE dynamic mesh per panel (folds = vertex offsets + fold
//               shading), outer edge at the rail end, inner edge EXACTLY at curtainEdge(id, t, side) (BEAN's hands ride it in THE TURN);
//               the folds deepen as a panel bunches; in the fling the hem lags behind the hand + settles (a damped swing, pure in t).
//               Closed: a 6 cm gap at the window centre (the dawn sliver); open: bunched beyond the window edges (the opening clear).
//   Nightstand  the bedside table (NIGHTSTAND_L), THE LAMP (a warm self-lit shade when lampOn, a cream shade when off), THE ALARM CLOCK
//               (ALARM_L: a cute twin-bell clock facing the camera, hands on alarmHours: hour + minute 6 mm apart), a glass of water.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import {
  BED_C, BED_W, BED_D, BED_Y, PILLOW_L, WINDOW_L, WINDOW_W, CURTAIN_Y, NIGHTSTAND_L, NIGHTSTAND_Y, ALARM_L, WT_PAL,
} from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, rod3, glassMesh, glowSprite } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { duvetTex, pillowTex, sheetTex, curtainTex, clockFaceTex, INK } from "./body_art";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** a textured painted material that also takes vertex colours (fold shading) */
const MC = new Map<string, THREE.MeshPhongMaterial>();
export const vtmat = (map: THREE.Texture, glow = 0.22, side: THREE.Side = THREE.FrontSide) => {
  const k = map.uuid + glow + side;
  let m = MC.get(k);
  if (!m) { m = twoTone(new THREE.MeshPhongMaterial({ map, vertexColors: true, shininess: 6, specular: new THREE.Color(0.04, 0.04, 0.04), side, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map })); MC.set(k, m); }
  return m;
};
/** a soft solid extruded along x from x0 to x1 out of a closed (z, y) outline: its caps + sides keep their texture (repeat rx, ry per m) */
const slab = (pts: [number, number][], x0: number, x1: number, map: THREE.Texture, bevel = 0.02) => {
  const s = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0 - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 12, steps: 1 });
  g.translate(0, 0, bevel); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0);
  const m = new THREE.Mesh(g, tmat(map, "matte", 0.24)); m.castShadow = m.receiveShadow = true; return m;
};
/** a smooth closed outline through control points (a Catmull-Rom loop sampled n times) */
const loop = (cp: [number, number][], n = 64): [number, number][] => {
  const c = new THREE.CatmullRomCurve3(cp.map(([a, b]) => new THREE.Vector3(a, b, 0)), true, "centripetal");
  return c.getSpacedPoints(n).slice(0, n).map((p) => [p.x, p.y]);
};

// ===================================================================== THE BED
export const BED_LEG = 0.2;      // the frame's underside (the gap under the bed the flashlight peers into)
export const DRAPE_Y = 0.24;     // the made duvet's hem height
export class BedProps {
  root = new THREE.Group();
  private made = new THREE.Group(); private thrown = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.26), [cx, , cz] = BED_C, hw = BED_W / 2, hd = BED_D / 2, wood = "#c8844a", wdk = "#8a5432";
    // the frame (rails 0.2-0.32) on four legs, the mattress (0.32 -> BED_Y)
    B.add(rbox(BED_W, 0.12, BED_D + 0.04, 0.025).translate(cx, BED_LEG + 0.06, cz), wood, "paint");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(rbox(0.07, BED_LEG + 0.02, 0.07, 0.015).translate(cx + sx * (hw - 0.06), (BED_LEG + 0.02) / 2, cz + sz * (hd - 0.02)), wdk, "paint");
    B.add(rbox(BED_W - 0.06, BED_Y - 0.32, BED_D - 0.02, 0.05).translate(cx, (0.32 + BED_Y) / 2, cz), "#dfe6ff", "paint");
    // the LOW headboard (screen-right, top 0.9: under the curtains' hem) + the footboard; round caps; brass knobs
    B.add(rbox(0.07, 0.86, BED_D + 0.06, 0.03).translate(cx + hw + 0.02, 0.43, cz), wood, "paint");
    B.add(cylZ(0.045, BED_D + 0.1, cx + hw + 0.02, 0.87, cz, 16), wdk, "paint");
    B.add(rbox(0.07, 0.66, BED_D + 0.06, 0.03).translate(cx - hw - 0.02, 0.33, cz), wood, "paint");
    B.add(cylZ(0.042, BED_D + 0.1, cx - hw - 0.02, 0.67, cz, 16), wdk, "paint");
    for (const s of [-1, 1]) { B.add(sph(0.04, cx + hw + 0.02, 0.87, cz + s * (hd + 0.07), 1, 1, 1, 12), "#e2b04a", "brass"); B.add(sph(0.038, cx - hw - 0.02, 0.67, cz + s * (hd + 0.07), 1, 1, 1, 12), "#e2b04a", "brass"); }
    // a heart cut-out on the footboard (a little painted heart)
    const hs = new THREE.Shape(); hs.moveTo(0, -0.07); hs.bezierCurveTo(-0.12, 0.0, -0.06, 0.09, 0, 0.035); hs.bezierCurveTo(0.06, 0.09, 0.12, 0.0, 0, -0.07);
    B.add(new THREE.ExtrudeGeometry(hs, { depth: 0.01, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(cx - hw - 0.058, 0.45, cz), "#ff8aa8", "gloss");
    // UNDER THE BED: a lone striped sock + a dust bunny (the flashlight's find)
    const sx0 = cx - 0.62, sz0 = cz + 0.12;
    for (let k = 0; k < 5; k++) B.add(cylX(0.032, 0.05, sx0 + k * 0.045, 0.032, sz0, 12), k % 2 ? "#ffffff" : "#ff6a5a", "matte");
    B.add(sph(0.04, sx0 + 0.23, 0.036, sz0 + 0.03, 1.4, 0.8, 1, 12), "#ff6a5a", "matte");
    B.add(sph(0.05, sx0 - 0.2, 0.035, sz0 - 0.15, 1.2, 0.7, 1, 10), "#b8b0c0", "matte");
    for (let k = 0; k < 4; k++) B.add(sph(0.022, sx0 - 0.2 + Math.cos(k * 1.7) * 0.05, 0.05, sz0 - 0.15 + Math.sin(k * 1.7) * 0.04, 1, 1, 1, 8), "#c8c0d0", "matte");
    // a teddy leaning on the footboard (on the floor, beside the bed's foot: clear of the search spot)
    const [ex, ey, ez] = [cx - hw - 0.2, 0, cz - 0.3];
    B.add(sph(0.12, ex, ey + 0.12, ez, 1, 1.05, 0.9, 16), "#c8884a", "matte"); B.add(sph(0.1, ex, ey + 0.31, ez + 0.01, 1, 1, 1, 16), "#c8884a", "matte");
    for (const s of [-1, 1]) { B.add(sph(0.04, ex + s * 0.075, ey + 0.39, ez, 1, 1, 0.6, 10), "#c8884a", "matte"); B.add(sph(0.045, ex + s * 0.1, ey + 0.04, ez + 0.08, 1, 0.8, 1.2, 10), "#c8884a", "matte"); B.add(sph(0.04, ex + s * 0.13, ey + 0.16, ez + 0.03, 1, 1.3, 1, 10), "#c8884a", "matte"); }
    B.add(sph(0.045, ex, ey + 0.29, ez + 0.09, 1, 0.8, 0.8, 10), "#f0d8b0", "matte"); B.add(sph(0.015, ex, ey + 0.305, ez + 0.13, 1, 1, 1, 8), INK, "gloss");
    for (const s of [-1, 1]) B.add(sph(0.014, ex + s * 0.04, ey + 0.345, ez + 0.085, 1, 1, 1, 8), INK, "gloss");
    B.add(sph(0.032, ex, ey + 0.225, ez + 0.09, 1.7, 0.8, 0.8, 10), "#e0404a", "gloss");
    // slippers (rug, under the head end) + a laundry basket (back-left corner) with a towel
    for (const [ox, rot] of [[0.62, 0.25], [0.8, -0.12]] as [number, number][]) {
      B.add(rbox(0.12, 0.06, 0.26, 0.03).rotateY(rot).translate(cx + ox, 0.03, cz + hd + 0.42), "#86a8e6", "paint");
      B.add(sph(0.045, cx + ox + Math.sin(rot) * 0.08, 0.075, cz + hd + 0.42 + Math.cos(rot) * 0.08, 1, 0.8, 1, 10), "#ffffff", "matte");
    }
    B.add(cylY(0.22, 0.42, -2.35, 0.21, -2.0, 24, 0.19), "#e8c878", "matte");
    for (let k = 0; k < 5; k++) B.add(new THREE.TorusGeometry(0.2 + k * 0.006, 0.008, 6, 32).rotateX(Math.PI / 2).translate(-2.35, 0.06 + k * 0.08, -2.0), "#c8a050", "paint");
    B.add(sph(0.18, -2.35, 0.43, -2.0, 1, 0.45, 1, 16), "#ff9ab0", "matte");
    B.build(R);
    // the bare sheet (seen in 7 + 10 where the duvet is thrown back) + the pillow
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(BED_W - 0.1, BED_D - 0.06), tmat(sheetTex(), "matte", 0.24)); sh.rotation.x = -Math.PI / 2; sh.position.set(cx, BED_Y + 0.006, cz); sh.receiveShadow = true; R.add(sh);
    // (its front stays BEHIND the sleeping head card at HEADLIE_L: nothing in front of his face)
    const pil = new THREE.Mesh(rbox(0.46, 0.15, 0.48, 0.07, 4), tmat(pillowTex(), "matte", 0.28)); pil.position.set(PILLOW_L[0], BED_Y + 0.075, cz - hd + 0.28); pil.castShadow = pil.receiveShadow = true; R.add(pil);
    // ---- the MADE duvet: a smooth puffy slab, a rounded front edge, the DRAPE down to DRAPE_Y (flaring a little forward) ----
    const fz = cz + hd, by = BED_Y;
    const made = loop([
      [cz - hd + 0.02, by - 0.02], [cz - hd + 0.12, by + 0.08], [cz - 0.2, by + 0.1], [fz - 0.25, by + 0.1], [fz - 0.06, by + 0.085], [fz + 0.025, by + 0.03],
      [fz + 0.05, by - 0.08], [fz + 0.085, DRAPE_Y + 0.08], [fz + 0.11, DRAPE_Y + 0.005], [fz + 0.075, DRAPE_Y - 0.005], [fz + 0.045, DRAPE_Y + 0.08],
      [fz + 0.012, by - 0.08], [fz - 0.02, by - 0.005], [fz - 0.25, by + 0.015], [cz - hd + 0.12, by + 0.01],
    ]);
    const dt = duvetTex().clone(); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(0.85, 0.85); dt.needsUpdate = true;
    this.made.add(slab(made, cx - hw + 0.04, cx + 0.42, dt, 0.03));
    // ---- the THROWN-BACK duvet: rolled up into a soft fat squashy sausage at the foot end, toward the back (bare sheet in front) ----
    {
      const L = 0.62, prof: THREE.Vector2[] = [];
      for (let k = 0; k <= 28; k++) { const u = k / 28, e = 2 * u - 1; prof.push(new THREE.Vector2(Math.max(0.001, 0.15 * Math.pow(1 - Math.pow(Math.abs(e), 4), 0.35) * (1 + 0.07 * Math.sin(u * 9))), u * L)); }
      const hg = new THREE.LatheGeometry(prof, 36).rotateZ(-Math.PI / 2).scale(1, 0.85, 1.75).translate(cx - hw + 0.06, by + 0.12, cz - 0.12);
      const ht = duvetTex().clone(); ht.wrapS = ht.wrapT = THREE.RepeatWrapping; ht.repeat.set(2, 0.7); ht.needsUpdate = true;
      const hm = new THREE.Mesh(hg, tmat(ht, "matte", 0.24)); hm.castShadow = hm.receiveShadow = true; this.thrown.add(hm);
    }
    R.add(this.made, this.thrown);
    fin(R);
  }
  /** made = 1 for shots 1-6, 0 for 7 + 10 (the duvet thrown back) */
  update(made: boolean) { this.made.visible = made; this.thrown.visible = !made; }
}

// ===================================================================== THE CURTAINS
export const RAIL = { half: 1.02, z: WINDOW_L[2] + 0.12, hem: 1.0 };
const NU = 36, NV = 22;
class Panel {
  mesh: THREE.Mesh; private pos: Float32Array; private col: Float32Array; private key = "";
  constructor(readonly side: -1 | 1) {
    const g = new THREE.BufferGeometry(), n = (NU + 1) * (NV + 1);
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2), idx: number[] = [];
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const k = j * (NU + 1) + i; uv[k * 2] = (i / NU) * 2.0; uv[k * 2 + 1] = (1 - j / NV) * 2.6; }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; if (side > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(this.col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, vtmat(curtainTex(), 0.2, THREE.DoubleSide)); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  /** xi = the inner edge x at the hand height; lag = the hem's extra x offset (the swing) */
  set(xi: number, lag: number) {
    const key = xi.toFixed(4) + "|" + lag.toFixed(4);
    if (key === this.key) return;
    this.key = key;
    const s = this.side, xo = s * (RAIL.half - 0.03), yt = CURTAIN_Y - 0.03, yb = RAIL.hem, yh = BED_Y + 1.0;
    const width = Math.abs(xo - xi), bunch = 1 - width / (RAIL.half - 0.06);   // 0 = spread over the window, 1 = fully bunched
    const amp = 0.03 + 0.07 * Math.max(0, bunch), folds = 6.5;
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, y = yt + (yb - yt) * v, w = sm((yh - y) / (yh - yb)) * (y < yh ? 1 : 0);
      const xin = xi + lag * w;
      for (let i = 0; i <= NU; i++) {
        const u = i / NU, k = (j * (NU + 1) + i) * 3, x = xo + (xin - xo) * u;
        const ph = u * folds * TAU + 0.6 * Math.sin(y * 2.2 + s), f = 0.5 + 0.5 * Math.sin(ph);
        const edge = Math.min(1, u * 8, (1 - u) * 14);      // the inner edge + the outer edge hang flat (the hand grips a clean edge)
        this.pos[k] = x; this.pos[k + 1] = y + (j === 0 ? 0 : 0.004 * Math.sin(ph)); this.pos[k + 2] = RAIL.z + 0.012 + amp * f * (0.35 + 0.65 * edge) + 0.01 * (1 - v);
        const c = 0.72 + 0.28 * f; this.col[k] = c; this.col[k + 1] = c; this.col[k + 2] = c;
      }
    }
    const g = this.mesh.geometry; g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  }
}
export class Curtains {
  root = new THREE.Group();
  private panels: Panel[] = [new Panel(-1), new Panel(1)]; private rings: THREE.InstancedMesh;
  constructor() {
    const R = this.root, B = new Batch(0.28), z = RAIL.z, y = CURTAIN_Y;
    // the brass rail + round finials + two wall brackets
    B.add(cylX(0.016, RAIL.half * 2 + 0.06, 0, y, z, 12), "#e2b04a", "brass");
    for (const s of [-1, 1]) {
      B.add(sph(0.034, s * (RAIL.half + 0.06), y, z, 1, 1, 1, 14), "#e2b04a", "brass");
      B.add(rod3([s * (RAIL.half - 0.08), y, z], [s * (RAIL.half - 0.08), y + 0.02, WINDOW_L[2] + 0.005], 0.012, 8), "#c8923a", "brass");
      B.add(cylZ(0.03, 0.012, s * (RAIL.half - 0.08), y + 0.02, WINDOW_L[2] + 0.008, 14), "#c8923a", "brass");
    }
    B.build(R);
    for (const p of this.panels) R.add(p.mesh);
    this.rings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.024, 0.006, 6, 14), twoTone(new THREE.MeshPhongMaterial({ color: "#e2b04a", shininess: 80, emissive: new THREE.Color("#e2b04a").multiplyScalar(0.25) })), 16);
    this.rings.frustumCulled = false; R.add(this.rings);
    fin(R);
  }
  /** xi = the two inner-edge x (left, right) at the hand height, lag = the hem swing (+ = toward the panel's outer end) */
  update(xiL: number, xiR: number, lag: number) {
    this.panels[0].set(xiL, -lag); this.panels[1].set(xiR, lag);
    const m = new THREE.Matrix4();
    for (let k = 0; k < 16; k++) {
      const s = k < 8 ? -1 : 1, u = (k % 8) / 7, xo = s * (RAIL.half - 0.03), xi = s < 0 ? xiL : xiR;
      m.makeTranslation(xo + (xi - xo) * u, CURTAIN_Y - 0.012, RAIL.z);
      this.rings.setMatrixAt(k, m);
    }
    this.rings.instanceMatrix.needsUpdate = true;
  }
}

// ===================================================================== THE NIGHTSTAND, THE LAMP, THE ALARM CLOCK
export const CLOCK = { r: 0.105, y: ALARM_L[1] + 0.04 + 0.105, faceZ: ALARM_L[2] + 0.045 };
export const LAMP = { x: NIGHTSTAND_L[0] + 0.12, z: NIGHTSTAND_L[2] - 0.1, bulbY: NIGHTSTAND_Y + 0.38 };
export class Nightstand {
  root = new THREE.Group();
  private hour: THREE.Mesh; private min: THREE.Mesh; private shadeOn: THREE.Mesh; private shadeOff: THREE.Mesh; private halo: THREE.Sprite;
  constructor() {
    const R = this.root, B = new Batch(0.28), [nx, , nz] = NIGHTSTAND_L, NY = NIGHTSTAND_Y;
    // the table: a top, a body with a drawer + knob, four tapered legs
    B.add(rbox(0.5, 0.04, 0.42, 0.012).translate(nx, NY - 0.02, nz), "#e8b07a", "paint");
    B.add(rbox(0.46, 0.3, 0.38, 0.02).translate(nx, NY - 0.19, nz), "#d89a6a", "paint");
    B.add(rbox(0.38, 0.12, 0.012, 0.01).translate(nx, NY - 0.12, nz + 0.193), "#c8844a", "paint");
    B.add(sph(0.022, nx, NY - 0.12, nz + 0.205, 1, 1, 1, 10), "#e2b04a", "brass");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(cylY(0.022, NY - 0.34, nx + sx * 0.19, (NY - 0.34) / 2, nz + sz * 0.15, 10, 0.016), "#a86a3a", "paint");
    // THE ALARM CLOCK: a red drum on two little feet, twin bells + a hammer, a chrome bezel
    const [ax, , az] = ALARM_L, cy = CLOCK.y, r = CLOCK.r, fz = CLOCK.faceZ;
    B.add(cylZ(r + 0.012, 0.075, ax, cy, fz - 0.045, 32), "#e0404a", "gloss");
    B.add(new THREE.TorusGeometry(r + 0.006, 0.01, 8, 36).translate(ax, cy, fz - 0.006), "#e0e4ec", "chrome");
    for (const s of [-1, 1]) {
      B.add(rod3([ax + s * 0.05, cy - r * 0.7, fz - 0.045], [ax + s * 0.075, NY + 0.005, fz - 0.045], 0.01, 8), "#c8ccd8", "chrome");
      B.add(sph(0.016, ax + s * 0.075, NY + 0.012, fz - 0.045, 1, 0.7, 1, 10), "#3a3440", "rubber");
      B.add(new THREE.SphereGeometry(0.05, 20, 10, 0, TAU, 0, Math.PI / 2).rotateZ(s * 0.55).translate(ax + s * 0.075, cy + r + 0.01, fz - 0.045), "#ffd84a", "brass");
      B.add(rod3([ax + s * 0.04, cy + r - 0.005, fz - 0.045], [ax + s * 0.07, cy + r + 0.02, fz - 0.045], 0.007, 6), "#c8ccd8", "chrome");
    }
    B.add(rod3([ax, cy + r, fz - 0.045], [ax, cy + r + 0.07, fz - 0.045], 0.006, 6), "#c8ccd8", "chrome");
    B.add(sph(0.014, ax, cy + r + 0.075, fz - 0.045, 1, 1, 1, 8), "#c8ccd8", "chrome");
    // THE LAMP: a round ceramic base + a brass stem (the shade below)
    B.add(sph(0.08, LAMP.x, NY + 0.07, LAMP.z, 1, 0.85, 1, 20), "#5ab8a8", "gloss");
    B.add(cylY(0.012, 0.22, LAMP.x, NY + 0.24, LAMP.z, 8), "#e2b04a", "brass");
    B.build(R);
    // the clock face (6 mm proud of the bezel plane) + the hands (6 mm apart) + a centre cap
    const face = new THREE.Mesh(new THREE.CircleGeometry(r, 40), tmat(clockFaceTex(), "gloss", 0.4)); face.position.set(ax, cy, fz); R.add(face);
    const hm = new THREE.MeshBasicMaterial({ color: INK });
    this.hour = new THREE.Mesh(new THREE.PlaneGeometry(0.016, 0.058).translate(0, 0.022, 0), hm); this.hour.position.set(ax, cy, fz + 0.006); R.add(this.hour);
    this.min = new THREE.Mesh(new THREE.PlaneGeometry(0.011, 0.084).translate(0, 0.034, 0), hm); this.min.position.set(ax, cy, fz + 0.012); R.add(this.min);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.01, 16), new THREE.MeshBasicMaterial({ color: "#e0404a" })); cap.position.set(ax, cy, fz + 0.018); R.add(cap);
    // the shade: lit (warm, self-lit) / off (cream, lit by the room)
    const sg = new THREE.CylinderGeometry(0.1, 0.15, 0.17, 28, 1, true);
    this.shadeOn = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 0.88, 0.52), side: THREE.DoubleSide, toneMapped: false }));
    this.shadeOff = new THREE.Mesh(sg, twoTone(new THREE.MeshLambertMaterial({ color: "#fff0d0", side: THREE.DoubleSide })));
    for (const m of [this.shadeOn, this.shadeOff]) { m.position.set(LAMP.x, LAMP.bulbY, LAMP.z); R.add(m); }
    this.halo = glowSprite("wtb_lamphalo", "rgba(255,214,150,0.55)", "rgba(255,180,100,0.16)"); this.halo.position.set(LAMP.x, LAMP.bulbY, LAMP.z + 0.04); this.halo.scale.set(0.8, 0.8, 1); R.add(this.halo);
    // a glass of water
    R.add(glassMesh(cylY(0.032, 0.11, nx - 0.17, NY + 0.055, nz + 0.1, 18), "#d8f0ff", 0.25, 0.6));
    const wb = new THREE.Mesh(cylY(0.028, 0.07, nx - 0.17, NY + 0.04, nz + 0.1, 18), new THREE.MeshBasicMaterial({ color: "#9ad8ff", transparent: true, opacity: 0.55 })); wb.renderOrder = 3; R.add(wb);
    fin(R);
  }
  update(hours: number, lamp: number) {
    const h = ((hours % 12) + 12) % 12;
    this.hour.rotation.z = -(h / 12) * TAU; this.min.rotation.z = -(h % 1) * TAU;
    this.shadeOn.visible = lamp > 0.5; this.shadeOff.visible = lamp <= 0.5; this.halo.visible = lamp > 0.5;
  }
}
void WT_PAL; void WINDOW_W;
