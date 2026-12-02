// OWNER: agent b (interior). BEAN's BEDROOM props (local to ROOM; shots 1, 3, 4, 6):
//   the BED (a chunky painted kid's bed: tall blue headboard at -x with ball-knob posts, a LOW footboard (top MATTRESS_Y +
//   0.06) so his feet pop out over it, side rails, a mattress (top MATTRESS_Y) in a starry fitted sheet; duvet + pillow are
//   CAST's), the HEIGHT-CHART MARKS on the door casing (old crayon/pencil marks = his growth history, last night's at MARK_LO_Y,
//   this morning's at MARK_HI_Y drawn left -> right by markAt.hi: the stroke grows, never pops; shot 6 draws a fresh RED mark
//   at MARK_HI_Y on 1040-1050 (yesterday's morning mark is not there: a new day), marks 4 mm proud of the casing, NOINK),
//   the WALL CLOCK (hands from clockH(id, t): 7:00 -> 19:00 whizzing on the timelapse with a motion-blur fan, ~21:00 at
//   night, 7:00 next morning), the bedside table + LAMP (shade glows when on: eve 146-, the peak until the LIGHTS-OUT 474),
//   a stack of books, slippers, a ball, a floor toy rocket, the TOY BOX by the chart; shot 6 only: BREAKFAST on the toy box
//   (toast on a plate, a jam jar, a glass of milk: generic, no labels).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { V3, FPS, ROOM_BACK, BED_L, BED_LEN, BED_WID, MATTRESS_Y, CHART_L, CHART_W, CLOCK_L, MARK_LO_Y, MARK_HI_Y, markAt } from "./story";
import { Batch, tmat, cylY, cylZ, sph, boxG, torusZ } from "./body_mat";
import { rbox, mesh } from "./body_kit";
import * as D from "./props_draw";

const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); return g; };

/** the clock time (hours, 0..24) at (id, t) */
export const clockH = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return 7 + 12 * markAt(id, t).clock;
  if (id === 3) return 19.1 + (f - 445) / 1800;
  if (id === 4) return 20.9 + (f - 479) / 1800;
  if (id === 6) return 7.0 + (f - 878) / 1800;
  return 7;
};
/** the bedside lamp (0..1 on) */
export const lampOn = (id: number, f: number) => (id === 1 ? sm((f - 146) / 3) : id === 3 ? 1 - sm((f - 474) / 3) : 0);

/** the marks on the casing (y, kind, length fraction): his growth history */
const OLD_MARKS: [number, D.MarkKind, number][] = [[0.66, "orange", 0.7], [0.83, "green", 0.78], [0.98, "blue", 0.72], [1.13, "red", 0.8], [1.27, "lo", 0.85], [1.4, "blue", 0.76], [1.5, "lo", 0.88]];

