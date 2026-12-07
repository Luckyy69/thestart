// OWNER: agent a (sets). INSIDE THE EYE (local to EYE, sets_layout EYED; shot 4 "retina" -> "hq" 562-590).
//   THE PUPIL GATE (GATE_L, facing +z, GATE_D across): THE PORTAL's inn face = BEAN's iris (fx_port drawIris: the SAME fibres, flecks,
//     limbal rim + collarette as his drawn eye, EYE_PAL, pupil ratio PUPIL_FR) with a real round PUPIL HOLE (the stadium glows through it;
//     the camera flies through it 250-268), the white of the eye round it, a dim violet wall beyond; all unlit (like the drawn card) and
//     casting nothing (the low "pupil light" pours past it into the stadium).
//   THE RETINA STADIUM: the dark violet FIELD (FIELD_T: soft hex mosaic, white chalk lines BETWEEN the light catchers' rows, side lines,
//     THE CABLE GUTTER from the socket to the back; a faint eigengrau self-glow: dim, never black; it RECEIVES the rods' long shadows),
//     U-shaped TIERED STANDS (8 tiers of little seat-back rows) up the sides + the back, fading into the violet fog, THE EXIT ARCH in the
//     back stands (a big inked archway, an eye emblem on the keystone, the cable + THE RIDE go through it) with its tunnel floor + walls.
//   BRAIN HQ (floor HQ_Y round HQ_L, its open front at z -20.55: camera space z > -20.5 stays EMPTY): a cosy warm control room: rose +
//     cream checker floor, pink-cream plaster walls, THE MONITOR's chunky bezel (body builds the screen surface at MONITOR_L), a console
//     shelf with buttons + a lever under it, the SIREN's pedestal (SIREN_L), the DESK (DESK_L top) for the paint can, a coat-stand, drawn-
//     eye posters (no words; away from the top-left of C4hq / C4lab), a round warm porthole window, a pendant lamp; outside: a cute facade
//     with a glowing arched doorway + portholes (seen on THE RIDE). The sun (group "eye", from +z behind the cameras) pours in through it.
import * as THREE from "three";
import { EYE, EG_PAL, Look } from "./story";
import { EYED, rigAt } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { untone } from "../bridge/shade";
import { irisTex, sclTex, fieldTex, FIELD_T, standTex, hqWallTex, hqFloorTex, eyePosterTex, brainSkyTex, haloTex } from "./sets_egtex";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2, INK = "#241726";
const D = EYED;
/** the stadium bowl: the stands' inner line (x +-XL, back z ZB, corner radius RC), tiers, THE EXIT ARCH gap x GX0..GX1 */
const ST = { XL: 6.4, ZB: -7.45, RC: 2.0, zF: 5.95, NT: 8, rise: 0.34, run: 0.5, GX0: -0.95, GX1: 2.75 };
const HQ = { x0: -3.2, x1: 3.2, zF: -20.55, zB: -24.0, y0: D.hqY, ceil: D.hqY + 3.8 };
const SCL_R = 1.2; // (QA B6) = BEAN's drawn sclera (1.4-1.56 x the iris radius): the gate's white never lies over his skin in the dissolve
type EyeRig = { glow: C3 };
type C3 = [number, number, number];
/** the field's self-glow per look (the eigengrau "never black" floor; HQ's ramp dims it as the stadium falls behind) */
const RIGS: Partial<Record<Look, EyeRig>> = { retina: { glow: [0.055, 0.05, 0.11] }, hq: { glow: [0.035, 0.03, 0.07] } };

