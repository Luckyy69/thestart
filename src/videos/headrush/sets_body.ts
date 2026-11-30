// OWNER: agent a (sets). THE BODY CITY TOWER SHELL (shots 2 + 4), local to BODY = (2000,0,0): one tall dollhouse-cutaway
// plumbing tower, open front (cameras z +1..+3.2), blush capillary wallpaper, a section-cut face on every slab (skin /
// fat / muscle like a cake slice), riveted brass trim, one painted municipal-signed LEVEL per organ:
//   LEG POOL   (y -1.6..4.35)  tiled water-park hall: the basin HOLE (interior fills it), tile wainscot, "LEG POOL * OPEN
//              24/7" banner, NO RUNNING (YOU ARE LITERALLY BLOOD), a towel rack, bunting, portholes, a lifeguard chair, two
//              beach umbrellas, a ladder, the supply pipe.
//   HEART      (y 4.35..8.55) the cosy boiler room: grated catwalk + hazard lip, riveted steel wainscot, "HEART PUMP-HOUSE *
//              KEEP PUMPING", the DAYS WITHOUT A SKIPPED BEAT board (3,284), the clocking-in machine, a gauge manifold,
//              caged work-lamps, ceiling pipes, a lunchbox.
//   NECK       (y 8.55..13.0) the VIP club: black floor, red carpet, burgundy velvet niche, neon "THE NECK", the "BRAIN -
//              MEMBERS ONLY" door, a lectern with the GUEST LIST, a mirror ball, the nerve cables up to the HQ.
//   elevator dials ("LEGS / HEART / NECK / BRAIN") + wall brackets for the tube on every level.
// BRAIN HQ is sets_hq.ts. Every level lights itself with its own imat rig (sets_trig). Keep clear for interior's props:
// the pool basin (POOL), the slide (x -2.4..-0.8), the vein pipes (x 1.4..2.4, z -2.1..-1.5), the heart pump, the gate +
// bouncers, the tube (x -2.4..-1.7, z -1.6..-0.9). Nothing in front of z +0.6.
import * as THREE from "three";
import { BODY, POOL, V3 as P3, bodyAt, neckAt, RING_L, RING_D, GAUGE_L, GAUGE_D, TUBE_X, TUBE_Z, HEART_DECK, NECK_DECK, HQ_FLOOR } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, LSet, lset, imat, LDef } from "./sets_kit";
import { BODYD, NECKD } from "./sets_layout";
import * as BT from "./sets_btex";
import { TRig, trigAt, feedRig, lamp } from "./sets_trig";

const D = BODYD, BZ = D.backZ, X0 = D.x0, X1 = D.x1, FZ = 0.6, TH = 0.45;
export const BASE_Y = -1.6;
// (cam/integration pass) HOLES cut through the deck slabs (local x0, x1, z0, z1) where interior's props pass through: the
// slide's boarding chute + first coil (heart deck), the tube elevator (heart + neck decks; sets_hq cuts the HQ floor), the
// two vein pipes (heart deck). The slabs are built as rectangles round the holes + a brass hatch rim in each hole.
type Hole = [number, number, number, number];
export const HOLE_TUBE: Hole = [TUBE_X - 0.41, TUBE_X + 0.41, TUBE_Z - 0.43, TUBE_Z + 0.41];
const HOLES_HEART: Hole[] = [[-2.5, -0.3, BODYD.backZ, -1.15], HOLE_TUBE, [1.78, 2.68, -2.12, -1.48]];
const HOLES_NECK: Hole[] = [HOLE_TUBE];
/** flat slab geometry over x0..x1 / z0..z1 at y minus the holes (a grid split) */
export const flatHoles = (x0: number, z0: number, x1: number, z1: number, y: number, holes: Hole[]) => {
  const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h[0], h[1]])].filter((x) => x >= x0 && x <= x1))].sort((a, b) => a - b);
  const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h[2], h[3]])].filter((z) => z >= z0 && z <= z1))].sort((a, b) => a - b);
  const out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
    const mx = (xs[i] + xs[i + 1]) / 2, mz = (zs[j] + zs[j + 1]) / 2;
    if (xs[i + 1] - xs[i] < 1e-4 || zs[j + 1] - zs[j] < 1e-4 || holes.some((h) => mx > h[0] && mx < h[1] && mz > h[2] && mz < h[3])) continue;
    out.push(flat(xs[i], zs[j], xs[i + 1], zs[j + 1], y));
  }
  return out;
};
/** a ceiling rib along z at x (half-width w) from y0..y1, split round the holes */
const ribHoles = (c: Bat, m: THREE.Material, x: number, w: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], col: string) => {
  const cut = holes.filter((h) => x + w > h[0] && x - w < h[1]).map((h) => [h[2], h[3]]).sort((a, b) => a[0] - b[0]);
  let z = z0;
  for (const [a, b] of cut) { if (a > z + 1e-3) c.box(m, x - w, y0, z, x + w, y1, Math.min(a, z1), col); z = Math.max(z, b); }
  if (z1 > z + 1e-3) c.box(m, x - w, y0, z, x + w, y1, z1, col);
};
/** a brass hatch rim lining each hole through a slab (y0..y1, + a 3 cm lip on top) */
const holeRims = (c: Bat, m: THREE.Material, y0: number, y1: number, holes: Hole[], z0: number) => {
  const t = 0.035;
  for (const [a, b, p, q] of holes) {
    const pz = Math.max(p, z0 + 0.001);
    c.box(m, a, y0, pz, a + t, y1 + 0.03, q, "#c8923a"); c.box(m, b - t, y0, pz, b, y1 + 0.03, q, "#c8923a");
    if (p > z0 + 0.01) c.box(m, a, y0, p, b, y1 + 0.03, p + t, "#c8923a");
    c.box(m, a, y0, q - t, b, y1 + 0.03, q, "#c8923a");
  }
};
const W = (x: number, y: number, z: number): P3 => [BODY[0] + x, y, z];

