// OWNER: agent a (sets). THE CONTROL ROOM + THE SHOULDER BAY inside BEAN's head (local to BRAIN; shots 2, 4: look "brain"), lit by its OWN
// rigs (sets_kit imat): SB = the balcony room (warm), SP = the pit below the balcony (THE SHOULDER BAY: blue shade + a warm work lamp).
//   THE LOW SUN (looks.ts SUN_BEARING / SUN_EL "brain": 232 / 30) through THE PORTHOLE (PORT_L, an oval aperture, screen-left of every
//     camera) rakes a long warm oval patch across the balcony floor in front of the lever (the world shadow map lays the lever's long shadow
//     in it toward screen-right); lightfx BrainFx draws its soft shaft + motes.
//   THE BALCONY: cherry floorboards, pink tufted quilting on every wall, a cream ceiling with padded ribs; the CURVED CONSOLE along the back
//     wall (navy desk, the dial face on its slope, a hood with four round wave SCREENS + five warm dome LAMPS on top: the visible sources),
//     two brass gauges (no numbers), THE RAIL at the edge (brass posts + a padded top rail; NO post / nosing where the nerve cable runs over
//     the edge, z -0.85..-0.15), a little brass ladder down into the bay.
//   THE PIT (THE SHOULDER BAY): blue-violet quilting + a violet padded floor; the balcony is a padded SLAB (0.22 m) on four columns, its
//     front edge at FE (z 1.9): the pit runs on under it + round in front of it, so the C2 glide (336-354: the camera flies down past the
//     slab's edge, looking along the cable) never enters a solid or a wall; soft pipes on the
//     back wall; THE WORK LAMP (an enamel dome on a bracket above the shoulder: a spot on the deltoid); the far wall's rubber GASKET +
//     slit diaphragm where the arm beam leaves (+x).
//   Keep clear: the lever + base (LEVER_L), the operator (OP_L), the cable route (CABLE_PTS), the shoulder (SHOULDER_L, DELTOID_R) + beam.
import * as THREE from "three";
import { BRAIN, Look } from "./story";
import { BRAIND, worldSun, rigAt, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, wallZ, wallX, flat, funnel, ellPts, shapeWall, rectPts, uvPlane } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { TAU, boardsTex, mats, wrap } from "./sets_ghkit";
import * as T from "./sets_fatex";

const D = BRAIND, BZ = D.backZ, X0 = D.x0, EX = D.edgeX, X1 = D.bayX1, CE = D.ceil, BY = D.bayY, FR = D.frontZ;
/** the balcony's front edge (z): the pit wraps round in front of it */
export const FE = 1.9;
export const PORT_R = 0.3;
const PX = D.port[0], PY = D.port[1];
/** the far wall's gasket (local: z, y, radius) where the arm beam leaves */
export const GASKET = { z: -0.6, y: -2.05, r: 0.62 };
/** the work lamp's bulb (local) */
export const WORK_BULB = V3(1.75, -1.02, -0.9);
/** the rail / nosing gap where the nerve cable runs over the edge */
const GAP0 = -0.85, GAP1 = -0.15;
/** the console: x range + its front line z(x) (a gentle concave curve: the ends come forward) */
const CX0 = -2.3, CX1 = 0.68, CXM = (CX0 + CX1) / 2, CHW = (CX1 - CX0) / 2;
const czf = (x: number) => -1.28 + 0.16 * ((x - CXM) / CHW) ** 2;
const cang = (x: number) => Math.atan2(czf(x + 0.01) - czf(x - 0.01), 0.02);
/** a point on the console: x, d metres BEHIND the front line (along its normal), height y */
const cpt = (x: number, d: number, y: number) => { const a = cang(x); return V3(x + d * Math.sin(a), y, czf(x) - d * Math.cos(a)); };
const HOOD_D = 0.34, DESK_H = 0.68, HOOD_H = 1.16, SLAB = 0.22;
/** the console's dome lamps (local) + the round screens' x */
export const CONSOLE_LAMPS = [-2.1, -1.45, -0.7, 0.0, 0.58].map((x) => cpt(x, HOOD_D + 0.07, HOOD_H + 0.075));
const SCREEN_X = [-1.8, -1.05, -0.35, 0.3];

