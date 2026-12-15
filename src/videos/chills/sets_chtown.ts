// OWNER: agent a (sets). "Song Chills" TOWN KIT (copied from stare sets_sttown; THE ROOFTOP neighbours + THE REWARD ROOM view): a painted TOWN-HOUSE block (a facade texture on
// the front, plain plaster sides, a pitched terracotta roof with eaves + a chimney), a stone BALUSTRADE (turned balusters, a top rail, end
// pillars), the black LAMP POST (a lantern = a visible warm practical), a BISTRO set (a marble-top table on a cast-iron stem + rattan chairs
// with a bentwood back hoop), a round FOUNTAIN, a slatted park BENCH, a CYPRESS. All batched (Bat) with vertex colours + two-tone mats.
import * as THREE from "three";
import { Bat, TRS, V3, MM } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { roofHD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { facadeTex, FacadeOpts, sandTex } from "./sets_chtex";

const C = (h: string) => new THREE.Color(h);
export type Mats = ReturnType<typeof townMats>;
export const townMats = (k: string) => ({
  paint: hm(k + "Paint", { vertexColors: true }),
  iron: hp(k + "Iron", { vertexColors: true, shininess: 30, specular: "#4a5a6a" }),
  stone: hm(k + "Stone", { map: rep2(sandTex(), 1, 1), vertexColors: true }),
  roof: hm(k + "Roof", { map: rep2(roofHD("#c8684a"), 0.5, 0.5), vertexColors: true, side: THREE.DoubleSide }),
  marble: hp(k + "Marble", { vertexColors: true, shininess: 60, specular: "#ffffff" }),
});

/** a TOWN-HOUSE block: front face (the facade texture) at z = zf facing +z (or turned yaw about its front-left corner), x0..x1, depth d, eave
 *  height h; plain plaster sides + back in `wall`; a pitched roof (ridge along the front) with 0.3 m eaves, a chimney */
export const townBlock = (B: Bat, M: Mats, key: string, x0: number, x1: number, zf: number, d: number, h: number, o: FacadeOpts, mx?: THREE.Matrix4, roofRise = 1.6) => {
  const w = x1 - x0, cx = (x0 + x1) / 2;
  const front = new THREE.PlaneGeometry(w, h); front.translate(cx, h / 2, zf);
  B.add(front, hm("chFacM" + key, { map: facadeTex(key, w, h, o), vertexColors: true }), mx, "#ffffff");
  const wc = "#" + C(o.wall).multiplyScalar(0.96).getHexString();
  B.box(M.paint, x0, -14, zf - d, x1, h, zf - 0.004, wc, mx);
  // the eaves: a cornice moulding along the front
  B.box(M.paint, x0 - 0.05, h - 0.02, zf - 0.02, x1 + 0.05, h + 0.12, zf + 0.12, "#" + C(o.trim).getHexString(), mx);
  // the roof: two slopes from the eaves (0.3 m overhang) to the ridge (roofRise up, mid-depth) + the gable ends
  const ov = 0.32, z0 = zf + ov, z1 = zf - d - ov, zm = (z0 + z1) / 2, yr = h + 0.12 + roofRise, ye = h + 0.1;
  const pos: number[] = [], uv: number[] = [];
  const q = (a: number[], b: number[], c: number[], e: number[]) => { for (const p of [a, b, c, a, c, e]) { pos.push(p[0], p[1], p[2]); uv.push(p[0], p[3]); } };
  const sl = Math.hypot(roofRise, (z0 - z1) / 2);
  q([x0 - ov, ye, z0, 0], [x1 + ov, ye, z0, 0], [x1 + ov, yr, zm, sl], [x0 - ov, yr, zm, sl]);
  q([x1 + ov, ye, z1, 0], [x0 - ov, ye, z1, 0], [x0 - ov, yr, zm, sl], [x1 + ov, yr, zm, sl]);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  B.add(g, M.roof, mx, "#ffffff");
  for (const x of [x0, x1]) {
    const t = new THREE.BufferGeometry(), s = x === x0 ? -1 : 1;
    t.setAttribute("position", new THREE.Float32BufferAttribute(s < 0 ? [x, ye, z0 - ov, x, yr, zm, x, ye, z1 + ov] : [x, ye, z0 - ov, x, ye, z1 + ov, x, yr, zm], 3)); t.computeVertexNormals();
    B.add(t, M.paint, mx, wc);
  }
  // a chimney on the back slope
  const chx = x0 + w * 0.72, chz = zm - (z0 - z1) * 0.18;
  B.box(M.paint, chx - 0.22, ye + roofRise * 0.4, chz - 0.2, chx + 0.22, yr + 0.55, chz + 0.2, wc, mx);
  B.box(M.paint, chx - 0.27, yr + 0.55, chz - 0.25, chx + 0.27, yr + 0.66, chz + 0.25, "#d8c0a0", mx);
};

/** a STONE BALUSTRADE from a to b (on the ground y0): end pillars with a ball, a base rail, turned balusters (0.17 m pitch), a top rail
 *  (top at y0 + 0.95) */
export const balustrade = (B: Bat, M: Mats, ax: number, az: number, bx: number, bz: number, y0 = 0, pillars = true) => {
  const L = Math.hypot(bx - ax, bz - az), yaw = Math.atan2(-(bz - az), bx - ax), mx = (u: number, y: number, s: number | [number, number, number] = 1) => TRS(ax + ((bx - ax) * u) / L, y0 + y, az + ((bz - az) * u) / L, yaw, 0, 0, s);
  const col = "#f2dcb4";
  B.add(new THREE.BoxGeometry(L, 0.14, 0.34), M.stone, mx(L / 2, 0.07), "#e8d0a8");
  B.add(new THREE.BoxGeometry(L + 0.04, 0.1, 0.32), M.stone, mx(L / 2, 0.88), col);
  B.add(new THREE.BoxGeometry(L + 0.1, 0.05, 0.36), M.stone, mx(L / 2, 0.955), "#fbe8c4");
  const prof: [number, number][] = [[0.0, 0.0], [0.06, 0.0], [0.06, 0.04], [0.035, 0.08], [0.05, 0.2], [0.068, 0.36], [0.05, 0.5], [0.03, 0.58], [0.045, 0.62], [0.055, 0.69], [0, 0.69]];
  const n = Math.max(2, Math.floor((L - 0.5) / 0.17));
  for (let i = 0; i < n; i++) { const u = 0.25 + ((L - 0.5) * (i + 0.5)) / n; B.lathe(M.stone, prof, mx(u, 0.14), 12, col); }
  if (pillars) for (const u of [0, L]) {
    B.add(new THREE.BoxGeometry(0.32, 1.0, 0.36), M.stone, mx(u, 0.5), "#f0d8b0");
    B.add(new THREE.BoxGeometry(0.38, 0.06, 0.42), M.stone, mx(u, 1.03), "#fbe8c4");
    B.sph(M.stone, mx(u, 1.2, 0.13), 14, "#f6e0b8");
    B.add(new THREE.CylinderGeometry(0.06, 0.09, 0.06, 12), M.stone, mx(u, 1.08), "#f0d8b0");
  }
};

/** a black old-fashioned LAMP POST at (x, z) on y0; the lantern glass (a self-lit warm practical) centred at y0 + ly. Returns the lantern
 *  glass centre (local). */
export const lampPost = (B: Bat, M: Mats, G: THREE.Object3D, x: number, z: number, y0 = 0, ly = 2.92) => {
  const glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.05), fog: false }), I = "#24242e";
  B.lathe(M.iron, [[0, 0], [0.16, 0], [0.16, 0.06], [0.11, 0.1], [0.1, 0.32], [0.07, 0.38], [0.055, 0.42], [0, 0.42]], TRS(x, y0, z), 20, I);
  B.cyl(M.iron, 0.038, 0.055, ly - 0.62, 14, TRS(x, y0 + 0.42 + (ly - 0.62) / 2, z), I);
  B.cyl(M.iron, 0.065, 0.065, 0.05, 14, TRS(x, y0 + ly - 0.22, z), I);
  B.cyl(M.iron, 0.12, 0.05, 0.08, 4, TRS(x, y0 + ly - 0.17, z, Math.PI / 4), I);
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; B.rod(M.iron, V3(x + Math.cos(a) * 0.12, y0 + ly - 0.14, z + Math.sin(a) * 0.12), V3(x + Math.cos(a) * 0.15, y0 + ly + 0.15, z + Math.sin(a) * 0.15), 0.011, 5, I); }
  B.cyl(M.iron, 0.05, 0.24, 0.16, 4, TRS(x, y0 + ly + 0.23, z, Math.PI / 4), I);
  B.sph(M.iron, TRS(x, y0 + ly + 0.35, z, 0, 0, 0, 0.035), 10, I);
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.28, 4, 1), glass);
  gl.position.set(x, y0 + ly + 0.01, z); gl.rotation.y = Math.PI / 4; gl.layers.set(NOINK); G.add(gl);
  return V3(x, y0 + ly, z);
};

