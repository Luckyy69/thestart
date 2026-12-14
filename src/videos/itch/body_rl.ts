// OWNER: agent b (interior). THE HEART ROOM machinery builders (body.ts holds the contracts + the Body class):
//   Odometer   THE BEAT COUNTER: a chunky plum-and-brass box on the back wall, a cream "BEATS" plaque (ink caps), 10 real rolling digit
//              WHEELS (cream, ink digits) behind a brass bezel, comma plates between the groups (1,043,268,000), a red "ba-dum" bulb that
//              glows on each lub, a brass crank that whirls with the count. Each wheel rolls continuously (an odometer carry, never a pop)
//              and cross-fades into a motion-blurred digit strip when it turns faster than the eye can read.
//   Pipe       a big cute cartoon pipe (a swept tube rebuilt on the CPU per frame so the ink pass sees the same shape): a flared brass
//              mouth collar at the heart, brass bands, a travelling BULGE + glow on each beat.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { RL_PAL } from "./story";
import { Batch, cylZ, cylX, sph, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { caps, clampT, paintMat, INK, rrect } from "./props_rl";

// ============================================================ THE BEAT COUNTER
// (QA-B fix B15) taller digit cells + a window to match, and a BIG "BEATS" plaque (as wide as the wheels): phone-readable
export const ODO = { n: 10, pitch: 0.112, gap: 0.05, R: 0.25, th: 0.65, cellH: 0.26, ww: 0.094, winH: 0.3, plaqueW: 1.24, plaqueH: 0.4, winY: -0.1, plaqueY: 0.32 };
/** the wheels' x centres (left = the billions) */
export const wheelX = (() => {
  const xs: number[] = []; let x = 0;
  for (let i = 0; i < ODO.n; i++) { xs.push(x); x += ODO.pitch; if (i === 0 || i === 3 || i === 6) x += ODO.gap; }
  const w = xs[xs.length - 1]; return xs.map((v) => v - w / 2);
})();
export const ODO_WIDTH = wheelX[wheelX.length - 1] - wheelX[0] + ODO.pitch + 0.12;
/** the digit strip: u = around the wheel (10 cells), v = across; digits drawn turned -90 deg so they read upright on the wheel's front */
const digitTex = (blur: boolean) => { const t = ctex(`rl_odo_digits_${blur ? 1 : 0}`, 2048, 256, (g) => {
  const W = 2048, H = 256, cw = W / 10;
  g.fillStyle = RL_PAL.odo; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(160,120,80,0.25)"; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10);
  const draw = (d: number, dx: number, a: number) => {
    g.save(); g.translate((d + 0.5) * cw + dx, H / 2); g.rotate(-Math.PI / 2); g.globalAlpha = a;
    g.font = `900 ${Math.round(cw * 0.95)}px 'Inter Display', 'Arial Black', 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.scale(1.72, 1.0); g.fillStyle = INK; g.fillText(String(d), 0, cw * 0.04); g.restore();
  };
  for (let d = 0; d < 10; d++) {
    if (!blur) { draw(d, 0, 1); for (const k of [-0.5, 0.5]) { g.fillStyle = "rgba(36,23,38,0.12)"; g.fillRect((d + 0.5 + k) * cw - 1, 18, 2, H - 36); } }
    else for (let k = -10; k <= 10; k++) draw(d, (k / 10) * cw * 0.9, 0.09);
  }
  if (blur) { g.fillStyle = "rgba(244,236,208,0.25)"; g.fillRect(0, 0, W, H); }
}); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; return t; };
const BEATS_PX = { w: 1600, h: 502 };
const beatsTex = () => clampT(ctex("rl_beats", BEATS_PX.w, BEATS_PX.h, (g) => {
  const W = BEATS_PX.w, H = BEATS_PX.h;
  rrect(g, 10, 10, W - 20, H - 20, 70); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, "#f0e0bc"); g.fillStyle = gr; g.fill();
  g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  rrect(g, 46, 46, W - 92, H - 92, 44); g.lineWidth = 6; g.strokeStyle = "rgba(36,23,38,0.35)"; g.stroke();
  caps(g, "BEATS", W / 2 + 40, H / 2 - 6, 330, W - 380, INK, { spacing: 0.08 });
  // a little drawn heart badge at the left (never a typed emoji)
  g.save(); g.translate(150, H / 2 + 6); g.scale(1.35, 1.35);
  g.beginPath(); g.moveTo(0, 46); g.bezierCurveTo(-70, 0, -46, -60, 0, -26); g.bezierCurveTo(46, -60, 70, 0, 0, 46); g.closePath();
  g.fillStyle = RL_PAL.heart; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(-22, -16, 10, 6, -0.6, 0, 6.3); g.fillStyle = "rgba(255,255,255,0.7)"; g.fill(); g.restore();
}));
const commaTex = () => clampT(ctex("rl_comma", 64, 128, (g) => {
  g.fillStyle = RL_PAL.odo; g.beginPath(); g.arc(32, 70, 18, 0, 6.3); g.fill();
  g.beginPath(); g.moveTo(46, 74); g.quadraticCurveTo(46, 108, 20, 122); g.lineTo(16, 116); g.quadraticCurveTo(34, 102, 30, 80); g.fill();
}));
/** a wheel material: two-tone, a self-glow, the sharp digit strip cross-faded into the blurred one by uniform blurK */
const wheelMat = () => {
  const sharp = digitTex(false), blurT = digitTex(true), u = { blurMap: { value: blurT }, blurK: { value: 0 }, uOff: { value: 0 }, uRep: { value: 0.1 } };
  const m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: sharp, specular: new THREE.Color(0.2, 0.2, 0.2), shininess: 40 }), 0);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); Object.assign(sh.uniforms, u);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D blurMap; uniform float blurK, uOff, uRep;")
      .replace("#include <map_fragment>", `#ifdef USE_MAP\n vec2 wuv = vec2(uOff + vMapUv.x * uRep, vMapUv.y);\n vec4 sampledDiffuseColor = mix(texture2D(map, wuv), texture2D(blurMap, wuv), blurK);\n diffuseColor *= sampledDiffuseColor;\n#endif`)
      .replace("#include <color_fragment>", "#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.3;");
  };
  m.customProgramCacheKey = () => "rlOdoWheel2";
  return { m, u };
};
export class Odometer {
  grp = new THREE.Group(); private wheels: THREE.Mesh[] = []; private us: { blurK: { value: number }; uOff: { value: number }; uRep: { value: number } }[] = []; private bulb: THREE.Mesh; private bulbMat: THREE.MeshPhongMaterial; private crank: THREE.Group;
  constructor(parent: THREE.Object3D) {
    const B = new Batch(0.28), O = ODO, W = ODO_WIDTH, plum = RL_PAL.odoBody, brass = RL_PAL.brass;
    const bodyH = O.plaqueY + O.plaqueH / 2 + 0.06 - (O.winY - O.winH / 2 - 0.08);
    const bodyY = (O.plaqueY + O.plaqueH / 2 + 0.06 + (O.winY - O.winH / 2 - 0.08)) / 2;
    B.add(rbox(W + 0.1, bodyH, 0.2, 0.04, 3).translate(0, bodyY, -0.2), plum, "gloss");                         // the box
    B.add(rbox(W + 0.16, 0.05, 0.26, 0.02).translate(0, bodyY - bodyH / 2, -0.17), RL_PAL.brassDk, "brass");    // its brass foot rail
    // the brass bezel around the window
    const bz = 0.045, wy = O.winY, wh = O.winH, ww = W - 0.06;
    B.add(rbox(ww + 2 * bz, bz, 0.13, 0.012).translate(0, wy + wh / 2 + bz / 2, -0.04), brass, "brass");
    B.add(rbox(ww + 2 * bz, bz, 0.13, 0.012).translate(0, wy - wh / 2 - bz / 2, -0.04), brass, "brass");
    for (const s of [-1, 1]) B.add(rbox(bz, wh + 2 * bz, 0.13, 0.012).translate(s * (ww / 2 + bz / 2), wy, -0.04), brass, "brass");
    for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) B.add(sph(0.012, x * (ww / 2 + bz / 2), wy + y * (wh / 2 + bz / 2), 0.026, 1, 1, 0.5, 10), "#fff0b0", "brass");
    // dividers between the wheels + the comma plates
    for (let i = 0; i < O.n - 1; i++) {
      const a = wheelX[i], b = wheelX[i + 1], x = (a + b) / 2, wide = b - a > O.pitch + 0.01;
      B.add(rbox(wide ? O.gap + 0.016 : 0.014, wh, 0.12, 0.004).translate(x, wy, -0.05), wide ? plum : brass, wide ? "gloss" : "brass");
    }
    B.add(rbox(O.plaqueW + 0.06, O.plaqueH + 0.06, 0.12, 0.02).translate(-0.04, O.plaqueY, -0.045), brass, "brass");       // the plaque frame
    B.build(this.grp, true);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(O.plaqueW, O.plaqueH), paintMat(beatsTex(), { glow: 0.34 })); pl.position.set(-0.04, O.plaqueY, 0.0165); this.grp.add(pl);
    for (let i = 0; i < O.n - 1; i++) {
      const a = wheelX[i], b = wheelX[i + 1]; if (b - a < O.pitch + 0.01) continue;
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.068), paintMat(commaTex(), { glow: 0.4, alphaTest: 0.5 })); cm.position.set((a + b) / 2, wy - 0.06, 0.014); this.grp.add(cm);
    }
    // the wheels (axis x): a closed cylinder each
    // a partial drum (only its front arc exists; the digit strip SCROLLS over it: big digits without a huge wheel)
    const wg = new THREE.CylinderGeometry(O.R, O.R, O.ww, 24, 1, true, -O.th, 2 * O.th); wg.rotateZ(-Math.PI / 2);
    for (let i = 0; i < O.n; i++) {
      const { m, u } = wheelMat(), w = new THREE.Mesh(wg, m); w.position.set(wheelX[i], wy, -O.R + 0.012); u.uRep.value = (O.R * 2 * O.th) / (O.cellH * 10); w.castShadow = false; w.receiveShadow = true;
      this.wheels.push(w); this.us.push(u); this.grp.add(w);
    }
    // the "ba-dum" bulb (right of the plaque) + the crank (right side)
    const bb = new Batch(0.3); bb.add(cylZ(0.05, 0.12, O.plaqueW / 2 + 0.08, O.plaqueY, -0.04, 18), brass, "brass"); bb.build(this.grp, true);
    this.bulbMat = new THREE.MeshPhongMaterial({ color: "#ff3a3a", emissive: new THREE.Color("#ff2020"), emissiveIntensity: 0.3, shininess: 90, specular: new THREE.Color(0.8, 0.8, 0.8) });
    this.bulb = new THREE.Mesh(sph(0.042, 0, 0, 0, 1, 1, 0.9, 20), this.bulbMat); this.bulb.position.set(O.plaqueW / 2 + 0.08, O.plaqueY, 0.03); this.grp.add(this.bulb);
    this.crank = new THREE.Group(); this.crank.position.set(W / 2 + 0.05, O.winY, -0.08);
    const cb = new Batch(0.3); cb.add(cylX(0.03, 0.05, 0.025, 0, 0, 16), brass, "brass"); cb.add(rbox(0.02, 0.16, 0.02, 0.008).translate(0.05, 0.07, 0), brass, "brass");
    cb.add(cylX(0.018, 0.07, 0.085, 0.14, 0, 12), "#e0403a", "gloss"); cb.build(this.crank, true); this.grp.add(this.crank);
    this.grp.traverse((o) => { o.frustumCulled = false; });
    parent.add(this.grp);
  }
  /** C = the shown count (real, continuous), rate = the count's speed (per frame), beat = the heart's squeeze 0..1, crank = its angle */
  set(C: number, rate: number, beat: number, crank: number) {
    for (let i = 0; i < ODO.n; i++) {
      const p = ODO.n - 1 - i, P = Math.pow(10, p), lower = C % P, base = Math.floor(C / P) % 10;
      // an odometer carry: the wheel rolls on only while every lower wheel turns 9 -> 0 (the last unit of the lower range)
      const roll = P === 1 ? C - Math.floor(C) : Math.max(0, lower - (P - 1));
      const v = base + roll, r = rate / P;
      this.us[i].uOff.value = (v + 0.5) / 10 - 0.5 * this.us[i].uRep.value;
      this.us[i].blurK.value = Math.max(0, Math.min(1, (r - 0.18) / 0.5));
    }
    this.bulbMat.emissiveIntensity = 0.25 + 2.2 * beat;
    this.bulb.scale.setScalar(1 + 0.08 * beat);
    this.crank.rotation.x = -crank;
  }
}

