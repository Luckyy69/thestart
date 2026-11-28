// OWNER: sets agent. "Bubble Pop": the sunny school LIBRARY (shots 1, 3), the doctor's home STUDY (shot 5) and the
// IG NOBEL STAGE (shot 6). Layout (story.ts header): LIB = (0,0,0), STUDY = (2000,0,0), STAGE = (3000,0,0).
//
// Each place lights itself with its OWN shader rig (sets_kit.ts imat; technique funny/sets.ts): the low sun reaches a
// surface only if its ray toward the sun passes a window aperture (analytic, per pixel), so the sun lays sharp
// window-shaped stripes on floors, tables and walls; the rest sits in a cool sky ambient + warm bounce point lights.
//   LIB    three tall ARCHED windows in the right wall (x +3.6; glazing bars, a sill plant whose leaves print into the
//          stripes): long honey stripes across the floor, the reading table and BEAN; the back wall = floor-to-ceiling
//          bookshelves in blue shade. Middle window -> table + BEAN, back window -> readers + librarian.
//          Peak (shot 3): the same room under a hard bubble-CYAN key, magenta-navy shade.
//   STUDY  the RIGHT-wall window (x +2.8) with VENETIAN BLINDS (16 slats = 16 rows in the aperture): a late amber sun
//          (STUDY_SUN) rakes hard stripes. Teal shade, a warm desk lamp. xray: the room drops dim, the LIGHTBOX glows cold (lightboxOn: a
//          deterministic 2-flicker stutter) and throws a cold light on the doctor + desk. Stripes cross the desk, the
//          doctor and the back wall below the clock + lightbox.
//   STAGE  a warm follow-SPOT from the back of the house, front-left (STAGE_SPOT), onto the winner's mark (a hard round pool on the
//          deck), footlights, a deep blue house of red plush seats + cardboard audience cut-outs (seen from behind).
//          The pool carries the world shadow map (the doctor's + presenter's shadows inside the pool).
// SUNS: every rig sun = looks.ts SUN_BEARING / SUN_EL (world bearing + elevation per place). When the world sun of the
// shot matches (within 4 deg, always with the current looks.ts) the set reads the world shadow map: cards + furniture
// cast long shadows inside the window stripes / the spot pool.
// Looks: rigs per look (lib / peak / study / xray / stage), blended through LOOK_RAMPS exactly like world.lookAt.
// Cut-out planes (book spines, audience, SHHH sign, rug) live on NOINK: their outlines are painted.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, LIB, STUDY, STAGE, V3, CLOCK_L, LIGHTBOX_L, studyAt, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, FPS, BEAT } from "./story";
import { LOOKS, SUN_BEARING, SUN_EL } from "./looks";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, setAperture, mixRec, Glows } from "./sets_kit";
import * as TX from "./sets_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** library: BEAN's reading table (local to LIB): top y, x/z extents. BEAN sits behind it (z -0.85). */
export const TABLE = { x0: -1.6, x1: 1.6, z0: -0.45, z1: 0.45, y: 0.74 };
/** library: the second table behind (the two readers), the librarian's desk, the back shelf wall, the right window wall */
export const BACK_TABLE = { x0: -1.4, x1: 1.4, z0: -2.15, z1: -1.65, y: 0.74 };
export const LIB_DESK: V3 = at(LIB, -1.3, 0, -2.6);
export const LIB_SHELF_Z = -3.2, LIB_WIN_X = 3.6;
/** windows (for lightfx.ts beams): centre, width, height, inward normal */
export type Win = { place: "lib" | "study"; c: V3; w: number; h: number; n: V3; blinds?: boolean };
export const WINDOWS: Win[] = [
  ...[-2.0, 0.0, 2.0].map((z): Win => ({ place: "lib", c: at(LIB, LIB_WIN_X, 1.9, z), w: 1.0, h: 2.4, n: [-1, 0, 0] })),
  { place: "study", c: at(STUDY, 2.8, 1.5, -0.6), w: 1.1, h: 1.3, n: [-1, 0, 0], blinds: true }, // venetian blinds: striped beam
];
/** study: the desk (local to STUDY), the back wall front face, the left-wall doorway MOM enters through */
export const DESK = { x0: -0.85, x1: 0.85, z0: -1.1, z1: -0.4, y: 0.76 };
export const STUDY_WALL_Z = -2.1;
export const STUDY_DOOR = { x: -2.8, z0: 0.5, z1: 1.4, h: 2.05 };
/** study: the wall CLOCK face centre (facing +z, radius 0.22): the shot 4 -> 5 portal lands here (story CLOCK_L) */
export const CLOCK_AT: V3 = at(STUDY, ...CLOCK_L);
export const CLOCK_R = 0.22;
/** study: the X-RAY LIGHTBOX face centre + size (facing +z): props clips the two films on it, fx stamps the checks */
export const LIGHTBOX_AT: V3 = at(STUDY, ...LIGHTBOX_L);
export const LIGHTBOX_SIZE: [number, number] = [1.3, 0.6];
/** stage: the deck top height, front edge, podium, banner centre; the audience floor is y 0 for z > STAGE_FRONT */
export const STAGE_Y = 0.8, STAGE_FRONT = 1.0;
export const PODIUM_AT: V3 = at(STAGE, -1.2, STAGE_Y, -0.6);
export const BANNER_AT: V3 = at(STAGE, 0, 3.3, -2.9);
/** stage: audience seat rows (local z of each row, seat height 0.45); BEAN sits in row 0 */
export const SEAT_ROWS = [2.3, 3.2, 4.1, 5.0];
/** (added) the lightbox glow 0..1 actually shown: studyAt.lightbox with a deterministic 2-flicker stutter in its first
 *  0.3 s. props (films lit from behind) + lightfx (glow spill) may read it so everything flickers together. */
export const lightboxOn = (id: number, t: number) => {
  if (id !== 5) return 0;
  const u = (t - BEAT.lightbox / FPS) / 0.3;
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return [0.55, 0.08, 0.8, 0.3, 1][Math.min(4, Math.floor(u * 5))];
};

// ---------------- the rig suns (world, unit, toward the sun) ----------------
/** b = bearing from +x toward +z (deg), el = elevation (deg) */
const sunVec = (b: number, el: number) => { const B = THREE.MathUtils.degToRad(b), E = THREE.MathUtils.degToRad(el); return v3(Math.cos(E) * Math.cos(B), Math.sin(E), Math.cos(E) * Math.sin(B)).normalize(); };
/** the rig suns = looks.ts SUN_BEARING / SUN_EL (world bearings, shared with the world sun of every look of the place):
 *  LIB the middle window's stripe crosses the table + BEAN, the back window's the readers + the librarian; STUDY the
 *  blind stripes cross the desk, the doctor + the back wall below the clock + lightbox; STAGE the follow-spot from the
 *  back of the house, front-left. */
export const LIB_SUN = sunVec(SUN_BEARING.lib, SUN_EL.lib);
export const STUDY_SUN = sunVec(SUN_BEARING.study, SUN_EL.study);
export const STAGE_SPOT = sunVec(SUN_BEARING.stage, SUN_EL.stage);
const meanView = (id: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  const n = Math.hypot(fx, fz) || 1;
  return [fx / n, fz / n];
};
const wsCache = new Map<string, THREE.Vector3>();
/** the world's sun for a shot (same formula as world.shotSun) */
const worldSun = (id: number, look: Look) => {
  const key = id + look;
  let v = wsCache.get(key);
  if (v) return v;
  const L = LOOKS[look], [fx, fz] = meanView(SUN_FROM[id] ?? id);
  const az = THREE.MathUtils.degToRad(L.sunAz), el = THREE.MathUtils.degToRad(L.sunEl);
  const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
  v = v3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
  wsCache.set(key, v);
  return v;
};

// ---------------- rigs per look ----------------
type Rig = { au: C3; ad: C3; sun: C3; bounce: C3; fill: C3; lamp: number; outK: number; spot: C3; foot: number; lb: number; house: C3 };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], lamp: 0, outK: 1, spot: [0, 0, 0], foot: 0, lb: 0, house: [0, 0, 0] };
const RIGS: Record<Look, Rig> = {
  // the sunny school library: honey morning sun, clear blue shade between the shelves
  lib: { ...R0, au: [0.42, 0.5, 0.74], ad: [0.3, 0.24, 0.19], sun: [3.7, 2.7, 1.5], bounce: [0.42, 0.28, 0.12], fill: [0.1, 0.11, 0.16], lamp: 1.0, outK: 1.0 },
  // THE PEAK: a hard bubble-CYAN key through the windows, the room drops into magenta-navy
  peak: { ...R0, au: [0.08, 0.12, 0.34], ad: [0.16, 0.04, 0.16], sun: [1.4, 3.6, 4.8], bounce: [0.06, 0.26, 0.42], fill: [0.22, 0.05, 0.28], lamp: 0.0, outK: 0.5 },
  // THE TURN: late amber sun through the blinds, dusty TEAL shade, a warm desk lamp
  study: { ...R0, au: [0.15, 0.3, 0.36], ad: [0.15, 0.11, 0.08], sun: [5.0, 2.55, 1.05], bounce: [0.34, 0.19, 0.08], fill: [0.05, 0.1, 0.11], lamp: 1.0, outK: 1.0, lb: 0 },
  // the lightbox: the room drops dim, the cold glow takes over
  xray: { ...R0, au: [0.06, 0.11, 0.17], ad: [0.04, 0.045, 0.06], sun: [1.3, 0.9, 0.55], bounce: [0.08, 0.06, 0.04], fill: [0.02, 0.04, 0.07], lamp: 0.35, outK: 0.45, lb: 1 },
  // the ceremony: a warm spot on the winner, footlights, a deep blue house
  stage: { ...R0, au: [0.05, 0.06, 0.15], ad: [0.07, 0.035, 0.05], spot: [4.6, 3.7, 2.3], foot: 1.0, fill: [0.03, 0.04, 0.1], house: [0.1, 0.12, 0.3], outK: 1 },
  joint: R0, pull: R0, bubble: R0, refill: R0,
};
/** the rig for this frame: the shot's look, blended through LOOK_RAMPS exactly like world.lookAt */
const rigAt = (id: number, f: number): Rig => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let R = RIGS[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) R = mixRec(R, RIGS[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) R = mixRec(RIGS[r[0]], R, g);
  }
  return R;
};