type P = { x: number; z: number; nx: number; nz: number; s: number };
/** a polyline of the stands' inner line with outward normals + arc length */
const standLine = (part: 0 | 1): P[] => {
  const { XL, ZB, RC, zF, GX0, GX1 } = ST, out: P[] = [];
  const push = (x: number, z: number, nx: number, nz: number) => { const l = out[out.length - 1], s = l ? l.s + Math.hypot(x - l.x, z - l.z) : 0; out.push({ x, z, nx, nz, s }); };
  const sgn = part === 0 ? -1 : 1;
  // the side line (front -> back), the corner arc, the back line to the arch gap
  for (let z = zF; z > ZB + RC + 1e-6; z -= 0.5) push(sgn * XL, z, sgn, 0);
  for (let k = 0; k <= 12; k++) { const a = (k / 12) * (Math.PI / 2); push(sgn * (XL - RC + RC * Math.cos(a)), ZB + RC - RC * Math.sin(a), sgn * Math.cos(a), -Math.sin(a)); }
  const xEnd = part === 0 ? GX0 : GX1;
  for (let x = sgn * (XL - RC) - sgn * 0.5; sgn < 0 ? x < xEnd : x > xEnd; x -= sgn * 0.5) push(x, ZB, 0, -1);
  push(xEnd, ZB, 0, -1);
  return out;
};
/** the stands: per tier a riser strip (seat-backs, facing in) + a tread strip (up); a parapet on top */
const standsGeo = (L: P[]) => {
  const { NT, rise, run } = ST, pos: number[] = [], uv: number[] = [], nor: number[] = [], idx: number[] = [], kind: number[] = [];
  const strip = (a: (p: P) => [number, number, number], b: (p: P) => [number, number, number], n: (p: P) => [number, number, number], v0: number, v1: number, k: number) => {
    const base = pos.length / 3;
    for (const p of L) { pos.push(...a(p), ...b(p)); nor.push(...n(p), ...n(p)); uv.push(p.s / 2, v0, p.s / 2, v1); kind.push(k, k); }
    for (let i = 0; i < L.length - 1; i++) { const q = base + i * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  };
  for (let t = 0; t < NT; t++) {
    const d0 = t * run, y0 = t * rise, y1 = y0 + rise, d1 = d0 + run;
    strip((p) => [p.x + p.nx * d0, y0, p.z + p.nz * d0], (p) => [p.x + p.nx * d0, y1, p.z + p.nz * d0], (p) => [-p.nx, 0, -p.nz], 0, 1, 0);
    strip((p) => [p.x + p.nx * d0, y1, p.z + p.nz * d0], (p) => [p.x + p.nx * d1, y1, p.z + p.nz * d1], () => [0, 1, 0], 0, 1, 1);
  }
  const dT = NT * run, yT = NT * rise;
  strip((p) => [p.x + p.nx * dT, yT, p.z + p.nz * dT], (p) => [p.x + p.nx * dT, yT + 0.5, p.z + p.nz * dT], (p) => [-p.nx, 0, -p.nz], 0, 1, 2);
  strip((p) => [p.x + p.nx * dT, yT + 0.5, p.z + p.nz * dT], (p) => [p.x + p.nx * (dT + 0.25), yT + 0.5, p.z + p.nz * (dT + 0.25)], () => [0, 1, 0], 0, 1, 2);
  // split by kind: 0 risers (seat texture), 1 treads, 2 parapet
  const geos: THREE.BufferGeometry[] = [];
  for (const K of [0, 1, 2]) {
    const map = new Map<number, number>(), P2: number[] = [], U2: number[] = [], N2: number[] = [], I2: number[] = [];
    for (let i = 0; i < idx.length; i += 3) {
      const tri = [idx[i], idx[i + 1], idx[i + 2]]; if (kind[tri[0]] !== K) continue;
      for (const v of tri) { let j = map.get(v); if (j === undefined) { j = P2.length / 3; map.set(v, j); P2.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); U2.push(uv[v * 2], uv[v * 2 + 1]); N2.push(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]); } I2.push(j); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N2, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U2, 2)); g.setIndex(I2);
    geos.push(g);
  }
  return geos;
};

