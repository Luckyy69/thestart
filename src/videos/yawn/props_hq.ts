// OWNER: agent b (interior). BRAIN HQ props (HEAD place, the top floor; shot 2), all pure functions of (id, t):
//   the operator's DESK (dizzy's switchboard console reworked: toggles, a "COOLING" lamp bank red (blinking) -> blue, plates),
//   the big red YAWN LEVER (a chrome arm + red ball on a hazard-striped "EMERGENCY YAWN" base plate; leverAng toward the
//   camera), the little desk FAN (wheezing + a limp red ribbon while hot; whirring + a streaming ribbon once cool), the round
//   BRAIN TEMP gauge (brass bezel, COOL|OK|HOT dial, a crisp centre disc that cross-fades from the sweaty HOT brain to the
//   happy COOL brain, a red needle, glass + frost creeping in after the flood), the EYES screen (redraws on change), the HQ
//   RADIATOR (cast-iron columns fed by the blood pipe at its bottom-right inlet: floods bright red column by column from the
//   right on coolAt.flood, then frosts), the TEMP CHART monitor (redraws on change), the pneumatic MEMO tube end (brass, a
//   little flap door that pops on coolAt.memo).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { V3, coolAt, DESK_TOP, EYES_W, EYES_H, THERMO_D, RAD_W, RAD_H, CHART_W, CHART_H, FPS, clamp01 } from "./story";
import { Dyn } from "./props_tex";
import { Batch, pmat, tmat, cylY, cylZ, cylX, sph, rod3, boxG } from "./body_mat";
import { rbox, TAU, sm, hash, wig } from "./body_kit";
import { cmat, setCol, RADH } from "./body_pipe";
import { drawEyes, drawChart, plateTex, leverPlateTex, thermoFaceTex, thermoCoreTex, thermoNeedleTex, frostRingTex, THERMO_CORE } from "./props_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the lever arm length (pivot -> ball centre) */
export const LEVER_LEN = 0.52;
/** a rounded-rect slab (front face at z = 0, back at z = -d) with an optional rounded-rect hole */
const frameGeo = (w: number, h: number, d: number, r: number, hole?: [number, number, number]) => {
  const path = (P: THREE.Shape | THREE.Path, w2: number, h2: number, r2: number) => {
    const x0 = -w2 / 2, y0 = -h2 / 2;
    P.moveTo(x0 + r2, y0); P.lineTo(x0 + w2 - r2, y0); P.quadraticCurveTo(x0 + w2, y0, x0 + w2, y0 + r2); P.lineTo(x0 + w2, y0 + h2 - r2);
    P.quadraticCurveTo(x0 + w2, y0 + h2, x0 + w2 - r2, y0 + h2); P.lineTo(x0 + r2, y0 + h2); P.quadraticCurveTo(x0, y0 + h2, x0, y0 + h2 - r2);
    P.lineTo(x0, y0 + r2); P.quadraticCurveTo(x0, y0, x0 + r2, y0);
  };
  const s = new THREE.Shape(); path(s, w, h, r);
  if (hole) { const p = new THREE.Path(); path(p, hole[0], hole[1], hole[2]); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
  g.translate(0, 0, -d);
  return g;
};
const tintAll = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
const setLamp = (m: THREE.MeshPhongMaterial, c: THREE.Color, k: number) => { m.color.set("#2c2c34").lerp(c, k); m.emissive.copy(c).multiplyScalar(1.4 * k); };
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.45) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow)); m.frustumCulled = false; return m; };