/** the shared material palette of a rig */
export const mkPal = (S: LSet) => ({
  wall: imat(S, { map: BT.capWallTex(), rep: [1 / 1.6, 1 / 1.6], rim: 0.04 }),
  tile: imat(S, { map: BT.poolTileTex(), rep: [1 / 1.5, 1 / 1.5], spec: 60, specK: 0.45, rim: 0.04 }),
  cut: imat(S, { map: BT.cutTex(), rep: [1 / 1.3, 1], rim: 0.1 }),
  grate: imat(S, { map: BT.grateTex(), rep: [1, 1], spec: 40, specK: 0.35 }),
  plate: imat(S, { map: BT.plateTex(), rep: [1 / 1.2, 1 / 1.2], spec: 40, specK: 0.35, rim: 0.06 }),
  velvet: imat(S, { map: BT.velvetTex(), rep: [1 / 1.0, 1 / 1.0], rim: 0.18 }),
  carpet: imat(S, { map: BT.carpetTex(), rim: 0.1 }),
  haz: imat(S, { map: BT.hazardTex(), rep: [1 / 0.56, 1 / 0.14] }),
  paint: imat(S, { spec: 25, specK: 0.15, rim: 0.05 }),
  brass: imat(S, { spec: 70, specK: 0.9, rim: 0.3 }),
  metal: imat(S, { spec: 80, specK: 0.7, rim: 0.15 }),
  wood: imat(S, { spec: 30, specK: 0.25, rim: 0.08 }),
  cloth: imat(S, { rim: 0.18 }),
  rubber: imat(S, { spec: 20, specK: 0.1, rim: 0.1 }),
  glass: imat(S, { spec: 90, specK: 1.0, rim: 0.6 }),
});
export type Pal = ReturnType<typeof mkPal>;