export class RoomProps {
  root = new THREE.Group();
  private hiMark: Mark; private newMark: Mark; private hourH: THREE.Mesh; private minH: THREE.Mesh; private blur: THREE.Mesh; private shade: THREE.Mesh; private breakfast = new THREE.Group();
  private shadeMat: THREE.MeshPhongMaterial; private blurMat: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, B = new Batch(0.1);
    // ---------------- THE BED ----------------
    const x0 = BED_L[0] - BED_LEN / 2, x1 = BED_L[0] + BED_LEN / 2, zc = BED_L[2], z0 = zc - BED_WID / 2, z1 = zc + BED_WID / 2;
    const BLUE = "#3f7fd6", YEL = "#ffcf3e", WOOD = "#f2c27a";
    B.add(at(rbox(0.07, 0.86, BED_WID + 0.02, 0.03), x0 + 0.035, 0.6, zc), BLUE);                       // headboard panel
    B.add(at(rbox(0.09, 0.08, BED_WID + 0.12, 0.035), x0 + 0.035, 1.05, zc), YEL);                       // its top rail
    for (const z of [z0 - 0.04, z1 + 0.04]) { B.add(cylY(0.05, 1.1, x0 + 0.035, 0.55, z, 20), WOOD); B.add(sph(0.075, x0 + 0.035, 1.15, z, 1, 1, 1, 20), YEL); }
    // a cut-in moon + star on the headboard front (raised appliqué, 1.5 cm proud)
    B.add(at(cylX0(0.12, 0.015), x0 + 0.08, 0.78, zc + 0.12), "#fff1b8");
    B.add(at(starGeo(0.07, 0.032, 0.015), x0 + 0.08, 0.66, zc - 0.2, Math.PI / 2), "#fff1b8");
    const FT = MATTRESS_Y + 0.06;                                                                          // the LOW footboard top
    B.add(at(rbox(0.06, FT - 0.12, BED_WID + 0.02, 0.025), x1 - 0.03, 0.12 + (FT - 0.12) / 2, zc), BLUE);
    for (const z of [z0 - 0.04, z1 + 0.04]) { B.add(cylY(0.045, FT + 0.02, x1 - 0.03, (FT + 0.02) / 2, z, 18), WOOD); B.add(sph(0.06, x1 - 0.03, FT + 0.05, z, 1, 1, 1, 18), YEL); }
    for (const z of [z0 - 0.025, z1 + 0.025]) B.add(at(rbox(BED_LEN - 0.1, 0.17, 0.05, 0.02), BED_L[0], 0.25, z), BLUE); // side rails
    B.add(at(rbox(BED_LEN - 0.12, 0.04, BED_WID - 0.02, 0.01), BED_L[0], 0.3, zc), "#c89a5a");             // slats board (hidden)
    R.add(mesh(rbox(BED_LEN - 0.13, 0.19, BED_WID - 0.03, 0.06, 4), tmat(D.sheetTex(), "paint", 0.08), BED_L[0] + 0.005, MATTRESS_Y - 0.095, zc));
    // ---------------- bedside table + lamp + books ----------------
    const TX = -2.12, TZ = -1.55;
    B.add(at(rbox(0.42, 0.5, 0.38, 0.03), TX, 0.25, TZ), "#ffb84a");
    B.add(at(rbox(0.46, 0.035, 0.42, 0.015), TX, 0.515, TZ), "#e8963a");
    B.add(at(rbox(0.34, 0.15, 0.02, 0.01), TX, 0.33, TZ + 0.195), "#ffd27a"); B.add(sph(0.025, TX, 0.33, TZ + 0.215), "#3f7fd6", "gloss");
    B.add(cylY(0.075, 0.035, TX + 0.06, 0.55, TZ - 0.03, 24), "#3f7fd6", "gloss");
    B.add(cylY(0.013, 0.27, TX + 0.06, 0.7, TZ - 0.03, 10), "#e8e2d4", "chrome");
    B.add(at(rbox(0.16, 0.04, 0.12, 0.008), TX - 0.1, 0.553, TZ + 0.06, 0.2), "#e0463a");
    B.add(at(rbox(0.14, 0.035, 0.11, 0.008), TX - 0.1, 0.59, TZ + 0.06, -0.1), "#3aa84a");
    this.shadeMat = new THREE.MeshPhongMaterial({ color: "#ffe2a6", emissive: new THREE.Color(0, 0, 0), side: THREE.DoubleSide, shininess: 10 });
    this.shade = mesh(new THREE.CylinderGeometry(0.085, 0.15, 0.17, 32, 1, true), this.shadeMat, TX + 0.06, 0.88, TZ - 0.03); R.add(this.shade);
    // ---------------- slippers, ball, toy rocket ----------------
    for (const [x, z, a] of [[-0.32, -0.72, 0.25], [-0.15, -0.68, -0.05]] as const) {
      B.add(at(rbox(0.1, 0.055, 0.25, 0.025), x, 0.028, z, a), "#6a8ef0", "matte"); B.add(sph(0.035, x + Math.sin(a) * 0.1, 0.06, z + Math.cos(a) * 0.1, 1, 1, 1, 12), "#ffffff", "matte");
    }
    B.add(sph(0.085, -0.95, 0.085, -0.55, 1, 1, 1, 24), "#ff5a4a", "gloss"); B.add(at(torusZ(0.086, 0.012, 0, 0, 0, 32, 8), -0.95, 0.085, -0.55, 0, Math.PI / 2), "#ffe14a", "gloss");
    const RX = -2.22, RZ = -0.95;
    B.add(cylY(0.06, 0.3, RX, 0.2, RZ, 24), "#f4f2ec", "gloss"); B.add(cylY(0.0, 0.13, RX, 0.415, RZ, 24, 0.06), "#e0443a", "gloss");
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; B.add(at(boxG(0.012, 0.12, 0.08), RX + Math.sin(a) * 0.08, 0.1, RZ + Math.cos(a) * 0.08, a), "#e0443a"); }
    B.add(at(cylZ(0.025, 0.01, 0, 0, 0, 20), RX, 0.26, RZ + 0.058), "#5ab8ff", "gloss");
    // ---------------- the TOY BOX by the chart ----------------
    const BX = 0.78, BZ = -1.72;
    R.add(mesh(rbox(0.5, 0.38, 0.36, 0.025), tmat(D.toyBoxTex(), "paint", 0.06), BX, 0.19, BZ));
    B.add(at(rbox(0.54, 0.05, 0.4, 0.02), BX, 0.405, BZ), "#ffcf3e");
    // ---------------- the WALL CLOCK ----------------
    const CX = CLOCK_L[0], CY = CLOCK_L[1], CZ = CLOCK_L[2];
    B.add(cylZ(0.17, 0.05, CX, CY, CZ + 0.025, 48), "#e8503a", "gloss");
    B.add(torusZ(0.165, 0.018, CX, CY, CZ + 0.052, 64, 10), "#ffcf3e", "gloss");
    R.add(mesh(new THREE.CircleGeometry(0.152, 64), tmat(D.clockTex(), "paint", 0.12), CX, CY, CZ + 0.0515, false));
    const hand = (len: number, w: number, z: number, col: string) => { const g = new THREE.BoxGeometry(w, len, 0.006); g.translate(0, len / 2 - 0.02, 0); const m = mesh(g, new THREE.MeshPhongMaterial({ color: col }), CX, CY, CZ + z, false); R.add(m); return m; };
    this.hourH = hand(0.09, 0.018, 0.058, "#241726"); this.minH = hand(0.13, 0.011, 0.064, "#241726");
    B.add(cylZ(0.016, 0.02, CX, CY, CZ + 0.068, 16), "#e8503a", "gloss");
    this.blurMat = new THREE.MeshBasicMaterial({ color: "#3a3040", transparent: true, opacity: 0, depthWrite: false });
    this.blur = new THREE.Mesh(new THREE.CircleGeometry(0.125, 48), this.blurMat); this.blur.position.set(CX, CY, CZ + 0.061); this.blur.layers.set(NOINK); this.blur.renderOrder = 3; R.add(this.blur);
    // ---------------- the HEIGHT-CHART MARKS (4 mm proud of the casing front, NOINK, alpha-cut strokes) ----------------
    // each mark = a WALL run (left of the casing, 3 mm off the wall: it sticks out past BEAN's head so it reads) + the CASING
    // run (4 mm proud of the casing front); drawn left -> right as one stroke (wall part first)
    const MZ = CHART_L[2] + 0.004, CX0 = CHART_L[0] - CHART_W / 2, WZ = ROOM_BACK + 0.003;
    // (qa) the morning + evening marks also run RIGHT across the jamb + onto the door (MARK_DOOR): BEAN's head hides the casing
    // + the short wall run, so the door run is what READS beside his head (the zoom bubble's tail + the "1 cm" tag point at its end)
    const JX0 = CHART_L[0] + CHART_W / 2, DZ = ROOM_BACK - 0.1 + 0.036;
    const markMesh = (kind: D.MarkKind, y: number, wallLen: number, th: number, dz = 0, door = 0): Mark => {
      const mk = (x: number, z: number) => {
        const g = new THREE.PlaneGeometry(1, 1); g.translate(0.5, 0, 0);
        const m = new THREE.Mesh(g, tmat(D.markTex(kind), "matte", 0.15, { alphaTest: 0.45 }));
        m.position.set(x, y, z + dz); m.scale.set(0.001, th, 1); m.layers.set(NOINK); m.frustumCulled = false; R.add(m); return m;
      };
      const seg: [THREE.Mesh[], number][] = [[[mk(CX0 - wallLen, WZ)], wallLen], [[mk(CX0 + 0.006, MZ)], CHART_W - 0.012]];
      if (door > 0) { // a BOLD stroke on a white chalk underlay so it reads on the blue door, morning or evening
        const mkD = (x: number, z: number) => { const u = mk(x, z - 0.0015); u.material = tmat(D.markTex("chalk"), "matte", 0.15, { alphaTest: 0.45 }); u.scale.y = th * 4.4; const o = mk(x, z); o.scale.y = th * 2.8; return [u, o]; };
        seg.push([mkD(JX0 - 0.002, ROOM_BACK + 0.003), 0.044], [mkD(JX0 + 0.04, DZ), door]);
      }
      const mark = { seg };
      setMark(mark, 1); return mark;
    };
    for (const [y, k, l] of OLD_MARKS) markMesh(k, y, 0.05 * l, 0.012);
    markMesh("lo", MARK_LO_Y, MARK_WALL, 0.026, 0, MARK_DOOR);
    this.hiMark = markMesh("red", MARK_HI_Y, MARK_WALL, 0.03, 0, MARK_DOOR);
    this.newMark = markMesh("red", MARK_HI_Y, MARK_WALL, 0.032, 0.001, MARK_DOOR);
    // ---------------- BREAKFAST on the toy box (shot 6) ----------------
    const K = new Batch(0.12), TY = 0.43;
    K.add(cylY(0.12, 0.016, BX - 0.07, TY + 0.008, BZ + 0.02, 40), "#fbfbf6", "gloss"); K.add(at(torusZ(0.112, 0.008, 0, 0, 0, 48, 8), BX - 0.07, TY + 0.017, BZ + 0.02, 0, Math.PI / 2), "#4a8ae0", "gloss");
    for (const [dy, a, dx] of [[0.03, 0.2, 0], [0.052, -0.35, 0.015]] as const) {
      K.add(at(rbox(0.12, 0.022, 0.115, 0.03), BX - 0.07 + dx, TY + dy, BZ + 0.02, a), "#a8642a");
      K.add(at(rbox(0.1, 0.024, 0.095, 0.025), BX - 0.07 + dx, TY + dy + 0.002, BZ + 0.02, a), "#f2c46a");
    }
    K.add(at(rbox(0.035, 0.014, 0.025, 0.006), BX - 0.06, TY + 0.071, BZ + 0.03, 0.4), "#fff0a0", "gloss");
    K.add(cylY(0.034, 0.12, BX + 0.15, TY + 0.06, BZ - 0.06, 28), "#fffdf6", "gloss");                  // the milk
    K.add(cylY(0.03, 0.065, BX + 0.12, TY + 0.033, BZ + 0.09, 24), "#d8304a", "gloss");                 // the jam jar
    K.add(cylY(0.034, 0.02, BX + 0.12, TY + 0.075, BZ + 0.09, 24), "#f4f4f4");
    K.build(this.breakfast); R.add(this.breakfast);
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const f = t * FPS, M = markAt(id, t);
    // the morning marks: shot 1's pencil mark (stays through shots 3 + 4), shot 6's fresh red mark
    const hi1 = id === 6 ? 0 : M.hi, hi6 = id === 6 ? M.hi : 0;
    setMark(this.hiMark, hi1); setMark(this.newMark, hi6);
    // the clock: hands + a motion-blur fan while they whizz
    const h = clockH(id, t), h0 = clockH(id, t - 1 / FPS), speed = Math.abs(h - h0) * 360; // minute-hand degrees per frame
    this.minH.rotation.z = -(h % 1) * Math.PI * 2; this.hourH.rotation.z = -((h % 12) / 12) * Math.PI * 2;
    this.blurMat.opacity = 0.35 * sm((speed - 8) / 30); this.blur.visible = this.blurMat.opacity > 0.01;
    // the lamp shade glow
    const on = lampOn(id, f);
    this.shadeMat.emissive.setRGB(1.5 * on, 1.05 * on, 0.45 * on);
    this.breakfast.visible = id === 6;
  }
}

