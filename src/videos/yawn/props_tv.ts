// OWNER: agent b (interior). The living-room TV (asleep's chunky retro TV: orange rounded case, cream bezel, grille, knobs,
// rabbit ears) + the game console on the rug; the screen is a props_tex Dyn canvas (props.ts) with a CRT glass overlay.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import type { V3 } from "./story";

const lam = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
const pho = (c: string, sh = 60, spec = "#ffffff", o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: spec, shininess: sh, ...o }));
const basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ toneMapped: true, ...o });
// ---------------- helpers ----------------
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, seg = 8) => {
  const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m, false);
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
};
const tube = (pts: THREE.Vector3[], r: number, m: THREE.Material) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 8, false), m, false);
/** a rounded-rectangle shape (w x h, corner r) centred at the origin, with optional rounded-rect holes [w, h, r] */
const rrShape = (w: number, h: number, r: number, hole?: [number, number, number]) => {
  const path = (P: THREE.Shape | THREE.Path, w2: number, h2: number, r2: number) => {
    const x0 = -w2 / 2, y0 = -h2 / 2;
    P.moveTo(x0 + r2, y0); P.lineTo(x0 + w2 - r2, y0); P.quadraticCurveTo(x0 + w2, y0, x0 + w2, y0 + r2); P.lineTo(x0 + w2, y0 + h2 - r2);
    P.quadraticCurveTo(x0 + w2, y0 + h2, x0 + w2 - r2, y0 + h2); P.lineTo(x0 + r2, y0 + h2); P.quadraticCurveTo(x0, y0 + h2, x0, y0 + h2 - r2);
    P.lineTo(x0, y0 + r2); P.quadraticCurveTo(x0, y0, x0 + r2, y0);
  };
  const s = new THREE.Shape(); path(s, w, h, r);
  if (hole) { const p = new THREE.Path(); path(p, hole[0], hole[1], hole[2]); s.holes.push(p); }
  return s;
};
/** an extruded rounded slab: front face at z = 0, back at z = -d (bevelled) */
const slab = (w: number, h: number, d: number, r: number, m: THREE.Material | THREE.Material[], hole?: [number, number, number], bev = 0.006) => {
  const g = new THREE.ExtrudeGeometry(rrShape(w - 2 * bev, h - 2 * bev, Math.max(0.001, r - bev), hole), { depth: d - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -d + bev);
  return mesh(g, m);
};

const ink = lam("#241726"), chrome = pho("#c8ccd8", 90, "#ffffff");
export type TvParts = { tvMat: THREE.MeshBasicMaterial; ringMat: THREE.MeshBasicMaterial; consoleRing: THREE.MeshBasicMaterial; tvImg: THREE.Mesh };
/** build the TV + console into R: TV_AT/TV_YAW/TV_SIZE as props.ts; `tex` = the game screen texture; CONSOLE_AT = the console top centre */
export function buildTv(R: THREE.Group, TV_AT: V3, TV_YAW: number, TV_SIZE: [number, number], tex: THREE.Texture, glassTex: THREE.Texture, glass2: THREE.Texture, CONSOLE_AT: V3): TvParts {
  let ringMat!: THREE.MeshBasicMaterial, consoleRing!: THREE.MeshBasicMaterial, tvMat!: THREE.MeshBasicMaterial, tvImg!: THREE.Mesh;
  {
      // the TV: a group on the screen centre, local +z = the screen normal
      const tv = new THREE.Group(); tv.position.set(...TV_AT); tv.rotation.y = TV_YAW; R.add(tv);
      const [sw, sh] = TV_SIZE, caseW = 0.8, caseH = 0.56, cy = -0.038; // the case: the screen sits high, the speaker strip below
      const body = slab(caseW, caseH, 0.34, 0.07, pho("#e8743a", 40, "#ffe0c8")); body.position.set(0, cy, -0.012); tv.add(body);
      const bez = slab(sw + 0.07, sh + 0.07, 0.03, 0.035, pho("#f4e8cc", 30), [sw - 0.004, sh - 0.004, 0.022], 0.004); bez.position.set(0, 0, 0.018); tv.add(bez);
      const back = slab(0.5, 0.36, 0.2, 0.08, pho("#c8602a", 30)); back.position.set(0, cy + 0.02, -0.35); tv.add(back);
      // speaker grille + knobs on the strip under the screen
      const grille = mesh(new THREE.PlaneGeometry(0.34, 0.06), lam("#5a2a14"), false); grille.position.set(-0.12, -0.255, -0.0105); tv.add(grille);
      for (let i = 0; i < 5; i++) { const sl = mesh(new THREE.BoxGeometry(0.3, 0.006, 0.004), lam("#f4e8cc"), false); sl.position.set(-0.12, -0.279 + i * 0.012, -0.008); tv.add(sl); }
      for (const [x, c] of [[0.17, "#f4e8cc"], [0.27, "#f4e8cc"]] as [number, string][]) {
        const k = mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.03, 18), pho(c, 50), false); k.rotation.x = Math.PI / 2; k.position.set(x, -0.255, 0.003); tv.add(k);
        const n = mesh(new THREE.BoxGeometry(0.006, 0.03, 0.006), ink, false); n.position.set(x, -0.25, 0.019); n.rotation.z = x > 0.2 ? 0.6 : -0.4; tv.add(n);
      }
      // the power LED on the case (red: on with the TV)
      ringMat = basic({ color: new THREE.Color(2.2, 0.4, 0.3) });
      const led = mesh(new THREE.CircleGeometry(0.008, 12), ringMat, false); led.position.set(0.345, -0.255, -0.0105); tv.add(led);
      // rabbit-ear antenna
      const ant = new THREE.Group(); ant.position.set(0, cy + caseH / 2 - 0.004, -0.17); tv.add(ant);
      const baseA = mesh(new THREE.SphereGeometry(0.045, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), pho("#3a3440", 40)); ant.add(baseA);
      for (const s of [-1, 1]) {
        const tip = V(s * 0.16, 0.34, -0.02);
        ant.add(beam(V(0, 0.03, 0), tip, 0.004, chrome));
        const ball = mesh(new THREE.SphereGeometry(0.011, 10, 8), chrome, false); ball.position.copy(tip); ant.add(ball);
      }
      // (the case's bottom sits 2 mm over the stand top, world y 0.3)
      // the screen: dark glass behind, the image plane on top (it collapses to a line on "off")
      const glass = mesh(new THREE.PlaneGeometry(sw, sh), basic({ color: "#06040c" }), false); glass.position.z = -0.002; tv.add(glass);
      tvMat = basic({ map: tex });
      tvImg = mesh(new THREE.PlaneGeometry(sw, sh), tvMat, false); tv.add(tvImg);
      // CRT scanline / pixel-grid mask + a faint glass sheen over the image (NOINK, transparent)
      for (const [m, dz] of [[glassTex, 0.0012], [glass2, 0.0024]] as [THREE.Texture, number][]) {
        const o = mesh(new THREE.PlaneGeometry(sw, sh), basic({ map: m, transparent: true, depthWrite: false }), false); o.position.z = dz; o.layers.set(NOINK); o.renderOrder = 2; tv.add(o);
      }
      // the game console on the rug: a rounded slab, a glowing ring on top, a cable back under BEAN
      const con = new THREE.Group(); con.position.set(...CONSOLE_AT); con.rotation.y = -0.35; R.add(con);
      const cb = slab(0.24, 0.17, 0.05, 0.04, pho("#2a2c36", 60, "#8a8ca0")); cb.rotation.x = -Math.PI / 2; con.add(cb);
      const ringM = basic({ color: new THREE.Color(0.4, 1.6, 2.0) });
      const ring = mesh(new THREE.TorusGeometry(0.045, 0.006, 8, 32), ringM, false); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; con.add(ring);
      consoleRing = ringM;
      const pad = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 24), pho("#3a3c48", 80), false); pad.position.y = 0.001; con.add(pad);
      R.add(tube([V(CONSOLE_AT[0] - 0.06, 0.03, CONSOLE_AT[2] - 0.06), V(0.33, 0.022, -0.3), V(0.35, 0.022, -0.58), V(0.12, 0.022, -0.66), V(-0.15, 0.022, -0.72)], 0.008, lam("#2a2c36")));
  }
  return { tvMat, ringMat, consoleRing, tvImg };
}

