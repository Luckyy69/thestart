// OWNER: agent b (interior). THE GAG MACHINES of the eye (meshes + canvases; body.ts holds the contracts + the Body class):
//   Thermo    THE THERMOMETER: a cream wooden board with tick marks (NO numbers; a blue cold end + a red hot end), a glass tube, a red bulb,
//             the red line climbing (only grows), a wooden foot. Pops with a spring about its foot; shivers hot once the line is high.
//   Socket    THE SOCKET: a brass floor plate with bolts + a rubber boot the cable leaves from.
//   Cable     THE OPTIC CABLE: a glossy blue braided cable swept along CABLE_PATH (tiny fillets at the bends: the spark on the straight
//             polyline never leaves it); its shader lights a bright packet at the spark + a warm trail that fades behind it (~10 frames).
//   Screen    THE MONITOR's SCREEN: a bulged CRT glass (a Dyn canvas): dark + scanlines -> the blip dot (588) -> the grey paint rolled on in
//             three boustrophedon strokes (650-700, only grows; the lids' fuzz grey, roller streaks, a wet leading edge).
//   Siren     THE SIREN: a chrome base, a red glass dome, a turning reflector inside (on: a smooth sweeping glow, never a strobe).
//   Can       THE PAINT CAN: a big generic tin (silver, rolled rims, a darker lid, a grey paint drip, a wire handle with a wooden grip:
//             NO brand), the "EIGENGRAU" label slapped on its front (a wide cream sticker with tape ends) + the "= OWN GREY" tag under it.
//   Roller    THE PAINT ROLLER: a yellow long handle + a wire frame + a grey-soaked roller (its head = monitorAt().rollerP while rolling).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { V3, EG_PAL, CABLE_PATH, polyLen3 } from "./story";
import { Batch, pmat, glassMesh, cylY, cylX, cylZ, sph, rod3, boxG, sweep, glowSprite, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { Dyn } from "./props_tex";
import { caps, rrect, cardMat } from "./props_eg";

const INK = EG_PAL.ink;
type G = CanvasRenderingContext2D;
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

// ============================================================ THE THERMOMETER (origin = its foot on the floor; face +z)
export const THERMO_H = 0.36;
const thermoFaceTex = () => clampT(ctex("eg_thermoface", 256, 1024, (g) => {
  const W = 256, H = 1024;
  g.fillStyle = "#fff4dc"; rrect(g, 8, 8, W - 16, H - 16, 60); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  // cold (blue) -> hot (red) side bars
  const gr = g.createLinearGradient(0, H - 200, 0, 140); gr.addColorStop(0, "#5ab0ff"); gr.addColorStop(0.5, "#ffd23a"); gr.addColorStop(1, "#ff4a3a");
  g.fillStyle = gr; rrect(g, W - 62, 140, 26, H - 340, 13); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  // tick marks (no numbers)
  g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i <= 16; i++) { const y = H - 200 - (i / 16) * (H - 340); g.lineWidth = i % 4 === 0 ? 8 : 5; g.beginPath(); g.moveTo(40, y); g.lineTo(i % 4 === 0 ? 92 : 72, y); g.stroke(); }
  // a little drawn sun at the hot end + a snowflake at the cold end
  g.save(); g.translate(W / 2, 74); g.fillStyle = "#ffb43a"; g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fill(); g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(30, 0); g.lineTo(44, 0); g.stroke(); } g.restore();
  g.save(); g.translate(W / 2, H - 120); g.strokeStyle = "#3a8ae8"; g.lineWidth = 7;
  for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-26, 0); g.lineTo(26, 0); g.stroke(); } g.restore();
}));
export class Thermo {
  root = new THREE.Group(); body = new THREE.Group(); private line: THREE.Mesh;
  private y0 = 0.075; private y1 = THERMO_H - 0.03;
  constructor() {
    this.root.add(this.body);
    const B = new Batch(0.25);
    B.add(rbox(0.16, 0.035, 0.1, 0.012).translate(0, 0.0175, 0), "#c8945a", "paint");
    B.add(rbox(0.1, THERMO_H, 0.02, 0.03).translate(0, THERMO_H / 2 + 0.03, -0.022), "#e8c890", "paint");
    B.add(sph(0.034, 0, this.y0 - 0.01, 0.008, 1, 1, 1, 18), "#e0242a", "gloss");
    B.add(rbox(0.024, 0.014, 0.024, 0.005).translate(0, this.y1 + 0.012, 0.006), "#d0d0dc", "chrome");
    B.build(this.body, true);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.096, THERMO_H - 0.004), cardMat(thermoFaceTex(), 0.25)); face.position.set(0, THERMO_H / 2 + 0.03, -0.0115); this.body.add(face);
    const tube = glassMesh(cylY(0.016, this.y1 - this.y0 + 0.02, 0, (this.y0 + this.y1) / 2, 0.008, 18), "#e8f6ff", 0.22, 0.6); this.body.add(tube);
    this.line = new THREE.Mesh(cylY(0.0085, 1, 0, 0.5, 0.008, 12), twoTone(new THREE.MeshPhongMaterial({ color: "#e0242a", emissive: new THREE.Color("#a01010"), shininess: 60 })));
    this.line.position.y = this.y0; this.body.add(this.line);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  set(line: number) { this.line.scale.y = Math.max(0.02, (this.y1 - this.y0) * (0.1 + 0.9 * line)); }
}
// ============================================================ THE SOCKET (origin = its centre on the floor)
export const socket = () => {
  const grp = new THREE.Group(), B = new Batch(0.25);
  B.add(cylY(0.11, 0.014, 0, 0.007, 0, 28), "#d8a83a", "brass");
  B.add(cylY(0.065, 0.016, 0, 0.009, 0, 24), "#2a2230", "rubber");
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; B.add(sph(0.012, Math.cos(a) * 0.088, 0.014, Math.sin(a) * 0.088, 1, 0.5, 1, 10), "#b8902a", "brass"); }
  B.add(cylZ(0.058, 0.08, 0, 0.03, -0.03, 18, 0.07), "#2a2a3a", "rubber");
  B.build(grp, true); grp.traverse((o) => { o.frustumCulled = false; }); return grp;
};
// ============================================================ THE OPTIC CABLE (world geometry along CABLE_PATH)
export const CABLE_R = 0.05;
const filletPath = (P: V3[], rad: number) => {
  const C = new THREE.CurvePath<THREE.Vector3>(), v = P.map((p) => new THREE.Vector3(...p));
  let a = v[0].clone();
  for (let i = 1; i < v.length - 1; i++) {
    const din = v[i].clone().sub(v[i - 1]), dout = v[i + 1].clone().sub(v[i]), r = Math.min(rad, din.length() * 0.4, dout.length() * 0.4);
    const p0 = v[i].clone().sub(din.normalize().multiplyScalar(r)), p1 = v[i].clone().add(dout.normalize().multiplyScalar(r));
    C.add(new THREE.LineCurve3(a, p0)); C.add(new THREE.QuadraticBezierCurve3(p0, v[i].clone(), p1)); a = p1;
  }
  C.add(new THREE.LineCurve3(a, v[v.length - 1].clone()));
  return C;
};
export class Cable {
  mesh: THREE.Mesh; glow: THREE.Sprite; L: number;
  private U = { uS: { value: -10 }, uTrail: { value: 0 }, uHead: { value: 0 } };
  constructor() {
    this.L = polyLen3(CABLE_PATH);
    const curve = filletPath(CABLE_PATH, 0.35);
    const prof: [number, number][] = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; prof.push([Math.cos(a) * CABLE_R, Math.sin(a) * CABLE_R]); }
    const n = Math.ceil(this.L / 0.06), geo = sweep(curve, n, prof, true);
    // per-vertex arc length (metres) for the packet + the braid bands
    const m = prof.length, aS = new Float32Array((n + 1) * m);
    for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) aS[i * m + j] = (i / n) * this.L;
    geo.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
    const mat = twoTone(new THREE.MeshPhongMaterial({ color: EG_PAL.cable, specular: new THREE.Color(0.7, 0.75, 0.8), shininess: 70 }));
    const prev = mat.onBeforeCompile, U = this.U, glowC = new THREE.Color(EG_PAL.sparkGlow);
    mat.onBeforeCompile = (sh, r) => {
      prev.call(mat, sh, r); Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aS; varying float vS;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS = aS;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vS; uniform float uS; uniform float uTrail; uniform float uHead;")
        .replace("#include <color_fragment>", `#include <color_fragment>
          { float band = smoothstep(0.42, 0.5, abs(fract(vS * 3.2) - 0.5)); diffuseColor.rgb = mix(diffuseColor.rgb, ${"vec3(" + [0.16, 0.42, 0.66].join(",") + ")"} * 0.75, band * 0.55); }`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          { float d = vS - uS;
            float head = exp(-d * d / 0.09) * uHead;
            float trail = d < 0.0 ? exp(d / 6.0) * uTrail : 0.0;
            vec3 gc = vec3(${glowC.r.toFixed(3)}, ${glowC.g.toFixed(3)}, ${glowC.b.toFixed(3)});
            totalEmissiveRadiance += gc * (head * 3.2 + trail * 0.9) + diffuseColor.rgb * 0.22; }`);
    };
    mat.customProgramCacheKey = () => "egCable1";
    this.mesh = new THREE.Mesh(geo, mat); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.glow = glowSprite("eg_cableglow", "rgba(255,250,220,1)", "rgba(255,210,120,0.5)"); this.glow.scale.setScalar(0.5);
  }
  /** s = the packet's arc length (m), head 0..1, trail 0..1 */
  set(s: number, head: number, trail: number, P: V3) {
    this.U.uS.value = s; this.U.uHead.value = head; this.U.uTrail.value = trail;
    this.glow.visible = head > 0.01; this.glow.position.set(...P); this.glow.material.opacity = head;
  }
}
// ============================================================ THE MONITOR SCREEN (a bulged CRT glass, Dyn canvas)
const SW = 1024, SH = 640;
const drawScreen = (g: G, blip: number, roll: number, rows: number) => {
  // the dark tube + scanlines + a soft vignette
  // (QA C23) never a pure black quad: a very dark eigengrau with a faint fixed grain (the brain never sees true black either)
  g.fillStyle = "#1a1926"; g.fillRect(0, 0, SW, SH);
  const vg = g.createRadialGradient(SW / 2, SH / 2, 80, SW / 2, SH / 2, SW * 0.62); vg.addColorStop(0, "rgba(64,64,92,0.55)"); vg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = vg; g.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 900; i++) { const h = Math.sin(i * 127.1) * 43758.5453, u = h - Math.floor(h), h2 = Math.sin(i * 311.7) * 24634.6345, v = h2 - Math.floor(h2); g.fillStyle = i % 2 ? "rgba(150,150,180,0.12)" : "rgba(0,0,0,0.18)"; g.fillRect(u * SW, v * SH, 3, 3); }
  g.fillStyle = "rgba(255,255,255,0.035)"; for (let y = 0; y < SH; y += 6) g.fillRect(0, y, SW, 2);
  // THE GREY PAINT: boustrophedon strokes (only grows), roller streaks + a wet leading edge
  if (roll > 0) {
    const u = roll * rows, done = Math.floor(u), x = u - done, rh = SH / rows;
    const paint = (x0: number, x1: number, r: number) => {
      const y0 = r * rh - 6, y1 = (r + 1) * rh + 6;
      g.save(); g.beginPath(); g.rect(Math.min(x0, x1), y0, Math.abs(x1 - x0), y1 - y0); g.clip();
      g.fillStyle = "#9696a4"; g.fillRect(0, y0, SW, y1 - y0);
      for (let i = 0; i < 40; i++) { const cx = hs(i, r) * SW, cy = y0 + hs(i, r + 9) * (y1 - y0), rr = 30 + 60 * hs(i, r + 3); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rr); gr.addColorStop(0, hs(i, 5) > 0.5 ? "rgba(186,186,200,0.22)" : "rgba(96,96,112,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); }
      for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(${i % 2 ? 140 : 96},${i % 2 ? 140 : 96},${i % 2 ? 154 : 108},0.22)`; g.fillRect(0, y0 + 8 + i * (y1 - y0 - 16) / 9, SW, 5); }
      for (let i = 0; i < 1400; i++) { const v = 90 + Math.floor(80 * hs(i, r + 40)); g.fillStyle = `rgba(${v},${v},${v + 10},0.4)`; g.fillRect(hs(i, r + 41) * SW, y0 + hs(i, r + 42) * (y1 - y0), 3, 3); }
      g.restore();
    };
    for (let r = 0; r < Math.min(done, rows); r++) paint(0, SW, r);
    if (done < rows) {
      const ltr = done % 2 === 0, xe = ltr ? x * SW : SW - x * SW;
      paint(ltr ? 0 : SW, xe, done);
      // the wet leading edge (a lighter wobbly band)
      g.fillStyle = "rgba(190,190,204,0.6)"; const y0 = done * rh, w = 10;
      for (let y = y0; y < y0 + rh; y += 8) g.fillRect(xe - (ltr ? w : 0) + 4 * Math.sin(y * 0.15), y, w, 8);
    }
  }
  // THE BLIP: a single bright dot of light + its glow rings
  if (blip > 0.01) {
    const cx = SW / 2, cy = SH / 2, gr = g.createRadialGradient(cx, cy, 0, cx, cy, 170 * blip);
    gr.addColorStop(0, "rgba(255,255,245,1)"); gr.addColorStop(0.12, "rgba(255,248,210,0.95)"); gr.addColorStop(0.35, "rgba(255,220,140,0.35)"); gr.addColorStop(1, "rgba(255,200,120,0)");
    g.fillStyle = gr; g.fillRect(0, 0, SW, SH);
    g.strokeStyle = `rgba(255,236,180,${0.6 * blip})`; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 60 + 90 * (1 - blip), 0, Math.PI * 2); g.stroke();
  }
  // the static glass glare
  const gl = g.createLinearGradient(SW * 0.08, 0, SW * 0.38, SH); gl.addColorStop(0, "rgba(255,255,255,0.13)"); gl.addColorStop(0.5, "rgba(255,255,255,0.04)"); gl.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gl; g.beginPath(); g.moveTo(SW * 0.06, SH * 0.06); g.lineTo(SW * 0.42, SH * 0.06); g.lineTo(SW * 0.18, SH * 0.94); g.lineTo(SW * 0.06, SH * 0.94); g.closePath(); g.fill();
};
export const SCREEN_BULGE = 0.04;
export class Screen {
  mesh: THREE.Mesh; private dyn = new Dyn(SW, SH); private mat: THREE.MeshBasicMaterial;
  constructor(public w: number, public h: number, public rows: number) {
    const geo = new THREE.PlaneGeometry(w, h, 24, 16), p = geo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2), y = p.getY(i) / (h / 2); p.setZ(i, SCREEN_BULGE * (1 - x * x * 0.85) * (1 - y * y * 0.85)); }
    geo.computeVertexNormals();
    this.mat = new THREE.MeshBasicMaterial({ map: this.dyn.tex, fog: false, color: new THREE.Color(1, 1, 1) });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.frustumCulled = false;
  }
  set(blip: number, roll: number) {
    const bq = Math.round(blip * 24) / 24, rq = Math.round(roll * 300) / 300;
    this.dyn.set(`${bq}_${rq}`, (g) => drawScreen(g, bq, rq, this.rows));
    this.mat.color.setScalar(1 + 0.6 * blip);
  }
}
// ============================================================ THE SIREN (origin = the base's bottom centre)
export class Siren {
  root = new THREE.Group(); private refl = new THREE.Group(); private bulbM: THREE.MeshBasicMaterial; private glow: THREE.Sprite; private domeM: THREE.MeshPhongMaterial;
  constructor() {
    const B = new Batch(0.25);
    B.add(cylY(0.105, 0.05, 0, 0.025, 0, 28, 0.11), "#c8c8d4", "chrome");
    B.add(torusZ(0.1, 0.012, 0, 0, 0, 28, 8).rotateX(Math.PI / 2).translate(0, 0.05, 0), "#9a9aa8", "chrome");
    B.build(this.root, true);
    const rb = new Batch(0.3); rb.add(cylY(0.012, 0.09, 0, 0.0, 0, 10), "#d0d0dc", "chrome"); rb.add(boxG(0.1, 0.07, 0.006, 0, 0.005, -0.03), "#f0f0f8", "chrome"); rb.build(this.refl, false);
    this.refl.position.y = 0.09; this.root.add(this.refl);
    this.bulbM = new THREE.MeshBasicMaterial({ color: "#ffd0b0", toneMapped: false, fog: false });
    const bulb = new THREE.Mesh(sph(0.026, 0, 0.095, 0, 1, 1.3, 1, 14), this.bulbM); this.root.add(bulb);
    this.domeM = new THREE.MeshPhongMaterial({ color: EG_PAL.siren, transparent: true, opacity: 0.78, specular: new THREE.Color(1, 1, 1), shininess: 120, emissive: new THREE.Color("#3a0606"), depthWrite: false, side: THREE.DoubleSide, fog: false });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.095, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.25, 1).translate(0, 0.05, 0), this.domeM); dome.renderOrder = 4; this.root.add(dome);
    const ring = new THREE.Mesh(torusZ(0.095, 0.008, 0, 0, 0, 28, 8).rotateX(Math.PI / 2).translate(0, 0.052, 0), pmat("gloss", THREE.FrontSide, 0.2)); (ring.geometry as THREE.BufferGeometry).setAttribute("color", new THREE.Float32BufferAttribute(new Array((ring.geometry as THREE.BufferGeometry).getAttribute("position").count * 3).fill(0.55), 3)); this.root.add(ring);
    this.glow = glowSprite("eg_sirenglow", "rgba(255,120,90,1)", "rgba(255,40,30,0.45)"); this.glow.position.y = 0.11; this.root.add(this.glow);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  set(on: number, ang: number, camDir: THREE.Vector3) {
    this.refl.rotation.y = ang;
    // the reflector faces the camera when its normal (local -z rotated) points along -camDir: a smooth sweep, never a strobe
    const face = Math.max(0, -Math.sin(ang) * camDir.x + -Math.cos(ang) * camDir.z) ** 3;
    this.bulbM.color.setRGB(0.5 + 2.6 * on, 0.25 + 1.2 * on, 0.2 + 0.9 * on);
    this.domeM.emissive.setRGB(0.22 + 1.1 * on * (0.45 + 0.55 * face), 0.03 + 0.08 * on, 0.02 + 0.05 * on);
    this.glow.visible = on > 0.01; this.glow.material.opacity = on * (0.35 + 0.65 * face); this.glow.scale.setScalar(0.35 + 0.55 * on * (0.5 + 0.5 * face));
  }
}
// ============================================================ THE PAINT CAN (origin = its base centre; front +z)
export const CAN = { r: 0.2, h: 0.46, grip: 0.62 };
const labelTex = () => clampT(ctex("eg_label_eigengrau", 1400, 400, (g, r) => {
  const W = 1400, H = 400;
  g.fillStyle = EG_PAL.label; rrect(g, 8, 8, W - 16, H - 16, 40); g.fill();
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(150,120,80,${0.03 + 0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.lineWidth = 14; g.strokeStyle = INK; rrect(g, 8, 8, W - 16, H - 16, 40); g.stroke();
  g.lineWidth = 5; rrect(g, 34, 34, W - 68, H - 68, 26); g.stroke();
  caps(g, "EIGENGRAU", W / 2, H / 2 + 6, 300, W - 120, INK, 0.03); // (QA-B 7) taller (condensed) letters
}));
const ownTex = () => clampT(ctex("eg_label_owngrey", 1200, 340, (g, r) => {
  const W = 1200, H = 340;
  g.fillStyle = "#fff4dc"; rrect(g, 8, 8, W - 16, H - 16, 36); g.fill();
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,120,80,${0.03 + 0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.lineWidth = 12; g.strokeStyle = INK; rrect(g, 8, 8, W - 16, H - 16, 36); g.stroke();
  // (QA-B 7) no swatch dot (it read as a smudge): the words fill the tag
  caps(g, "= OWN GREY", W / 2, H / 2 + 6, 272, W - 100, INK, 0.03);
}));
export const LABEL = { w: 0.76, h: 0.217, y: 0.335 }, OWN = { w: 0.7, h: 0.198, y: 0.117 };
export class Can {
  root = new THREE.Group(); body = new THREE.Group(); label: THREE.Group; own: THREE.Group;
  constructor() {
    this.root.add(this.body);
    const B = new Batch(0.25), r = CAN.r, h = CAN.h;
    B.add(cylY(r, h, 0, h / 2, 0, 40), EG_PAL.canBody, "chrome");
    for (const y of [0.012, h * 0.34, h * 0.67, h - 0.012]) B.add(torusZ(r + 0.002, 0.011, 0, 0, 0, 40, 8).rotateX(Math.PI / 2).translate(0, y, 0), "#a8acb8", "chrome");
    B.add(cylY(r - 0.012, 0.016, 0, h + 0.004, 0, 40), "#8a8e9a", "chrome");
    B.add(cylY(r * 0.82, 0.01, 0, h + 0.012, 0, 36), "#9a9eaa", "chrome");
    // grey paint around the lid lip + a fat drip down the side (screen-left front)
    B.add(torusZ(r - 0.004, 0.014, 0, 0, 0, 40, 8).rotateX(Math.PI / 2).translate(0, h + 0.006, 0), EG_PAL.eigenHi, "gloss");
    const da = 2.2, dx = Math.cos(da) * (r + 0.004), dz = Math.sin(da) * (r + 0.004);
    B.add(rod3([dx, h + 0.004, dz], [dx * 1.01, h - 0.13, dz * 1.01], 0.016, 10, 0.02), EG_PAL.eigenHi, "gloss");
    B.add(sph(0.026, dx * 1.02, h - 0.14, dz * 1.02, 1, 1.25, 0.8, 12), EG_PAL.eigenHi, "gloss");
    // the ears + the wire handle (up) + a wooden grip
    for (const s of [-1, 1]) B.add(cylX(0.022, 0.02, s * (r + 0.006), h - 0.05, 0, 14), "#8a8e9a", "chrome");
    const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(-r - 0.012, h - 0.05, 0), new THREE.Vector3(-r * 0.85, h + 0.08, 0), new THREE.Vector3(-0.07, CAN.grip, 0), new THREE.Vector3(0.07, CAN.grip, 0), new THREE.Vector3(r * 0.85, h + 0.08, 0), new THREE.Vector3(r + 0.012, h - 0.05, 0)]);
    const wp: [number, number][] = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; wp.push([Math.cos(a) * 0.006, Math.sin(a) * 0.006]); }
    B.add(sweep(arc, 40, wp, true), "#c0c4cc", "chrome");
    B.add(cylX(0.022, 0.13, 0, CAN.grip, 0, 16), "#c8945a", "paint");
    B.build(this.body, true);
    // THE LABEL (a wide flat sticker on the front, its ends taped) + THE TAG
    this.label = new THREE.Group(); this.own = new THREE.Group();
    const mkSticker = (grp: THREE.Group, map: THREE.Texture, w: number, hh: number) => {
      const f = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), cardMat(map, 0.28)); f.position.z = 0.003; grp.add(f);
      const bk = new Batch(0.2); bk.add(boxG(w * 0.99, hh * 0.99, 0.004), "#e8dcc4", "matte");
      for (const s of [-1, 1]) bk.add(boxG(0.05, hh * 0.5, 0.006, s * (w / 2 - 0.012), 0, 0.005).rotateZ(s * 0.12), "#f8f0d8", "matte");
      bk.build(grp, true);
    };
    mkSticker(this.label, labelTex(), LABEL.w, LABEL.h); mkSticker(this.own, ownTex(), OWN.w, OWN.h);
    this.label.position.set(0, LABEL.y, r + 0.016); this.own.position.set(0.02, OWN.y, r + 0.016); this.own.rotation.z = -0.035;
    this.body.add(this.label, this.own);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