// ---------------- helpers ----------------
const emissive = (parent: THREE.Object3D, tex: THREE.Texture, w: number, h: number, mx: THREE.Matrix4, k: number) => {
  const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(k, k, k), fog: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.applyMatrix4(mx); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return mat;
};
/** a plane whose u covers [u0, u1] of its texture (for strips cut from a long texture) */
const uvPlane = (w: number, h: number, u0: number, u1: number, v0 = 0, v1 = 1) => {
  const g = new THREE.PlaneGeometry(w, h), uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));
  return g;
};
/** an outline (u, v) polyline of an arched opening: bottom-left -> bottom-right -> up -> arc -> down (ccw) */
const archPts = (u0: number, u1: number, v0: number, v1: number, seg = 16) => {
  const r = (u1 - u0) / 2, cu = (u0 + u1) / 2, vt = v1 - r, pts: THREE.Vector2[] = [new THREE.Vector2(u0, v0), new THREE.Vector2(u1, v0)];
  for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI; pts.push(new THREE.Vector2(cu + Math.cos(a) * r, vt + Math.sin(a) * r)); }
  return pts;
};
/** a wall in the (u, v) plane with holes (outlines, ccw); uv = (u, v) metres; mapped by toW */
const shapeWall = (u0: number, u1: number, v0: number, v1: number, holes: THREE.Vector2[][], toW: (u: number, v: number) => THREE.Vector3) => {
  const sh = new THREE.Shape([new THREE.Vector2(u0, v0), new THREE.Vector2(u1, v0), new THREE.Vector2(u1, v1), new THREE.Vector2(u0, v1)]);
  for (const h of holes) sh.holes.push(new THREE.Path([...h].reverse()));
  const g = new THREE.ShapeGeometry(sh, 12), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i), w = toW(u, v); uv.setXY(i, u, v); p.setXYZ(i, w.x, w.y, w.z); }
  g.computeVertexNormals();
  return g;
};
/** the reveal (jamb surfaces) of an opening outline, extruded between two depths */
const reveal = (pts: THREE.Vector2[], d0: number, d1: number, toW: (u: number, v: number, d: number) => THREE.Vector3, closed = false) => {
  const pos: number[] = [], uv: number[] = [];
  const n = closed ? pts.length : pts.length - 1;
  let L = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], la = L; L += a.distanceTo(b);
    const A0 = toW(a.x, a.y, d0), A1 = toW(a.x, a.y, d1), B0 = toW(b.x, b.y, d0), B1 = toW(b.x, b.y, d1);
    for (const [P, U, V] of [[A0, la, 0], [B0, L, 0], [B1, L, 1], [A0, la, 0], [B1, L, 1], [A1, la, 1]] as [THREE.Vector3, number, number][]) { pos.push(P.x, P.y, P.z); uv.push(U, V * Math.abs(d1 - d0)); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  return g;
};
/** a wavy curtain (folds along x), x0..x1, y0..y1 at depth z, fold amplitude a; vertex colours darken the troughs */
const curtain = (x0: number, x1: number, y0: number, y1: number, z: number, a: number, k: number, seed: number) => {
  const nx = Math.max(24, Math.round((x1 - x0) * 30)), g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, nx, 6);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), ph = x * k + seed + 0.6 * Math.sin(x * k * 0.37 + seed), s = Math.sin(ph);
    p.setZ(i, z + a * s * (0.85 + 0.15 * Math.sin(y * 1.3 + seed)));
    const c = 0.62 + 0.38 * (0.5 + 0.5 * s);
    col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
};
const LEAFC = ["#4aa848", "#5ab858", "#3a8a3a"];
/** a banker's lamp (brass base, green glass shade along its local x), shade centre at (x, y0 + 0.36, z) */
const bankersLamp = (fu: Bat, brass: THREE.Material, glass: THREE.Material, bulb: THREE.Material, x: number, y0: number, z: number, ry = 0) => {
  fu.lathe(brass, [[0.001, 0], [0.1, 0], [0.1, 0.02], [0.07, 0.04], [0.02, 0.05], [0.001, 0.05]], TRS(x, y0, z), 20, "#c89a3a");
  fu.rod(brass, v3(x, y0 + 0.04, z), v3(x, y0 + 0.31, z), 0.012, 8, "#d8aa48");
  const sh = new THREE.CylinderGeometry(0.075, 0.075, 0.34, 20, 1, true, -Math.PI / 2, Math.PI); sh.rotateZ(Math.PI / 2);
  fu.add(sh, glass, TRS(x, y0 + 0.34, z, ry), "#1e8a4a");
  for (const s of [-1, 1]) fu.add(new THREE.CircleGeometry(0.075, 16, 0, Math.PI), glass, MM(TRS(x, y0 + 0.34, z, ry), TRS(s * 0.17, 0, 0, Math.PI / 2)), "#1e7a42");
  fu.add(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), bulb, MM(TRS(x, y0 + 0.325, z, ry), TRS(0, 0, 0, 0, 0, Math.PI / 2)), "#fff0c8");
  const cx = Math.cos(ry), cz = -Math.sin(ry);
  fu.rod(brass, v3(x + 0.06 * cx, y0 + 0.31, z + 0.06 * cz), v3(x + 0.06 * cx, y0 + 0.2, z + 0.06 * cz), 0.003, 4, "#c89a3a");
  fu.sph(brass, TRS(x + 0.06 * cx, y0 + 0.195, z + 0.06 * cz, 0, 0, 0, 0.008), 6, "#e8c060");
};

// ============================================================================ LIBRARY
// room (local): x -4.0 .. 3.6 (the arched window wall), z -3.2 (back wall behind the shelves) .. 4.2, ceiling 3.5.
// Shelves: depth 0.2 (front z -3.0), units 0.95 wide centred on x 0, boards every 0.38 up to 2.75, crown to 2.88.
const LX0 = -4.0, LX1 = LIB_WIN_X, LZ0 = LIB_SHELF_Z, LZ1 = 4.2, LY = 3.5;
const SH = { zf: -3.0, top: 2.75, crown: 2.88, pitch: 0.38, y0: 0.1, unit: 0.95 };
const LWIN = { y0: 0.7, y1: 3.1, half: 0.5 };
/** the potted plant on the sill of the back window (z -2): leaf blobs in aperture coords (u = z, v = y - 1.9, r) */
const LEAVES: [number, number, number][] = [[-2.25, -1.02, 0.09], [-2.12, -0.93, 0.075], [-2.34, -0.9, 0.07], [-2.2, -0.82, 0.07], [-2.06, -1.05, 0.055], [-2.38, -1.04, 0.055], [-2.28, -0.74, 0.05], [-2.14, -0.76, 0.045]];

