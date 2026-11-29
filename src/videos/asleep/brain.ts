// OWNER: interior agent (with line.ts). BRAIN HQ (shot 2), on the hilltop of the LINE place (LINE + story BRAIN_O): a
// big pink BRAIN-shaped building (two lobes split by a deep fissure, wrinkly gyri drawn as crisp ink sulci over soft
// bulges, lit round porthole windows, a little antenna with a blinking red light, a marquee "BRAIN HQ" sign whose bulbs
// light up on "brain") whose FRONT is SLICED OPEN like a dollhouse (the cut face painted like a brain slice: a grey-pink
// cortex band round creamy white matter) to show the switchboard room inside: a stale retro telephone exchange (sage
// neuron-sprig wallpaper over honey wood wainscot, dusty floorboards, three swinging enamel pendant lamps, the long
// operators' CONSOLE with rotary phones, a jack panel with drooping patch cords, headsets on hooks, mugs, a desk bell,
// a message spike; filing cabinets "MEMORIES (MISC.)", "SONG LYRICS (WRONG)", ... with a coffee machine on top, a
// "SPINAL FLUID (just water)" water cooler, a stopped clock, "EMPLOYEE OF THE MONTH: THE NOSE", a cork "SHIFT ROTA"
// board, a coat rack with a spare headset, a potted plant). The nerve CABLE (line.ts) comes in at the front-left, runs
// along the left wall in brass clips, up the back corner, under the chalkboard and up into the FOOT lamp socket.
// On the back wall (left -> right) the props' body-map CHALKBOARD, LAMP BOARD and brain TV (kept clear here).
// lurch ("stand up"): the pendants swing + the mugs hop; chaos (static): the pendants swing wildly + flicker, the
// handsets rattle, the antenna light + the sign bulbs go haywire (3-frame holds, no strobe).
// (Operators = cast; lamps, chalkboard, poster, TV content = props; the tumbleweed, notes, sparks = fx.)
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { SHOTS, LINE, V3, BRAIN_O, W, FPS, brainAt, lineAt } from "./story";
import { LU, lmat, rbox, rodGeo, merge, at, mesh, v3, h1, cl01, sm, wig, TAU, C, card } from "./line_kit";
import { hqWallTex, hqFloorTex, cabTex, clockTex, eomTex, rotaTex, hqSignTex, hqLabelTex } from "./line_tex";

const Bq = (x: number, y: number, z: number): V3 => [LINE[0] + BRAIN_O[0] + x, LINE[1] + BRAIN_O[1] + y, LINE[2] + BRAIN_O[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to BRAIN_AT) ----------------
/** BRAIN HQ's room origin (world: floor centre) == LINE + story BRAIN_O; the room (local): floor y 0, side walls x0/x1,
 *  the back wall's front face z0, the open CUT front z1, ceiling h. Keep local x -2..2, z 1.5..5 (the camera space in
 *  front, on the plateau) clear; the dome shell does not cross the cut plane. */
export const BRAIN_AT: V3 = Bq(0, 0, 0);
export const HQ = { x0: -2.0, x1: 2.0, z0: -1.5, z1: 1.5, h: 3.0 };
/** the operators' CONSOLE (local top centre, width x depth): the two operators (cast OPS) stand behind it, facing +z */
export const CONSOLE = { c: [0, 0.75, -0.7] as V3, w: 3.2, d: 0.35 };
/** where the dome's sign hangs over the cut front (world centre, facing +z) */
export const HQ_SIGN_AT: V3 = Bq(0, 3.35, 1.52);

// ---------------- the brain shell ----------------
const EC = v3(0, 1.5, -0.2), ER = v3(3.6, 3.0, 3.0);       // ellipsoid centre + radii (local)
const GF = 7.0;
/** the gyri field on the unit sphere (sulci where it crosses 0); identical in GLSL below */
const gyri = (x: number, y: number, z: number) =>
  Math.sin(GF * x + 1.7 * Math.sin(5.1 * y + 1.3 * Math.sin(4.3 * z))) + Math.sin(GF * y + 1.9 * Math.sin(4.7 * z + 1.1 * Math.sin(5.7 * x))) + Math.sin(GF * z + 1.6 * Math.sin(4.9 * x + 0.8));
const dispAt = (ux: number, uy: number, uz: number) => {
  const g = Math.abs(gyri(ux, uy, uz));
  let d = 0.11 * Math.pow(Math.min(1, g / 1.3), 0.7) - 0.04;
  d -= 0.32 * Math.exp(-(((ux * ER.x) / 0.2) ** 2)) * sm((uy * ER.y - 0.2) / 1.2);        // the longitudinal fissure
  return d;
};
const brainMat = () => {
  const m = new THREE.MeshPhongMaterial({ color: "#ffc4d2", specular: new THREE.Color(0.4, 0.34, 0.36), shininess: 46, vertexColors: true });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, { uTint: LU.uTint });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aU; varying vec3 vU;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvU = aU;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec3 vU; uniform vec3 uTint;
        float gyri(vec3 p) { return sin(${GF.toFixed(1)} * p.x + 1.7 * sin(5.1 * p.y + 1.3 * sin(4.3 * p.z))) + sin(${GF.toFixed(1)} * p.y + 1.9 * sin(4.7 * p.z + 1.1 * sin(5.7 * p.x))) + sin(${GF.toFixed(1)} * p.z + 1.6 * sin(4.9 * p.x + 0.8)); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        {
          float g = gyri(vU);
          float w = fwidth(g);
          float ln = 1.0 - smoothstep(w * 1.6, w * 3.2 + 0.03, abs(g));            // the sulcus: a crisp ink line
          float soft = 1.0 - smoothstep(0.0, 0.9, abs(g));                         // a soft shadow along it
          diffuseColor.rgb *= 1.0 - 0.32 * soft;
          float fx = abs(vU.x * ${ER.x.toFixed(2)});                             // the fissure line
          float fl = (1.0 - smoothstep(fwidth(fx) * 1.2, fwidth(fx) * 3.0 + 0.01, fx)) * smoothstep(0.0, 0.3, vU.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.18, 0.05, 0.12), max(ln * 0.92, fl));
          diffuseColor.rgb *= 1.0 + 0.08 * sin(vU.x * 23.0 + vU.y * 17.0) * (1.0 - soft);
        }`)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.3, 0.2, 0.24) * uTint;`);
  };
  m.customProgramCacheKey = () => "asBrain1";
  return m;
};