// ============================================================ THE PIPES
/** a big cartoon pipe along `pts` (from the heart's mouth up into the arches), radius R; a CPU-rebuilt tube (the ink sees the bulge) */
export class Pipe {
  mesh: THREE.Mesh; mat: THREE.MeshPhongMaterial; private geo: THREE.BufferGeometry; private curve: THREE.CatmullRomCurve3;
  private n = 110; private m = 18; private C: THREE.Vector3[] = []; private Nn: THREE.Vector3[] = []; private Bn: THREE.Vector3[] = []; private base: string;
  constructor(parent: THREE.Object3D, pts: THREE.Vector3[], public R: number, col: string) {
    this.base = col;
    this.curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const fr = this.curve.computeFrenetFrames(this.n, false);
    for (let i = 0; i <= this.n; i++) { this.C.push(this.curve.getPointAt(i / this.n)); this.Nn.push(fr.normals[i]); this.Bn.push(fr.binormals[i]); }
    const n = this.n, m = this.m, pos = new Float32Array((n + 1) * (m + 1) * 3), uv = new Float32Array((n + 1) * (m + 1) * 2), idx: number[] = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { uv[(i * (m + 1) + j) * 2] = i / n; uv[(i * (m + 1) + j) * 2 + 1] = j / m; }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + 1, c = a + m + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    this.geo = new THREE.BufferGeometry(); this.geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); this.geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(idx);
    this.mat = twoTone(new THREE.MeshPhongMaterial({ color: col, specular: new THREE.Color(0.55, 0.55, 0.55), shininess: 70, emissive: new THREE.Color(col).multiplyScalar(0.2) }));
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
    // brass: a flared mouth collar + bands along the run
    const B = new Batch(0.28);
    const band = (u: number, k: number, w: number) => {
      const p = this.curve.getPointAt(u), T = this.curve.getTangentAt(u), g = torusZ(R * k, R * 0.16 * w, 0, 0, 0, 36, 10);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), T)); g.translate(p.x, p.y, p.z); B.add(g, RL_PAL.brass, "brass");
    };
    band(0.006, 1.26, 1.5); band(0.035, 1.22, 0.9);
    for (const u of [0.3, 0.55, 0.8]) band(u, 1.3, 1.0);
    B.build(parent, true);
    this.set(-1, 0);
  }
  /** s = the bulge centre along the pipe (0 = the heart's mouth .. 1 = the far end; < 0 = none), a = its strength 0..1 */
  set(s: number, a: number) {
    const p = this.geo.attributes.position as THREE.BufferAttribute, n = this.n, m = this.m;
    for (let i = 0; i <= n; i++) {
      const u = i / n, flare = 1 + 0.16 * Math.exp(-u / 0.02), bump = s < -0.5 ? 0 : a * 0.3 * Math.exp(-(((u - s) / 0.055) ** 2));
      const r = this.R * flare * (1 + bump), C = this.C[i], N = this.Nn[i], Bv = this.Bn[i];
      for (let j = 0; j <= m; j++) {
        const th = (j / m) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th);
        p.setXYZ(i * (m + 1) + j, C.x + r * (c * N.x + sn * Bv.x), C.y + r * (c * N.y + sn * Bv.y), C.z + r * (c * N.z + sn * Bv.z));
      }
    }
    p.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
  }
  glow(k: number) { this.mat.emissive.set(this.base).multiplyScalar(0.18 + 0.42 * k); }
}