class Library {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = []; glows: Glows; outMats: THREE.MeshBasicMaterial[] = []; lampMat: THREE.ShaderMaterial;
  clockHands: THREE.Mesh[] = [];
  quiet = new THREE.Group(); quietAt: [number, number, number] = [0, 0, 0];
  constructor() {
    const R = this.root, S = this.S;
    R.position.set(...LIB);
    this.lampMat = imat(S, { col: "#000000", em: [1, 1, 1] });
    const b = new Bat(), fu = new Bat(), cs = new Bat(), nk = new Bat(); // nk = cut-outs on NOINK (their outlines are painted)
    const boards = imat(S, { map: TX.libBoardsTex(), rep: [0.5, 0.5], spec: 70, specK: 0.4 });
    const plaster = imat(S, { map: TX.plasterTex(), rep: [0.5, 0.5] }), oak = imat(S, { map: TX.oakPanelTex(), rep: [1 / 0.8, 1], spec: 40, specK: 0.25 });
    const grain = TX.grainTex(), wood = imat(S, { map: grain, spec: 60, specK: 0.35 }), paint = imat(S, { spec: 40, specK: 0.2 }), gloss = imat(S, { spec: 70, specK: 0.5 });
    const brass = imat(S, { spec: 80, specK: 1.2, rim: 0.3 }), metal = imat(S, { spec: 90, specK: 0.9 });
    const glass = imat(S, { spec: 120, specK: 1.4, self: [0.06, 0.12, 0.06], rim: 0.3 }), leaf = imat(S, { spec: 30, specK: 0.25, rim: 0.3 });
    const card = imat(S, { spec: 20, specK: 0.1 });
    const OAK = "#c88a50", DARK = "#7a4a26", WALL = "#f4e6cc";
    // ---------------- floor, rug, walls, ceiling ----------------
    b.add(flat(LX0, LZ0, LX1, LZ1, 0), boards);
    nk.plane(imat(S, { map: TX.libRugTex(), cut: true, rim: 0.1 }), 3.6, 3.6, MM(TRS(0.1, 0.006, -0.2), TRS(0, 0, 0, 0, -Math.PI / 2)));
    b.add(wallZ(LX0, LX1, 0, LY, LZ0), paint, undefined, "#5a3a22");                                     // back wall (behind the shelves)
    b.add(wallX(LX0, LZ0, LZ1, 0, 1.0), oak, undefined, "#ffffff"); b.add(wallX(LX0, LZ0, LZ1, 1.0, LY), plaster, undefined, WALL);
    b.add(wallZ(LX0, LX1, 0, 1.0, LZ1), oak, undefined, "#ffffff"); b.add(wallZ(LX0, LX1, 1.0, LY, LZ1), plaster, undefined, WALL);
    b.add(flat(LX0, LZ0, LX1, LZ1, LY), plaster, undefined, "#fbf4e6");
    for (let z = LZ0 + 0.9; z < LZ1; z += 1.6) fu.box(wood, LX0, LY - 0.18, z - 0.1, LX1, LY - 0.002, z + 0.1, "#8a5430");   // ceiling beams
    // ---------------- RIGHT: three tall ARCHED windows (deep reveals, glazing bars, sills, a plant) ----------------
    {
      const x = LX1, D = 0.3, wins = WINDOWS.filter((w) => w.place === "lib"), holes = wins.map((w) => archPts(w.c[2] - LWIN.half, w.c[2] + LWIN.half, LWIN.y0, LWIN.y1));
      b.add(shapeWall(LZ0, LZ1, 0, LY, holes, (u, v) => v3(x, v, u)), plaster, undefined, WALL);
      // oak wainscot boards below the sills + between the windows
      fu.box(wood, x - 0.02, 0, LZ0, x, LWIN.y0 - 0.06, LZ1, OAK);
      let z0 = LZ0;
      for (const w of wins) { fu.box(wood, x - 0.02, LWIN.y0 - 0.06, z0, x, 1.0, w.c[2] - LWIN.half - 0.1, OAK); z0 = w.c[2] + LWIN.half + 0.1; }
      fu.box(wood, x - 0.02, LWIN.y0 - 0.06, z0, x, 1.0, LZ1, OAK);
      for (const h of holes) {
        const zc = (h[0].x + h[1].x) / 2;
        b.add(reveal(h, 0, D, (u, v, d) => v3(x + d, v, u), true), plaster, undefined, "#f8eedc");
        b.box(wood, x - 0.14, LWIN.y0 - 0.06, zc - LWIN.half - 0.1, x + 0.02, LWIN.y0, zc + LWIN.half + 0.1, "#b07a48");          // sill
        const gx = x + D - 0.08, yt = LWIN.y1 - LWIN.half, bar = 0.018;
        fu.box(paint, gx - 0.015, LWIN.y0, zc - bar, gx + 0.015, LWIN.y1 - 0.02, zc + bar, "#f8f2e4");
        for (let r = 1; r < 4; r++) { const y = LWIN.y0 + (r * (yt - LWIN.y0)) / 3.2; fu.box(paint, gx - 0.015, y - bar, zc - LWIN.half, gx + 0.015, y + bar, zc + LWIN.half, "#f8f2e4"); }
        fu.add(new THREE.TorusGeometry(LWIN.half - 0.01, 0.025, 6, 24, Math.PI), paint, TRS(gx, yt, zc, Math.PI / 2), "#f8f2e4");
        // casings round the arch (room side)
        fu.add(new THREE.TorusGeometry(LWIN.half + 0.05, 0.045, 8, 28, Math.PI), wood, TRS(x - 0.02, yt, zc, Math.PI / 2), OAK);
        for (const s of [-1, 1]) fu.box(wood, x - 0.045, LWIN.y0, zc + s * (LWIN.half + 0.05) - 0.045, x + 0.005, yt, zc + s * (LWIN.half + 0.05) + 0.045, OAK);
      }
      // the sill plant in the back window (its leaves = LEAVES in the aperture: a leafy silhouette in the stripes)
      fu.lathe(gloss, [[0.001, 0], [0.07, 0], [0.085, 0.14], [0.09, 0.15], [0.001, 0.15]], TRS(x + 0.06, LWIN.y0, -2.22), 16, "#e86a3a");
      LEAVES.forEach(([u, v, r], i) => fu.add(lump(r * 0.9, r, r * 0.9, 60 + i, 0.18, 12, false), leaf, TRS(x + 0.06, 1.9 + v, u, i), LEAFC[i % 3]));
      this.outMats.push(emissive(R, TX.libOutTex(), 9, 5, TRS(x + 1.6, 1.9, 0, -Math.PI / 2), 1.0));
    }
    // ---------------- BACK: floor-to-ceiling BOOKSHELVES ----------------
    {
      const spines = [0, 1, 2, 3].map((k) => imat(S, { map: TX.spinesTex(k), cut: true, spec: 40, specK: 0.15 }));
      const zb = LZ0 + 0.012, zs = SH.zf - 0.035, xe = LX1 - 0.32;
      const edges: number[] = [LX0];
      for (let e = -SH.unit / 2 - 3 * SH.unit; e < xe - 0.1; e += SH.unit) if (e > LX0 + 0.1) edges.push(e);
      edges.push(xe); // the end upright stands clear of the window reveal
      b.box(wood, LX0, 0, zb - 0.008, xe, SH.crown, zb, "#5a3018");                                              // dark back panel
      let seed = 3;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < edges.length - 1; i++) {
        const x0 = edges[i] + 0.022, x1 = edges[i + 1] - 0.022, w = x1 - x0, xc = (x0 + x1) / 2;
        const poster = Math.abs(xc - SH.unit) < 0.1; // the READ! poster nook (above the lower three rows)
        for (let r = 0; r * SH.pitch + SH.y0 < SH.top - 0.05; r++) {
          const yb = SH.y0 + r * SH.pitch + 0.022;
          cs.box(wood, x0, yb - 0.022, zb, x1, yb, SH.zf, OAK);                                                 // shelf board
          if (poster && r >= 3) continue;
          const k = (i * 3 + r) % 4, u0 = rnd() * (1 - w / 4);
          nk.add(uvPlane(w, 0.375 * 0.92, u0, u0 + w / 4), spines[k], TRS(xc, yb + 0.375 * 0.46, zs));
        }
        if (poster) {
          b.plane(imat(S, { map: TX.readPosterTex(), self: [0.05, 0.05, 0.05], spec: 30, specK: 0.15 }), 0.56, 0.79, TRS(xc, 1.98, zb + 0.008));
          for (const [px, py] of [[-0.25, 2.35], [0.25, 2.35], [-0.25, 1.61], [0.25, 1.61]]) fu.sph(brass, TRS(xc + px, py, zb + 0.012, 0, 0, 0, 0.012), 8, "#e8343c");
        }
      }
      // uprights, plinth, crown
      for (const e of edges) cs.box(wood, e - 0.022, 0, zb, e + 0.022, SH.crown, SH.zf + 0.005, DARK);
      fu.box(wood, LX0, 0, SH.zf - 0.004, xe, 0.1, SH.zf + 0.012, DARK);
      fu.box(wood, LX0, SH.top, zb, xe, SH.crown, SH.zf + 0.03, DARK);
      fu.box(wood, LX0, SH.crown - 0.03, zb, xe, SH.crown + 0.02, SH.zf + 0.06, "#8a5430");
      // section signs on the crown: SCIENCE + HUMAN BODY (behind BEAN: foreshadowing) + FICTION
      const sign = (key: string, s: string, xc: number, bg: string) => {
        fu.rbox(wood, 0.74, 0.2, 0.025, 0.01, TRS(xc, SH.top + 0.065, SH.zf + 0.045), "#5a3018", 2);
        b.plane(imat(S, { map: TX.signTex(key, s, bg, "#fff6dc"), self: [0.08, 0.08, 0.08] }), 0.7, 0.175, TRS(xc, SH.top + 0.065, SH.zf + 0.0585));
      };
      sign("sci", "SCIENCE", -SH.unit, "#2f5fb0"); sign("hb", "HUMAN BODY", 0, "#c8352f"); sign("fic", "FICTION", SH.unit, "#3a8a4a");
      // the rolling LADDER on its brass rail (left, behind the librarian's desk)
      fu.rod(brass, v3(LX0, 2.6, SH.zf + 0.07), v3(xe, 2.6, SH.zf + 0.07), 0.014, 8, "#d8aa48");
      const lb = v3(-2.3, 0, -2.45), lt = v3(-2.22, 2.62, SH.zf + 0.06);
      for (const s of [-1, 1]) cs.rod(wood, lb.clone().add(v3(s * 0.2, 0.03, 0)), lt.clone().add(v3(s * 0.2, 0, 0)), 0.022, 8, OAK);
      for (let k = 1; k < 9; k++) { const p = lb.clone().lerp(lt, k / 9); cs.rod(wood, p.clone().add(v3(-0.2, 0, 0)), p.clone().add(v3(0.2, 0, 0)), 0.014, 6, "#b07a48"); }
      for (const s of [-1, 1]) cs.cyl(metal, 0.035, 0.035, 0.025, 12, TRS(lb.x + s * 0.2, 0.035, lb.z, 0, 0, Math.PI / 2), "#2a2a2a");
      // the school wall CLOCK above the shelves
      fu.cyl(gloss, 0.19, 0.19, 0.05, 32, TRS(0, 3.12, LZ0 + 0.03, 0, Math.PI / 2), "#2a2a3a");
      b.add(new THREE.CircleGeometry(0.165, 40), imat(S, { map: TX.schoolClockTex(), self: [0.15, 0.15, 0.15] }), TRS(0, 3.12, LZ0 + 0.0555));
      const hand = (len: number, w: number, col: string, z: number) => {
        const sh = new THREE.Shape([new THREE.Vector2(-w, -0.02), new THREE.Vector2(w, -0.02), new THREE.Vector2(w * 0.5, len), new THREE.Vector2(-w * 0.5, len)]);
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), imat(S, { col }));
        m.position.set(0, 3.12, LZ0 + z); m.frustumCulled = false; R.add(m); this.clockHands.push(m);
      };
      hand(0.09, 0.009, "#1a1a24", 0.058); hand(0.135, 0.007, "#1a1a24", 0.061); hand(0.145, 0.0025, "#e8343c", 0.064);
    }
    // ---------------- BEAN's READING TABLE (oak), his chair, the dressing ----------------
    {
      const T = TABLE;
      cs.rbox(wood, T.x1 - T.x0, 0.05, T.z1 - T.z0, 0.012, TRS(0, T.y - 0.025, 0), OAK, 2);
      cs.box(wood, T.x0 + 0.08, T.y - 0.13, T.z0 + 0.06, T.x1 - 0.08, T.y - 0.05, T.z0 + 0.09, DARK);              // aprons
      cs.box(wood, T.x0 + 0.08, T.y - 0.13, T.z1 - 0.09, T.x1 - 0.08, T.y - 0.05, T.z1 - 0.06, DARK);
      // the MODESTY PANEL (front, toward the lens): hides BEAN's legs + chair below the tabletop
      cs.box(oak, T.x0 + 0.13, 0.1, T.z1 - 0.1, T.x1 - 0.13, T.y - 0.05, T.z1 - 0.07, "#ffffff");
      for (const x of [-1.0, 0, 1.0]) {                                                                       // raised panels + beads
        fu.rbox(wood, 0.86, 0.42, 0.014, 0.006, TRS(x, 0.39, T.z1 - 0.063), "#b87840", 2);
        fu.rbox(wood, 0.74, 0.32, 0.01, 0.005, TRS(x, 0.39, T.z1 - 0.052), "#d49a5e", 2);
      }
      fu.box(wood, T.x0 + 0.13, 0.08, T.z1 - 0.075, T.x1 - 0.13, 0.12, T.z1 - 0.055, DARK);                // a kick rail
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.lathe(wood, [[0.001, 0], [0.035, 0], [0.03, 0.1], [0.04, 0.16], [0.028, 0.3], [0.034, 0.6], [0.04, 0.64], [0.001, 0.64]], TRS(sx * (T.x1 - 0.12), 0, sz * (T.z1 - 0.08)), 12, DARK);
      // the green BANKER's LAMP (left), a stack of books + a pencil cup (right), the SILENCE IS GOLDEN tent card
      bankersLamp(cs, brass, glass, this.lampMat, -1.18, T.y, -0.12, 0.1);
      const stack: [number, number, number, string][] = [[0.3, 0.06, 0.22, "#2f5fb0"], [0.27, 0.05, 0.2, "#e8b23a"], [0.31, 0.07, 0.23, "#c8352f"], [0.24, 0.045, 0.18, "#3a8a4a"]];
      let y = T.y;
      stack.forEach(([w, h, d, c], i) => { const ry = 0.15 * Math.sin(i * 2.3); cs.rbox(gloss, w, h, d, 0.006, TRS(1.18, y + h / 2, -0.08, ry), c, 2); fu.box(paint, -w / 2 + 0.004, -h / 2 + 0.006, -d / 2 - 0.002, w / 2 - 0.02, h / 2 - 0.006, d / 2 - 0.02, "#fbf4e2", TRS(1.18, y + h / 2, -0.08, ry)); y += h; });
      cs.lathe(gloss, [[0.001, 0], [0.04, 0], [0.042, 0.11], [0.038, 0.11], [0.001, 0.005]], TRS(0.88, T.y, 0.12), 16, "#e8343c");
      for (let k = 0; k < 5; k++) { const a = k * 1.3; cs.rod(paint, v3(0.88 + Math.cos(a) * 0.015, T.y + 0.02, 0.12 + Math.sin(a) * 0.015), v3(0.88 + Math.cos(a) * 0.04, T.y + 0.19 + (k % 2) * 0.02, 0.12 + Math.sin(a) * 0.04), 0.006, 6, k % 2 ? "#ffd23a" : "#3a8ae8"); }
      { // tent card (A-frame: a printed front leaf, a plain back leaf)
        const cx = -0.62, cz = 0.18, th = 0.32, ry = -0.2;
        b.add(new THREE.PlaneGeometry(0.24, 0.15), imat(S, { map: TX.tableCardTex(), self: [0.08, 0.08, 0.08] }), MM(TRS(cx, T.y, cz, ry), MM(TRS(0, 0, 0.0, 0, -th), TRS(0, 0.075, 0.0))));
        cs.box(card, -0.12, 0, -0.002, 0.12, 0.15, 0.002, "#fffaf0", MM(TRS(cx, T.y, cz - 0.0, ry), MM(TRS(0, 0, -0.005, 0, th), TRS(0, 0, -0.003))));
      }
      // BEAN's chair (seat front edge 10 cm in front of his card at z -0.85)
      const cz = -0.98;
      cs.rbox(wood, 0.46, 0.05, 0.42, 0.012, TRS(0, 0.45, cz), OAK, 2);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.rod(wood, v3(sx * 0.2, 0, cz + sz * 0.18), v3(sx * 0.2, 0.44, cz + sz * 0.18), 0.02, 6, DARK);
      for (const sx of [-1, 1]) cs.rod(wood, v3(sx * 0.2, 0.45, cz - 0.19), v3(sx * 0.2, 0.92, cz - 0.21), 0.02, 6, DARK);
      cs.rbox(wood, 0.46, 0.1, 0.03, 0.01, TRS(0, 0.86, cz - 0.21), OAK, 2);
    }
    // ---------------- the BACK TABLE (two readers) + their chairs + the globe ----------------
    {
      const B = BACK_TABLE, zc = (B.z0 + B.z1) / 2;
      cs.rbox(wood, B.x1 - B.x0, 0.05, B.z1 - B.z0, 0.012, TRS(0, B.y - 0.025, zc), OAK, 2);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.lathe(wood, [[0.001, 0], [0.032, 0], [0.028, 0.1], [0.036, 0.16], [0.026, 0.3], [0.03, 0.66], [0.001, 0.66]], TRS(sx * (B.x1 - 0.1), 0, zc + sz * 0.18), 12, DARK);
      for (const x of [-0.66, 0.75]) { // the readers' cards stand at z -2.4: seats just behind them
        const z = -2.5;
        cs.rbox(wood, 0.42, 0.045, 0.38, 0.01, TRS(x, 0.44, z), OAK, 2);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.rod(wood, v3(x + sx * 0.18, 0, z + sz * 0.16), v3(x + sx * 0.18, 0.43, z + sz * 0.16), 0.018, 6, DARK);
        cs.rbox(wood, 0.42, 0.09, 0.03, 0.01, TRS(x, 0.82, z - 0.19), OAK, 2);
        for (const sx of [-1, 1]) cs.rod(wood, v3(x + sx * 0.18, 0.44, z - 0.18), v3(x + sx * 0.18, 0.85, z - 0.19), 0.018, 6, DARK);
      }
      cs.rbox(gloss, 0.22, 0.05, 0.16, 0.006, TRS(-1.15, B.y + 0.025, zc, 0.3), "#7a3a9a", 2);
      cs.rbox(gloss, 0.2, 0.04, 0.15, 0.006, TRS(-1.13, B.y + 0.07, zc, 0.1), "#e86a2a", 2);
      // the GLOBE (right end)
      const gx = 1.18, gy = B.y;
      cs.lathe(wood, [[0.001, 0], [0.08, 0], [0.07, 0.03], [0.02, 0.05], [0.015, 0.12], [0.001, 0.12]], TRS(gx, gy, zc), 16, DARK);
      cs.sph(imat(S, { map: TX.globeTex(), spec: 80, specK: 0.6 }), MM(TRS(gx, gy + 0.25, zc, 0.6), TRS(0, 0, 0, 0, 0, 0.4, 0.13)), 28);
      fu.torus(brass, 0.145, 0.007, MM(TRS(gx, gy + 0.25, zc, Math.PI / 2 + 0.6), TRS(0, 0, 0, 0, 0, 0.4)), "#d8aa48", Math.PI * 1.3, 6);
    }
    // ---------------- the LIBRARIAN's DESK: stamp, bell, returns, the SHHH cut-out; QUIET PLEASE above ----------------
    {
      const dx = LIB_DESK[0] - LIB[0], dz = LIB_DESK[2] - LIB[2], w = 0.8, d = 0.56, h = 0.95; // narrow: clear of the reader at x -0.7
      cs.box(oak, dx - w / 2, 0.07, dz + d / 2 - 0.03, dx + w / 2, h - 0.045, dz + d / 2, "#ffffff");                        // panelled front
      cs.box(wood, dx - w / 2, 0, dz - d / 2 + 0.04, dx + w / 2, h - 0.045, dz + d / 2 - 0.03, DARK);
      cs.rbox(wood, w + 0.08, 0.045, d + 0.06, 0.01, TRS(dx, h - 0.0225, dz), "#8a5430", 2);
      cs.box(wood, dx - w / 2 - 0.01, 0, dz + d / 2 - 0.02, dx + w / 2 + 0.01, 0.07, dz + d / 2 + 0.01, "#5a3018");             // kick
      // the date stamp (+ ink pad), the brass bell, a returns pile
      const ty = h;
      cs.rbox(gloss, 0.12, 0.02, 0.08, 0.006, TRS(dx + 0.02, ty + 0.01, dz + 0.1), "#2a2a6a", 2);
      cs.rod(wood, v3(dx + 0.12, ty, dz + 0.12), v3(dx + 0.12, ty + 0.1, dz + 0.12), 0.02, 8, "#3a2a1a");
      cs.sph(gloss, TRS(dx + 0.12, ty + 0.12, dz + 0.12, 0, 0, 0, 0.032), 10, "#e8343c");
      cs.lathe(brass, [[0.001, 0], [0.06, 0], [0.058, 0.01], [0.05, 0.03], [0.035, 0.055], [0.012, 0.065], [0.001, 0.065]], TRS(dx + 0.3, ty, dz + 0.14), 18, "#e8c060");
      cs.rod(brass, v3(dx + 0.3, ty + 0.065, dz + 0.14), v3(dx + 0.3, ty + 0.085, dz + 0.14), 0.006, 6, "#e8c060");
      let y = ty;
      ([[0.28, 0.05, "#3a8a4a"], [0.25, 0.06, "#c8352f"], [0.27, 0.04, "#2f5fb0"], [0.22, 0.05, "#e8b23a"], [0.25, 0.045, "#7a3a9a"]] as [number, number, string][])
        .forEach(([wd, hh, c], i) => { cs.rbox(gloss, wd, hh, 0.19, 0.006, TRS(dx + 0.22, y + hh / 2, dz - 0.12, 0.2 * Math.sin(i * 1.9)), c, 2); y += hh; });
      // the SHHH cardboard cut-out (front corner), on a little easel
      nk.plane(imat(S, { map: TX.shhhTex(), cut: true, self: [0.06, 0.06, 0.06] }), 0.3, 0.3, TRS(dx - 0.26, ty + 0.16, dz + 0.2, 0.2));
      cs.rod(wood, v3(dx - 0.27, ty, dz + 0.12), v3(dx - 0.265, ty + 0.12, dz + 0.19), 0.006, 4, "#8a5a3a");
      // QUIET PLEASE: hangs from the ceiling on two chains above the desk
      // (qa1) its own group, placed per shot in update(): at (dx, 2.42) it hung off the top-left frame edge in shot 1 (only
      // "ASE" read); shot 1 slides it right + down (QUIET_S1), the peak keeps the original spot (out of the watermark)
      const qb = new Bat(), qf = new Bat();
      qf.rbox(wood, 0.92, 0.27, 0.03, 0.012, TRS(0, 0, 0), "#2a2a3a", 2);
      qb.plane(imat(S, { map: TX.signTex("quiet", "QUIET PLEASE", "#1e2a52", "#ffe27a"), self: [0.1, 0.1, 0.1] }), 0.88, 0.22, TRS(0, 0, 0.0155));
      for (const s of [-1, 1]) qf.rod(metal, v3(s * 0.38, 0.13, 0), v3(s * 0.38, LY - 2.42 + 0.3, 0), 0.006, 4, "#8a8a8a"); // into the ceiling
      this.quietAt = [dx, 2.42, -2.62];
      this.quiet.position.set(...this.quietAt); R.add(this.quiet);
      qb.build(this.quiet); qf.build(this.quiet, false);
    }
    // a potted plant in the back-left corner + one by the front window
    for (const [px, pz, s, seed] of [[-3.55, -2.6, 1.0, 200], [3.05, 1.15, 0.8, 220]] as [number, number, number, number][]) {
      cs.lathe(gloss, [[0.001, 0], [0.16 * s, 0], [0.22 * s, 0.4 * s], [0.24 * s, 0.43 * s], [0.001, 0.43 * s]], TRS(px, 0, pz), 20, "#2f6aa8");
      for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; cs.add(lump(0.07 * s, 0.42 * s, 0.03 * s, seed + k, 0.05, 10, false), leaf, TRS(px + Math.cos(a) * 0.12 * s, 0.85 * s, pz + Math.sin(a) * 0.12 * s, -a, 0, 0.6), LEAFC[k % 3]); }
    }
    b.build(R); fu.build(R, false); nk.build(R, false, NOINK);
    this.casters = cs.build(R, false);
    this.glows = new Glows(R, [{ p: v3(-1.18, TABLE.y + 0.3, -0.1), c: [0.55, 0.5, 0.25], s: 0.45, g: 0 }], 0.5);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, O = this.root.position, W = (x: number, y: number, z: number) => v3(x + O.x, y + O.y, z + O.z);
    const rg = rigAt(id, f), look = SHOTS[id - 1].look;
    // (qa1) QUIET PLEASE: fully readable in shot 1, out of the peak frame's watermark corner in shot 3 (hard cut: no jump seen)
    this.quiet.position.set(this.quietAt[0] + (id === 1 ? 0.58 : 0), this.quietAt[1] - (id === 1 ? 0.08 : 0), this.quietAt[2]);
    const match = worldSun(id, look).angleTo(LIB_SUN) < THREE.MathUtils.degToRad(4);
    S.u.uMapK.value = match ? 1 : 0;
    for (const m of this.casters) m.castShadow = match;
    (S.u.uSD.value as THREE.Vector3).copy(LIB_SUN); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: W(LX1, (LWIN.y0 + LWIN.y1) / 2, 0), n: v3(-1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw: 3.0, hh: (LWIN.y1 - LWIN.y0) / 2, bays: 3, pier: 1.0 - LWIN.half, arch: true, cols: 2, rows: 4, bar: 0.02 });
    setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L, i) => L.set(...LEAVES[i]));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).copy(O);
    (S.u.uBA0.value as THREE.Vector3).set(LX0, 0, LZ0); (S.u.uBA1.value as THREE.Vector3).set(LX1, LY, LZ1);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.4; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const bo = rg.bounce, lp = rg.lamp, fi = rg.fill;
    setLights(S, [
      { p: W(-0.6, 0.25, 0.6), c: bo, r: 2.2 },                                         // sun bounce off the floor stripes
      { p: W(0.6, 0.95, -0.4), c: [bo[0] * 0.7, bo[1] * 0.7, bo[2] * 0.7], r: 1.4 },    // ... off the sunlit table
      { p: W(2.2, 0.3, -1.0), c: bo, r: 2.4 },                                          // ... nearer the windows
      { p: W(3.1, 1.9, -1.0), c: [bo[0] * 0.6, bo[1] * 0.65, bo[2] * 0.8], r: 2.4 },    // window glow
      { p: W(0.0, 1.7, -1.3), c: [bo[0] * 0.45, bo[1] * 0.42, bo[2] * 0.4], r: 2.2 },   // warm spill onto the shelves
      { p: W(-1.6, 1.8, -1.6), c: [bo[0] * 0.3, bo[1] * 0.3, bo[2] * 0.3], r: 2.0 },
      { p: W(0.4, 2.0, 2.6), c: fi, r: 4.0 },                                           // cool fill from the front
      { p: W(-1.18, TABLE.y + 0.25, -0.05), c: [0.5 * lp, 0.42 * lp, 0.2 * lp], r: 0.6 }, // the banker's lamp pool
    ], rg.au, rg.ad);
    for (const m of this.outMats) m.color.setScalar(rg.outK);
    (this.lampMat.uniforms.uEm.value as THREE.Vector3).set(0.3 + 2.6 * lp, 0.26 + 2.2 * lp, 0.15 + 1.2 * lp);
    this.glows.gk.set(lp, 0, 0, 0); this.glows.mat.uniforms.uT.value = t; this.glows.mesh.visible = lp > 0.02;
    // the school clock: 8:41 in the morning, the seconds hand ticks
    const s = 8 * 3600 + 41 * 60 + 12 + t, sec = Math.floor(s) + smooth(((s % 1) - 0.85) / 0.15);
    this.clockHands[0].rotation.z = -((s / 43200) % 1) * Math.PI * 2;
    this.clockHands[1].rotation.z = -((s / 3600) % 1) * Math.PI * 2;
    this.clockHands[2].rotation.z = -((sec / 60) % 1) * Math.PI * 2;
  }
}