export class EyeShell {
  root = new THREE.Group();
  private field: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...EYE);
    const near = new Bat(), nc = new Bat();
    const plain = hm("egEyePlainV", { vertexColors: true }), gloss = hp("egEyeGlossV", { vertexColors: true, shininess: 60, specular: "#fff0e0" });
    const add = (g: THREE.BufferGeometry, m: THREE.Material, cast = true, recv = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = recv; R.add(ms); return ms; };
    const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
    // ================================================== THE PUPIL GATE (unlit: matches the drawn eye; casts nothing)
    {
      const G = new THREE.Group(); G.position.set(...D.gate); R.add(G);
      const ir = D.gateD / 2;
      const iris = new THREE.Mesh(new THREE.CircleGeometry(ir * (1024 / 1020), 160), new THREE.MeshBasicMaterial({ map: irisTex(), alphaTest: 0.5, fog: false }));
      iris.position.z = 0.006; G.add(iris);
      const sg = new THREE.RingGeometry(ir * 0.985, SCL_R, 160, 2), sp = sg.getAttribute("position") as THREE.BufferAttribute, su = sg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < sp.count; i++) su.setXY(i, 0.5 + sp.getX(i) / (2 * SCL_R), 0.5 + sp.getY(i) / (2 * SCL_R));
      G.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: sclTex(ir / SCL_R), fog: false })));
      // the inked lid-line ring where the white meets the wall + the dim violet wall beyond (a soft radial falloff)
      const wg = new THREE.RingGeometry(SCL_R, 14, 96, 4), wp = wg.getAttribute("position") as THREE.BufferAttribute, wc: number[] = [];
      for (let i = 0; i < wp.count; i++) { const r = Math.hypot(wp.getX(i), wp.getY(i)), k = Math.min(1, (r - SCL_R) / 3); const c = untone("#5a4a6e").lerp(untone("#221e3a"), k); wc.push(c.r, c.g, c.b); }
      wg.setAttribute("color", new THREE.Float32BufferAttribute(wc, 3));
      G.add(new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
      const ink = new THREE.Mesh(new THREE.RingGeometry(SCL_R - 0.03, SCL_R + 0.02, 160, 1), new THREE.MeshBasicMaterial({ color: untone(INK), fog: false })); ink.position.z = 0.003; G.add(ink);
      // the back of the gate (inside the stadium: a dark violet wall + a soft warm rim round the pupil)
      const back = new THREE.Mesh(new THREE.RingGeometry(ir * D.pupilFr, 14, 96, 1), new THREE.MeshBasicMaterial({ color: untone("#1c1832"), fog: false }));
      back.rotation.y = Math.PI; back.position.z = -0.01; G.add(back);
      G.traverse((o) => { o.castShadow = false; o.receiveShadow = false; });
    }
    // ================================================== THE RETINA FIELD (receives the rods' long shadows) + its self-glow
    {
      const F = FIELD_T, g = new THREE.PlaneGeometry(F.x1 - F.x0, F.z0 - F.z1).rotateX(-Math.PI / 2).translate((F.x0 + F.x1) / 2, D.fieldY, (F.z0 + F.z1) / 2);
      const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - F.x0) / (F.x1 - F.x0), (p.getZ(i) - F.z1) / (F.z0 - F.z1));
      const t = fieldTex(); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; t.needsUpdate = true;
      this.field = hm("egField", { map: t, emissive: new THREE.Color(0, 0, 0) });
      add(g, this.field, false, true);
      near.box(plain, F.x0, -0.3, F.z1 - 4.4, F.x1, -0.004, F.z0 + 0.85, "#2a2648");                      // the slab under it (+ the tunnel floor)
    }
    // ================================================== THE STANDS (8 tiers, U-shaped) + THE EXIT ARCH + its tunnel
    {
      const st = rep2(standTex(), 1, 1), riser = hm("egRiser", { map: st, side: THREE.DoubleSide }), tread = hm("egTread", { color: "#4a4280", side: THREE.DoubleSide }), para = hm("egPara", { color: "#6a5aa8", side: THREE.DoubleSide });
      for (const part of [0, 1] as const) { const [gr, gt, gp] = standsGeo(standLine(part)); add(gr, riser); add(gt, tread); add(gp, para); }
      // the tunnel's stepped side walls (closing the stands' cross-section at the gap) + its floor
      const { NT, rise, run, ZB, GX0, GX1 } = ST, prof: THREE.Vector2[] = [V2(0, 0)];
      for (let t = 0; t < NT; t++) { prof.push(V2(t * run, (t + 1) * rise), V2((t + 1) * run, (t + 1) * rise)); }
      prof.push(V2(NT * run, NT * rise + 0.5), V2(NT * run + 0.25, NT * rise + 0.5), V2(NT * run + 0.25, 0));
      for (const [x, s] of [[GX0, -1], [GX1, 1]] as [number, number][]) {
        const sg = new THREE.ShapeGeometry(new THREE.Shape(prof)), pp = sg.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < pp.count; i++) { const u = pp.getX(i), v = pp.getY(i); pp.setXYZ(i, x, v, ZB - u); }
        sg.computeVertexNormals();
        const m = add(sg, hm("egTunnel" + s, { color: "#3a3466", side: THREE.DoubleSide }));
        m.receiveShadow = true;
      }
      // THE EXIT ARCH: a big inked archway on the back line (an eye emblem on the keystone, no words)
      const cx = (GX0 + GX1) / 2, ri = (GX1 - GX0) / 2, ro = ri + 0.4, yc = 2.7, ar: THREE.Vector2[] = [];
      ar.push(V2(cx - ro, 0)); for (let k = 0; k <= 24; k++) { const a = Math.PI - (k / 24) * Math.PI; ar.push(V2(cx + ro * Math.cos(a), yc + ro * Math.sin(a))); }
      ar.push(V2(cx + ro, 0), V2(cx + ri, 0)); for (let k = 0; k <= 24; k++) { const a = (k / 24) * Math.PI; ar.push(V2(cx + ri * Math.cos(a), yc + ri * Math.sin(a))); } ar.push(V2(cx - ri, 0));
      near.add(new THREE.ExtrudeGeometry(new THREE.Shape(ar), { depth: 0.5, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 4 }), plain, TRS(0, 0, ZB - 0.55), "#8a74c8");
      for (const x of [cx - ro, cx + ro]) near.box(plain, x - 0.22, 0, ZB - 0.6, x + 0.22, 0.5, ZB + 0.04, "#6a5aa8");          // plinths
      // the keystone eye emblem (a white almond + an amber iris + a dark pupil)
      const ky = yc + ro + 0.02;
      nc.sph(plain, TRS(cx, ky, ZB + 0.02, 0, 0, 0, [0.42, 0.24, 0.08]), 24, "#fff6ec"); nc.cyl(plain, 0.15, 0.15, 0.04, 24, TRS(cx, ky, ZB + 0.08, 0, Math.PI / 2), EG_PAL.iris);
      nc.cyl(plain, 0.065, 0.065, 0.05, 20, TRS(cx, ky, ZB + 0.09, 0, Math.PI / 2), "#140c12");
      // little round lamps (OFF: dim amber glass) along the arch face: the eye is dark until light comes in
      for (let k = 1; k < 8; k++) { const a = Math.PI - (k / 8) * Math.PI; nc.sph(gloss, TRS(cx + (ri + 0.2) * Math.cos(a), yc + (ri + 0.2) * Math.sin(a), ZB + 0.02, 0, 0, 0, 0.055), 12, "#c89a5a"); }
    }
    // ================================================== BRAIN HQ (a cosy room on the dark: open front at z HQ.zF)
    {
      const { x0, x1, zF, zB, y0, ceil } = HQ;
      // floor (checker) + its slab + a front lip
      const fg = new THREE.PlaneGeometry(x1 - x0, zF - zB).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y0, (zF + zB) / 2), fp = fg.getAttribute("position") as THREE.BufferAttribute, fu = fg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) fu.setXY(i, fp.getX(i) / 4, -fp.getZ(i) / 4);
      add(fg, hm("egHqFloor", { map: rep2(hqFloorTex()) }), false);
      near.box(plain, x0 - 0.15, y0 - 0.35, zB - 0.15, x1 + 0.15, y0 - 0.004, zF, "#d88a7a"); near.box(plain, x0 - 0.15, y0 - 0.4, zF - 0.02, x1 + 0.15, y0 + 0.03, zF, "#fff0dc");
      // the walls (plaster, a dado rail + a skirting) + ceiling
      const wm = hm("egHqWall", { map: rep2(hqWallTex()) });
      const bw = new THREE.PlaneGeometry(x1 - x0, ceil - y0).translate((x0 + x1) / 2, (y0 + ceil) / 2, zB), bp = bw.getAttribute("position") as THREE.BufferAttribute, bu = bw.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < bp.count; i++) bu.setXY(i, bp.getX(i) / 2, (bp.getY(i) - y0) / 2);
      add(bw, wm, false); near.box(plain, x0 - 0.15, y0 - 0.35, zB - 0.15, x1 + 0.15, ceil + 0.15, zB - 0.004, "#e8b898");
      for (const [x, s] of [[x0, 1], [x1, -1]] as [number, number][]) {
        const g = new THREE.PlaneGeometry(zF - zB, ceil - y0).rotateY((s * Math.PI) / 2).translate(x, (y0 + ceil) / 2, (zF + zB) / 2), p = g.getAttribute("position") as THREE.BufferAttribute, u = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) u.setXY(i, p.getZ(i) / 2, (p.getY(i) - y0) / 2);
        add(g, wm, false); near.box(plain, x - (s > 0 ? 0.15 : 0), y0 - 0.35, zB, x + (s > 0 ? 0 : 0.15), ceil + 0.15, zF, "#e8b898");
      }
      near.box(plain, x0 - 0.15, ceil, zB - 0.15, x1 + 0.15, ceil + 0.15, zF, "#f8e0cc");
      near.box(plain, x0, y0, zB, x1, y0 + 0.14, zB + 0.03, "#c86a6a");                                          // skirting (back)
      near.box(plain, x0, y0 + 0.95, zB, x1, y0 + 1.0, zB + 0.035, "#ffffff");                                   // the dado rail
      for (const x of [x0, x1]) { near.box(plain, x - 0.03, y0, zB, x + 0.03, y0 + 0.14, zF, "#c86a6a"); near.box(plain, x - 0.035, y0 + 0.95, zB, x + 0.035, y0 + 1.0, zF, "#ffffff"); }
      // THE FACADE (outside: a cute front with a big glowing arched doorway + two portholes, a roof cap)
      const fo: THREE.Vector2[] = [V2(x0 - 0.15, y0 - 0.4), V2(x1 + 0.15, y0 - 0.4), V2(x1 + 0.15, ceil + 0.15), V2(x0 - 0.15, ceil + 0.15)];
      const dx0 = -2.45, dx1 = 2.65, dr = (dx1 - dx0) / 2, dyc = ceil - 0.45 - dr * 0.55;
      const hole = new THREE.Path(); hole.moveTo(dx0, y0 - 0.39); hole.lineTo(dx1, y0 - 0.39); hole.lineTo(dx1, dyc); hole.absellipse((dx0 + dx1) / 2, dyc, dr, dr * 0.55, 0, Math.PI, false); hole.lineTo(dx0, y0 - 0.39);
      const fs = new THREE.Shape(fo); fs.holes.push(hole);
      near.add(new THREE.ExtrudeGeometry(fs, { depth: 0.18, bevelEnabled: false, curveSegments: 24 }), plain, TRS(0, 0, zF - 0.18), "#b884b4");
      near.box(plain, x0 - 0.35, ceil + 0.15, zB - 0.3, x1 + 0.35, ceil + 0.4, zF, "#e8807a");             // the roof cap
      for (const x of [x0 - 0.3, x1 + 0.3]) near.box(plain, x - 0.15, y0 - 0.5, zF - 0.1, x + 0.15, ceil + 0.2, zF, "#ffe8d0");   // corner pilasters
      // THE MONITOR's chunky bezel round MONITOR_L (body builds the screen surface): backing box + four bars + two knobs + wall arms
      const [mx, my, mz] = D.monitor, hw = D.monitorW / 2, hh = D.monitorH / 2, bt = 0.13, bz0 = zB, bz1 = mz + 0.07;
      near.box(plain, mx - hw - bt, my - hh - bt, bz0, mx + hw + bt, my + hh + bt, mz - 0.025, "#4a4458");
      near.box(plain, mx - hw - bt, my + hh, mz - 0.03, mx + hw + bt, my + hh + bt, bz1, "#e8e0d8"); near.box(plain, mx - hw - bt, my - hh - bt, mz - 0.03, mx + hw + bt, my - hh, bz1, "#e8e0d8");
      near.box(plain, mx - hw - bt, my - hh, mz - 0.03, mx - hw, my + hh, bz1, "#e8e0d8"); near.box(plain, mx + hw, my - hh, mz - 0.03, mx + hw + bt, my + hh, bz1, "#e8e0d8");
      for (const k of [0, 1]) nc.cyl(gloss, 0.035, 0.035, 0.03, 16, TRS(mx + hw - 0.1 - k * 0.12, my - hh - bt / 2, bz1 + 0.012, 0, Math.PI / 2), k ? "#ff7a5a" : "#7ac8ff");
      nc.sph(gloss, TRS(mx - hw + 0.08, my - hh - bt / 2, bz1 + 0.01, 0, 0, 0, 0.022), 10, "#6af07a");
      // THE CONSOLE shelf under the monitor (top below the screen), buttons + a lever on it, its front panel
      const cy = my - hh - bt - 0.02, cz0 = zB, cz1 = -23.28;
      near.box(plain, -1.4, y0, cz0, 1.4, cy - 0.04, cz1 - 0.02, "#c8a8d8"); near.box(plain, -1.45, cy - 0.04, cz0, 1.45, cy, cz1 + 0.03, "#f0e0f4");
      for (let k = 0; k < 4; k++) near.box(plain, -1.3 + k * 0.68, y0 + 0.15, cz1 - 0.02, -0.75 + k * 0.68, cy - 0.12, cz1 - 0.005, "#b090c8");
      const btn = ["#ff5a5a", "#ffd23a", "#5ad08a", "#5aaaff", "#ff9ae0"];
      for (let k = 0; k < 9; k++) { const x = -1.25 + k * 0.17; if (Math.abs(x - D.siren[0]) < 0.18) continue; nc.cyl(gloss, 0.03, 0.034, 0.03, 14, TRS(x, cy + 0.015, cz1 - 0.12), btn[k % 5]); }
      nc.rod(gloss, V3(-1.2, cy, -23.75), V3(-1.12, cy + 0.2, -23.7), 0.012, 8, "#c8c8d0"); nc.sph(gloss, TRS(-1.12, cy + 0.21, -23.7, 0, 0, 0, 0.035), 12, "#ff5a5a");
      // the SIREN's pedestal (body builds the dome at SIREN_L)
      const [sx, sy, sz] = D.siren; nc.cyl(gloss, 0.06, 0.08, sy - 0.08 - cy, 16, TRS(sx, (cy + sy - 0.08) / 2, sz), "#8a8498"); nc.cyl(gloss, 0.1, 0.1, 0.025, 20, TRS(sx, sy - 0.08, sz), "#5a5468");
      // THE DESK (its top centre DESK_L), legs + a drawer
      const [dx, dyT, dz] = D.desk;
      near.box(plain, dx - 0.45, dyT - 0.05, dz - 0.27, dx + 0.45, dyT, dz + 0.27, "#c88a5a");
      for (const [ox, oz] of [[-0.41, -0.23], [0.41, -0.23], [-0.41, 0.23], [0.41, 0.23]]) near.box(plain, dx + ox - 0.03, y0, dz + oz - 0.03, dx + ox + 0.03, dyT - 0.05, dz + oz + 0.03, "#a86a40");
      near.box(plain, dx - 0.3, dyT - 0.2, dz + 0.22, dx + 0.3, dyT - 0.05, dz + 0.27, "#e0a070"); nc.sph(gloss, TRS(dx, dyT - 0.125, dz + 0.285, 0, 0, 0, 0.018), 8, "#fff0dc");
      // a coat-stand (left: the scientist walks in from here) with a scarf
      nc.cyl(gloss, 0.025, 0.03, 1.8, 10, TRS(-2.55, y0 + 0.9, -23.35), "#a86a40"); nc.cyl(gloss, 0.2, 0.22, 0.04, 16, TRS(-2.55, y0 + 0.02, -23.35), "#a86a40");
      for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU; nc.rod(gloss, V3(-2.55, y0 + 1.7, -23.35), V3(-2.55 + 0.16 * Math.cos(a), y0 + 1.78, -23.35 + 0.16 * Math.sin(a)), 0.012, 6, "#a86a40"); }
      nc.rbox(plain, 0.1, 0.6, 0.05, 0.02, TRS(-2.45, y0 + 1.45, -23.3, 0.3, 0, 0.12), "#ff7a8a"); nc.rbox(plain, 0.1, 0.52, 0.05, 0.02, TRS(-2.62, y0 + 1.48, -23.3, 0.3, 0, -0.1), "#7ac8ff");
      // the drawn-eye posters (no words) + the porthole window (warm) + a pendant lamp
      const post = (k: number, x: number, y: number, z: number, ry: number, w = 0.66) => { const m = add(new THREE.PlaneGeometry(w, w * 4 / 3), hm("egPoster" + k, { map: eyePosterTex(k) }), false); m.position.set(x, y, z); m.rotation.y = ry; };
      post(0, -2.2, y0 + 1.75, zB + 0.01, 0); post(1, 2.3, y0 + 1.6, zB + 0.01, 0, 0.6); post(2, x0 + 0.01, y0 + 1.7, -22.0, Math.PI / 2, 0.6);
      const pr = 0.3, [px, py] = [1.9, y0 + 2.55];
      const port = new THREE.Mesh(new THREE.CircleGeometry(pr, 40), new THREE.MeshBasicMaterial({ color: untone("#ffd8a0"), fog: false })); port.position.set(px, py, zB + 0.012); R.add(port);
      nc.torus(gloss, pr + 0.03, 0.04, TRS(px, py, zB + 0.03), "#d8a85a"); nc.rod(gloss, V3(px - pr, py, zB + 0.02), V3(px + pr, py, zB + 0.02), 0.012, 6, "#d8a85a");
      const lampB = new Bat();
      lampB.rod(plain, V3(0.2, ceil, -22.3), V3(0.2, ceil - 0.6, -22.3), 0.008, 6, "#5a4a5a");
      lampB.lathe(gloss, [[0.04, 0], [0.24, -0.16], [0.25, -0.18], [0.03, -0.02]], TRS(0.2, ceil - 0.58, -22.3), 24, "#ff9a7a");
      lampB.build(R, false);                                                                                     // (casts nothing: no blob on the wall)
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 10), new THREE.MeshBasicMaterial({ color: untone("#fff0c0"), fog: false })); bulb.position.set(0.2, ceil - 0.74, -22.3); R.add(bulb);
    }
    // ================================================== (QA A2 / B9) THE BRAIN SKY: the inside of the head round everything (no void, no
    // flat grey wall): a painted dome (violet haze, brain folds, faint twinkles; the scene fog blends it into the stands' haze) + a warm
    // glow haloing Brain HQ (seen on THE RIDE)
    {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(34, 64, 32), new THREE.MeshBasicMaterial({ map: brainSkyTex(), side: THREE.BackSide, fog: false }));
      dome.position.set(0, 5, -10); dome.layers.set(NOINK); dome.castShadow = false; dome.receiveShadow = false; R.add(dome);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: untone("#ffb48a"), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      halo.position.set(0, HQ.y0 + 1.6, HQ.zB - 0.6); halo.scale.set(15, 11, 1); halo.layers.set(NOINK); R.add(halo);
    }
    near.build(R, true); nc.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    const rg = rigAt(RIGS, id, f);
    this.field.emissive.setRGB(...rg.glow);
  }
}