type Rig = { au: C3; ad: C3; sun: C3; lamps: C3; fill: C3; pau: C3; pad: C3; work: C3; pfill: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  brain: { au: [0.5, 0.42, 0.62], ad: [0.42, 0.28, 0.26], sun: [2.6, 1.9, 1.15], lamps: [0.75, 0.5, 0.26], fill: [0.12, 0.1, 0.18],
    pau: [0.26, 0.3, 0.6], pad: [0.16, 0.13, 0.22], work: [2.4, 1.7, 0.95], pfill: [0.1, 0.12, 0.24] },
};
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
/** dressing in the watermark corner of a still camera (a camera down in the pit cannot see the balcony's top: the slab hides it) */
const inWM = (p: THREE.Vector3, r: number) => inWatermarkOf([2, 4], V3(BRAIN[0] + p.x, BRAIN[1] + p.y, BRAIN[2] + p.z), r, true, (cp) => p.y > 0 && p.x < EX && cp.y < BRAIN[1]);
/** the console lamps + screens that are actually built (clear of the watermark corner; local): lightfx glows */
export const LAMPS_VIS = CONSOLE_LAMPS.filter((p) => !inWM(p, 0.08));
export const SCREENS_VIS = SCREEN_X.map((x) => cpt(x, HOOD_D - 0.004, 1.01)).filter((p) => !inWM(p, 0.14));