/** a BISTRO table (round marble top r at ty on a dark-green cast-iron stem + a round foot) at (x, z) + chairs at the given yaws (a chair at
 *  yaw a sits on the table's side a, facing the table centre), seat at sy, the back hoop top at by, chair distance cd from the table centre */
export const bistro = (B: Bat, M: Mats, x: number, z: number, r: number, ty: number, chairs: { yaw: number; cd: number }[], sy: number, by: number) => {
  const G = "#2a5a44";
  B.cyl(M.marble, r, r, 0.035, 40, TRS(x, ty - 0.0175, z), "#f6f2ec");
  B.cyl(M.iron, r * 0.98, r * 0.9, 0.03, 32, TRS(x, ty - 0.05, z), G);
  B.cyl(M.iron, 0.025, 0.03, ty - 0.12, 12, TRS(x, (ty - 0.06) / 2 + 0.04, z), G);
  B.lathe(M.iron, [[0, 0], [0.22, 0], [0.22, 0.02], [0.1, 0.05], [0.04, 0.1], [0, 0.1]], TRS(x, 0, z), 24, G);
  for (const c of chairs) bistroChair(B, M, x + Math.sin(c.yaw) * c.cd, z + Math.cos(c.yaw) * c.cd, c.yaw + Math.PI, sy, by);
};
/** a BISTRO CHAIR at (x, z) facing yaw (0 = +z): a round rattan seat at sy, four splayed dark-green legs, a bentwood back hoop to by */
export const bistroChair = (B: Bat, M: Mats, x: number, z: number, yaw: number, sy: number, by: number) => {
  const G = "#2a5a44", mx = (lx: number, ly: number, lz: number) => V3(lx, ly, lz).applyAxisAngle(V3(0, 1, 0), yaw).add(V3(x, 0, z));
  B.cyl(M.paint, 0.21, 0.2, 0.045, 28, TRS(x, sy - 0.022, z, yaw), "#d8a868");
  B.torus(M.paint, 0.205, 0.016, MM(TRS(x, sy - 0.005, z, yaw), TRS(0, 0, 0, 0, Math.PI / 2)), "#b88848");
  for (const [lx, lz] of [[-0.15, 0.13], [0.15, 0.13], [-0.14, -0.14], [0.14, -0.14]]) B.rod(M.iron, mx(lx, sy - 0.04, lz), mx(lx * 1.25, 0.01, lz * 1.25), 0.014, 8, G);
  B.tube(M.iron, [mx(-0.15, 0.2, 0.1), mx(0, 0.18, 0.14), mx(0.15, 0.2, 0.1)], 0.01, 10, G, 6);
  // the back: two posts rising from the rear legs into a round hoop
  const hoop: THREE.Vector3[] = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); hoop.push(mx(-Math.cos(a) * 0.17, sy + (by - sy) * 0.55 + Math.sin(a) * (by - sy) * 0.45, -0.19 - Math.sin(a) * 0.02)); }
  B.tube(M.iron, [mx(-0.17, sy - 0.02, -0.15), ...hoop, mx(0.17, sy - 0.02, -0.15)], 0.016, 40, G, 8);
  B.tube(M.iron, [mx(-0.1, sy + 0.05, -0.17), mx(-0.08, sy + (by - sy) * 0.6, -0.2), mx(0, by - 0.04, -0.21)], 0.009, 12, G, 6);
  B.tube(M.iron, [mx(0.1, sy + 0.05, -0.17), mx(0.08, sy + (by - sy) * 0.6, -0.2), mx(0, by - 0.04, -0.21)], 0.009, 12, G, 6);
};