// ============================================================================ STUDY
// room (local): x -2.8 (doorway wall) .. 2.8 (blinds window), z -2.1 (back wall face) .. 3.8, ceiling 2.9.
// Hallway beyond the door: x -4.3 .. -2.92, z -0.4 .. 2.6.
const SX0 = -2.8, SX1 = 2.8, SZ0 = STUDY_WALL_Z, SZ1 = 3.8, SY = 2.9;
const SWIN = { z0: -1.15, z1: -0.05, y0: 0.85, y1: 2.15, slats: 16 };

class Study {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = []; glows: Glows; outMats: THREE.MeshBasicMaterial[] = []; lampMat: THREE.ShaderMaterial;
  hands: THREE.Mesh[] = []; lbMat: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, S = this.S;
    R.position.set(...STUDY);
    this.lampMat = imat(S, { col: "#000000", em: [1, 1, 1] });
    const b = new Bat(), fu = new Bat(), cs = new Bat(), nk = new Bat();
    const floor = imat(S, { map: TX.studyBoardsTex(), rep: [0.55, 0.55], spec: 80, specK: 0.5 });
    const damask = imat(S, { map: TX.tealDamaskTex(), rep: [1 / 0.6, 1 / 0.6], spec: 20, specK: 0.06 });
    const plaster = imat(S, { map: TX.plasterTex(), rep: [0.5, 0.5] });
    const grain = TX.grainTex(), walnut = imat(S, { map: grain, spec: 70, specK: 0.45 }), paint = imat(S, { spec: 40, specK: 0.2 }), gloss = imat(S, { spec: 80, specK: 0.6 });
    const brass = imat(S, { spec: 80, specK: 1.3, rim: 0.3 }), metal = imat(S, { spec: 100, specK: 1.0 }), cloth = imat(S, { rim: 0.25 });
    const leather = imat(S, { spec: 50, specK: 0.35, rim: 0.2 }), leaf = imat(S, { spec: 30, specK: 0.25, rim: 0.3 });
    const glass = imat(S, { spec: 120, specK: 1.4, self: [0.06, 0.12, 0.06], rim: 0.3 });
    const WAL = "#7a4422", WALD = "#4a2814", CREAM = "#f2e6cc";
    // ---------------- floor, rug ----------------
    b.add(flat(SX0, SZ0, SX1, SZ1, 0), floor);
    b.add(new THREE.PlaneGeometry(3.2, 1.6), imat(S, { map: TX.persianTex(), rim: 0.12 }), MM(TRS(0, 0.006, -0.55), TRS(0, 0, 0, 0, -Math.PI / 2)));
    // ---------------- BACK wall: walnut wainscot, teal damask, picture rail, crown ----------------
    b.add(wallZ(SX0, SX1, 0, 0.92, SZ0), walnut, undefined, "#8a4c26");
    b.add(wallZ(SX0, SX1, 0.92, SY, SZ0), damask);
    const rails = (mk: (y0: number, y1: number, d: number, col: string) => void) => {
      mk(0.9, 0.96, 0.03, "#5a3018"); mk(0, 0.14, 0.022, "#3a1e0c"); mk(2.42, 2.45, 0.025, "#c89a3a"); mk(SY - 0.12, SY, 0.06, "#e8dcc0");
    };
    rails((y0, y1, d, c) => fu.box(walnut, SX0, y0, SZ0, SX1, y1, SZ0 + d, c));
    for (let x = SX0 + 0.12; x < SX1 - 0.4; x += 0.62) fu.rbox(walnut, 0.5, 0.6, 0.012, 0.004, TRS(x + 0.25, 0.5, SZ0 + 0.006), "#7a4020", 2);  // raised wainscot panels
    // ---------------- LEFT wall + the DOORWAY + the hallway beyond ----------------
    {
      const D = STUDY_DOOR, hole = [[D.z0, D.z1, 0, D.h]];
      b.add(wallX(SX0, SZ0, SZ1, 0, 0.92, hole), walnut, undefined, "#8a4c26");
      b.add(wallX(SX0, SZ0, SZ1, 0.92, SY, hole), damask);
      rails((y0, y1, d, c) => { fu.box(walnut, SX0, y0, SZ0, SX0 + d, y1, D.z0 - 0.08, c); if (y0 > D.h) fu.box(walnut, SX0, y0, D.z0 - 0.08, SX0 + d, y1, D.z1 + 0.08, c); fu.box(walnut, SX0, y0, D.z1 + 0.08, SX0 + d, y1, SZ1, c); });
      for (const z of [D.z0 - 0.04, D.z1 + 0.04]) fu.rbox(walnut, 0.03, D.h + 0.08, 0.08, 0.008, TRS(SX0 + 0.012, (D.h + 0.08) / 2, z), WALD, 2);
      fu.rbox(walnut, 0.03, 0.09, D.z1 - D.z0 + 0.16, 0.008, TRS(SX0 + 0.012, D.h + 0.05, (D.z0 + D.z1) / 2), WALD, 2);
      b.box(walnut, SX0 - 0.12, 0, D.z0 - 0.005, SX0, D.h, D.z0, WAL); b.box(walnut, SX0 - 0.12, 0, D.z1, SX0, D.h, D.z1 + 0.005, WAL);
      b.box(walnut, SX0 - 0.12, D.h, D.z0, SX0, D.h + 0.005, D.z1, WAL);
      // the hallway: cream striped paper, a runner, a coat hook with MOM's hat + scarf, a little hall lamp
      const hx0 = -4.3, hx1 = SX0 - 0.12, hz0 = -0.4, hz1 = 2.6, hy = 2.6, hp = imat(S, { map: TX.hallPaperTex(), rep: [1 / 0.6, 1 / 0.6] });
      b.add(flat(hx0, hz0, hx1, hz1, 0), floor);
      b.add(wallX(hx0, hz0, hz1, 0, hy), hp); b.add(wallZ(hx0, hx1, 0, hy, hz0), hp); b.add(wallZ(hx0, hx1, 0, hy, hz1), hp);
      b.add(wallX(hx1, hz0, hz1, 0, hy, [[D.z0, D.z1, 0, D.h]]), hp);
      b.add(flat(hx0, hz0, hx1, hz1, hy), plaster, undefined, "#f8f0dc");
      fu.box(cloth, hx0 + 0.3, 0.004, hz0 + 0.2, hx1 - 0.3, 0.01, hz1 - 0.2, "#8a2a2a");
      fu.rbox(walnut, 0.03, 0.06, 0.6, 0.01, TRS(hx0 + 0.015, 1.65, 0.95), WALD, 2);
      for (const z of [0.75, 1.15]) fu.rod(brass, v3(hx0 + 0.02, 1.65, z), v3(hx0 + 0.1, 1.7, z), 0.01, 6, "#c89a3a");
      fu.cyl(cloth, 0.16, 0.17, 0.02, 20, TRS(hx0 + 0.16, 1.66, 0.75, 0, 0, 0.5), "#c8302a");           // MOM's hat: brim
      fu.add(lump(0.1, 0.08, 0.1, 300, 0.05, 14, true), cloth, TRS(hx0 + 0.165, 1.67, 0.75, 0, 0, 0.5), "#c8302a");
      fu.sph(cloth, TRS(hx0 + 0.2, 1.76, 0.82, 0, 0, 0, 0.025), 8, "#ffd23a");                         // a flower on it
      fu.add(lump(0.04, 0.42, 0.05, 301, 0.06, 10, false), cloth, TRS(hx0 + 0.08, 1.28, 1.15), "#e8b23a"); // a scarf
      fu.sph(this.lampMat, TRS(hx0 + 0.15, 2.0, 2.0, 0, 0, 0, 0.07), 12, "#fff0c8");
    }
    // ---------------- RIGHT wall + the WINDOW with VENETIAN BLINDS ----------------
    {
      const x = SX1, hole = [[SWIN.z0, SWIN.z1, SWIN.y0, SWIN.y1]];
      b.add(wallX(x, SZ0, SZ1, 0, 0.92, hole), walnut, undefined, "#8a4c26");
      b.add(wallX(x, SZ0, SZ1, 0.92, SY, hole), damask);
      rails((y0, y1, d, c) => { if (y1 < SWIN.y0 || y0 > SWIN.y1) fu.box(walnut, x - d, y0, SZ0, x, y1, SZ1, c); else { fu.box(walnut, x - d, y0, SZ0, x, y1, SWIN.z0 - 0.09, c); fu.box(walnut, x - d, y0, SWIN.z1 + 0.09, x, y1, SZ1, c); } });
      const D = 0.22, zc = (SWIN.z0 + SWIN.z1) / 2;
      b.box(paint, x, SWIN.y0 - 0.005, SWIN.z0, x + D, SWIN.y0, SWIN.z1, CREAM); b.box(paint, x, SWIN.y1, SWIN.z0, x + D, SWIN.y1 + 0.005, SWIN.z1, CREAM);
      b.box(paint, x, SWIN.y0, SWIN.z0 - 0.005, x + D, SWIN.y1, SWIN.z0, CREAM); b.box(paint, x, SWIN.y0, SWIN.z1, x + D, SWIN.y1, SWIN.z1 + 0.005, CREAM);
      fu.box(walnut, x - 0.12, SWIN.y0 - 0.05, SWIN.z0 - 0.1, x + 0.02, SWIN.y0, SWIN.z1 + 0.1, WAL);          // sill
      for (const [za, zb] of [[SWIN.z0 - 0.09, SWIN.z0], [SWIN.z1, SWIN.z1 + 0.09]]) fu.rbox(walnut, 0.03, SWIN.y1 - SWIN.y0 + 0.16, zb - za, 0.008, TRS(x - 0.012, (SWIN.y0 + SWIN.y1) / 2 + 0.03, (za + zb) / 2), WALD, 2);
      fu.rbox(walnut, 0.03, 0.09, SWIN.z1 - SWIN.z0 + 0.18, 0.008, TRS(x - 0.012, SWIN.y1 + 0.06, zc), WALD, 2);
      // the blinds: a head rail, 16 tilted slats (the aperture's 16 rows), two ladder tapes, a pull cord
      const bx = x + 0.07, pitch = (SWIN.y1 - SWIN.y0 - 0.06) / SWIN.slats, sl = (SWIN.z1 - SWIN.z0 - 0.04) / 2;
      fu.rbox(paint, 0.06, 0.05, SWIN.z1 - SWIN.z0 - 0.02, 0.01, TRS(bx, SWIN.y1 - 0.03, zc), "#efe4cc", 2);
      for (let k = 0; k < SWIN.slats; k++) fu.box(paint, -0.026, -0.0025, -sl, 0.026, 0.0025, sl, "#f4ead2", TRS(bx, SWIN.y0 + 0.02 + (k + 0.5) * pitch, zc, 0, 0, 0.55));
      for (const dz of [-0.33, 0.33]) for (const s of [-1, 1]) fu.rod(cloth, v3(bx + s * 0.022, SWIN.y0 + 0.02, zc + dz), v3(bx + s * 0.022, SWIN.y1 - 0.05, zc + dz), 0.0025, 4, "#e8dcc0");
      fu.rod(cloth, v3(bx - 0.03, SWIN.y1 - 0.04, SWIN.z1 - 0.06), v3(bx - 0.03, 1.15, SWIN.z1 - 0.06), 0.003, 4, "#e8dcc0");
      fu.sph(walnut, TRS(bx - 0.03, 1.13, SWIN.z1 - 0.06, 0, 0, 0, 0.014), 8, WALD);
      // a heavy curtain each side
      for (const [z, s] of [[SWIN.z0 - 0.3, -1], [SWIN.z1 + 0.3, 1]] as [number, number][]) for (let k = 0; k < 3; k++) fu.add(lump(0.05, 1.12, 0.08, 310 + k + s, 0.04, 10, false), cloth, TRS(x - 0.09 - (k % 2) * 0.02, 1.32, z + s * (k * 0.07 - 0.07)), k % 2 ? "#6a2a2a" : "#7a3030");
      fu.rod(brass, v3(x - 0.1, 2.45, SWIN.z0 - 0.55), v3(x - 0.1, 2.45, SWIN.z1 + 0.55), 0.014, 8, "#c89a3a");
      this.outMats.push(emissive(R, TX.studyOutTex(), 5, 5, TRS(x + 1.4, 1.6, zc, -Math.PI / 2), 1.0));
    }
    // ---------------- front wall + ceiling ----------------
    b.add(wallZ(SX0, SX1, 0, 0.92, SZ1), walnut, undefined, "#8a4c26"); b.add(wallZ(SX0, SX1, 0.92, SY, SZ1), damask);
    b.add(flat(SX0, SZ0, SX1, SZ1, SY), plaster, undefined, "#efe2c6");
    // ---------------- the CLOCK (portal landing): walnut case, brass bezel, cream face, ticking hands ----------------
    {
      const cx = CLOCK_L[0], cy = CLOCK_L[1], fz = CLOCK_L[2];
      cs.cyl(walnut, CLOCK_R + 0.045, CLOCK_R + 0.05, 0.019, 48, TRS(cx, cy, SZ0 + 0.0095, 0, Math.PI / 2), WALD);
      fu.torus(brass, CLOCK_R + 0.012, 0.016, TRS(cx, cy, fz + 0.004), "#d8aa48", Math.PI * 2, 10);
      b.add(new THREE.CircleGeometry(CLOCK_R + 0.004, 64), imat(S, { map: TX.clockFaceTex(), self: [0.22, 0.2, 0.16], spec: 60, specK: 0.15 }), TRS(cx, cy, fz));
      const hand = (pts: [number, number][], col: string, dz: number) => {
        const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))), imat(S, { col, spec: 60, specK: 0.4 }));
        m.position.set(cx, cy, fz + dz); m.frustumCulled = false; R.add(m); this.hands.push(m);
      };
      hand([[-0.009, -0.03], [0.009, -0.03], [0.007, 0.07], [0.02, 0.09], [0, 0.125], [-0.02, 0.09], [-0.007, 0.07]], "#14110e", 0.004);   // hour (spade)
      hand([[-0.007, -0.035], [0.007, -0.035], [0.005, 0.15], [0.012, 0.162], [0, 0.185], [-0.012, 0.162], [-0.005, 0.15]], "#14110e", 0.007); // minute
      hand([[-0.0028, -0.05], [0.0028, -0.05], [0.0015, 0.19], [-0.0015, 0.19]], "#c8302a", 0.01);                                           // seconds
      cs.cyl(brass, 0.012, 0.012, 0.016, 16, TRS(cx, cy, fz + 0.008, 0, Math.PI / 2), "#e8c060");
      cs.sph(gloss, TRS(cx, cy - 0.035, fz + 0.012, 0, 0, 0, 0.009), 8, "#c8302a");
      // the diploma above it
      fu.box(walnut, cx - 0.23, 2.36, SZ0, cx + 0.23, 2.7, SZ0 + 0.025, "#2a1408");
      b.plane(imat(S, { map: TX.diplomaTex(), self: [0.06, 0.06, 0.06] }), 0.4, 0.3, TRS(cx, 2.53, SZ0 + 0.0265));
    }
    // ---------------- the X-RAY LIGHTBOX (steel frame, cold glass face driven by lightboxOn) ----------------
    {
      const [W2, H2] = LIGHTBOX_SIZE, cx = LIGHTBOX_L[0], cy = LIGHTBOX_L[1], fz = LIGHTBOX_L[2], fw = 0.06;
      cs.box(metal, cx - W2 / 2 - fw, cy - H2 / 2 - fw, SZ0, cx + W2 / 2 + fw, cy + H2 / 2 + fw, fz - 0.006, "#8a96a0");      // housing behind the face
      for (const [x0, y0, x1, y1] of [[-W2 / 2 - fw, H2 / 2, W2 / 2 + fw, H2 / 2 + fw], [-W2 / 2 - fw, -H2 / 2 - fw, W2 / 2 + fw, -H2 / 2], [-W2 / 2 - fw, -H2 / 2, -W2 / 2, H2 / 2], [W2 / 2, -H2 / 2, W2 / 2 + fw, H2 / 2]])
        fu.rbox(metal, x1 - x0, y1 - y0, 0.04, 0.008, TRS(cx + (x0 + x1) / 2, cy + (y0 + y1) / 2, fz + 0.012), "#b8c4cc", 2);
      for (const s of [-1, 1]) fu.rbox(metal, 0.09, 0.025, 0.02, 0.006, TRS(cx + s * 0.32, cy + H2 / 2 + 0.005, fz + 0.035), "#d8dde2", 2); // film clips
      fu.rbox(gloss, 0.05, 0.07, 0.02, 0.008, TRS(cx + W2 / 2 + 0.13, cy - 0.15, SZ0 + 0.01), "#2a2a2a", 2);                                 // the switch
      fu.tube(cloth, [v3(cx + W2 / 2 + fw, cy - 0.25, SZ0 + 0.01), v3(cx + W2 / 2 + 0.14, cy - 0.5, SZ0 + 0.012), v3(cx + W2 / 2 + 0.16, 1.0, SZ0 + 0.012), v3(cx + W2 / 2 + 0.2, 0.3, SZ0 + 0.012)], 0.006, 20, "#2a2a2a", 6);
      b.plane(imat(S, { map: TX.signTex("xray", "X-RAY", "#1e2a3a", "#dfe8f0", 512, 128, "'DejaVu Sans', sans-serif"), self: [0.1, 0.1, 0.1] }), 0.24, 0.05, TRS(cx, cy - H2 / 2 - fw / 2, fz + 0.0325));
      this.lbMat = new THREE.MeshBasicMaterial({ color: "#2a3440", fog: false });
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), this.lbMat);
      lb.position.set(cx, cy, fz); lb.frustumCulled = false; R.add(lb);
    }
    // ---------------- the HAND chart (above the calendar), a nail for the calendar ----------------
    fu.box(walnut, 1.15 - 0.2, 2.17, SZ0, 1.15 + 0.2, 2.7, SZ0 + 0.02, "#2a1408");
    b.plane(imat(S, { map: TX.handChartTex(), self: [0.05, 0.05, 0.05] }), 0.37, 0.49, TRS(1.15, 2.435, SZ0 + 0.0215));
    fu.cyl(brass, 0.006, 0.006, 0.02, 6, TRS(1.15, 2.06, SZ0 + 0.01, 0, Math.PI / 2), "#c89a3a");
    // ---------------- BOOKCASES (back corners): medical books ("ARTHRITIS?", "KNUCKLES: A HISTORY") ----------------
    {
      const sp = (k: number, hero?: [string, string][], key = "") => imat(S, { map: TX.spinesTex(k, hero ?? [], key), cut: true, spec: 40, specK: 0.15 });
      const spines = [sp(5, TX.MED_TITLES.slice(0, 3), "med"), sp(6, TX.MED_TITLES.slice(3), "med"), sp(7), sp(8)];
      for (const [x0, x1, side] of [[-2.72, -1.55, 0], [1.55, 2.72, 1]] as [number, number, number][]) {
        const d = 0.32, zf = SZ0 + d, top = 2.25, xc = (x0 + x1) / 2, w = x1 - x0;
        cs.box(walnut, x0, 0, SZ0, x0 + 0.04, top, zf, WALD); cs.box(walnut, x1 - 0.04, 0, SZ0, x1, top, zf, WALD);
        cs.box(walnut, x0 - 0.02, top, SZ0, x1 + 0.02, top + 0.06, zf + 0.03, WAL); cs.box(walnut, x0 + 0.04, 0, zf - 0.02, x1 - 0.04, 0.12, zf, WALD);
        b.box(walnut, x0 + 0.04, 0.12, SZ0 + 0.004, x1 - 0.04, top, SZ0 + 0.012, "#3a1e0c");
        for (let r = 0; r < 5; r++) {
          const yb = 0.12 + r * 0.42;
          cs.box(walnut, x0 + 0.04, yb, SZ0 + 0.012, x1 - 0.04, yb + 0.022, zf, WAL);
          const ww = w - 0.08, hero = r === 2, k = hero ? side : 2 + ((r + side) % 2), u0 = hero ? 0.02 : (r * 0.23 + side * 0.4) % 0.7;
          nk.add(uvPlane(ww, 0.375, u0, u0 + (hero ? 0.5 : ww / 4)), spines[k], TRS(xc, yb + 0.022 + 0.1875, zf - 0.05));
        }
        // a skull bookend + a brass microscope on the right case; a 1938 radio on the left one
        if (side === 1) {
          cs.add(lump(0.07, 0.08, 0.08, 330, 0.06, 14, false), imat(S, { spec: 40, specK: 0.3, rim: 0.2 }), TRS(x1 - 0.2, top + 0.06 + 0.075, SZ0 + 0.18), "#f4ecd8");
          cs.rod(brass, v3(x0 + 0.25, top + 0.06, SZ0 + 0.16), v3(x0 + 0.3, top + 0.3, SZ0 + 0.16), 0.02, 8, "#d8aa48");
          cs.cyl(brass, 0.07, 0.08, 0.025, 14, TRS(x0 + 0.25, top + 0.0725, SZ0 + 0.16), "#c89a3a");
        } else {
          cs.rbox(walnut, 0.36, 0.26, 0.2, 0.08, TRS(xc, top + 0.06 + 0.13, SZ0 + 0.16), "#8a5028", 4);
          b.add(new THREE.CircleGeometry(0.08, 24), imat(S, { col: "#e8d8a8", self: [0.1, 0.08, 0.04] }), TRS(xc - 0.06, top + 0.2, SZ0 + 0.261));
          for (const dx of [0.08, 0.13]) cs.cyl(brass, 0.018, 0.018, 0.02, 10, TRS(xc + dx, top + 0.16, SZ0 + 0.265, 0, Math.PI / 2), "#e8c060");
        }
      }
    }
    // ---------------- the DESK: walnut, green leather top, the dressing ----------------
    {
      const D = DESK, zc = (D.z0 + D.z1) / 2;
      cs.rbox(walnut, D.x1 - D.x0 + 0.06, 0.045, D.z1 - D.z0 + 0.06, 0.012, TRS(0, D.y - 0.0225, zc), WAL, 2);
      b.add(new THREE.PlaneGeometry(D.x1 - D.x0 - 0.12, D.z1 - D.z0 - 0.1), imat(S, { map: TX.leatherTex(), spec: 40, specK: 0.2 }), MM(TRS(0, D.y + 0.0006, zc), TRS(0, 0, 0, 0, -Math.PI / 2)));
      cs.box(walnut, D.x0, 0.06, D.z1 - 0.04, D.x1, D.y - 0.045, D.z1, WALD);                                    // the front (toward us)
      for (const x of [-0.56, 0, 0.56]) fu.rbox(walnut, 0.46, 0.5, 0.014, 0.005, TRS(x, 0.38, D.z1 + 0.007), "#7a4020", 2);
      cs.box(walnut, D.x0, 0, D.z0, D.x0 + 0.04, D.y - 0.045, D.z1 - 0.04, WALD); cs.box(walnut, D.x1 - 0.04, 0, D.z0, D.x1, D.y - 0.045, D.z1 - 0.04, WALD);
      cs.box(walnut, D.x0 - 0.01, 0, D.z1 - 0.05, D.x1 + 0.01, 0.06, D.z1 + 0.01, "#2a1408");
      // the inkwell + a quill
      cs.rbox(glass, 0.07, 0.05, 0.07, 0.015, TRS(0.66, D.y + 0.025, -0.62), "#2a4a6a", 2);
      cs.cyl(brass, 0.02, 0.02, 0.012, 10, TRS(0.66, D.y + 0.056, -0.62), "#d8aa48");
      cs.add(lump(0.012, 0.13, 0.004, 340, 0.15, 8, false), cloth, TRS(0.68, D.y + 0.15, -0.62, 0.3, 0, -0.35), "#fbf4e8");
      // the STETHOSCOPE coiled on the leather
      cs.torus(metal, 0.07, 0.008, TRS(-0.6, D.y + 0.008, -0.6, 0, Math.PI / 2), "#2a2a2a", Math.PI * 1.7, 6);
      cs.tube(metal, [v3(-0.53, D.y + 0.008, -0.62), v3(-0.45, D.y + 0.008, -0.55), v3(-0.5, D.y + 0.008, -0.47)], 0.007, 12, "#2a2a2a", 6);
      cs.cyl(metal, 0.028, 0.028, 0.014, 16, TRS(-0.5, D.y + 0.007, -0.47), "#d8dde2");
      // the NOTEBOOK with the tally chart (in front of his LEFT hand)
      cs.box(cloth, 0.36 - 0.18, D.y, -0.63 - 0.122, 0.36 + 0.18, D.y + 0.008, -0.63 + 0.122, "#5a2a1a");
      b.add(new THREE.PlaneGeometry(0.34, 0.234), imat(S, { map: TX.tallyBookTex(), self: [0.12, 0.12, 0.1], spec: 30, specK: 0.1 }), MM(TRS(0.36, D.y + 0.0095, -0.63), TRS(0, 0, 0, 0, -Math.PI / 2)));
      cs.rod(gloss, v3(0.14, D.y + 0.012, -0.55), v3(0.2, D.y + 0.012, -0.7), 0.005, 6, "#1e2a6a");
      // MOM's framed photo (left, turned toward us), the brass desk lamp (right, behind the left hand)
      cs.box(gloss, -0.09, 0, -0.012, 0.09, 0.23, 0.012, "#c89a3a", TRS(-0.66, D.y, -0.98, 0.35));
      b.add(new THREE.PlaneGeometry(0.15, 0.19), imat(S, { map: TX.momPhotoTex(), self: [0.08, 0.08, 0.08], spec: 80, specK: 0.3 }), MM(TRS(-0.66, D.y, -0.98, 0.35), TRS(0, 0.115, 0.0135)));
      bankersLamp(cs, brass, glass, this.lampMat, 0.66, D.y, -1.0, -0.2);
      // the doctor's leather WINGBACK chair (seat front 10 cm in front of his card at z -1.25)
      const ch = "#2f5a3a";
      cs.rbox(leather, 0.66, 0.16, 0.5, 0.05, TRS(0, 0.42, -1.42), ch, 3);
      cs.rbox(leather, 0.72, 0.95, 0.16, 0.07, TRS(0, 0.85, -1.72), ch, 3);
      for (const s of [-1, 1]) { cs.rbox(leather, 0.12, 0.55, 0.5, 0.05, TRS(s * 0.36, 0.55, -1.45), ch, 3); cs.rbox(leather, 0.1, 0.5, 0.26, 0.05, TRS(s * 0.36, 1.12, -1.62, s * 0.25), ch, 3); }
      for (let k = 0; k < 9; k++) fu.sph(brass, TRS(-0.32 + k * 0.08, 1.3, -1.635, 0, 0, 0, 0.011), 6, "#e8c060");
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.cyl(walnut, 0.025, 0.02, 0.32, 8, TRS(sx * 0.3, 0.16, -1.45 + sz * 0.2), WALD);
    }
    // ---------------- a potted FERN by the window, an umbrella stand by the door ----------------
    {
      const px = 2.3, pz = 0.55;
      cs.lathe(gloss, [[0.001, 0], [0.14, 0], [0.19, 0.34], [0.21, 0.37], [0.001, 0.37]], TRS(px, 0, pz), 20, "#c86a3a");
      for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; cs.add(lump(0.05, 0.5, 0.02, 360 + k, 0.08, 10, false), leaf, TRS(px + Math.cos(a) * 0.16, 0.62, pz + Math.sin(a) * 0.16, -a, 0, 0.95), LEAFC[k % 3]); }
      cs.cyl(gloss, 0.12, 0.11, 0.5, 18, TRS(-2.5, 0.25, -0.3), "#2a4a3a", true);
      cs.rod(metal, v3(-2.52, 0.1, -0.3), v3(-2.56, 0.95, -0.28), 0.01, 6, "#2a2a2a");
      cs.add(new THREE.ConeGeometry(0.06, 0.55, 8), cloth, TRS(-2.55, 0.72, -0.28, 0, 0, 0.05), "#1a1a2a");
    }
    b.build(R); fu.build(R, false); nk.build(R, false, NOINK);
    this.casters = cs.build(R, false);
    this.glows = new Glows(R, [{ p: v3(0.66, DESK.y + 0.3, -0.98), c: [0.6, 0.5, 0.25], s: 0.45, g: 0 }, { p: v3(-4.15, 2.0, 2.0), c: [0.5, 0.4, 0.22], s: 0.4, g: 0 }], 0.5);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, O = this.root.position, W = (x: number, y: number, z: number) => v3(x + O.x, y + O.y, z + O.z);
    const rg = rigAt(id, f), look = SHOTS[id - 1].look;
    const match = worldSun(id, look).angleTo(STUDY_SUN) < THREE.MathUtils.degToRad(4);
    S.u.uMapK.value = match ? 1 : 0;
    for (const m of this.casters) m.castShadow = match;
    (S.u.uSD.value as THREE.Vector3).copy(STUDY_SUN); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: W(SX1, (SWIN.y0 + SWIN.y1) / 2, (SWIN.z0 + SWIN.z1) / 2), n: v3(-1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw: (SWIN.z1 - SWIN.z0) / 2, hh: (SWIN.y1 - SWIN.y0) / 2, bays: 1, pier: 0, arch: false, cols: 0, rows: SWIN.slats, bar: 0.021 });
    setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).copy(O);
    (S.u.uBA0.value as THREE.Vector3).set(SX0, 0, SZ0); (S.u.uBA1.value as THREE.Vector3).set(SX1, SY, SZ1);
    (S.u.uBB0.value as THREE.Vector3).set(-4.3, 0, -0.4); (S.u.uBB1.value as THREE.Vector3).set(SX0, 2.6, 2.6);
    S.u.uAO.value = 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.5; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const on = lightboxOn(id, t), lb = (rg.lb + 0.25) * on, bo = rg.bounce, lp = rg.lamp;
    setLights(S, [
      { p: W(0.6, 0.3, -0.3), c: bo, r: 2.0 },                                          // sun bounce off the striped rug
      { p: W(0.5, 0.95, -0.7), c: [bo[0] * 0.6, bo[1] * 0.6, bo[2] * 0.6], r: 1.2 },    // ... off the desk
      { p: W(2.4, 1.5, -0.6), c: [bo[0] * 0.7, bo[1] * 0.7, bo[2] * 0.8], r: 1.8 },     // window glow
      { p: W(0.5, 1.4, -1.7), c: [bo[0] * 0.4, bo[1] * 0.35, bo[2] * 0.3], r: 1.8 },    // warm spill on the back wall
      { p: W(0.3, 1.8, 2.4), c: rg.fill, r: 4.0 },                                      // cool fill from the front
      { p: W(0.66, DESK.y + 0.25, -0.9), c: [0.55 * lp, 0.45 * lp, 0.22 * lp], r: 0.75 }, // the desk lamp pool
      { p: W(-4.1, 1.9, 1.6), c: [0.4 * lp, 0.32 * lp, 0.18 * lp], r: 1.6 },             // the hall lamp
      { p: W(0, 1.75, -1.75), c: [0.9 * lb, 1.15 * lb, 1.45 * lb], r: 1.7 },             // the LIGHTBOX: a cold glow on the doctor + desk
      { p: W(0, 1.2, -0.7), c: [0.35 * lb, 0.5 * lb, 0.7 * lb], r: 1.4 },
    ], rg.au, rg.ad);
    for (const m of this.outMats) m.color.setScalar(rg.outK);
    (this.lampMat.uniforms.uEm.value as THREE.Vector3).set(0.3 + 2.6 * lp, 0.26 + 2.2 * lp, 0.15 + 1.2 * lp);
    this.glows.gk.set(lp, 0, 0, 0); this.glows.mat.uniforms.uT.value = t; this.glows.mesh.visible = lp > 0.02;
    this.lbMat.color.set("#2a3440").lerp(new THREE.Color(1.7, 2.0, 2.3), on);
    // the clock: 5:47 pm and ticking; during the 60-year montage the hands race round (3 hours)
    const st = studyAt(id, t), s = 17 * 3600 + 47 * 60 + 8 + t, spin = st.years * 3 * 3600;
    const tick = Math.floor(s) + smooth(((s % 1) - 0.86) / 0.14);
    this.hands[0].rotation.z = -(((s + spin) / 43200) % 1) * Math.PI * 2;
    this.hands[1].rotation.z = -(((s + spin) / 3600) % 1) * Math.PI * 2;
    this.hands[2].rotation.z = -(((tick + spin) / 60) % 1) * Math.PI * 2;
  }
}