// (headrush) the CRT overlay textures, moved here from door/props_game.ts (186 x 108 cell grid)
const GW = 186, GH = 108;
export const crtMask = () => {
  const cv = document.createElement("canvas"); cv.width = GW * 4; cv.height = GH * 4; const g = cv.getContext("2d")!;
  for (let y = 0; y < GH; y++) { g.fillStyle = "rgba(10,6,24,0.20)"; g.fillRect(0, y * 4 + 3, GW * 4, 1); g.fillStyle = "rgba(10,6,24,0.07)"; g.fillRect(0, y * 4 + 2, GW * 4, 1); }
  for (let x = 0; x < GW; x++) { g.fillStyle = "rgba(10,6,24,0.10)"; g.fillRect(x * 4 + 3, 0, 1, GH * 4); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
export const crtSheen = () => {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 296; const g = cv.getContext("2d")!;
  const v = g.createRadialGradient(256, 148, 120, 256, 148, 330); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(6,3,16,0.42)"); g.fillStyle = v; g.fillRect(0, 0, 512, 296);
  g.save(); g.beginPath(); g.moveTo(22, 20); g.quadraticCurveTo(150, 8, 250, 14); g.lineTo(210, 34); g.quadraticCurveTo(110, 36, 30, 52); g.closePath(); g.fillStyle = "rgba(255,255,255,0.09)"; g.fill(); g.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