// ---------------- the marks ----------------
/** how far (m) the morning + evening marks run onto the wall left of the casing (past BEAN's head silhouette) */
export const MARK_WALL = 0.2;
/** (qa) how far (m) the morning + evening marks run onto the DOOR right of the jamb (ends left of the dino poster) */
export const MARK_DOOR = 0.3;
/** the world-local point (ROOM) at the visible END of the morning/evening marks on the door, at height y */
export const markEnd = (y: number): V3 => [CHART_L[0] + CHART_W / 2 + 0.04 + MARK_DOOR - 0.03, y, ROOM_BACK - 0.06];
type Mark = { seg: [THREE.Mesh[], number][] };
/** draw a mark to progress u (0..1) along its runs (wall -> casing -> jamb -> door), one growing stroke */
function setMark(m: Mark, u: number) {
  let L = m.seg.reduce((a, [, l]) => a + l, 0) * u;
  for (const [ms, l] of m.seg) { const a = Math.max(0, Math.min(l, L)); L -= l; for (const mesh of ms) { mesh.visible = a > 0.002; mesh.scale.x = Math.max(0.001, a); } }
}
// ---------------- small geometry helpers ----------------
/** a disc facing +x (r, thickness) */
function cylX0(r: number, th: number) { const g = new THREE.CylinderGeometry(r, r, th, 32); g.rotateZ(Math.PI / 2); return g; }
/** a flat 5-point star (extruded, facing +z before rotation) */
function starGeo(R: number, r: number, th: number) {
  const s = new THREE.Shape();
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, q = k % 2 ? r : R; if (k === 0) s.moveTo(Math.cos(a) * q, -Math.sin(a) * q); else s.lineTo(Math.cos(a) * q, -Math.sin(a) * q); }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.translate(0, 0, -th / 2);
  return g.toNonIndexed();
}
export type { V3 };