// ============================================================================ STAGE
// stage (local): deck top y 0.8, x -4.4..4.4, z -3.2..1.0; back drape z -3.05; a scalloped valance at z ~0.8 (y 3.3..4.4);
// the house floor y 0 for z > 1, x -6..6 to z 8.5, four rows of red plush seats (SEAT_ROWS), cardboard audience cut-outs.
const GX0 = -6, GX1 = 6, GZ1 = 8.5, GY = 7;
const SEAT_X = Array.from({ length: 13 }, (_, i) => -3.1 + i * 0.55);
const FOOT_X = Array.from({ length: 19 }, (_, i) => -3.6 + i * 0.4);

class Stage {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = []; glows: Glows; footMat: THREE.ShaderMaterial;
  constructor() {
    const R = this.root, S = this.S;
    R.position.set(...STAGE);
    this.footMat = imat(S, { col: "#000000", em: [1, 1, 1] });
    const b = new Bat(), fu = new Bat(), cs = new Bat(), nk = new Bat();
    const deck = imat(S, { map: TX.stageBoardsTex(), rep: [0.5, 0.5], spec: 70, specK: 0.45 });
    const velvet = imat(S, { map: TX.velvetTex(), rep: [2, 1], rim: 0.55, spec: 20, specK: 0.15 });
    const grain = TX.grainTex(), wood = imat(S, { map: grain, spec: 60, specK: 0.35 }), paint = imat(S, { spec: 40, specK: 0.2 }), gloss = imat(S, { spec: 80, specK: 0.6 });
    const gilt = imat(S, { spec: 60, specK: 1.3, rim: 0.4, self: [0.14, 0.1, 0.04] }), metal = imat(S, { spec: 100, specK: 1.0 }), plush = imat(S, { rim: 0.4, spec: 20, specK: 0.1 });
    const carpet = imat(S, { map: TX.plasterTex(), rep: [2, 2], rim: 0.1 });
    const RED = "#a8182a", GOLD = "#e0b040";
    // ---------------- the house: carpet, side walls with boxes, back wall, ceiling ----------------
    b.add(flat(GX0, STAGE_FRONT, GX1, GZ1, 0), carpet, undefined, "#5a1a2a");
    b.add(flat(-0.5, 1.3, 0.5, GZ1, 0.004), carpet, undefined, "#8a2a3a");                                            // aisle runner
    b.add(wallX(GX0, -4, GZ1, 0, GY), paint, undefined, "#3a2440"); b.add(wallX(GX1, -4, GZ1, 0, GY), paint, undefined, "#3a2440");
    b.add(wallZ(GX0, GX1, 0, GY, GZ1), paint, undefined, "#2a1a30");
    b.add(flat(GX0, -4, GX1, GZ1, GY), paint, undefined, "#2a1a34");
    for (const s of [-1, 1]) for (const z of [3.0, 6.0]) {        // theatre boxes (balcony rails with gold trim)
      const x = s * (GX1 - 0.6);
      fu.rbox(gilt, 1.2, 0.5, 1.6, 0.06, TRS(x, 2.9, z), RED, 2);
      fu.rbox(gilt, 1.24, 0.06, 1.64, 0.02, TRS(x, 3.17, z), GOLD, 2);
      fu.rbox(gilt, 1.24, 0.06, 1.64, 0.02, TRS(x, 2.63, z), GOLD, 2);
    }
    const exit = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: TX.exitTex(), color: new THREE.Color(1.6, 1.6, 1.6), fog: false }));
    exit.position.set(GX0 + 0.02, 2.4, 7.5); exit.rotation.y = Math.PI / 2; exit.layers.set(NOINK); R.add(exit);
    // ---------------- the STAGE deck, apron, footlights, the winner's spike mark ----------------
    b.add(flat(-4.4, -3.2, 4.4, STAGE_FRONT, STAGE_Y), deck);
    b.add(wallZ(-4.4, 4.4, 0, STAGE_Y, STAGE_FRONT), wood, undefined, "#4a2414");
    fu.box(gilt, -4.4, STAGE_Y - 0.06, STAGE_FRONT, 4.4, STAGE_Y - 0.02, STAGE_FRONT + 0.02, GOLD);
    for (let x = -4.0; x <= 4.01; x += 0.8) fu.rbox(wood, 0.6, 0.5, 0.012, 0.004, TRS(x, 0.38, STAGE_FRONT + 0.006), "#5a2c18", 2);
    for (const x of FOOT_X) {
      cs.add(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12, 1, true, Math.PI, Math.PI), metal, MM(TRS(x, STAGE_Y + 0.04, STAGE_FRONT - 0.07), TRS(0, 0, 0, 0, 0, Math.PI / 2)), "#2a2a2a");
      fu.sph(this.footMat, TRS(x, STAGE_Y + 0.035, STAGE_FRONT - 0.05, 0, 0, 0, 0.028), 10, "#fff2d0");
    }
    nk.plane(imat(S, { map: TX.spikeTex(), cut: true }), 0.16, 0.16, MM(TRS(0.25, STAGE_Y + 0.002, -0.6), TRS(0, 0, 0, 0, -Math.PI / 2)));
    // ---------------- curtains: the back drape, side legs, the scalloped valance + gold fringe ----------------
    b.add(curtain(-4.6, 4.6, STAGE_Y, 6.0, -3.05, 0.055, 7.0, 1.0), velvet, undefined, RED);
    for (const s of [-1, 1]) {
      b.add(curtain(s > 0 ? 2.7 : -4.6, s > 0 ? 4.6 : -2.7, STAGE_Y, 5.0, -1.3, 0.06, 8.0, 2 + s), velvet, undefined, RED);
      b.add(curtain(s > 0 ? 3.1 : -4.8, s > 0 ? 4.8 : -3.1, STAGE_Y, 5.0, 0.55, 0.07, 7.0, 4 + s), velvet, undefined, "#b01c2e");
      fu.rbox(gilt, 0.34, 5.2, 0.34, 0.04, TRS(s * 4.75, 2.6, 0.9), GOLD, 2);                                         // proscenium columns
    }
    {
      // valance: a scalloped band (swags) across the top
      const g = new THREE.PlaneGeometry(10, 1.0, 200, 8), p = g.getAttribute("position") as THREE.BufferAttribute, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), sw = Math.abs(Math.sin((x / 1.25) * Math.PI)), yy = y < 0 ? y - 0.28 * sw * (0.5 - y) : y;
        p.setXYZ(i, x, 3.85 + yy, 0.78 + 0.07 * sw * (0.5 - y));
        const c = 0.7 + 0.3 * sw; col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
      b.add(g, velvet, undefined, RED);
      // gold fringe along the swag bottoms
      for (let x = -5; x <= 5.001; x += 0.05) { const sw = Math.abs(Math.sin((x / 1.25) * Math.PI)), yb = 3.35 - 0.28 * sw * 1.5; fu.rod(gilt, v3(x, yb + 0.01, 0.8 + 0.1 * sw), v3(x, yb - 0.09, 0.8 + 0.1 * sw), 0.008, 4, GOLD); }
      for (let x = -5; x <= 5; x += 2.5) fu.sph(gilt, TRS(x, 3.42, 0.88, 0, 0, 0, 0.07), 10, GOLD);
      fu.box(gilt, -5.0, 4.33, 0.7, 5.0, 4.45, 0.9, GOLD);
    }
    // ---------------- the IG NOBEL banner (hangs in front of the back drape on a gold rod) ----------------
    {
      const bz = BANNER_AT[2] - STAGE[2], by = BANNER_AT[1] - STAGE[1];
      const g = new THREE.PlaneGeometry(2.6, 0.65, 30, 2), p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.02 * Math.sin(p.getX(i) * 3) * (0.33 - p.getY(i)));
      g.computeVertexNormals();
      b.add(g, imat(S, { map: TX.igBannerTex(), self: [0.08, 0.07, 0.06], spec: 30, specK: 0.2, rim: 0.2 }), TRS(0, by, bz));
      fu.rod(gilt, v3(-1.4, by + 0.35, bz), v3(1.4, by + 0.35, bz), 0.02, 8, GOLD);
      for (const s of [-1, 1]) { fu.sph(gilt, TRS(s * 1.42, by + 0.35, bz, 0, 0, 0, 0.04), 10, GOLD); fu.rod(metal, v3(s * 1.25, by + 0.35, bz), v3(s * 1.4, 6.0, bz), 0.004, 4, "#5a5a5a"); }
    }
    // ---------------- the PODIUM (+ a gooseneck mic, a water glass) ----------------
    {
      const px = PODIUM_AT[0] - STAGE[0], pz = PODIUM_AT[2] - STAGE[2], y0 = STAGE_Y;
      fu.box(wood, px - 0.3, y0, pz - 0.22, px + 0.3, y0 + 1.02, pz + 0.2, "#5a2c14");                    // (no world shadow: it would black out the presenter)
      fu.rbox(wood, 0.7, 0.05, 0.5, 0.012, MM(TRS(px, y0 + 1.06, pz), TRS(0, 0, 0, 0, 0.18)), "#7a3c1c", 2);
      fu.rbox(wood, 0.66, 0.08, 0.48, 0.02, TRS(px, y0 + 0.04, pz), "#3a1e0c", 2);
      b.plane(imat(S, { map: TX.podiumTex(), self: [0.05, 0.05, 0.05], spec: 60, specK: 0.3 }), 0.5, 0.62, TRS(px, y0 + 0.52, pz + 0.2015));
      fu.tube(metal, [v3(px + 0.18, y0 + 1.08, pz - 0.05), v3(px + 0.19, y0 + 1.22, pz + 0.0), v3(px + 0.14, y0 + 1.3, pz + 0.12)], 0.007, 16, "#2a2a2a", 6);
      fu.sph(metal, TRS(px + 0.13, y0 + 1.31, pz + 0.14, 0, 0, 0, [0.03, 0.04, 0.03]), 12, "#3a3a3a");
      fu.lathe(gloss, [[0.001, 0], [0.03, 0], [0.034, 0.1], [0.001, 0.1]], TRS(px - 0.2, y0 + 1.09, pz - 0.05), 14, "#bfe4f0");
    }
    // ---------------- the SEATS + the cardboard AUDIENCE (from behind) ----------------
    {
      // a clear lane behind BEAN (x 0.2..1.3 in rows 1-3) and no cut-out within 1.1 m of any shot-6 camera
      const camPts: THREE.Vector3[] = [];
      for (let f = SHOTS[5].a - 10; f < SHOTS[5].b; f += 4) { const c = camAt(6, f); camPts.push(v3(c.pos[0] - STAGE[0], c.pos[1], c.pos[2] - STAGE[2])); }
      const audMat = imat(S, { map: TX.audienceTex(), cut: true, rim: 0.15, spec: 20, specK: 0.1 });
      let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      SEAT_ROWS.forEach((rz, ri) => {
        for (const x of SEAT_X) {
          const z = rz + 0.15;
          cs.rbox(plush, 0.46, 0.1, 0.42, 0.04, TRS(x, 0.42, z), RED, 2);
          cs.rbox(plush, 0.48, 0.42, 0.08, 0.04, TRS(x, 0.6, z + 0.25, 0, 0.08), RED, 2);
          cs.box(gilt, x - 0.24, 0.8, z + 0.25, x + 0.24, 0.82, z + 0.33, GOLD);
          for (const s of [-1, 1]) cs.box(wood, x + s * 0.27 - 0.025, 0, z - 0.2, x + s * 0.27 + 0.025, 0.6, z + 0.28, "#3a1e0c");
          const bean = ri === 0 && Math.abs(x - 0.75) < 0.1, lane = ri > 0 && x > 0.15 && x < 1.35;
          const near = camPts.some((c) => Math.hypot(c.x - x, c.z - (z + 0.1)) < 1.1);
          if (bean || lane || near || rnd() < 0.12) continue;
          const k = Math.floor(rnd() * TX.AUD_N), hgt = 0.98 + rnd() * 0.12;
          nk.add(uvPlane(0.5, hgt, k / TX.AUD_N, (k + 1) / TX.AUD_N), audMat, TRS(x + (rnd() - 0.5) * 0.05, 0.47 + hgt / 2, z + 0.12, (rnd() - 0.5) * 0.15));
        }
      });
    }
    b.build(R); fu.build(R, false); nk.build(R, false, NOINK);
    this.casters = cs.build(R, false);
    this.glows = new Glows(R, FOOT_X.map((x) => ({ p: v3(x, STAGE_Y + 0.05, STAGE_FRONT - 0.05), c: [0.5, 0.42, 0.26] as C3, s: 0.32, g: 0, tw: 0.2 })), 0.5);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, O = this.root.position, W = (x: number, y: number, z: number) => v3(x + O.x, y + O.y, z + O.z);
    const rg = rigAt(id, f), look = SHOTS[id - 1].look;
    const match = worldSun(id, look).angleTo(STAGE_SPOT) < THREE.MathUtils.degToRad(4);
    S.u.uMapK.value = match ? 1 : 0; S.u.uSpSh.value = match ? 1 : 0;
    for (const m of this.casters) m.castShadow = match;
    (S.u.uSD.value as THREE.Vector3).copy(STAGE_SPOT); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).copy(O);
    (S.u.uBA0.value as THREE.Vector3).set(GX0, 0, -3.2); (S.u.uBA1.value as THREE.Vector3).set(GX1, GY, GZ1);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.6; S.u.uTT.value = t; S.u.uFogCap.value = 0.5;
    // the SPOT: from front-left above onto the winner's mark; a hard round pool
    const tgt = W(0.15, STAGE_Y, -0.65), sp = tgt.clone().addScaledVector(STAGE_SPOT, 10), dir = tgt.clone().sub(sp).normalize();
    (S.u.uSpP.value as THREE.Vector4).set(sp.x, sp.y, sp.z, Math.cos(THREE.MathUtils.degToRad(8.5))); (S.u.uSpD.value as THREE.Vector3).copy(dir); (S.u.uSpC.value as THREE.Vector3).set(...rg.spot);
    const ft = rg.foot, hs = rg.house, sk = rg.spot;
    setLights(S, [
      ...[-3, -1, 1, 3].map((x) => ({ p: W(x, STAGE_Y + 0.2, STAGE_FRONT - 0.2), c: [0.55 * ft, 0.42 * ft, 0.24 * ft] as C3, r: 1.6 })), // footlights (up onto the curtains)
      { p: W(0.2, STAGE_Y + 0.15, -0.5), c: [sk[0] * 0.06, sk[1] * 0.05, sk[2] * 0.035], r: 1.8 },  // the spot's bounce off the deck
      { p: W(0, 2.5, -2.2), c: [0.4 * ft, 0.3 * ft, 0.2 * ft], r: 2.2 },                            // a warm wash on the banner
      { p: W(-2.5, 3.0, -2.0), c: [0.2 * ft, 0.08 * ft, 0.12 * ft], r: 2.5 },                       // magenta + blue cyc washes
      { p: W(2.5, 3.0, -2.0), c: [0.08 * ft, 0.1 * ft, 0.28 * ft], r: 2.5 },
      { p: W(0, 3.5, 5.5), c: hs, r: 6.0 },                                                         // the blue house
      { p: W(-5.4, 2.4, 4.5), c: [0.25, 0.16, 0.08], r: 1.5 },                                      // wall sconces
      { p: W(5.4, 2.4, 4.5), c: [0.25, 0.16, 0.08], r: 1.5 },
      { p: W(0.3, 1.6, 3.0), c: [sk[0] * 0.02, sk[1] * 0.018, sk[2] * 0.016], r: 2.5 },             // spill onto the front rows
    ], rg.au, rg.ad);
    (this.footMat.uniforms.uEm.value as THREE.Vector3).set(0.3 + 2.8 * ft, 0.25 + 2.3 * ft, 0.15 + 1.3 * ft);
    this.glows.gk.set(ft, 0, 0, 0); this.glows.mat.uniforms.uT.value = t; this.glows.mesh.visible = ft > 0.02;
  }
}