export class BrainHQ {
  root = new THREE.Group();
  private G = new THREE.Group();
  private pend: { g: THREE.Group; ph: number; bulb: THREE.MeshBasicMaterial }[] = [];
  private mugs: { o: THREE.Object3D; y: number; ph: number }[] = [];
  private handsets: { o: THREE.Object3D; base: THREE.Vector3; ph: number }[] = [];
  private bulbs: THREE.InstancedMesh; private bulbCol: THREE.Color[] = [];
  private antLight: THREE.MeshBasicMaterial;
  private clockHand = new THREE.Group();
  private tc = new THREE.Color();

  constructor() {
    const G = this.G; G.position.set(...BRAIN_AT); this.root.add(G);
    const R = HQ;
    // ================= the shell =================
    {
      const sg = new THREE.SphereGeometry(1, 240, 150);
      const p = sg.attributes.position as THREE.BufferAttribute, n = p.count;
      const P = new Float32Array(n * 3), U = new Float32Array(n * 3), Cc = new Float32Array(n * 3);
      const pink = C("#ffd0dc"), deep = C("#e88aa4"), tmp = new THREE.Color();
      for (let i = 0; i < n; i++) {
        const ux = p.getX(i), uy = p.getY(i), uz = p.getZ(i);
        // squash into a brain silhouette: flatter bottom, a cerebellum bulge low at the back
        let sx = ux, sy = uy, sz = uz;
        sy = uy < 0 ? uy * 0.85 : uy;
        const cb = Math.exp(-(((uy + 0.45) / 0.25) ** 2 + ((uz + 0.85) / 0.3) ** 2));
        sz -= 0.12 * cb; sy -= 0.05 * cb;
        const d = dispAt(ux, uy, uz);
        // normal of the ellipsoid (approx) for displacement
        const nx = ux / ER.x, ny = uy / ER.y, nz = uz / ER.z, nl = Math.hypot(nx, ny, nz);
        P[i * 3] = EC.x + sx * ER.x + (nx / nl) * d; P[i * 3 + 1] = EC.y + sy * ER.y + (ny / nl) * d; P[i * 3 + 2] = EC.z + sz * ER.z + (nz / nl) * d;
        U[i * 3] = ux; U[i * 3 + 1] = uy; U[i * 3 + 2] = uz;
        const k = sm((0.09 - d) / 0.12);
        tmp.copy(pink).lerp(deep, k * 0.6); Cc[i * 3] = tmp.r; Cc[i * 3 + 1] = tmp.g; Cc[i * 3 + 2] = tmp.b;
      }
      // drop triangles in front of the cut (any vertex z > z1 - 0.01) and the buried bottom
      const idx = sg.index!, I: number[] = [];
      for (let i = 0; i < idx.count; i += 3) {
        const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
        if (Math.max(P[a * 3 + 2], P[b * 3 + 2], P[c * 3 + 2]) > R.z1 - 0.01) continue;
        if (Math.max(P[a * 3 + 1], P[b * 3 + 1], P[c * 3 + 1]) < -1.0) continue;
        I.push(a, b, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("aU", new THREE.BufferAttribute(U, 3)); g.setAttribute("color", new THREE.BufferAttribute(Cc, 3)); g.setIndex(I);
      g.computeVertexNormals();
      G.add(mesh(g, brainMat(), 0, 0, 0, true));
      // the CUT face: a polar grid between the room opening and the shell's section outline (cortex band + white matter)
      const zc = R.z1, dz = zc - EC.z, f = Math.sqrt(1 - (dz / ER.z) ** 2), ax = ER.x * f, ay = ER.y * f, cx = 0, cy = EC.y;
      const angs: number[] = [];
      const NA = 320;
      for (let i = 0; i < NA; i++) angs.push((i / NA) * TAU);
      for (const [x, y] of [[R.x1, R.h], [R.x0, R.h], [R.x0, 0], [R.x1, 0]]) angs.push((Math.atan2(y - cy, x - cx) + TAU) % TAU);
      angs.sort((a, b) => a - b);
      const rows = (th: number) => {
        const c = Math.cos(th), s = Math.sin(th);
        const tin = Math.min(Math.abs(c) > 1e-6 ? 2.0 / Math.abs(c) : 1e9, Math.abs(s) > 1e-6 ? (s > 0 ? (R.h - cy) / s : cy / -s) : 1e9);
        const re = 1 / Math.sqrt((c / ax) ** 2 + (s / ay) ** 2);
        // the shell displacement at this point of the section
        const ux = (cx + re * c) / ER.x, uy = (cy + re * s - EC.y) / ER.y, uz = dz / ER.z;
        const rout = re + Math.max(0, dispAt(ux, uy, uz)) + 0.035;
        const band = 0.34 + 0.12 * Math.sin(th * 23) + 0.07 * Math.sin(th * 51 + 1);
        return { c, s, r: [tin, Math.max(tin, rout - band - 0.012), Math.max(tin, rout - band), rout] };
      };
      const Pp: number[] = [], Col: number[] = [], Ii: number[] = [];
      const white = C("#f6d2da"), grey = C("#e28aa2"), edge = C("#a04a66");
      angs.forEach((th) => {
        const q = rows(th);
        const cols = [white, white, edge, grey];
        q.r.forEach((r, k) => { Pp.push(cx + r * q.c, cy + r * q.s, zc); Col.push(cols[k].r, cols[k].g, cols[k].b); });
      });
      const nr = 4, na = angs.length;
      for (let i = 0; i < na; i++) { const j = (i + 1) % na; for (let k = 0; k < nr - 1; k++) { const a = i * nr + k, b = j * nr + k; Ii.push(a, b, a + 1, b, b + 1, a + 1); } }
      const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(Pp, 3)); cg.setAttribute("color", new THREE.Float32BufferAttribute(Col, 3)); cg.setIndex(Ii); cg.computeVertexNormals();
      const nrm = cg.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < nrm.count; i++) nrm.setXYZ(i, 0, 0, 1);
      G.add(mesh(cg, lmat("plain", { vc: true, spec: 0.35, shin: 50, glow: 0.16, side: THREE.DoubleSide }), 0, 0, 0, false));
    }
    // ================= the room box (inside the shell) =================
    {
      const wt = hqWallTex();
      const pap = (w: number) => { const t = wt.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w, 1); t.needsUpdate = true; return lmat("plain", { map: t, spec: 0.06, shin: 10, glow: 0.12, fl: 1 }); };
      const back = mesh(new THREE.PlaneGeometry(R.x1 - R.x0, R.h), pap(R.x1 - R.x0), 0, R.h / 2, R.z0, false); G.add(back);
      const dz = R.z1 - 0.01 - R.z0;
      const sl = mesh(new THREE.PlaneGeometry(dz, R.h), pap(dz), R.x0, R.h / 2, R.z0 + dz / 2, false); sl.rotation.y = Math.PI / 2; G.add(sl);
      const sr = mesh(new THREE.PlaneGeometry(dz, R.h), pap(dz), R.x1, R.h / 2, R.z0 + dz / 2, false); sr.rotation.y = -Math.PI / 2; G.add(sr);
      const ft = hqFloorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(R.x1 - R.x0, dz + 0.01); ft.needsUpdate = true;
      const fl = mesh(new THREE.PlaneGeometry(R.x1 - R.x0, dz + 0.01), lmat("plain", { map: ft, spec: 0.2, shin: 30, glow: 0.1 }), 0, 0.001, R.z0 + (dz + 0.01) / 2, false); fl.rotation.x = -Math.PI / 2; G.add(fl);
      const ce = mesh(new THREE.PlaneGeometry(R.x1 - R.x0, dz), lmat("plain", { color: "#e6e2cc", spec: 0.05, glow: 0.22 }), 0, R.h, R.z0 + dz / 2, false); ce.rotation.x = Math.PI / 2; G.add(ce);
      // structure behind the skins (walls, floor slab, ceiling slab; all stop 1 cm behind the cut face)
      const st = lmat("plain", { color: "#d89aac" });
      const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => G.add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), st, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, false));
      box(R.x0 - 0.25, -0.6, R.z0 - 0.25, R.x1 + 0.25, -0.004, R.z1 - 0.012);
      box(R.x0 - 0.25, 0, R.z0 - 0.25, R.x1 + 0.25, R.h, R.z0 - 0.004);
      box(R.x0 - 0.25, 0, R.z0, R.x0 - 0.004, R.h, R.z1 - 0.012);
      box(R.x1 + 0.004, 0, R.z0, R.x1 + 0.25, R.h, R.z1 - 0.012);
      box(R.x0 - 0.25, R.h + 0.004, R.z0 - 0.25, R.x1 + 0.25, R.h + 0.3, R.z1 - 0.012);
      // skirting + a crown moulding + ceiling beams (ink-lined detail)
      const wood = lmat("wood", { color: "#8a5a30", spec: 0.15, glow: 0.08 });
      const sk: THREE.BufferGeometry[] = [at(new THREE.BoxGeometry(R.x1 - R.x0, 0.08, 0.025), 0, 0.04, R.z0 + 0.0125), at(new THREE.BoxGeometry(0.025, 0.08, dz), R.x0 + 0.0125, 0.04, R.z0 + dz / 2), at(new THREE.BoxGeometry(0.025, 0.08, dz), R.x1 - 0.0125, 0.04, R.z0 + dz / 2),
        at(new THREE.BoxGeometry(R.x1 - R.x0, 0.07, 0.05), 0, R.h - 0.035, R.z0 + 0.025)];
      for (const z of [-0.6, 0.5]) sk.push(at(new THREE.BoxGeometry(R.x1 - R.x0, 0.12, 0.14), 0, R.h - 0.06, z));
      G.add(mesh(merge(sk.map((g) => { g.deleteAttribute("uv"); return g; })), wood));
    }
    // ================= pendant lamps (swing on lurch + chaos) =================
    for (const [x, z] of [[-1.25, 0.1], [0.05, 0.25], [1.3, 0.1]] as [number, number][]) {
      const g = new THREE.Group(); g.position.set(x, HQ.h, z); G.add(g);
      g.add(mesh(rodGeo(v3(0, 0, 0), v3(0, -0.38, 0), 0.006, 5), lmat("plain", { color: "#2a2a2a" }), 0, 0, 0, false));
      const shade = new THREE.CylinderGeometry(0.05, 0.2, 0.15, 24, 1, true); shade.translate(0, -0.45, 0);
      g.add(mesh(merge([shade, new THREE.CylinderGeometry(0.045, 0.05, 0.06, 16).translate(0, -0.38, 0)].map((q) => { q.deleteAttribute("uv"); return q; })), lmat("plain", { color: "#3e7a62", spec: 0.6, shin: 60, side: THREE.DoubleSide, glow: 0.1 })));
      const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 2.1, 1.7) });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), bm); bulb.position.set(0, -0.53, 0); bulb.layers.set(NOINK); g.add(bulb);
      this.pend.push({ g, ph: h1(x * 3 + 1) * TAU, bulb: bm });
    }
    // ================= the operators' CONSOLE =================
    {
      const Cn = CONSOLE, x0 = Cn.c[0] - Cn.w / 2, z0 = Cn.c[2] - Cn.d / 2, top = Cn.c[1];
      const wood = lmat("wood", { color: "#8a5230", spec: 0.25, shin: 40, glow: 0.1 }), dark = lmat("wood", { color: "#5a3420", spec: 0.2, glow: 0.08 });
      const brass = lmat("metal", { color: "#e0b060", spec: 0.9, shin: 90 });
      G.add(mesh(rbox(Cn.w, top - 0.04, Cn.d, 0.03), wood, Cn.c[0], (top - 0.04) / 2, Cn.c[2]));
      G.add(mesh(rbox(Cn.w + 0.06, 0.045, Cn.d + 0.08, 0.015), dark, Cn.c[0], top - 0.022, Cn.c[2]));
      // recessed front panels + a brass plaque "SWITCHBOARD"
      const pn: THREE.BufferGeometry[] = [];
      for (let i = 0; i < 6; i++) pn.push(at(rbox(0.44, 0.48, 0.02, 0.01), x0 + 0.29 + i * 0.524, 0.34, z0 + Cn.d + 0.005));
      G.add(mesh(merge(pn.map((g) => { g.deleteAttribute("uv"); return g; })), dark));
      // the JACK panel: a sloped strip on the back half of the top, holes + patch cords drooping in arcs
      const jp = mesh(rbox(Cn.w - 0.2, 0.2, 0.03, 0.01), lmat("plain", { color: "#2a2420", spec: 0.3, glow: 0.05 }), Cn.c[0], top + 0.09, z0 + 0.06); jp.rotation.x = -0.5; G.add(jp);
      const jk: THREE.BufferGeometry[] = [];
      for (let i = 0; i < 26; i++) for (let j = 0; j < 2; j++) jk.push(at(new THREE.TorusGeometry(0.012, 0.004, 5, 10), x0 + 0.2 + i * 0.112, top + 0.05 + j * 0.08, z0 + 0.088 - j * 0.04, -0.5, 0, 0));
      G.add(mesh(merge(jk.map((g) => { g.deleteAttribute("uv"); return g; })), brass));
      const cordCols = ["#d83a3a", "#2a6ad8", "#e8c040", "#2a9a5a", "#e87ac0"];
      for (let i = 0; i < 9; i++) {
        const xa = x0 + 0.3 + h1(i + 1) * (Cn.w - 0.6), xb = xa + (h1(i + 3) - 0.5) * 0.9, ya = top + 0.06 + (i % 2) * 0.08, za = z0 + 0.09 - (i % 2) * 0.04;
        const pts = [v3(xa, ya, za + 0.02), v3(xa + (xb - xa) * 0.3, top + 0.02, z0 + Cn.d + 0.03), v3((xa + xb) / 2, top - 0.22 - 0.1 * h1(i + 5), z0 + Cn.d + 0.07), v3(xb - (xb - xa) * 0.3, top + 0.02, z0 + Cn.d + 0.03), v3(xb, top + 0.06 + ((i + 1) % 2) * 0.08, z0 + 0.09 - ((i + 1) % 2) * 0.04 + 0.02)];
        G.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.008, 6), lmat("plain", { color: cordCols[i % 5], spec: 0.5, glow: 0.12 })));
      }
      // rotary phones (handsets rattle in the chaos)
      for (const [x, col] of [[-0.95, "#1c1c22"], [0.62, "#d83a3a"], [1.3, "#2a6ad8"]] as [number, string][]) {
        const pm = lmat("plain", { color: col, spec: 0.7, shin: 80, glow: 0.08 });
        const body = new THREE.Group(); body.position.set(x, top, z0 + 0.2); G.add(body);
        body.add(mesh(merge([rbox(0.2, 0.08, 0.17, 0.035).translate(0, 0.04, 0)].map((g) => { g.deleteAttribute("uv"); return g; })), pm));
        body.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.012, 24).rotateX(-1.1), lmat("plain", { color: "#f0ece0", spec: 0.5 }), 0, 0.075, 0.04));
        const hs = new THREE.Group(); hs.position.set(0, 0.1, -0.01); body.add(hs);
        hs.add(mesh(merge([rodGeo(v3(-0.08, 0, 0), v3(0.08, 0, 0), 0.016, 8), new THREE.SphereGeometry(0.032, 12, 8).scale(1, 0.7, 1.2).translate(-0.095, -0.01, 0), new THREE.SphereGeometry(0.032, 12, 8).scale(1, 0.7, 1.2).translate(0.095, -0.01, 0)].map((g) => { if (g.getAttribute("uv")) g.deleteAttribute("uv"); return g; })), pm));
        this.handsets.push({ o: hs, base: hs.position.clone(), ph: h1(x * 5) * TAU });
      }
      // mugs (they hop on the lurch), a desk bell, a message spike with slips, headsets on hooks at the front edge
      for (const [x, col] of [[-0.35, "#f4ead2"], [1.0, "#5ab0e0"], [-1.35, "#f0c040"]] as [number, string][]) {
        const mg = new THREE.Group(); mg.position.set(x, top, z0 + 0.25); G.add(mg);
        mg.add(mesh(merge([new THREE.CylinderGeometry(0.035, 0.032, 0.085, 16, 1, false).translate(0, 0.0425, 0), new THREE.TorusGeometry(0.022, 0.007, 6, 12).translate(0.04, 0.045, 0)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: col, spec: 0.6, shin: 70, glow: 0.1 })));
        mg.add(mesh(new THREE.CircleGeometry(0.03, 16).rotateX(-Math.PI / 2), lmat("plain", { color: "#4a2a14" }), 0, 0.075, 0, false));
        this.mugs.push({ o: mg, y: top, ph: h1(x + 9) });
      }
      G.add(mesh(merge([new THREE.SphereGeometry(0.045, 16, 8, 0, TAU, 0, Math.PI / 2), new THREE.CylinderGeometry(0.05, 0.05, 0.01, 16).translate(0, 0.0, 0), new THREE.SphereGeometry(0.008, 8, 6).translate(0, 0.05, 0)].map((g) => { g.deleteAttribute("uv"); return g; })), brass, 0.15, top + 0.005, z0 + 0.24));
      const spike: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(0.03, 0.03, 0.015, 14).translate(0, 0.0075, 0), rodGeo(v3(0, 0, 0), v3(0, 0.15, 0), 0.003, 5)];
      G.add(mesh(merge(spike.map((g) => { if (g.getAttribute("uv")) g.deleteAttribute("uv"); return g; })), lmat("metal", { color: "#a0a8b0" }), -0.7, top, z0 + 0.26));
      const slips: THREE.BufferGeometry[] = []; for (let i = 0; i < 6; i++) slips.push(at(new THREE.BoxGeometry(0.07, 0.002, 0.05), 0, 0.03 + i * 0.012, 0, 0, i * 0.7, 0));
      G.add(mesh(merge(slips.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#fff6c0", glow: 0.15 }), -0.7, top, z0 + 0.26));
      // headsets hanging on brass hooks on the front edge
      for (const x of [-1.1, -0.2, 0.8]) {
        G.add(mesh(rodGeo(v3(x, top - 0.03, z0 + Cn.d + 0.04), v3(x, top - 0.08, z0 + Cn.d + 0.06), 0.005, 5), brass));
        const hb = new THREE.TorusGeometry(0.06, 0.008, 6, 20, Math.PI); hb.translate(x, top - 0.15, z0 + Cn.d + 0.065);
        const cups = [new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14).rotateX(Math.PI / 2).translate(x - 0.06, top - 0.15, z0 + Cn.d + 0.065), new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14).rotateX(Math.PI / 2).translate(x + 0.06, top - 0.15, z0 + Cn.d + 0.065)];
        G.add(mesh(merge([hb, ...cups].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#2a2a30", spec: 0.5, glow: 0.06 })));
      }
      // the "PLEASE HOLD" desk sign
      const ph = card(0.2, 0.1, hqLabelTex(0), { glow: 0.2 }); ph.position.set(0.3, top + 0.07, z0 + Cn.d - 0.02); ph.rotation.x = -0.25; G.add(ph);
      G.add(mesh(new THREE.BoxGeometry(0.2, 0.1, 0.015), lmat("wood", { color: "#6a3c1a" }), 0.3, top + 0.07, z0 + Cn.d - 0.03 - 0.008));
    }
    // ================= filing cabinets (right wall) + the coffee machine on top =================
    {
      const ms = lmat("plain", { color: "#7d8c86", spec: 0.45, shin: 50, glow: 0.08 });
      for (let k = 0; k < 2; k++) {
        const z = -0.32 + k * 0.5, x = R.x1 - 0.26;
        G.add(mesh(rbox(0.5, 1.12, 0.46, 0.02), ms, x, 0.56, z));
        const f = card(0.44, 1.06, cabTex(k), { spec: 0.3, glow: 0.12 }); f.position.set(x - 0.252, 0.56, z); f.rotation.y = -Math.PI / 2; G.add(f);
        const hd: THREE.BufferGeometry[] = []; for (let j = 0; j < 4; j++) hd.push(at(rbox(0.03, 0.025, 0.12, 0.008), x - 0.27, 0.86 - j * 0.265, z));
        G.add(mesh(merge(hd.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("metal", { color: "#d0d0c8", spec: 0.9 })));
      }
      // one drawer left a little open, papers sticking out (gag: "WHERE I PUT MY KEYS")
      const cm = new THREE.Group(); cm.position.set(R.x1 - 0.26, 1.12, -0.32); G.add(cm);
      cm.add(mesh(rbox(0.3, 0.38, 0.26, 0.03), lmat("plain", { color: "#c83a2a", spec: 0.6, shin: 70, glow: 0.1 }), 0, 0.19, 0));
      cm.add(mesh(rbox(0.32, 0.05, 0.28, 0.015), lmat("plain", { color: "#2a2a2a", spec: 0.5 }), 0, 0.025, 0));
      cm.add(mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.1, 18), lmat("plain", { color: "#e8e8f0", spec: 0.8, shin: 90 }), -0.05, 0.1, 0.0));
      const lab = card(0.2, 0.1, hqLabelTex(2), { glow: 0.25 }); lab.position.set(-0.152, 0.27, 0); lab.rotation.y = -Math.PI / 2; cm.add(lab);
      // EMPLOYEE OF THE MONTH on the right wall above the cabinets
      const eom = card(0.42, 0.56, eomTex(), { glow: 0.2, spec: 0.3 }); eom.position.set(R.x1 - 0.012, 1.95, 0.45); eom.rotation.y = -Math.PI / 2; G.add(eom);
      G.add(mesh(new THREE.BoxGeometry(0.015, 0.58, 0.44), lmat("plain", { color: "#8a6420" }), R.x1 - 0.004, 1.95, 0.45));
      // the clock (stopped) on the right wall near the back
      const ck = card(0.32, 0.32, clockTex(), { glow: 0.25, alphaTest: 0.5 }); ck.position.set(R.x1 - 0.022, 2.42, -0.6); ck.rotation.y = -Math.PI / 2; G.add(ck);
      G.add(mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.03, 32).rotateZ(Math.PI / 2), lmat("plain", { color: "#2a2a2a" }), R.x1 - 0.008, 2.42, -0.6));
      this.clockHand.position.set(R.x1 - 0.03, 2.42, -0.6); G.add(this.clockHand);
      const hm = lmat("plain", { color: "#1c1420" });
      const hA = mesh(new THREE.BoxGeometry(0.006, 0.11, 0.014), hm, 0, 0.05, 0, false); this.clockHand.add(hA);
      const hB = mesh(new THREE.BoxGeometry(0.006, 0.014, 0.08), hm, 0, 0, 0.035, false); G.add(hB); hB.position.set(R.x1 - 0.032, 2.42, -0.6 + 0.035);
    }
    // ================= the water cooler "SPINAL FLUID (just water)" (front right) =================
    {
      const wc = new THREE.Group(); wc.position.set(1.66, 0, 0.8); G.add(wc);
      wc.add(mesh(rbox(0.3, 0.85, 0.3, 0.03), lmat("plain", { color: "#eef0f2", spec: 0.4, glow: 0.12 }), 0, 0.425, 0));
      const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.4, 24), new THREE.MeshPhongMaterial({ color: "#9ad8ff", specular: "#ffffff", shininess: 90, transparent: true, opacity: 0.75, emissive: new THREE.Color(0.08, 0.16, 0.22) }));
      jug.position.set(0, 1.08, 0); jug.castShadow = false; wc.add(jug);
      wc.add(mesh(new THREE.CylinderGeometry(0.06, 0.13, 0.06, 24), lmat("plain", { color: "#9ad8ff", spec: 0.8, glow: 0.2 }), 0, 0.88, 0));
      wc.add(mesh(rbox(0.06, 0.04, 0.05, 0.01), lmat("plain", { color: "#3a6ad8" }), -0.06, 0.6, 0.16));
      wc.add(mesh(rbox(0.06, 0.04, 0.05, 0.01), lmat("plain", { color: "#d83a3a" }), 0.06, 0.6, 0.16));
      const lb = card(0.2, 0.1, hqLabelTex(1), { glow: 0.25 }); lb.position.set(0, 0.35, 0.152); wc.add(lb);
      // a little stack of paper cups
      wc.add(mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.14, 12), lmat("plain", { color: "#ffffff", glow: 0.15 }), 0.2, 0.07, 0.05));
    }
    // ================= the cork SHIFT ROTA (left wall), a coat rack with a spare headset, a potted plant =================
    {
      const rb = card(0.6, 0.45, rotaTex(), { glow: 0.18 }); rb.position.set(R.x0 + 0.012, 1.7, 0.35); rb.rotation.y = Math.PI / 2; G.add(rb);
      const cr = new THREE.Group(); cr.position.set(1.12, 0, 1.18); G.add(cr);
      const wood = lmat("wood", { color: "#7a4a22", spec: 0.2, glow: 0.08 });
      const parts: THREE.BufferGeometry[] = [rodGeo(v3(0, 0, 0), v3(0, 1.55, 0), 0.02, 8)];
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; parts.push(rodGeo(v3(0, 0.12, 0), v3(0.22 * Math.cos(a), 0.005, 0.22 * Math.sin(a)), 0.015, 6)); parts.push(rodGeo(v3(0, 1.42, 0), v3(0.14 * Math.cos(a + 0.5), 1.52, 0.14 * Math.sin(a + 0.5)), 0.01, 6)); }
      cr.add(mesh(merge(parts), wood));
      // a cardigan + a spare headset hanging
      cr.add(mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.6, 16, 1, true), lmat("plain", { color: "#c8a03a", spec: 0.05, side: THREE.DoubleSide, glow: 0.08 }), 0.06, 1.15, 0.1));
      const hb = new THREE.TorusGeometry(0.07, 0.009, 6, 20, Math.PI); hb.rotateZ(Math.PI); hb.translate(-0.12, 1.48, -0.03);
      cr.add(mesh(merge([hb, new THREE.CylinderGeometry(0.03, 0.03, 0.022, 14).rotateZ(Math.PI / 2).translate(-0.19, 1.47, -0.03), new THREE.CylinderGeometry(0.03, 0.03, 0.022, 14).rotateZ(Math.PI / 2).translate(-0.05, 1.47, -0.03)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#2a2a30", spec: 0.5 })));
      const pl = new THREE.Group(); pl.position.set(-1.05, 0, 1.22); G.add(pl);
      pl.add(mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.26, 18), lmat("plain", { color: "#d8784a", spec: 0.3, glow: 0.1 }), 0, 0.13, 0));
      const lv: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU, L = 0.35 + 0.2 * h1(k + 40); lv.push(at(new THREE.SphereGeometry(1, 10, 6).scale(0.05, L / 2, 0.012), 0.08 * Math.cos(a), 0.26 + L * 0.45, 0.08 * Math.sin(a), Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5)); }
      pl.add(mesh(merge(lv.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#3aa05a", spec: 0.3, glow: 0.1 })));
    }
    // ================= brass cable clips along the left wall + a "FOOT LINE" tag =================
    {
      const brass = lmat("metal", { color: "#e0b060", spec: 0.9, shin: 90 });
      const clips: THREE.BufferGeometry[] = [];
      for (const [x, y, z, ry] of [[-1.83, 0.16, 0.6, 0], [-1.83, 0.16, -0.1, 0], [-1.45, 0.6, -1.37, Math.PI / 2], [-0.85, 0.63, -1.38, Math.PI / 2]] as [number, number, number, number][]) {
        clips.push(at(new THREE.TorusGeometry(0.15, 0.018, 6, 16, Math.PI), x, y, z, 0, ry + Math.PI / 2, 0));
      }
      G.add(mesh(merge(clips.map((g) => { g.deleteAttribute("uv"); return g; })), brass));
    }
    // ================= the marquee "BRAIN HQ" sign (bulbs light up on "brain") =================
    {
      const sc = v3(HQ_SIGN_AT[0] - BRAIN_AT[0], HQ_SIGN_AT[1] - BRAIN_AT[1], HQ_SIGN_AT[2] - BRAIN_AT[2]);
      const sw = 1.9, sh = 0.46;
      G.add(mesh(rbox(sw + 0.08, sh + 0.08, 0.04, 0.05), lmat("plain", { color: "#2a0c2a" }), sc.x, sc.y, sc.z - 0.02 - 0.004));
      const face = card(sw, sh, hqSignTex(), { spec: 0.4, glow: 0.35, alphaTest: 0.5 }); face.position.copy(sc); G.add(face);
      const ms: THREE.Matrix4[] = [];
      const nx = 14, ny = 3;
      for (let i = 0; i <= nx; i++) for (const y of [-1, 1]) ms.push(new THREE.Matrix4().makeTranslation(sc.x - sw / 2 + (i / nx) * sw, sc.y + y * (sh / 2 + 0.005), sc.z + 0.02));
      for (let j = 1; j < ny; j++) for (const x of [-1, 1]) ms.push(new THREE.Matrix4().makeTranslation(sc.x + x * (sw / 2 + 0.005), sc.y - sh / 2 + (j / ny) * sh, sc.z + 0.02));
      this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.026, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" }), ms.length);
      ms.forEach((m, i) => { this.bulbs.setMatrixAt(i, m); this.bulbs.setColorAt(i, C("#806040")); this.bulbCol.push(new THREE.Color()); });
      this.bulbs.layers.set(NOINK); G.add(this.bulbs);
      // two brackets holding the sign
      G.add(mesh(merge([new THREE.BoxGeometry(0.04, 0.04, 0.06).translate(sc.x - 0.7, sc.y + sh / 2 + 0.05, sc.z - 0.03), new THREE.BoxGeometry(0.04, 0.04, 0.06).translate(sc.x + 0.7, sc.y + sh / 2 + 0.05, sc.z - 0.03)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("metal", { color: "#3a3440" })));
    }
    // ================= the antenna (blinking red light) + round porthole windows =================
    {
      const ax = 1.1, az = -0.9, ay = EC.y + ER.y * Math.sqrt(Math.max(0, 1 - (ax / ER.x) ** 2 - ((az - EC.z) / ER.z) ** 2)) - 0.1;
      const metal = lmat("metal", { color: "#b8c0c8", spec: 0.9, shin: 80 });
      const parts: THREE.BufferGeometry[] = [rodGeo(v3(ax, ay - 0.2, az), v3(ax, ay + 1.3, az), 0.025, 8, 0.015)];
      for (let k = 0; k < 3; k++) { const y = ay + 0.55 + k * 0.22, w = 0.32 - k * 0.08; parts.push(rodGeo(v3(ax - w, y, az), v3(ax + w, y, az), 0.008, 5)); }
      G.add(mesh(merge(parts), metal));
      this.antLight = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.3, 0.25) });
      const al = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), this.antLight); al.position.set(ax, ay + 1.36, az); al.layers.set(NOINK); G.add(al);
      // portholes on the shell (outside the cut), each: a brass ring + a warm lit glass disc, oriented to the surface
      const win: [number, number][] = [[0.95, 0.28], [0.75, 0.15], [-0.95, 0.28], [-0.75, 0.15], [0.55, 0.55], [-0.55, 0.55], [0.98, -0.1], [-0.98, -0.1]];
      const glassM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.45, 0.8) });
      const brass = lmat("metal", { color: "#e0b060", spec: 0.9, shin: 90 });
      for (const [a, e] of win) {
        // direction on the unit sphere: azimuth a (rad from +z toward +x), elevation e
        const ux = Math.sin(a * 1.6) * Math.cos(e), uz = Math.cos(a * 1.6) * Math.cos(e) * 0.95, uy = Math.sin(e);
        if (EC.z + uz * ER.z > HQ.z1 - 0.35) continue;
        const d = dispAt(ux, uy, uz);
        const nx = ux / ER.x, ny = uy / ER.y, nz = uz / ER.z, nl = Math.hypot(nx, ny, nz);
        const p = v3(EC.x + ux * ER.x, EC.y + uy * ER.y, EC.z + uz * ER.z).add(v3(nx / nl, ny / nl, nz / nl).multiplyScalar(Math.max(d, 0.07) + 0.02));
        const nrm = v3(nx / nl, ny / nl, nz / nl);
        const q = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), nrm);
        const ring = mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 28), brass); ring.position.copy(p); ring.quaternion.copy(q); G.add(ring);
        const gl = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), glassM); gl.position.copy(p).addScaledVector(nrm, -0.01); gl.quaternion.copy(q); G.add(gl);
        const sash = mesh(merge([new THREE.BoxGeometry(0.4, 0.018, 0.012), new THREE.BoxGeometry(0.018, 0.4, 0.012)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#5a3a2a" }), 0, 0, 0, false);
        sash.position.copy(p); sash.quaternion.copy(q); G.add(sash);
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "line";
    if (!this.root.visible) return;
    const b = brainAt(id, t), L = lineAt(id, t);
    const hold = Math.floor(f / 3);                                   // 3-frame holds for the chaos flicker
    const rnd = (k: number) => h1(hold * 13.7 + k * 7.1);
    // pendants: a lazy drift, a swing on the lurch ("stand up"), wild in the chaos
    const lurchKick = id === 2 && t > W.stand ? wig(t - W.stand, 5.5, 0.9) : 0;
    for (const p of this.pend) {
      const a = 0.025 * Math.sin(t * 1.1 + p.ph) + 0.22 * lurchKick + 0.3 * b.chaos * Math.sin(t * 6.3 + p.ph * 3);
      p.g.rotation.set(0.6 * a, 0, a);
      const fl = b.chaos > 0 ? 1 - b.chaos * 0.75 * (rnd(p.ph) < 0.35 ? 1 : 0) : 1;
      p.bulb.color.setRGB(2.0 * fl, 2.1 * fl, 1.7 * fl);
    }
    // fake room lights (the three pendants + a front fill); flicker in the chaos
    const P = LU.uPLp.value, Cc = LU.uPLc.value, Rr = LU.uPLr.value;
    this.pend.forEach((p, i) => {
      p.g.updateMatrixWorld(); P[i].set(0, -0.55, 0).applyMatrix4(p.g.matrixWorld);
      const k = p.bulb.color.r / 2.0;
      Cc[i].set(0.55, 0.62, 0.5).multiplyScalar(k * (1 + 0.3 * b.chaos)); Rr[i] = 1.6;
    });
    P[3].set(BRAIN_AT[0], BRAIN_AT[1] + 1.6, BRAIN_AT[2] + 2.6); Cc[3].set(0.22, 0.2, 0.17); Rr[3] = 3.2;
    // mugs hop on the lurch; handsets rattle in the chaos
    for (const m of this.mugs) { const hop = id === 2 && t > W.stand + 0.05 * m.ph ? Math.max(0, wig(t - W.stand - 0.05 * m.ph, 9, 0.35)) : 0; m.o.position.y = m.y + 0.05 * hop; m.o.rotation.z = 0.2 * hop * (m.ph - 0.5); }
    for (const h of this.handsets) {
      const c = b.chaos;
      h.o.position.set(h.base.x, h.base.y + c * 0.035 * Math.abs(Math.sin(t * 30 + h.ph)), h.base.z);
      h.o.rotation.set(c * 0.25 * Math.sin(t * 27 + h.ph), 0, c * 0.3 * Math.sin(t * 33 + h.ph * 2));
    }
    // the sign bulbs: dark until "brain", then a warm chase; random flicker in the chaos
    const on = id === 2 ? sm((t - (W.brain - 0.08)) / 0.12) : 0;
    const n = this.bulbs.count;
    for (let i = 0; i < n; i++) {
      const chase = 0.75 + 0.25 * Math.sin(t * 7 - i * 0.9);
      let k = on * chase;
      if (b.chaos > 0) k = lerpN(k, rnd(i) < 0.5 ? 0.15 : 1.2, b.chaos);
      this.tc.setRGB(0.5 + 2.4 * k, 0.32 + 1.8 * k, 0.2 + 0.8 * k);
      this.bulbs.setColorAt(i, this.tc);
    }
    if (this.bulbs.instanceColor) this.bulbs.instanceColor.needsUpdate = true;
    // the antenna light: a slow blink, fast + erratic in the chaos
    const blink = b.chaos > 0.3 ? (rnd(99) < 0.5 ? 1 : 0.1) : 0.2 + 0.8 * sm(Math.sin(t * 3.2) * 3);
    this.antLight.color.setRGB(3 * blink + 0.3, 0.3 * blink + 0.05, 0.25 * blink + 0.04);
    // the clock: stuck, its second hand twitching (tick back + forth)
    this.clockHand.rotation.x = 0.4 + 0.08 * (Math.floor(t) % 2) + 2 * b.chaos * Math.sin(t * 5);
    void L; void cl01; void FPS;
  }
}
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;