/** a round FOUNTAIN at (x, z) on y0: a sandstone basin, a column, a shallow bowl; the water a pale teal (static: loop-safe) */
export const fountain = (B: Bat, M: Mats, x: number, z: number, y0: number, s = 1) => {
  B.lathe(M.stone, [[0, 0], [1.3 * s, 0], [1.3 * s, 0.42 * s], [1.18 * s, 0.46 * s], [1.12 * s, 0.4 * s], [0, 0.4 * s]], TRS(x, y0, z), 40, "#f0d8b0");
  B.cyl(M.paint, 1.12 * s, 1.12 * s, 0.02, 40, TRS(x, y0 + 0.36 * s, z), "#7ac8c8");
  B.lathe(M.stone, [[0, 0], [0.16 * s, 0], [0.1 * s, 0.3 * s], [0.12 * s, 0.9 * s], [0.08 * s, 1.0 * s], [0, 1.0 * s]], TRS(x, y0 + 0.36 * s, z), 20, "#f0d8b0");
  B.lathe(M.stone, [[0, 0], [0.12 * s, 0], [0.55 * s, 0.14 * s], [0.6 * s, 0.22 * s], [0.5 * s, 0.2 * s], [0, 0.12 * s]], TRS(x, y0 + 1.3 * s, z), 28, "#f6e0b8");
  B.cyl(M.paint, 0.5 * s, 0.5 * s, 0.02, 28, TRS(x, y0 + 1.48 * s, z), "#9ad8d8");
  B.lathe(M.stone, [[0, 0], [0.07 * s, 0], [0.04 * s, 0.25 * s], [0.09 * s, 0.32 * s], [0, 0.42 * s]], TRS(x, y0 + 1.42 * s, z), 16, "#f6e0b8");
};
/** a slatted park BENCH (seat front-centre at (x, y0, z), facing +z, length L): honey slats, dark-green iron ends */
export const parkBench = (B: Bat, M: Mats, x: number, y0: number, z: number, L = 1.5) => {
  const G = "#2a4a3a", sY = 0.45;
  for (let k = 0; k < 4; k++) B.rbox(M.paint, L, 0.035, 0.09, 0.01, TRS(x, y0 + sY - 0.018, z - 0.055 - k * 0.11), "#d8a060");
  for (let k = 0; k < 3; k++) B.rbox(M.paint, L, 0.08, 0.03, 0.01, TRS(x, y0 + 0.6 + k * 0.11, z - 0.48 - k * 0.012, 0, -0.08), "#d09858");
  for (const s of [-1, 1]) {
    const ex = x + s * (L / 2 - 0.05);
    B.tube(M.iron, [V3(ex, y0, z - 0.02), V3(ex, y0 + 0.25, z), V3(ex, y0 + 0.62, z - 0.04)], 0.022, 10, G, 6);
    B.tube(M.iron, [V3(ex, y0, z - 0.5), V3(ex, y0 + 0.3, z - 0.47), V3(ex, y0 + 0.9, z - 0.52)], 0.022, 10, G, 6);
    B.rbox(M.iron, 0.07, 0.03, 0.44, 0.01, TRS(ex, y0 + 0.63, z - 0.22), G);
  }
};
/** a CYPRESS (a tall dark-green flame) at (x, y0, z), height h */
export const cypress = (B: Bat, M: Mats, x: number, y0: number, z: number, h: number, seed = 0) => {
  const w = h * 0.16, pts: [number, number][] = [[0, 0]];
  for (let i = 0; i <= 10; i++) { const u = i / 10, r = w * Math.sin(Math.PI * Math.pow(u, 0.75)) * (1 - 0.25 * u) * (1 + 0.06 * Math.sin(u * 19 + seed)); pts.push([Math.max(0.001, r), u * h]); }
  pts.push([0, h]);
  B.lathe(M.paint, pts, TRS(x, y0, z), 14, seed % 2 ? "#2e6a3e" : "#386e40");
};