// ============================================================================ Sets (world calls update(id, t, f, cam))
const DEBUG_CAM = false as boolean; // sets-only framing check (OFF for the real render)
/** per shot: [px, py, pz, lx, ly, lz, fov] (local to the shot's place) */
const DEBUG_VIEW: Record<number, number[]> = { 1: [2.2, 1.6, 3.2, 0.0, 1.2, -2.0, 60], 5: [0.3, 1.6, 3.4, 0.0, 1.3, -1.6, 62], 6: [0.3, 2.2, 6.5, 0, 1.5, -1.0, 55] };
export class Sets {
  root = new THREE.Group();
  private lib = new Library();
  private study = new Study();
  private stage = new Stage();
  constructor() { this.root.add(this.lib.root, this.study.root, this.stage.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    if (DEBUG_CAM && DEBUG_VIEW[id]) {
      const o: V3 = place === "study" ? STUDY : place === "stage" ? STAGE : LIB, d = DEBUG_VIEW[id];
      cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.lib.root.visible = place === "lib";
    this.study.root.visible = place === "study";
    this.stage.root.visible = place === "stage";
    if (this.lib.root.visible) this.lib.update(id, t, f);
    if (this.study.root.visible) this.study.update(id, t, f);
    if (this.stage.root.visible) this.stage.update(id, t, f);
  }
}