export type HqAt = { DESK: V3; LEVER: V3; FAN: V3; EYES: V3; THERMO: V3; RAD: V3; CHART: V3; MEMO: V3 };
export class HqProps {
  root = new THREE.Group();
  private lamps: THREE.MeshPhongMaterial[] = [];
  private lever = new THREE.Group(); private fan = new THREE.Group(); private fanHead = new THREE.Group(); private blades = new THREE.Group();
  private ribbon: THREE.Mesh; private ribBase: THREE.Vector3[] = [];
  private eyes = new Dyn(1536, 864); private chart = new Dyn(1024, 724);
  private needle = new THREE.Group(); private coreCool: THREE.Mesh; private frost: THREE.Mesh;
  private cols: THREE.MeshPhongMaterial[] = []; private headers: THREE.MeshPhongMaterial; private radFrost: THREE.InstancedMesh; private radCry: { p: THREE.Vector3; d: number; s: number; r: number }[] = [];
  private door = new THREE.Group();
  private chartVals: number[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private sv = new THREE.Vector3(); private tc = new THREE.Color();
  constructor(A: HqAt) {
    const R = this.root, B = new Batch(0.3), D = A.DESK, TOP = D[1] + DESK_TOP, dx = D[0], dz = D[2];
    // ================= the DESK: the cooling console =================
    B.add(rbox(2.14, 0.07, 0.56, 0.025).translate(dx, TOP - 0.035, dz - 0.2), "#c98542", "gloss");
    B.add(rbox(2.14, 0.022, 0.03, 0.01).translate(dx, TOP - 0.01, dz + 0.075), "#e8b84a", "brass");
    B.add(rbox(2.0, 0.66, 0.1, 0.05).translate(dx, D[1] + 0.4, dz - 0.04), "#2f7f86", "gloss");
    B.add(rbox(2.04, 0.07, 0.12, 0.03).translate(dx, D[1] + 0.04, dz - 0.04), "#a86a34", "paint");
    for (const sx of [-1, 1]) B.add(rbox(0.05, 0.74, 0.5, 0.02).translate(dx + sx * 1.0, D[1] + 0.4, dz - 0.27), "#c98542", "gloss");
    const Fz = dz + 0.012;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) {
      const x = dx - 0.84 + i * 0.129, y = D[1] + 0.36 - r * 0.15, tilt = hash(i + r * 14, 3.3) > 0.5 ? 0.55 : -0.2;
      if (Math.abs(x - dx) < 0.3 && r === 0) continue;
      B.add(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 12).rotateX(Math.PI / 2).translate(x, y, Fz), "#e8c56a", "brass");
      const stem = new THREE.CylinderGeometry(0.011, 0.014, 0.075, 8); stem.translate(0, 0.0375, 0); stem.rotateX(Math.PI / 2 + tilt); stem.translate(x, y, Fz + 0.01); B.add(stem, "#dfe4ee", "chrome");
      B.add(new THREE.SphereGeometry(0.02, 10, 8).translate(x, y, Fz + 0.07 * Math.cos(tilt) + 0.01), ["#ff5a4a", "#ffd23a", "#58d27a", "#5a9aff"][(i + r) % 4], "gloss");
    }
    // vent grille (it is a COOLING desk): horizontal slots under the toggles
    for (let i = 0; i < 5; i++) B.add(rbox(1.5, 0.018, 0.012, 0.006).translate(dx, D[1] + 0.13 + i * 0.03, Fz + 0.002), "#1f5a60", "matte");
    const plate = (key: string, text: string, bg: string, fg: string, x: number, w: number) => { const m = plane(w, w * 0.25, plateTex(key, text, bg, fg), 0.5); m.position.set(x, D[1] + 0.66, Fz + 0.007); R.add(m); };
    plate("fans", "FANS", "#3a7ae8", "#ffffff", dx - 0.62, 0.36); plate("yawns", "YAWNS", "#e8453c", "#ffffff", dx + 0.62, 0.36); plate("cool", "COOLING DESK", "#e8c56a", "#3a2412", dx, 0.5);
    // the COOLING lamp bank
    for (let i = 0; i < 8; i++) {
      const x = dx - 0.84 + i * 0.24, y = D[1] + 0.52;
      B.add(new THREE.TorusGeometry(0.045, 0.012, 8, 18).translate(x, y, Fz + 0.006), "#e8c56a", "brass");
      const m = new THREE.MeshPhongMaterial({ color: "#2c2c34", specular: new THREE.Color(1, 1, 1), shininess: 100, emissive: new THREE.Color(0, 0, 0) });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 10, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), m); l.position.set(x, y, Fz + 0.004); R.add(l); this.lamps.push(m);
    }
    // desk top: a blotter + memo paper, a little "THINK COOL" tent card
    B.add(rbox(0.6, 0.012, 0.28, 0.005).translate(dx - 0.05, TOP + 0.006, dz - 0.32), "#2e6a4a", "matte");
    B.add(rbox(0.2, 0.008, 0.27, 0.004).rotateY(0.12).translate(dx - 0.12, TOP + 0.016, dz - 0.32), "#fffaf0", "paint");
    B.build(R);
    // ================= the YAWN LEVER (pivot == LEVER_AT) =================
    const L = A.LEVER, Bv = new Batch(0.32);
    Bv.add(rbox(0.4, 0.035, 0.3, 0.012).translate(0, 0.0175, -0.08), "#3a3440", "paint");
    for (const sx of [-1, 1]) Bv.add(rbox(0.03, 0.12, 0.1, 0.01).translate(sx * 0.05, 0.06, 0), "#cfd4de", "chrome");
    Bv.add(cylX(0.022, 0.14, 0, 0.06, 0, 12), "#9aa0ac", "chrome");
    const lb = new THREE.Group(); Bv.build(lb); lb.position.set(...L); R.add(lb);
    const lp = plane(0.36, 0.26, leverPlateTex(), 0.5); lp.rotation.x = -Math.PI / 2; lp.position.set(L[0], L[1] + 0.036, L[2] - 0.08); R.add(lp);
    const Ba = new Batch(0.34);
    Ba.add(cylY(0.019, LEVER_LEN - 0.02, 0, (LEVER_LEN - 0.02) / 2 + 0.04, 0, 14), "#e4e8f0", "chrome");
    Ba.add(cylY(0.03, 0.1, 0, LEVER_LEN - 0.12, 0, 16), "#2a2630", "rubber");
    Ba.add(sph(0.068, 0, LEVER_LEN, 0, 1, 1, 1, 24), "#ff2a2a", "gloss");
    Ba.add(sph(0.034, 0, 0.06, 0, 1, 1, 1, 12), "#cfd4de", "chrome");
    Ba.build(this.lever); this.lever.position.set(L[0], L[1], L[2]); R.add(this.lever);
    // ================= the desk FAN (base on the desk at FAN_AT, nudged back onto the top) =================
    const F = A.FAN, Bf = new Batch(0.32);
    Bf.add(cylY(0.11, 0.035, 0, 0.0175, -0.1, 28, 0.12), "#4ab8c8", "gloss"); Bf.add(cylY(0.02, 0.2, 0, 0.13, -0.08, 10), "#dfe4ee", "chrome");
    Bf.add(rod3([0, 0.22, -0.08], [0, 0.27, -0.02], 0.02, 10), "#dfe4ee", "chrome");
    Bf.build(this.fan);
    const Bh = new Batch(0.32), rC = 0.15;
    Bh.add(sph(0.065, 0, 0, -0.075, 1, 1, 1.3, 18), "#4ab8c8", "gloss");
    for (const z of [0.04, -0.02]) Bh.add(new THREE.TorusGeometry(rC, 0.007, 6, 40).translate(0, 0, z), "#dfe4ee", "chrome");
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; Bh.add(rod3([0, 0, 0.045], [Math.cos(a) * rC, Math.sin(a) * rC, 0.04], 0.004, 4), "#dfe4ee", "chrome"); Bh.add(rod3([Math.cos(a) * rC, Math.sin(a) * rC, 0.04], [Math.cos(a) * rC, Math.sin(a) * rC, -0.02], 0.004, 4), "#dfe4ee", "chrome"); }
    Bh.add(cylZ(0.028, 0.02, 0, 0, 0.05, 16), "#ff5a4a", "gloss");
    Bh.build(this.fanHead);
    const Bb = new Batch(0.34);
    for (let k = 0; k < 3; k++) { const g = new THREE.SphereGeometry(0.06, 14, 8); g.scale(0.55, 1.05, 0.12); g.translate(0, 0.075, 0); g.rotateY(0.35); g.rotateZ((k / 3) * TAU); Bb.add(g, "#ffd23a", "gloss"); }
    Bb.add(cylZ(0.024, 0.04, 0, 0, 0, 14), "#e8c56a", "brass");
    Bb.build(this.blades); this.blades.position.z = 0.01; this.fanHead.add(this.blades);
    this.fanHead.position.set(0, 0.27, 0); this.fan.add(this.fanHead);
    // the ribbon (a strip whose verts are posed each frame), tied to the top of the cage front
    const rg = new THREE.PlaneGeometry(0.035, 0.26, 1, 12); this.ribbon = new THREE.Mesh(rg, new THREE.MeshPhongMaterial({ color: "#ff3a4a", emissive: new THREE.Color("#ff3a4a").multiplyScalar(0.35), side: THREE.DoubleSide, shininess: 30 }));
    this.ribbon.frustumCulled = false; this.fanHead.add(this.ribbon);
    for (let i = 0; i <= 12; i++) this.ribBase.push(new THREE.Vector3());
    this.fan.position.set(F[0], F[1], F[2]); this.fan.rotation.y = 0.45; R.add(this.fan);
    // ================= the EYES screen =================
    const E = A.EYES;
    const bez = new THREE.Mesh(tintAll(frameGeo(EYES_W + 0.26, EYES_H + 0.26, 0.09, 0.07, [EYES_W, EYES_H, 0.02]), "#3a4256"), pmat("gloss", THREE.FrontSide, 0.3)); bez.position.set(E[0], E[1], E[2] + 0.02); bez.castShadow = true; R.add(bez);
    const Bs = new Batch(0.3);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) Bs.add(new THREE.SphereGeometry(0.028, 10, 8).translate(E[0] + sx * (EYES_W / 2 + 0.09), E[1] + sy * (EYES_H / 2 + 0.09), E[2] + 0.03), "#dfe4ee", "chrome");
    Bs.add(new THREE.SphereGeometry(0.018, 8, 6).translate(E[0] + EYES_W / 2 + 0.05, E[1] - EYES_H / 2 - 0.1, E[2] + 0.025), "#58ff8a", "gloss");
    Bs.build(R);
    const backd = new THREE.Mesh(new THREE.PlaneGeometry(EYES_W + 0.02, EYES_H + 0.02), new THREE.MeshBasicMaterial({ color: "#04060c" })); backd.position.set(E[0], E[1], E[2] - 0.004); R.add(backd);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(EYES_W, EYES_H), new THREE.MeshBasicMaterial({ map: this.eyes.tex, toneMapped: false })); scr.position.set(...E); R.add(scr);
    const eyeTag = plane(0.4, 0.1, plateTex("eyescam", "EYES CAM", "#3a4256", "#9ff0ff"), 0.6); eyeTag.position.set(E[0] - 0.35, E[1] - EYES_H / 2 - 0.2, E[2] + 0.115); R.add(eyeTag);
    // ================= the BRAIN TEMP gauge (face centre == THERMO_AT, facing +z) =================
    const T = A.THERMO, rS = THERMO_D / 2, dial = new THREE.Group(); dial.position.set(...T); R.add(dial);
    const Bd = new Batch(0.3);
    Bd.add(new THREE.TorusGeometry(rS * 1.02, 0.034, 12, 64).translate(0, 0, 0.012), "#e8c56a", "brass");
    Bd.add(cylZ(rS * 1.1, 0.06, 0, 0, -0.036, 64), "#8a5a2a", "paint");
    for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU + 0.31; Bd.add(sph(0.014, Math.cos(a) * rS * 1.065, Math.sin(a) * rS * 1.065, 0.004, 1, 1, 1, 8), "#fff6e0", "chrome"); }
    Bd.build(dial);
    const face = new THREE.Mesh(new THREE.CircleGeometry(rS, 96), new THREE.MeshBasicMaterial({ map: thermoFaceTex(), toneMapped: false })); dial.add(face);
    const coreR = rS * THERMO_CORE;
    const coreHot = new THREE.Mesh(new THREE.CircleGeometry(coreR, 72), new THREE.MeshBasicMaterial({ map: thermoCoreTex(true), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    coreHot.position.z = 0.002; dial.add(coreHot);
    this.coreCool = new THREE.Mesh(new THREE.CircleGeometry(coreR, 72), new THREE.MeshBasicMaterial({ map: thermoCoreTex(false), toneMapped: false, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
    this.coreCool.position.z = 0.0035; this.coreCool.renderOrder = 2; this.coreCool.layers.set(NOINK); dial.add(this.coreCool);
    // (qa) the needle + hub: a flat unlit plane carrying props_draw's drawThermoNeedle (fx's forehead x-ray draws the SAME picture), 5 mm
    // over the face: no parallax / lighting difference against the x-ray across the portal 1 dissolve
    this.needle.position.z = 0.005; dial.add(this.needle);
    { const nm = new THREE.Mesh(new THREE.PlaneGeometry(rS * 2, rS * 2), new THREE.MeshBasicMaterial({ map: thermoNeedleTex(), transparent: true, alphaTest: 0.5, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 })); nm.renderOrder = 3; this.needle.add(nm); }
    const glass = new THREE.Mesh(new THREE.CircleGeometry(rS * 0.99, 64), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.06, depthWrite: false })); glass.position.z = 0.05; glass.layers.set(NOINK); dial.add(glass);
    this.frost = new THREE.Mesh(new THREE.CircleGeometry(rS * 0.99, 64), new THREE.MeshBasicMaterial({ color: "#eef9ff", alphaMap: frostRingTex(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); this.frost.position.z = 0.052; this.frost.layers.set(NOINK); this.frost.renderOrder = 3; dial.add(this.frost);
    // ================= the HQ RADIATOR (columns fed at the bottom-right inlet) =================
    const Ra = A.RAD, HX = Ra[0] - (RADH.x0 + RADH.x1) / 2, nCol = 7,   // (cam) RADH is LOCAL to HEAD: HX shifts it into the world (the columns were built ~4 km away, the radiator was missing)
    cx0 = RADH.x0 + 0.06, cx1 = RADH.x1 - 0.06, rz = RADH.z, colH = RADH.yt - RADH.yb;
    for (let i = 0; i < nCol; i++) {
      const x = cx0 + ((cx1 - cx0) * i) / (nCol - 1), m = cmat("#6e1f2a", 0.8, 90, 0.35); this.cols.push(m);
      const g = new THREE.CapsuleGeometry(0.058, colH - 0.04, 6, 18); g.translate(x + HX - Ra[0], (RADH.yb + RADH.yt) / 2 - Ra[1], rz - Ra[2]);
      const c = new THREE.Mesh(g, m); c.position.set(...Ra); c.castShadow = c.receiveShadow = true; R.add(c);
    }
    this.headers = cmat("#6e1f2a", 0.8, 90, 0.35);
    for (const y of [RADH.yb, RADH.yt]) { const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, (y === RADH.yb ? RADH.x1 + 0.1 : RADH.x1) - RADH.x0 - 0.02, 6, 18).rotateZ(Math.PI / 2), this.headers); h.position.set(HX + (RADH.x0 + (y === RADH.yb ? RADH.x1 + 0.1 : RADH.x1)) / 2, y, rz); R.add(h); }
    const Br = new Batch(0.3);
    for (const x of [RADH.x0 + 0.1, RADH.x1 - 0.1]) { Br.add(rbox(0.06, 0.05, 0.14, 0.015).translate(x + HX, RADH.yt + 0.06, rz - 0.06), "#3a3440", "paint"); Br.add(rbox(0.06, 0.05, 0.14, 0.015).translate(x + HX, RADH.yb - 0.07, rz - 0.06), "#3a3440", "paint"); }
    Br.add(cylX(0.05, 0.04, HX + RADH.x0 - 0.03, RADH.yt, rz, 16), "#e8c56a", "brass"); Br.add(cylX(0.05, 0.04, HX + RADH.x0 - 0.03, RADH.yb, rz, 16), "#e8c56a", "brass");
    Br.build(R);
    const rp = plane(0.42, 0.105, plateTex("radplate", "BRAIN RADIATOR", "#e8c56a", "#3a2412"), 0.5); rp.position.set(Ra[0] - 0.05, RADH.yt + 0.12, rz + 0.02); R.add(rp);
    for (let i = 0; i < 90; i++) {
      const col = Math.floor(hash(i, 2.1) * nCol), x = cx0 + ((cx1 - cx0) * col) / (nCol - 1), y = RADH.yb + 0.05 + hash(i, 3.7) * (colH - 0.1), a = (hash(i, 6.1) - 0.5) * 2.6;
      this.radCry.push({ p: new THREE.Vector3(HX + x + Math.sin(a) * 0.056, y, rz + Math.cos(a) * 0.056), d: hash(i, 8.4), s: 0.012 + 0.018 * hash(i, 9.9), r: hash(i, 1.3) * TAU });
    }
    this.radFrost = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color("#e6f8ff").multiplyScalar(1.1), transparent: true, opacity: 0.95, toneMapped: false }), this.radCry.length);
    this.radFrost.layers.set(NOINK); this.radFrost.frustumCulled = false; R.add(this.radFrost);
    // ================= the TEMP CHART monitor =================
    const Ch = A.CHART;
    const cb = new THREE.Mesh(tintAll(frameGeo(CHART_W + 0.1, CHART_H + 0.1, 0.08, 0.04, [CHART_W, CHART_H, 0.02]), "#586072"), pmat("gloss", THREE.FrontSide, 0.3)); cb.position.set(Ch[0], Ch[1], Ch[2] + 0.03); R.add(cb);
    const cbk = new THREE.Mesh(new THREE.PlaneGeometry(CHART_W + 0.01, CHART_H + 0.01), new THREE.MeshBasicMaterial({ color: "#04060c" })); cbk.position.set(Ch[0], Ch[1], Ch[2] - 0.004); R.add(cbk);
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(CHART_W, CHART_H), new THREE.MeshBasicMaterial({ map: this.chart.tex, toneMapped: false })); cs.position.set(...Ch); R.add(cs);
    for (let k = 0; k <= 60; k++) { const f = 300 + (k / 60) * 228; this.chartVals.push(Math.max(-1.1, Math.min(1.15, coolAt(2, f / FPS).temp * 0.92 + 0.08 * Math.sin(k * 1.3) * (f < 498 ? 1 : 0.3) - (f < 340 ? (340 - f) / 60 : 0)))); }
    // ================= the MEMO tube end (mouth == MEMO_AT, facing +z; the tube rises behind it to the ceiling) =================
    const Mo = A.MEMO, Bm = new Batch(0.32), yTop = A.DESK[1] + 3.0 + 0.05;
    Bm.add(cylZ(0.13, 0.08, Mo[0], Mo[1], Mo[2] - 0.04, 28, 0.1), "#e8b84a", "brass");
    Bm.add(new THREE.TorusGeometry(0.13, 0.018, 10, 32).translate(Mo[0], Mo[1], Mo[2]), "#f6d27a", "brass");
    {
      const x = Mo[0], y = Mo[1], z = Mo[2], cp = new THREE.CurvePath<THREE.Vector3>();
      cp.add(new THREE.LineCurve3(new THREE.Vector3(x, y, z - 0.06), new THREE.Vector3(x, y, z - 0.26)));
      cp.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, y, z - 0.26), new THREE.Vector3(x, y, z - 0.42), new THREE.Vector3(x, y + 0.16, z - 0.42)));
      cp.add(new THREE.LineCurve3(new THREE.Vector3(x, y + 0.16, z - 0.42), new THREE.Vector3(x, yTop, z - 0.42)));
      Bm.add(new THREE.TubeGeometry(cp, 48, 0.085, 20), "#d9a63a", "brass");
    }
    for (const y of [Mo[1] + 0.5, Mo[1] + 1.1]) Bm.add(cylY(0.1, 0.05, Mo[0], y, Mo[2] - 0.42, 24), "#f6d27a", "brass");
    Bm.build(R);
    const mp = plane(0.3, 0.075, plateTex("memo", "MEMOS", "#2f7f86", "#ffffff"), 0.5); mp.position.set(Mo[0], Mo[1] + 0.2, Mo[2] - 0.02); R.add(mp);
    const Bdoor = new Batch(0.34); Bdoor.add(cylZ(0.11, 0.016, 0, -0.115, 0.01, 28), "#f6d27a", "brass"); Bdoor.add(cylZ(0.03, 0.02, 0, -0.17, 0.02, 12), "#e8302a", "gloss"); Bdoor.build(this.door);
    this.door.position.set(Mo[0], Mo[1] + 0.115, Mo[2] + 0.01); R.add(this.door);
    R.traverse((o) => { o.frustumCulled = false; });
    void at; void clamp01; void boxG; void RAD_W; void RAD_H; void TOP;
  }

  update(id: number, t: number, f: number, leverAng: number, fanAng: number, thermoAng: number, eyes: "bus" | "squint" | "blur") {
    const C = coolAt(id, t), heat = C.heat, cool = 1 - heat;
    // ---- the COOLING lamp bank: red, a slow alternate blink while hot -> steady blue ----
    this.lamps.forEach((m, i) => {
      const blk = (Math.floor(f / 9) + i) % 2, hot = new THREE.Color("#ff3a2a"), blue = new THREE.Color("#3ab8ff");
      this.tc.copy(hot).lerp(blue, sm(cool * 1.2)); setLamp(m, this.tc, heat > 0.5 ? (blk ? 1 : 0.35) : 0.9);
    });
    // ---- the lever ----
    this.lever.rotation.x = leverAng;
    // ---- the fan: wheezing head shudder while hot, the ribbon limp -> streaming ----
    this.blades.rotation.z = -fanAng;
    this.fanHead.rotation.z = heat * 0.025 * Math.sin(t * 9.3) * (0.6 + 0.4 * Math.sin(t * 2.1));
    this.fanHead.rotation.x = heat * 0.02 * Math.sin(t * 6.1);
    const P = this.ribbon.geometry.getAttribute("position") as THREE.BufferAttribute, st = sm(cool * 1.15);
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, L = u * 0.26;
      // limp: hangs down from the cage top in front of the blades, a lazy sway; streaming: blown forward (+z), fluttering
      const ly = -L, lz = 0.055 + 0.01 * Math.sin(t * 1.7 + u * 2), lx = 0.012 * Math.sin(t * 1.3 + u * 3) * u;
      const sy = -0.03 * u + 0.03 * u * Math.sin(t * 19 - u * 9), sz = 0.055 + L, sx = 0.028 * u * Math.sin(t * 23 - u * 11);
      const x = lx + (sx - lx) * st, y = ly + (sy - ly) * st, z = lz + (sz - lz) * st;
      for (const s of [0, 1]) { const k = i * 2 + s; P.setXYZ(k, x + (s ? 0.0175 : -0.0175) * (1 - 0.3 * st), y + 0.15, z); }
    }
    P.needsUpdate = true; this.ribbon.geometry.computeVertexNormals();
    // ---- the EYES screen ----
    this.eyes.set(eyes, (g) => drawEyes(g, 1536, 864, eyes));
    // ---- the gauge: needle, the centre disc cross-fade, frost after the flood ----
    this.needle.rotation.z = -thermoAng;
    const cc = sm((C.flood - 0.35) / 0.5); (this.coreCool.material as THREE.MeshBasicMaterial).opacity = cc; this.coreCool.visible = cc > 0.002;
    const fr = sm((C.flood - 0.55) / 0.45); (this.frost.material as THREE.MeshBasicMaterial).opacity = 0.85 * fr; this.frost.visible = fr > 0.002;
    // ---- the radiator floods from the right (inlet) column by column, then frosts ----
    const dull = new THREE.Color("#6e1f2a"), fresh = new THREE.Color("#ff2a3c");
    this.cols.forEach((m, i) => { const xr = 1 - i / (this.cols.length - 1), k = sm((C.flood - xr * 0.6) / 0.4); setCol(m, this.tc.copy(dull).lerp(fresh, k)); });
    setCol(this.headers, this.tc.copy(dull).lerp(fresh, sm(C.flood / 0.5)));
    this.radCry.forEach((c, i) => {
      const k = sm((fr - c.d * 0.6) / 0.4), s = c.s * k; this.e.set(c.r, c.r * 1.3, 0); this.q.setFromEuler(this.e); this.sv.set(s, s * 1.6, s);
      this.m4.compose(c.p, this.q, k > 0.001 ? this.sv : this.sv.set(0, 0, 0)); this.radFrost.setMatrixAt(i, this.m4);
    });
    this.radFrost.instanceMatrix.needsUpdate = true;
    // ---- the chart: the line grows with the shot (redraw every 2 frames at most) ----
    const u = clamp01((f - 300) / 228), q = Math.round(u * 60), blink = Math.floor(f / 12) % 2;
    this.chart.set(`${q}|${blink}`, (g) => drawChart(g, 1024, 724, this.chartVals, q / 60, blink));
    // ---- the memo door pops open (a springy flap) ----
    const tm = t - 322 / FPS, pop = C.memo > 0 ? Math.min(1, C.memo * 1.2) * (1 + (tm > 0 ? 0.25 * wig(tm, 16, 0.25) : 0)) : 0;
    this.door.rotation.x = -1.7 * pop;
  }
}