export class BrainShell {
  root = new THREE.Group();
  private SB = lset(); private SP = lset();
  private waves!: THREE.Texture; private lampM!: THREE.ShaderMaterial; private workM!: THREE.ShaderMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...BRAIN); this.root.add(g);
    const M = mats(this.SB), P = mats(this.SP), b = new Bat(), c = new Bat(), pb = new Bat(), pc = new Bat();
    const pink = M.map("brPink", wrap(T.quiltTex("pk", "#f4b8c0", "#c87a8a", "#ffe4e8")), [2, 2], 0, 0.1, 0.06);
    const violet = P.map("brViolet", wrap(T.quiltTex("vi", "#8a86c8", "#4a4a8a", "#c4c0f4")), [2, 2], 0, 0.1, 0.06);
    const floor = M.map("brFloor", wrap(boardsTex("faBrain", "#b8705a", "#5a2a2a", "#e0a080")), [1, 1], 30, 0.18);
    const pfloor = P.map("brPitFl", wrap(T.creamTex("pitFl", "#5a5290", "#3a3a6a", "#7a72b0")), [1 / 1.2, 1 / 1.2]);
    const ceil = M.map("brCeil", wrap(T.creamTex("brCeil", "#fff0f0", "#f0c8d0", "#ffffff")), [1 / 1.6, 1 / 1.6]);
    const brass = M.plain(46, 0.75, 0.12), pad = M.plain(10, 0.15, 0.08), navy = M.plain(30, 0.3, 0.06), pbrass = P.plain(46, 0.75, 0.12), ppad = P.plain(10, 0.15, 0.08);
    // ================================================== THE SHELL: the balcony room (SB) above y 0, the pit (SP) below
    {
      b.add(flat(X0, BZ, EX, FE, 0), floor);
      pb.add(flat(X0, BZ, X1, FR, BY), pfloor);
      // the BACK WALL above the floor line (the porthole cut through it), the pit's back wall below
      b.add(shapeWall(rectPts(X0, X1, 0, CE), [ellPts(PX, PY, PORT_R, PORT_R, 56)], (u, v) => V3(u, v, BZ)), pink);
      pb.add(wallZ(X0, X1, BY, 0, BZ), violet);
      // the LEFT end wall, the FAR wall (the gasket hole in the pit part), the FRONT wall
      b.add(wallX(X0, BZ, FR, 0, CE), pink); pb.add(wallX(X0, BZ, FR, BY, 0), violet);
      b.add(wallX(X1, BZ, FR, 0, CE), pink);
      pb.add(shapeWall(rectPts(BZ, FR, BY, 0), [ellPts(GASKET.z, GASKET.y, GASKET.r, GASKET.r, 56)], (u, v) => V3(X1, v, u)), violet);
      b.add(wallZ(X0, X1, 0, CE, FR), pink); pb.add(wallZ(X0, X1, BY, 0, FR), violet);
      // THE BALCONY SLAB (its padded fascia + underside) on four padded columns (clear of the glide + the cable + the shoulder)
      pc.box(ppad, X0, -SLAB, BZ, EX, -0.006, FE, "#b86a7a");
      for (const [x, z] of [[-2.0, 1.6], [-0.6, 1.6], [-1.3, -1.45], [0.62, -1.45]]) {
        pc.cyl(ppad, 0.09, 0.09, -SLAB - BY, 20, TRS(x, (BY - SLAB) / 2, z), "#c87a8a");
        for (const y of [BY + 0.06, -SLAB - 0.04]) pc.cyl(pbrass, 0.12, 0.12, 0.06, 20, TRS(x, y, z), "#d8a83a");
      }
      // the CEILING + padded ribs across it
      b.add(flat(X0, BZ, X1, FR, CE), ceil);
      for (const x of [-1.6, -0.2, 1.2, 2.6, 3.8]) c.rbox(pad, 0.12, 0.07, FR - BZ, 0.03, TRS(x, CE - 0.035, (BZ + FR) / 2), "#f0a8b4", 2);
      // skirting round the balcony room (a padded rose roll) + a brass band at the top of every pit wall (the floor line)
      c.rod(pad, V3(X0, 0.05, BZ + 0.04), V3(EX - 0.1, 0.05, BZ + 0.04), 0.05, 12, "#d88a98");
      c.rod(pad, V3(X0 + 0.04, 0.05, BZ), V3(X0 + 0.04, 0.05, FE), 0.05, 12, "#d88a98");
      pc.box(pbrass, EX, -0.07, BZ, X1, 0, BZ + 0.025, "#d8a83a"); pc.box(pbrass, X1 - 0.025, -0.07, BZ, X1, 0, FR, "#d8a83a");
      pc.box(pbrass, X0, -0.07, FR - 0.025, X1, 0, FR, "#d8a83a"); pc.box(pbrass, X0, -0.07, FE, X0 + 0.025, 0, FR, "#d8a83a");
      pc.box(pbrass, X0, -SLAB - 0.07, BZ, EX, -SLAB, BZ + 0.025, "#d8a83a"); pc.box(pbrass, X0, -SLAB - 0.07, BZ, X0 + 0.025, -SLAB, FE, "#d8a83a");
      // the pit skirting (dark violet)
      pc.box(ppad, X0, BY, BZ, X1, BY + 0.1, BZ + 0.03, "#3a3a6a"); pc.box(ppad, X1 - 0.03, BY, BZ, X1, BY + 0.1, FR, "#3a3a6a");
      pc.box(ppad, X0, BY, FR - 0.03, X1, BY + 0.1, FR, "#3a3a6a"); pc.box(ppad, X0, BY, BZ, X0 + 0.03, BY + 0.1, FR, "#3a3a6a");
      // the padded NOSING along both edges (a gap where the cable runs over)
      c.rod(pad, V3(X0, 0.0, FE), V3(EX, 0.0, FE), 0.045, 14, "#e890a0");
      for (const [z0, z1] of [[BZ + 0.02, GAP0], [GAP1, FE]]) {
        c.rod(pad, V3(EX, 0.0, z0), V3(EX, 0.0, z1), 0.045, 14, "#e890a0");
        for (const z of [z0, z1]) if (z > BZ + 0.1 && z < FE - 0.1) c.cyl(brass, 0.05, 0.05, 0.02, 16, TRS(EX, 0, z, 0, Math.PI / 2), "#e0b040");
      }
    }
    // ================================================== THE PORTHOLE (an oval aperture: the reveal, a brass ring + bolts, the view)
    {
      const o = ellPts(PX, PY, PORT_R, PORT_R, 56);
      b.add(funnel(o, o.map((p) => p.clone()), 0, -0.2, (u, v, d) => V3(u, v, BZ + d)), M.plain(30, 0.3), undefined, "#e8c8b0");
      c.torus(brass, PORT_R + 0.045, 0.045, TRS(PX, PY, BZ + 0.015), "#e0b040", TAU, 12);
      c.torus(brass, PORT_R - 0.005, 0.018, TRS(PX, PY, BZ - 0.16), "#c8923a", TAU, 8);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; c.sph(brass, TRS(PX + Math.cos(a) * (PORT_R + 0.045), PY + Math.sin(a) * (PORT_R + 0.045), BZ + 0.06, 0, 0, 0, 0.016), 8, "#f0c860"); }
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: T.portViewTex(), fog: false }));
      v.position.set(PX + 0.25, PY - 0.1, BZ - 0.5); v.layers.set(NOINK); g.add(v);
    }
    // ================================================== THE CURVED CONSOLE (smooth swept strips: desk + dial slope + hood; screens + dome lamps)
    {
      const N = 48, xs = Array.from({ length: N + 1 }, (_, i) => CX0 + ((CX1 - CX0) * i) / N);
      const back = (x: number) => (czf(x) - BZ) / Math.cos(cang(x)) + 0.02;
      const strip = (mat: THREE.Material, d0: number | ((x: number) => number), y0: number, d1: number | ((x: number) => number), y1: number, col: string) => {
        const D0 = typeof d0 === "number" ? () => d0 : d0, D1 = typeof d1 === "number" ? () => d1 : d1, pos: number[] = [], uv: number[] = [], idx: number[] = [];
        let s = 0;
        xs.forEach((x, i) => {
          if (i) s += Math.hypot(x - xs[i - 1], czf(x) - czf(xs[i - 1]));
          const p = cpt(x, D0(x), y0), q = cpt(x, D1(x), y1); pos.push(p.x, p.y, p.z, q.x, q.y, q.z); uv.push(s / 1.2, 0, s / 1.2, 1);
        });
        for (let i = 0; i < N; i++) { const a = 2 * i; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx); geo.computeVertexNormals(); c.add(geo, mat, undefined, col);
      };
      const dialM = M.map("brDial", wrap(T.consoleTex()), [1, 1], 30, 0.25);
      strip(navy, 0.05, 0, 0.05, 0.08, "#1a2244"); strip(navy, 0.05, 0.08, 0, 0.08, "#2a3460");
      strip(navy, 0, 0.08, 0, 0.5, "#3a4a7a"); strip(pad, 0, 0.5, 0, 0.55, "#fff0e0"); strip(navy, 0, 0.55, 0, DESK_H, "#3a4a7a");
      strip(dialM, 0, DESK_H, HOOD_D, DESK_H + 0.18, "#ffffff");
      strip(navy, HOOD_D, DESK_H + 0.18, HOOD_D, HOOD_H, "#4a5a90"); strip(navy, HOOD_D, HOOD_H, back, HOOD_H, "#3a4a7a");
      c.tube(brass, xs.filter((_, i) => i % 4 === 0).map((x) => cpt(x, 0.006, DESK_H)), 0.014, 60, "#d8a83a", 8);
      c.tube(pad, xs.filter((_, i) => i % 4 === 0).map((x) => cpt(x, HOOD_D + 0.06, HOOD_H + 0.012)), 0.045, 60, "#f4a8b8", 12);
      // the end cheeks
      for (const x of [CX0 - 0.025, CX1 + 0.025]) { const p = cpt(x, (HOOD_D + 0.5) / 2 - 0.02, (HOOD_H + 0.06) / 2); c.rbox(pad, 0.05, HOOD_H + 0.06, HOOD_D + 0.56, 0.02, TRS(p.x, p.y, p.z, -cang(x)), "#f4a8b8", 2); }
      // the round SCREENS (wave lines scroll) in brass bezels on the hood front
      this.waves = T.waveTex();
      const sm = new THREE.MeshBasicMaterial({ map: this.waves, color: new THREE.Color(1.1, 1.1, 1.1), fog: false });
      SCREEN_X.forEach((x, k) => {
        const p = cpt(x, HOOD_D - 0.004, 1.01); if (inWM(p, 0.14)) return;
        const cg = new THREE.CircleGeometry(0.1, 40), uv = cg.getAttribute("uv") as THREE.BufferAttribute, row = k % 3;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.45 + k * 0.23, (2 - row + 0.08 + uv.getY(i) * 0.84) / 3);
        const m = new THREE.Mesh(cg, sm); m.position.copy(p); m.rotation.y = -cang(x); m.layers.set(NOINK); g.add(m);
        const q = cpt(x, HOOD_D - 0.01, 1.01); c.torus(brass, 0.11, 0.016, TRS(q.x, q.y, q.z, -cang(x)), "#e0b040", TAU, 8);
      });
      // the dome LAMPS on the hood top (warm glass on brass collars: the visible sources)
      this.lampM = M.glow("brLamp", [2.2, 1.5, 0.7]);
      for (const p of CONSOLE_LAMPS) {
        if (inWM(p, 0.08)) continue;
        c.cyl(brass, 0.035, 0.04, 0.03, 14, TRS(p.x, p.y - 0.04, p.z), "#c8923a");
        c.sph(this.lampM, TRS(p.x, p.y, p.z, 0, 0, 0, [0.04, 0.045, 0.04]), 14, "#ffffff");
      }
    }
    // ================================================== two brass GAUGES on the back wall (needles static) + a soft pipe run up high
    {
      const gm = M.map("brGauge", T.gaugeTex(), [1, 1], 30, 0.3);
      for (const [x, y, r, na] of [[0.42, 1.68, 0.13, 0.4], [-2.0, 1.72, 0.11, -0.5]] as [number, number, number, number][]) {
        if (inWM(V3(x, y, BZ), r + 0.05)) continue;
        c.cyl(brass, r + 0.03, r + 0.03, 0.05, 32, TRS(x, y, BZ + 0.025, 0, Math.PI / 2), "#d8a83a");
        c.add(new THREE.CircleGeometry(r, 40), gm, TRS(x, y, BZ + 0.051), "#ffffff");
        c.box(M.plain(), -0.006, 0, -0.002, 0.006, r * 0.8, 0.002, "#e0303a", TRS(x, y, BZ + 0.056, 0, 0, na));
        c.sph(brass, TRS(x, y, BZ + 0.058, 0, 0, 0, [0.018, 0.018, 0.008]), 10, "#3a2a2a");
      }
      c.tube(pad, [V3(X0 + 0.1, 2.3, BZ + 0.08), V3(-0.8, 2.3, BZ + 0.08), V3(0.6, 2.32, BZ + 0.08), V3(EX - 0.2, 2.3, BZ + 0.08)], 0.045, 40, "#f8d0d8", 10);
      for (const x of [-1.9, -0.9, 0.1]) c.box(brass, x - 0.02, 2.24, BZ, x + 0.02, 2.36, BZ + 0.14, "#c8923a");
    }
    // ================================================== THE RAIL along the edge (posts skip the cable gap) + the ladder into the pit
    {
      const RX = EX - 0.07, zs: number[] = [];
      for (let z = BZ + 0.12; z < FE - 0.05; z += 0.68) if (z < GAP0 - 0.05 || z > GAP1 + 0.05) zs.push(z);
      zs.push(FE - 0.08);
      for (const z of zs) {
        c.cyl(brass, 0.04, 0.045, 0.025, 16, TRS(RX, 0.0125, z), "#c8923a");
        c.cyl(brass, 0.02, 0.022, 0.92, 12, TRS(RX, 0.46, z), "#d8a83a");
        c.sph(brass, TRS(RX, 0.93, z, 0, 0, 0, 0.032), 10, "#e0b040");
      }
      c.rod(pad, V3(RX, 0.95, BZ + 0.01), V3(RX, 0.95, FE - 0.06), 0.038, 14, "#ee8a9c");
      c.sph(pad, TRS(RX, 0.95, FE - 0.06, 0, 0, 0, 0.042), 12, "#ee8a9c");
      c.rod(brass, V3(RX, 0.5, BZ + 0.01), V3(RX, 0.5, FE - 0.08), 0.012, 8, "#d8a83a");
      c.cyl(brass, 0.06, 0.06, 0.02, 20, TRS(RX, 0.95, BZ + 0.01, 0, Math.PI / 2), "#c8923a");
      // the ladder (brass, on the balcony's pit face; its hooked tops curl over onto the balcony floor)
      const LX = EX + 0.06, za = -1.66, zb = -1.3;   // (QA B1) in the back corner: never on a glide path / at the lens
      for (const z of [za, zb]) { pc.rod(pbrass, V3(LX, BY, z), V3(LX, 0.55, z), 0.018, 10, "#d8a83a"); }
      for (const z of [za, zb]) pc.tube(pbrass, [V3(LX, 0.55, z), V3(LX - 0.03, 0.68, z), V3(LX - 0.12, 0.62, z), V3(LX - 0.13, 0.02, z)], 0.018, 16, "#d8a83a", 8);
      for (let y = BY + 0.3; y < 0; y += 0.3) pc.rod(pbrass, V3(LX, y, za), V3(LX, y, zb), 0.012, 8, "#c8923a");
      for (const z of [za, zb]) pc.box(pbrass, EX, -0.13, z - 0.015, LX, -0.09, z + 0.015, "#a87a2a");
    }
    // ================================================== THE PIT: soft pipes, THE WORK LAMP, THE GASKET
    {
      const pz = BZ + 0.09;
      pc.tube(ppad, [V3(EX, -0.55, pz), V3(2.2, -0.56, pz), V3(X1, -0.55, pz)], 0.07, 30, "#f0b8c4", 12);
      pc.tube(ppad, [V3(EX, -0.78, pz + 0.02), V3(3.4, -0.78, pz + 0.02), V3(3.62, -0.9, pz + 0.02), V3(3.62, BY, pz + 0.02)], 0.045, 40, "#7ac8c8", 10);
      for (const x of [1.4, 2.3, 3.2]) pc.box(pbrass, x - 0.025, -0.86, BZ, x + 0.025, -0.47, pz + 0.04, "#c8923a");
      pc.torus(pbrass, 0.13, 0.016, TRS(3.62, -1.6, pz + 0.13), "#e0b040", TAU, 8);
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU; pc.rod(pbrass, V3(3.62, -1.6, pz + 0.13), V3(3.62 + Math.cos(a) * 0.13, -1.6 + Math.sin(a) * 0.13, pz + 0.13), 0.01, 6, "#e0b040"); }
      pc.rod(pbrass, V3(3.62, -1.6, pz + 0.02), V3(3.62, -1.6, pz + 0.13), 0.02, 8, "#c8923a");
      // THE WORK LAMP: a wall bracket, a drop, an enamel dome (cream inside) + its bulb
      const W = WORK_BULB, top = W.y + 0.2;
      pc.box(pbrass, W.x - 0.08, top - 0.1, BZ, W.x + 0.08, top + 0.1, BZ + 0.03, "#c8923a");
      pc.rod(pbrass, V3(W.x, top, BZ + 0.02), V3(W.x, top, W.z), 0.018, 10, "#d8a83a");
      pc.sph(pbrass, TRS(W.x, top, W.z, 0, 0, 0, 0.03), 10, "#e0b040");
      pc.rod(pbrass, V3(W.x, top, W.z), V3(W.x, W.y + 0.1, W.z), 0.012, 8, "#d8a83a");
      pc.lathe(P.plain(40, 0.5, 0.06), [[0.02, 0.1], [0.06, 0.095], [0.13, 0.05], [0.17, -0.02], [0.185, -0.06]], TRS(W.x, W.y + 0.02, W.z), 32, "#3a8a72");
      pc.lathe(P.plain(), [[0.183, -0.059], [0.165, -0.02], [0.125, 0.045], [0.055, 0.088], [0.02, 0.092]], TRS(W.x, W.y + 0.02, W.z), 32, "#fff4dc");
      this.workM = P.glow("brWork", [3.0, 2.3, 1.3]);
      pc.sph(this.workM, TRS(W.x, W.y, W.z, 0, 0, 0, [0.05, 0.06, 0.05]), 14, "#ffffff");
      // THE GASKET: a dark-red rubber ring round the hole + the slit diaphragm just behind the wall face
      pc.torus(P.plain(20, 0.3, 0.1), GASKET.r + 0.02, 0.075, TRS(X1 - 0.03, GASKET.y, GASKET.z, Math.PI / 2), "#a83a4a", TAU, 14);
      const dm = new THREE.Mesh(clean1(new THREE.CircleGeometry(GASKET.r + 0.01, 48)), P.map("brGasket", T.gasketTex(), [1, 1], 20, 0.3));
      dm.position.set(X1 + 0.03, GASKET.y, GASKET.z); dm.rotation.y = -Math.PI / 2; dm.frustumCulled = false; g.add(dm);
    }
    b.build(g, false); c.build(g, true); pb.build(g, false); pc.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const SB = this.SB, SP = this.SP, R = rigAt(RIGS, id, f), sd = worldSun(id), W = (x: number, y: number, z: number) => V3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
    for (const s of [SB, SP]) {
      s.u.uOpen.value = 0; s.u.uTT.value = t; s.u.uFogCap.value = 0.1; s.u.uDK.value = 0; s.u.uSpSh.value = 0;
      (s.u.uO.value as THREE.Vector3).set(...BRAIN); (s.u.uSD.value as THREE.Vector3).copy(sd);
      (s.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (s.u.uBB1.value as THREE.Vector3).set(0, 0, 0); (s.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
      (s.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
      const BL = s.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0;
    }
    // ---- the balcony room: the porthole sun, the console lamps, a cool camera-side fill
    SB.u.uMapK.value = 0.85; SB.u.uAO.value = 0.7;
    (SB.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (SB.u.uBA1.value as THREE.Vector3).set(X1, CE, FR);
    setAperture(SB, 0, { c: W(PX, PY, BZ - 0.1), n: V3(0, 0, 1), u: V3(1, 0, 0), v: V3(0, 1, 0), hw: PORT_R, hh: PORT_R, bays: 1, pier: 0, arch: "oval", cols: 1, rows: 1, bar: 0 });
    setAperture(SB, 1, null);
    (SB.u.uSC.value as THREE.Vector3).set(...R.sun);
    (SB.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const lamp = (i: number, k: number, r: number): LDef => { const p = CONSOLE_LAMPS[i]; return { p: W(p.x, p.y + 0.05, p.z + 0.25), c: k3(R.lamps, k), r }; };
    setLights(SB, [
      lamp(0, 0.8, 1.0), lamp(1, 1, 1.2), lamp(2, 1, 1.2), lamp(3, 1, 1.2), lamp(4, 0.9, 1.0),
      { p: W(-0.3, 1.07, -0.9), c: [0.05, 0.14, 0.13], r: 1.0 },                                     // the screens' teal spill on the desk
      { p: W(PX, PY, BZ + 0.4), c: k3(R.sun, 0.05), r: 1.2 },                                       // the porthole's soft spill round its ring
      { p: W(0.3, 0.15, 0.3), c: k3(R.sun, 0.07), r: 1.8 },                                         // the sun patch's warm floor bounce
      { p: W(0, 1.6, 2.8), c: R.fill, r: 4.5 },                                                     // a cool camera-side fill
      { p: W(2.4, -0.6, -0.6), c: k3(R.work, 0.05), r: 2.0 },                                       // the pit's warm glow rising past the rail
    ], R.au, R.ad);
    // ---- the pit: blue shade, THE WORK LAMP (a spot on the shoulder + its bulb's pool), a cool fill; no sun
    SP.u.uMapK.value = 0; SP.u.uAO.value = 0.8;
    (SP.u.uBA0.value as THREE.Vector3).set(X0, BY, BZ); (SP.u.uBA1.value as THREE.Vector3).set(X1, 0.3, FR);
    setAperture(SP, 0, null); setAperture(SP, 1, null);
    (SP.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    const sdir = V3(1.75, -2.35, -0.6).sub(WORK_BULB).normalize();
    (SP.u.uSpP.value as THREE.Vector4).set(BRAIN[0] + WORK_BULB.x, BRAIN[1] + WORK_BULB.y, BRAIN[2] + WORK_BULB.z, 0.72);
    (SP.u.uSpD.value as THREE.Vector3).copy(sdir); (SP.u.uSpC.value as THREE.Vector3).set(...k3(R.work, 0.7));
    setLights(SP, [
      { p: W(WORK_BULB.x, WORK_BULB.y - 0.08, WORK_BULB.z + 0.05), c: k3(R.work, 0.6), r: 1.3 },     // the work lamp's own pool
      { p: W(1.8, BY + 0.3, -0.2), c: k3(R.work, 0.12), r: 1.6 },                                   // its warm bounce off the pit floor
      { p: W(1.2, -1.2, 2.8), c: R.pfill, r: 4.5 },                                                 // a cool camera-side fill
      { p: W(0.7, 0.3, -0.6), c: k3(R.lamps, 0.35), r: 1.2 },                                       // the console light spilling over the edge
    ], R.pau, R.pad);
    // ---- the screens' waves scroll (smooth, never a strobe); the lamps hold steady
    this.waves.offset.x = (t * 0.22) % 1;
  }
}
/** a non-indexed geometry with a white vertex colour (imat reads `color`) */
const clean1 = (g: THREE.BufferGeometry) => {
  const s = g.toNonIndexed(), n = s.getAttribute("position").count, ca = new Float32Array(n * 3).fill(1);
  s.setAttribute("color", new THREE.Float32BufferAttribute(ca, 3));
  return s;
};