/** a vertical plane with uv 0..1 in v and metres in u (for the section-cut slab fronts) */
const cutFront = (x0: number, x1: number, y0: number, y1: number, z: number) => {
  const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0), uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0), 1 - (1 - uv.getY(i)));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, z);
  return g;
};
/** an upright triangle (flags) in the xy plane facing +z */
export const tri = (a: [number, number], b: [number, number], c: [number, number], z = 0) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a[0], a[1], z, b[0], b[1], z, c[0], c[1], z], 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 0.5, 0], 2));
  return g;
};
/** a striped parasol canopy (n gores alternating c1 / c2), apex up, radius r, height h */
export const parasol = (r: number, h: number, n: number, c1: string, c2: string) => {
  const pos: number[] = [], col: number[] = [], k1 = new THREE.Color(c1), k2 = new THREE.Color(c2);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, c = i % 2 ? k2 : k1;
    const m = (a + b) / 2, dr = r * 1.0;
    pos.push(0, h, 0, Math.cos(a) * dr, 0, Math.sin(a) * dr, Math.cos(m) * dr * 1.04, -0.02, Math.sin(m) * dr * 1.04, 0, h, 0, Math.cos(m) * dr * 1.04, -0.02, Math.sin(m) * dr * 1.04, Math.cos(b) * dr, 0, Math.sin(b) * dr);
    for (let j = 0; j < 6; j++) col.push(c.r, c.g, c.b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
};

type Sec = { root: THREE.Group; S: LSet; y0: number; y1: number; lo: P3; hi: P3; lights: (rg: TRig, t: number) => LDef[]; em: { m: THREE.ShaderMaterial; base: C3; flick?: number }[] };

export class BodyShell {
  root = new THREE.Group();
  secs: Sec[] = [];
  private disco!: THREE.Mesh; private lampsH: THREE.Group[] = []; private neonMat!: THREE.ShaderMaterial;
  constructor() {
    this.root.position.set(...BODY);
    this.pool(); this.heart(); this.neck();
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private sec(y0: number, y1: number, lo: P3, hi: P3, lights: Sec["lights"]) {
    const S = lset(), root = new THREE.Group(), s: Sec = { root, S, y0, y1, lo, hi, lights, em: [] };
    this.root.add(root); this.secs.push(s);
    return s;
  }
  /** a sign plane (facing +z) with its own imat */
  private signAt = (s: Sec, b: Bat, tex: THREE.Texture, cx: number, cy: number, z: number, w: number, h: number, self = 0.3) => {
    b.plane(imat(s.S, { map: tex, self: [self, self, self], rim: 0.05 }), w, h, TRS(cx, cy, z));
  };

  // ============================================================== LEG POOL
  private pool() {
    const s = this.sec(BASE_Y - 0.4, 4.4, [X0, BASE_Y, BZ], [X1, 4.4, 3.6], (rg, t) => [
      lamp(W(-1.35, 3.4, BZ + 0.45), rg, 1.0, 2.6), lamp(W(1.35, 3.4, BZ + 0.45), rg, 1.0, 2.6),
      { p: v3(...W(0, 0.2, -1.3)), c: [0.55 * rg.lamp[0] + 0.05, 0.1 + 0.12 * rg.lamp[1], 0.12 + 0.1 * rg.lamp[2]], r: 3.4 },          // the red water's bounce
      { p: v3(...W(0.3, 1.9, 2.6)), c: rg.fill, r: 6 },
      lamp(W(0, 4.0, -0.4), rg, 0.5 + 0.05 * Math.sin(t), 3.0, [1, 0.9, 0.8]),
      lamp(W(-2.0, 0.9, 0.0), rg, 0.35, 2.4), lamp(W(2.0, 0.9, 0.0), rg, 0.35, 2.4),
    ]);
    const P = mkPal(s.S), b = new Bat(), c = new Bat(), G = s.root;
    const HX = 0.03; // the hole is a hair wider than interior's basin (no coplanar walls)
    const hx0 = POOL.x0 - HX, hx1 = POOL.x1 + HX, hz0 = POOL.z0 - HX, hz1 = POOL.z1 + HX;
    // ---- the deck (top y 0) with the basin hole; the thick base slab's cut face; the basin lining ----
    for (const g of flatHoles(X0, BZ, X1, FZ, 0, [[hx0, hx1, hz0, hz1], HOLE_TUBE])) c.add(g, P.tile, undefined, "#b8e2dc");   // (cam) + a pit for the tube's bellows
    holeRims(c, P.brass, -0.72, 0, [HOLE_TUBE], BZ); c.box(P.paint, HOLE_TUBE[0], -0.74, HOLE_TUBE[2], HOLE_TUBE[1], -0.72, HOLE_TUBE[3], "#3a2a3a");
    c.add(cutFront(X0, X1, BASE_Y, 0, FZ), P.cut);
    c.box(P.paint, X0, BASE_Y, BZ, X1, BASE_Y + 0.02, FZ, "#6a3a54");
    c.add(wallX(X0, BZ, FZ, BASE_Y, 0), P.cut, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, BASE_Y, 0), P.cut, undefined, "#f0b8b0");
    b.add(flat(hx0, hz0, hx1, hz1, POOL.deep - 0.05), P.tile, undefined, "#c8e8f0");
    for (const z of [hz0, hz1]) b.add(wallZ(hx0, hx1, POOL.deep - 0.05, 0, z), P.tile, undefined, "#b8dcea");
    for (const x of [hx0, hx1]) b.add(wallX(x, hz0, hz1, POOL.deep - 0.05, 0), P.tile, undefined, "#b8dcea");
    // the coping (a clean white lip round the basin) + a lane-rope eyelet on each end
    for (const [x0, z0, x1, z1] of [[hx0 - 0.1, hz0 - 0.1, hx1 + 0.1, hz0], [hx0 - 0.1, hz1, hx1 + 0.1, hz1 + 0.1], [hx0 - 0.1, hz0, hx0, hz1], [hx1, hz0, hx1 + 0.1, hz1]]) c.box(P.paint, x0, 0, z0, x1, 0.035, z1, "#fbf6ea");
    // ---- back wall: tile wainscot to 1.15, a blue accent band, wallpaper above; side walls ----
    b.add(wallZ(X0, X1, 1.2, 4.4, BZ), P.wall, undefined, "#f2b6b0");
    b.add(wallZ(X0, X1, 0, 1.15, BZ), P.tile, undefined, "#b4e0da");
    c.box(P.paint, X0, 1.15, BZ, X1, 1.24, BZ + 0.03, "#2a78b8"); c.box(P.paint, X0, 1.24, BZ, X1, 1.27, BZ + 0.035, "#fbf6ea");
    c.add(wallX(X0, BZ, FZ, BASE_Y, 4.4), P.wall, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, BASE_Y, 4.4), P.wall, undefined, "#f0b8b0");
    b.add(wallZ(X0, X1, BASE_Y, 0, BZ), P.cut, undefined, "#c8788a");
    // the heart deck's underside (the hall's ceiling): plum steel with ribs
    for (const g of flatHoles(X0, BZ, X1, FZ, HEART_DECK - TH, HOLES_HEART)) c.add(g, P.paint, undefined, "#6a3a56");
    for (let x = -2.4; x <= 2.5; x += 0.8) ribHoles(c, P.paint, x, 0.04, HEART_DECK - TH - 0.1, HEART_DECK - TH, BZ, FZ, HOLES_HEART, "#7a4a66");
    // ---- the signs ----
    this.signAt(s, b, BT.signTex("pool", "LEG POOL", { kind: "banner", bg: "#ffd23a", fg: "#c02a3a", sub: "OPEN 24/7 · NO LIFEGUARD", subCol: "#2a1626", icon: "wave" }, 1024, 512), 1.0, 1.98, BZ + 0.03, 0.98, 0.49);
    this.signAt(s, b, BT.noRunTex(), -0.98, 1.85, BZ + 0.03, 0.5, 0.625, 0.2);
    // a towel rack: brass rail + 3 hanging towels
    c.rod(P.brass, v3(0.55, 1.12, BZ + 0.1), v3(1.35, 1.12, BZ + 0.1), 0.012, 8, "#e0b04a");
    for (const x of [0.55, 1.35]) c.rod(P.brass, v3(x, 1.12, BZ + 0.1), v3(x, 1.12, BZ + 0.01), 0.012, 6, "#e0b04a");
    [["#e8443a", "#fbf6ea"], ["#2a78b8", "#fbf6ea"], ["#ffd23a", "#e8443a"]].forEach(([c1, c2], i) => {
      const x = 0.7 + i * 0.28, tm = imat(s.S, { map: BT.stripeTex("tw" + i, [c1, c2, c1, c2, c1]), rim: 0.15 });
      b.plane(tm, 0.22, 0.5 - 0.04 * i, TRS(x, 1.12 - (0.5 - 0.04 * i) / 2 + 0.01, BZ + 0.115, 0, 0, 0.03 * (i - 1)));
    });
    // portholes: brass ring, glass, bolts (the glow = the lamp lights + em)
    for (const sx of [-1, 1]) {
      const x = sx * 1.35, y = 3.4, glowM = imat(s.S, { em: [1.3, 0.95, 0.55], rim: 0.1 }); s.em.push({ m: glowM, base: [1.3, 0.95, 0.55] });
      c.cyl(glowM, 0.2, 0.2, 0.04, 32, TRS(x, y, BZ + 0.05, 0, Math.PI / 2));
      c.torus(P.brass, 0.22, 0.04, TRS(x, y, BZ + 0.07), "#d8a840", Math.PI * 2, 8);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; c.sph(P.brass, TRS(x + Math.cos(a) * 0.27, y + Math.sin(a) * 0.27, BZ + 0.07, 0, 0, 0, 0.018), 6, "#c89a38"); }
      c.rod(P.paint, v3(x - 0.2, y, BZ + 0.09), v3(x + 0.2, y, BZ + 0.09), 0.008, 4, "#8a6a28"); c.rod(P.paint, v3(x, y - 0.2, BZ + 0.09), v3(x, y + 0.2, BZ + 0.09), 0.008, 4, "#8a6a28");
    }
    // bunting along the back wall (a sagging string of triangular flags)
    {
      const cols = ["#e8443a", "#ffd23a", "#2a9ae0", "#fbf6ea", "#3cae5a", "#ff7ab0"], pts: THREE.Vector3[] = [];
      const yAt = (x: number) => 3.75 - 0.5 * (1 - Math.pow(x / 2.8, 2));
      for (let x = -2.8; x <= 2.81; x += 0.4) pts.push(v3(x, yAt(x), BZ + 0.2));
      c.tube(P.cloth, pts, 0.008, 40, "#3a2a3a", 4);
      for (let i = 0; i < 14; i++) { const x = -2.6 + i * 0.4 + 0.2, y = yAt(x); c.add(tri([x - 0.1, y], [x + 0.1, y], [x, y - 0.24]), P.cloth, TRS(0, -0.01, BZ + 0.2), cols[i % cols.length]); }
    }
    // the supply pipe along the wall at y 3.95 (brass, flanges, a valve wheel) + the slab-edge hazard lip
    c.rod(P.brass, v3(X0, 3.95, BZ + 0.15), v3(X1, 3.95, BZ + 0.15), 0.06, 10, "#c8923a");
    for (let x = -2.4; x <= 2.5; x += 0.9) c.cyl(P.brass, 0.085, 0.085, 0.05, 12, TRS(x, 3.95, BZ + 0.15, 0, 0, Math.PI / 2), "#e0b04a");
    c.torus(P.paint, 0.1, 0.014, TRS(1.5, 4.12, BZ + 0.15), "#d42a2a"); c.rod(P.brass, v3(1.5, 3.95, BZ + 0.15), v3(1.5, 4.12, BZ + 0.15), 0.012, 6, "#c8923a");
    // the lifeguard chair (front deck, right): legs, seat, ladder, backrest + a sign board
    {
      const x = 1.55, z = 0.0, hgt = 1.2;
      for (const [dx, dz] of [[-0.28, -0.22], [0.28, -0.22], [-0.28, 0.22], [0.28, 0.22]]) c.rod(P.metal, v3(x + dx * 1.35, 0, z + dz * 1.4), v3(x + dx, hgt, z + dz), 0.025, 8, "#e8e4da");
      c.box(P.paint, x - 0.36, hgt, z - 0.3, x + 0.36, hgt + 0.06, z + 0.3, "#fbf6ea");
      c.box(P.paint, x - 0.36, hgt + 0.06, z - 0.3, x + 0.36, hgt + 0.12, z + 0.3, "#e8443a");
      c.box(P.paint, x - 0.34, hgt + 0.12, z - 0.3, x + 0.34, hgt + 0.62, z - 0.26, "#fbf6ea");
      for (const dx of [-0.34, 0.34]) c.rod(P.metal, v3(x + dx, hgt + 0.12, z - 0.28), v3(x + dx, hgt + 0.62, z - 0.28), 0.018, 6, "#e8e4da");
      for (const dx of [-0.16, 0.16]) c.rod(P.metal, v3(x + dx, 0, z + 0.4), v3(x + dx, hgt, z + 0.3), 0.018, 6, "#e8e4da");
      for (let k = 1; k < 5; k++) c.rod(P.metal, v3(x - 0.16, k * 0.22, z + 0.4 - k * 0.022), v3(x + 0.16, k * 0.22, z + 0.4 - k * 0.022), 0.012, 6, "#e8e4da");
      c.add(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), P.metal, TRS(x + 0.33, hgt + 0.7, z - 0.1), "#e8e4da");
      c.add(parasol(0.55, 0.2, 8, "#e8443a", "#fbf6ea"), P.cloth, TRS(x + 0.33, hgt + 1.15, z - 0.1));
      this.signAt(s, c, BT.signTex("guard", "LIFEGUARD", { kind: "board", bg: "#fbf6ea", fg: "#d42a2a", sub: "(ON BREAK)", subCol: "#3a2a4a" }, 512, 256), x, hgt + 0.36, z - 0.245, 0.5, 0.26);
    }
    // two beach umbrellas on the side decks + a rubber ring
    for (const [x, z, c1, ry] of [[-2.35, 0.1, "#2a9ae0", 0.2], [2.4, 0.2, "#ffd23a", -0.3]] as [number, number, string, number][]) {
      c.rod(P.metal, v3(x, 0, z), v3(x, 2.05, z), 0.022, 8, "#e8e4da");
      c.add(parasol(0.72, 0.32, 10, c1, "#fbf6ea"), P.cloth, TRS(x, 1.9, z, ry, 0.12));
      c.sph(P.brass, TRS(x, 2.24, z, 0, 0, 0, 0.03), 8, "#e0b04a");
    }
    c.torus(P.rubber, 0.2, 0.07, TRS(-1.95, 0.075, 0.25, 0.3, -Math.PI / 2), "#ff7ab0");
    // a ladder up to the heart deck (right side) + side railings of the deck
    for (const x of [2.38, 2.62]) c.rod(P.metal, v3(x, 0, -0.35), v3(x, HEART_DECK + 0.9, -0.35), 0.02, 6, "#cfc8bc");
    for (let y = 0.3; y < HEART_DECK + 0.8; y += 0.3) c.rod(P.metal, v3(2.38, y, -0.35), v3(2.62, y, -0.35), 0.014, 5, "#cfc8bc");
    // ---- elevator dial + the tube's wall brackets (this level) ----
    this.dial(s, b, c, P, 0, 1.6); this.brackets(c, P, 0.9, 4.2);
    // the base's front: nothing; a cheerful drain grate on the deck
    b.build(G, false); c.build(G, true);
  }

  /** the brass floor-number dial beside the tube */
  private dial(s: Sec, b: Bat, c: Bat, P: Pal, at: number, y: number) {
    const m = imat(s.S, { map: BT.elevDialTex(at), self: [0.25, 0.25, 0.25], rim: 0.1 });
    b.plane(m, 0.4, 0.4, TRS(TUBE_X + 0.62, y, BZ + 0.05));
    c.torus(P.brass, 0.2, 0.012, TRS(TUBE_X + 0.62, y, BZ + 0.052), "#c8923a", Math.PI * 2, 6);
    c.rod(P.brass, v3(TUBE_X + 0.62, y - 0.2, BZ + 0.02), v3(TUBE_X + 0.62, y - 0.2, BZ + 0.05), 0.012, 6, "#c8923a");
  }
  /** wall brackets holding the clear tube (arms from the back wall to the tube's clamp) */
  private brackets(c: Bat, P: Pal, y0: number, y1: number) {
    for (let y = y0; y < y1; y += 2.0) {
      c.rod(P.metal, v3(TUBE_X, y, BZ + 0.02), v3(TUBE_X, y, TUBE_Z - 0.34), 0.03, 8, "#cfc8bc");
      c.rod(P.metal, v3(TUBE_X, y - 0.22, BZ + 0.02), v3(TUBE_X, y, TUBE_Z - 0.4), 0.014, 6, "#cfc8bc");
      c.box(P.metal, TUBE_X - 0.06, y - 0.07, BZ, TUBE_X + 0.06, y + 0.07, BZ + 0.04, "#8a8478");
    }
  }

  // ============================================================== HEART PUMP-HOUSE
  private heart() {
    const y0 = HEART_DECK - TH, y1 = NECK_DECK;
    const s = this.sec(y0 - 0.2, y1 + 0.2, [X0, y0, BZ], [X1, y1, 3.6], (rg, t) => [
      lamp(W(-0.6, 8.2, -1.0), rg, 1.2, 3.4, [1, 0.85, 0.6]), lamp(W(1.3, 8.2, -1.0), rg, 1.0, 3.4, [1, 0.85, 0.6]),
      { p: v3(...W(0, 6.1, -0.8)), c: [rg.lamp[0] * 0.6, rg.lamp[1] * 0.28, rg.lamp[2] * 0.2], r: 2.6 },                     // the boiler's glow
      lamp(W(-1.5, 6.8, -2.0), rg, 0.5, 2.0, [1, 0.8, 0.5]),
      { p: v3(...W(0.3, 6.5, 2.6)), c: rg.fill, r: 6 },
      lamp(W(0, 5.0, 0.2), rg, 0.4 + 0.04 * Math.sin(t * 1.3), 3.0),
    ]);
    const P = mkPal(s.S), b = new Bat(), c = new Bat(), G = s.root;
    // deck: grated top, cut front, hazard lip; plum underside is the hall above
    for (const g of flatHoles(X0, BZ, X1, FZ, HEART_DECK, HOLES_HEART)) c.add(g, P.grate, undefined, "#ffffff");
    holeRims(c, P.brass, HEART_DECK - TH, HEART_DECK, HOLES_HEART, BZ);
    c.add(cutFront(X0, X1, HEART_DECK - TH, HEART_DECK, FZ), P.cut);
    c.add(flat(X0, FZ - 0.14, X1, FZ, HEART_DECK + 0.004), P.haz, undefined, "#ffffff");
    c.add(wallX(X0, BZ, FZ, HEART_DECK - TH, HEART_DECK), P.cut, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, HEART_DECK - TH, HEART_DECK), P.cut, undefined, "#f0b8b0");
    // walls: steel plate wainscot 0.95 tall, a brass trim, wallpaper above
    b.add(wallZ(X0, X1, HEART_DECK + 1.0, NECK_DECK - TH, BZ), P.wall, undefined, "#eea8a4");
    b.add(wallZ(X0, X1, HEART_DECK, HEART_DECK + 0.95, BZ), P.plate, undefined, "#ffffff");
    c.box(P.brass, X0, HEART_DECK + 0.95, BZ, X1, HEART_DECK + 1.03, BZ + 0.04, "#d8a840");
    c.add(wallX(X0, BZ, FZ, HEART_DECK, NECK_DECK - TH), P.wall, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, HEART_DECK, NECK_DECK - TH), P.wall, undefined, "#f0b8b0");
    // the neck floor's underside = this hall's ceiling
    for (const g of flatHoles(X0, BZ, X1, FZ, NECK_DECK - TH, HOLES_NECK)) c.add(g, P.paint, undefined, "#5a2e4a");
    for (let x = -2.4; x <= 2.5; x += 0.8) ribHoles(c, P.paint, x, 0.04, NECK_DECK - TH - 0.1, NECK_DECK - TH, BZ, FZ, HOLES_NECK, "#6a3a5a");
    // signs
    this.signAt(s, b, BT.signTex("heartsign", "HEART PUMP-HOUSE", { kind: "metal", fg: "#3a1a1a", sub: "KEEP PUMPING", subCol: "#a02a2a", icon: "heart" }, 1024, 384), -0.15, 7.95, BZ + 0.05, 1.9, 0.71, 0.35);
        this.signAt(s, b, BT.daysTex(), 1.32, 7.1, BZ + 0.04, 1.0, 0.5, 0.15);
    c.box(P.paint, 0.8, 6.83, BZ, 1.84, 7.37, BZ + 0.035, "#c8923a");
    // the clocking-in machine (a wall box, a punch-card rack)
    c.rbox(P.paint, 0.58, 0.7, 0.14, 0.04, TRS(-1.5, 6.55, BZ + 0.1), "#7a5a68");
    this.signAt(s, b, BT.clockinTex(), -1.5, 6.55, BZ + 0.172, 0.5, 0.625, 0.15);
    for (let i = 0; i < 4; i++) c.box(P.paint, -1.18, 6.3 + i * 0.07, BZ + 0.02, -1.0, 6.34 + i * 0.07, BZ + 0.05, i % 2 ? "#fbf6e8" : "#f6e0a0");
    // gauge manifold: a pipe at y 7.45 with valve wheels + two pressure gauges
    c.rod(P.brass, v3(X0, 7.5, BZ + 0.17), v3(X1, 7.5, BZ + 0.17), 0.055, 10, "#c8923a");
    for (let x = -2.5; x <= 2.6; x += 0.7) c.cyl(P.brass, 0.08, 0.08, 0.05, 12, TRS(x, 7.5, BZ + 0.17, 0, 0, Math.PI / 2), "#e0b04a");
    for (const [x, v] of [[-0.6, 0], [0.3, 1], [-2.3, 1], [2.45, 0]] as [number, number][]) {
      c.rod(P.brass, v3(x, 7.5, BZ + 0.17), v3(x, 7.36, BZ + 0.1), 0.02, 6, "#c8923a");
      b.plane(imat(s.S, { map: BT.gaugeFaceTex(v), self: [0.2, 0.2, 0.2], rim: 0.1 }), 0.3, 0.3, TRS(x, 7.2, BZ + 0.072));
      c.torus(P.brass, 0.15, 0.014, TRS(x, 7.2, BZ + 0.075), "#c8923a", Math.PI * 2, 6);
    }
    for (const x of [-1.9, 1.95]) { c.torus(P.paint, 0.07, 0.013, TRS(x, 7.66, BZ + 0.215, 0, 0, 0), "#d42a2a"); c.rod(P.paint, v3(x - 0.07, 7.66, BZ + 0.215), v3(x + 0.07, 7.66, BZ + 0.215), 0.008, 4, "#d42a2a"); }
    // ceiling pipes + flanges; two caged work-lamps on chains
    for (const [z, r] of [[-2.1, 0.07], [-1.55, 0.05]] as [number, number][]) {
      const px0 = z > HOLE_TUBE[2] - r && z < HOLE_TUBE[3] + r ? HOLE_TUBE[1] + 0.02 : X0; // (cam) the front pipe stops short of the tube
      c.rod(P.brass, v3(px0, NECK_DECK - TH - 0.18, z), v3(X1, NECK_DECK - TH - 0.18, z), r, 10, "#b8823a");
      for (let x = -2.4; x <= 2.5; x += 0.8) if (x > px0) c.cyl(P.brass, r * 1.5, r * 1.5, 0.05, 12, TRS(x, NECK_DECK - TH - 0.18, z, 0, 0, Math.PI / 2), "#d8a040");
    }
    for (const x of [-2.45, 2.45]) { c.rod(P.brass, v3(x, HEART_DECK + 1.0, BZ + 0.15), v3(x, NECK_DECK - TH - 0.18, BZ + 0.15), 0.07, 10, "#b8823a"); for (let y = 5.9; y < 8.3; y += 0.8) c.cyl(P.brass, 0.105, 0.105, 0.05, 12, TRS(x, y, BZ + 0.15), "#d8a040"); }
    const lampEm = imat(s.S, { em: [2.0, 1.5, 0.8] }); s.em.push({ m: lampEm, base: [2.0, 1.5, 0.8] });
    for (const [x, z] of [[-0.6, -1.0], [1.3, -1.0]]) {
      const g = new THREE.Group(); g.position.set(x, NECK_DECK - TH - 0.2, z); G.add(g); this.lampsH.push(g);
      const lb = new Bat();
      lb.rod(P.metal, v3(0, 0, 0), v3(0, 0.22, 0), 0.008, 4, "#7a7468");
      lb.sph(lampEm, TRS(0, -0.17, 0, 0, 0, 0, 0.1), 12);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; lb.rod(P.metal, v3(Math.cos(a) * 0.13, -0.05, Math.sin(a) * 0.13), v3(Math.cos(a) * 0.13, -0.3, Math.sin(a) * 0.13), 0.006, 4, "#4a4458"); }
      lb.torus(P.metal, 0.13, 0.007, TRS(0, -0.05, 0, 0, Math.PI / 2), "#4a4458"); lb.torus(P.metal, 0.13, 0.007, TRS(0, -0.3, 0, 0, Math.PI / 2), "#4a4458");
      lb.build(g, true);
      g.userData.base = x;
    }
    // the worker's lunchbox + a thermos on the deck (left), a "BREAK ROOM (CLOSED)" sign at the stairs
    c.rbox(P.paint, 0.3, 0.2, 0.14, 0.04, TRS(-2.1, HEART_DECK + 0.1, -0.5, 0.4), "#e8443a");
    c.rod(P.metal, v3(-2.18, HEART_DECK + 0.22, -0.46), v3(-2.02, HEART_DECK + 0.22, -0.52), 0.012, 6, "#cfc8bc");
    c.cyl(P.metal, 0.05, 0.05, 0.26, 12, TRS(-1.88, HEART_DECK + 0.13, -0.38), "#4a8ad0"); c.cyl(P.paint, 0.045, 0.045, 0.05, 12, TRS(-1.88, HEART_DECK + 0.29, -0.38), "#e8443a");
    // railings on the deck's side edges (the front stays open)
    for (const sx of [-1, 1]) {
      const x = sx * 2.72;
      for (const z of [-2.2, -1.2, -0.2]) c.rod(P.metal, v3(x, HEART_DECK, z), v3(x, HEART_DECK + 0.95, z), 0.022, 6, "#cfc8bc");
      for (const y of [0.5, 0.95]) c.rod(P.metal, v3(x, HEART_DECK + y, -2.3), v3(x, HEART_DECK + y, -0.1), 0.018, 6, "#cfc8bc");
    }
    this.dial(s, b, c, P, 1, 6.4); this.brackets(c, P, 5.4, 8.4);
    b.build(G, false); c.build(G, true);
  }

  // ============================================================== THE NECK (VIP club)
  private neck() {
    const y0 = NECK_DECK - TH, y1 = HQ_FLOOR;
    const s = this.sec(y0 - 0.2, y1, [X0, y0, BZ], [X1, y1, 3.6], (rg, t) => {
      const al = rg.alarm * (0.55 + 0.45 * Math.sin(t * 9));
      return [
        { p: v3(...W(0, 11.0, -1.0)), c: [0.9 * rg.lamp[0] + 0.5 * al, 0.28 * rg.lamp[1], 0.6 * rg.lamp[2] + 0.1], r: 3.2 },                 // the neon wash (magenta)
        lamp(W(-1.3, 10.5, -1.5), rg, 0.7, 2.4, [1, 0.7, 0.5]), lamp(W(1.3, 10.5, -1.5), rg, 0.7, 2.4, [1, 0.7, 0.5]),
        { p: v3(...W(0, 9.2, 0.3)), c: [0.5 * rg.lamp[0] + 0.3 * al, 0.1, 0.12], r: 2.2 },                                                  // the red carpet's bounce
        { p: v3(...W(0.3, 10.0, 2.6)), c: rg.fill, r: 6 },
        lamp(W(0.9, 12.2, -1.6), rg, 0.6, 2.6),
        lamp(W(-0.4, 12.0, 0.2), rg, 0.4, 2.6),
      ];
    });
    const P = mkPal(s.S), b = new Bat(), c = new Bat(), G = s.root;
    // the neck deck (the heart hall's ceiling is its underside): a black glossy floor, slab cut front
    for (const g of flatHoles(X0, BZ, X1, FZ, NECK_DECK, HOLES_NECK)) c.add(g, P.paint, undefined, "#2a1a34");
    holeRims(c, P.brass, NECK_DECK - TH, NECK_DECK, HOLES_NECK, BZ);
    c.add(cutFront(X0, X1, NECK_DECK - TH, NECK_DECK, FZ), P.cut);
    c.add(wallX(X0, BZ, FZ, NECK_DECK - TH, NECK_DECK), P.cut, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, NECK_DECK - TH, NECK_DECK), P.cut, undefined, "#f0b8b0");
    for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 && !(X0 + (i + 1) * 0.4667 > HOLE_TUBE[0] && X0 + i * 0.4667 < HOLE_TUBE[1] && BZ + (j + 1) * 0.375 > HOLE_TUBE[2] && BZ + j * 0.375 < HOLE_TUBE[3])) b.box(P.paint, X0 + i * 0.4667, NECK_DECK, BZ + j * 0.375, X0 + (i + 1) * 0.4667, NECK_DECK + 0.004, BZ + (j + 1) * 0.375, "#4a3a5a");
    // the main back wall above the club + the shoulders
    b.add(wallZ(X0, X1, NECK_DECK, HQ_FLOOR - TH, BZ), P.wall, undefined, "#e8b8c4");
    c.add(wallX(X0, BZ, FZ, NECK_DECK, HQ_FLOOR - TH), P.wall, undefined, "#f0b8b0"); c.add(wallX(X1, BZ, FZ, NECK_DECK, HQ_FLOOR - TH), P.wall, undefined, "#f0b8b0");
    // the club niche: velvet back + side walls, carpet, a ceiling slab with a gold cornice, two fluted gold pillars at the mouth
    const NX0 = NECKD.x0, NX1 = NECKD.x1, NB = NECKD.backZ, NC = NECKD.ceilY, NZ = 0.25;
    c.add(wallZ(NX0, NX1, NECK_DECK, NC, NB), P.velvet, undefined, "#ffffff");
    c.add(wallX(NX0, NB, NZ, NECK_DECK, NC), P.velvet, undefined, "#e8d0d8"); c.add(wallX(NX1, NB, NZ, NECK_DECK, NC), P.velvet, undefined, "#e8d0d8");
    c.add(flat(NX0, NB, NX1, NZ, NC), P.paint, undefined, "#3a1228"); c.box(P.paint, NX0 - 0.15, NC, NB - 0.05, NX1 + 0.15, NC + 0.25, NZ + 0.12, "#7a3a5a");
    c.box(P.brass, NX0 - 0.15, NC - 0.05, NZ, NX1 + 0.15, NC + 0.02, NZ + 0.12, "#e0b04a");
    for (const sx of [-1, 1]) { c.cyl(P.brass, 0.1, 0.1, NC - NECK_DECK, 16, TRS(sx * (NX1 + 0.05), (NC + NECK_DECK) / 2, NZ + 0.05), "#e8c060"); c.cyl(P.brass, 0.14, 0.14, 0.1, 16, TRS(sx * (NX1 + 0.05), NECK_DECK + 0.05, NZ + 0.05), "#c8923a"); c.cyl(P.brass, 0.14, 0.14, 0.1, 16, TRS(sx * (NX1 + 0.05), NC - 0.05, NZ + 0.05), "#c8923a"); }
    b.plane(P.carpet, 1.15, 2.7, MM(TRS(0, NECK_DECK + 0.006, (NB + NZ + 0.2) / 2, 0, -Math.PI / 2), TRS(0, 0, 0)));
    // neon "THE NECK" (an emissive-map board) above the gauge; a "VIP" star
    {
      const neon = imat(s.S, { map: BT.signTex("neck", "THE NECK", { kind: "neon", fg: "#ff4fa0", sub: "VIP · NO CLOTS", subCol: "#ffd23a" }, 1024, 320), emap: true, em: [1.6, 1.6, 1.6] });
      this.neonMat = neon; s.em.push({ m: neon, base: [1.6, 1.6, 1.6], flick: 1 });
      b.plane(neon, 1.38, 0.43, TRS(-0.1, 11.0, NB + 0.03));
      c.box(P.metal, -0.1 - 0.72, 10.76, NB, -0.1 + 0.72, 11.24, NB + 0.025, "#1a1020");
    }
    // the service door: wine red, gold studs + frame, a brass plate "BRAIN · MEMBERS ONLY"
    {
      const dx = -1.3, dw = 0.5, dh = 1.7;
      c.box(P.brass, dx - dw / 2 - 0.05, NECK_DECK, NB + 0.0, dx + dw / 2 + 0.05, NECK_DECK + dh + 0.05, NB + 0.05, "#e8c060");
      c.box(P.paint, dx - dw / 2, NECK_DECK, NB + 0.05, dx + dw / 2, NECK_DECK + dh, NB + 0.08, "#8a1a34");
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) c.sph(P.brass, TRS(dx - 0.15 + i * 0.15, NECK_DECK + 0.25 + j * 0.36, NB + 0.09, 0, 0, 0, 0.022), 6, "#e8c060");
      c.sph(P.brass, TRS(dx + dw / 2 - 0.08, NECK_DECK + 0.85, NB + 0.1, 0, 0, 0, 0.04), 8, "#f0d070");
      this.signAt(s, c, BT.signTex("members", "BRAIN", { kind: "metal", fg: "#3a1a1a", sub: "MEMBERS ONLY", subCol: "#8a1a34" }, 512, 256), dx, NECK_DECK + dh + 0.24, NB + 0.07, 0.55, 0.275, 0.3);
    }
    // the lectern + guest list (a slanted board, a pen on a chain)
    {
      const x = 1.2, z = -1.1;
      c.box(P.wood, x - 0.2, NECK_DECK, z - 0.14, x + 0.2, NECK_DECK + 0.9, z + 0.14, "#5a2e2a");
      c.add(new THREE.PlaneGeometry(0.4, 0.3), imat(s.S, { map: BT.guestTex(), rim: 0.05 }), TRS(x, NECK_DECK + 1.0, z - 0.02, 0, -0.55));
      c.box(P.wood, x - 0.23, NECK_DECK + 0.9, z - 0.16, x + 0.23, NECK_DECK + 0.93, z + 0.16, "#7a3e34");
      c.rod(P.brass, v3(x + 0.12, NECK_DECK + 0.98, z + 0.05), v3(x + 0.22, NECK_DECK + 0.84, z + 0.12), 0.004, 4, "#c8923a");
    }
    // a mirror ball hanging from the club's ceiling
    {
      const mb = imat(s.S, { spec: 120, specK: 1.4, rim: 0.4 });
      const geo = new THREE.IcosahedronGeometry(0.21, 2);
      this.disco = new THREE.Mesh(geo, mb); this.disco.position.set(0.95, 10.88, -0.7); G.add(this.disco);
      c.rod(P.metal, v3(0.95, 11.1, -0.7), v3(0.95, NC, -0.7), 0.006, 4, "#8a8478");
    }
    // the nerve cable bundle up the stem (three twisting cables) into the HQ floor + a "BRAIN HQ" arrow sign, hazard tag
    for (let k = 0; k < 3; k++) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 18; i++) { const y = NC + 0.3 + (i / 18) * (HQ_FLOOR - TH - NC - 0.2), a = i * 0.5 + k * 2.09; pts.push(v3(0.95 + Math.cos(a) * 0.05, y, BZ + 0.12 + Math.sin(a) * 0.05)); }
      c.tube(P.rubber, pts, 0.034, 60, ["#ffd23a", "#f6e8c8", "#ffb03a"][k], 8);
    }
    for (let y = NC + 0.6; y < HQ_FLOOR - TH - 0.2; y += 0.55) c.box(P.metal, 0.82, y, BZ + 0.03, 1.08, y + 0.05, BZ + 0.2, "#8a8478");
    this.signAt(s, b, BT.signTex("braingo", "BRAIN HQ", { kind: "board", bg: "#fbf6ea", fg: "#3a1a34", sub: "STAFF ONLY · 1.7 m ↑", subCol: "#a02a4a", icon: "bolt" }, 1024, 320), -0.55, 12.25, BZ + 0.04, 1.3, 0.41);
    this.signAt(s, b, BT.signTex("gap", "MIND THE GAP", { kind: "warn", fg: "#2a1626" }, 768, 192), -0.55, 11.78, BZ + 0.04, 0.9, 0.225);
    this.dial(s, b, c, P, 2, 10.3); this.dial(s, b, c, P, 3, 12.35); this.brackets(c, P, 9.9, 12.9);
    b.build(G, false); c.build(G, true);
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const rg = trigAt(id, f), cy = cam.position.y;
    const n = neckAt(id, t);
    const bAt = bodyAt(id, t);
    void bAt;
    for (const s of this.secs) {
      const vis = cy > s.y0 - 9 && cy < s.y1 + 9;
      s.root.visible = vis;
      if (!vis) continue;
      feedRig(s.S, id, rg, t, BODY, s.lo, s.hi, s.lights(rg, t), 0.5);
      for (const e of s.em) {
        const k = rg.em * (e.flick ? 0.92 + 0.08 * Math.sin(t * 7) : 1) * (e.flick && n.turbo > 0.5 ? 0.6 + 0.4 * Math.sin(t * 9) ** 2 : 1);
        (e.m.uniforms.uEm.value as THREE.Vector3).set(e.base[0] * k, e.base[1] * k, e.base[2] * k);
      }
    }
    // caged lamps sway, the mirror ball turns
    this.lampsH.forEach((g, i) => { const base = g.userData.base as number; g.rotation.z = 0.04 * Math.sin(t * 1.3 + i * 2) + 0.12 * n.turbo * Math.sin(t * 11 + i); g.position.x = base + 0.01 * Math.sin(t * 1.3 + i * 2); });
    this.disco.rotation.y = t * 0.8;
    void RING_L; void RING_D; void GAUGE_L; void GAUGE_D;
  }
}