// ============================================================ THE PAINT ROLLER (origin = the head centre; the handle runs along ROLLER_D)
export const ROLLER_LEN = 0.84;
/** the handle direction (head -> grip) in the rolling pose (the roller's own frame) */
export const ROLLER_D: V3 = (() => { const d: V3 = [-0.22, -0.62, 0.5], l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l]; })();
export class Roller {
  root = new THREE.Group();
  constructor() {
    const B = new Batch(0.3), D = ROLLER_D, L = ROLLER_LEN;
    B.add(cylY(0.056, 0.4, 0, 0, 0, 24), "#8a8a98", "matte");
    for (const s of [-1, 1]) B.add(cylY(0.06, 0.012, 0, s * 0.2, 0, 24), "#5a5a66", "paint");
    // the wire frame: from the bottom cap out + forward to the handle's ferrule
    const f0: V3 = [0, -0.21, 0], f1: V3 = [0, -0.25, 0.07], f2: V3 = [D[0] * 0.2, D[1] * 0.2 - 0.12, D[2] * 0.2];
    B.add(rod3([0, 0.21, 0], [0, -0.21, 0], 0.006, 8), "#c0c4cc", "chrome");
    B.add(rod3(f0, f1, 0.007, 8), "#c0c4cc", "chrome"); B.add(rod3(f1, f2, 0.007, 8), "#c0c4cc", "chrome");
    const g: V3 = [D[0] * L, D[1] * L, D[2] * L];
    B.add(rod3(f2, [f2[0] + (g[0] - f2[0]) * 0.12, f2[1] + (g[1] - f2[1]) * 0.12, f2[2] + (g[2] - f2[2]) * 0.12], 0.016, 12), "#c0c4cc", "chrome");
    B.add(rod3([f2[0] + (g[0] - f2[0]) * 0.1, f2[1] + (g[1] - f2[1]) * 0.1, f2[2] + (g[2] - f2[2]) * 0.1], g, 0.019, 12), EG_PAL.roller, "gloss");
    B.add(sph(0.022, g[0], g[1], g[2], 1, 1, 1, 12), "#e0a82a", "gloss");
    B.build(this.root, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
export { NOINK };
