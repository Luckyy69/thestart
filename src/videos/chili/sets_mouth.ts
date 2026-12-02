// OWNER: agent a (sets). INSIDE BEAN's MOUTH (local to MOUTH, sets_layout MOUTHD; shot 2 "mouth"), lit by the WORLD rig (bridge
// two-tone + the world sun's shadow map): the low sun stands BEHIND the cameras (looks SUN_BEARING mouth: in through the lips),
// so the only direct light inside is the long warm LANE of sun the lips gate lets in down the middle of the tongue (long
// papillae shadows, the hero alarm box in the light) while the cheeks, molars and palate sit in plum-blue shade. Cute, glossy,
// never gross:
//   THE LIPS GATE (portal 1 inn face, MGATE_L / MGATE_W): an elliptical opening (W x 0.75 W, fx_port drawMouthFace's shape) in
//     a big FACE WALL of BEAN's skin (28 x 18 m, plain: no other feature within the dissolve frame), rosy glossy LIPS round it
//     (drawMouthFace's lip colour + an ink rim), the UPPER TEETH row hanging in its top (the white band of the drawing).
//   THE TONGUE LANDSCAPE: a rolling pink plain (TONGUE_PAL) crowned at y 0 (LEVEL discs under interior's alarm boxes +
//     the burglar's lane), the midline GROOVE, ~2000 PAPILLAE bumps (fungiform dots lighter), a V of big circumvallate bumps at
//     the back, a wet sheen (Phong); its sides round down into the gum troughs.
//   THE TEETH: big glossy MOLAR cliffs both sides on pink gum ridges; THE PALATE: a ridged vault overhead (rugae at the front);
//   THE THROAT: the palatal arches, the UVULA, a dark throat hole far back (fog: a cool plum haze).
// Keep MOUTHD's camera space EMPTY (|x| < 0.9, y 0.4 .. 2.0, z -0.2 .. 9) and the alarm spots level.
import * as THREE from "three";
import { MOUTH, TONGUE_PAL, ALARM_BOX_L, BURGLAR_L, ALARM_N, alarmPoint } from "./story";
import { MOUTHD } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, ellPts, rectPts, sweepZ } from "./sets_kit";
import { hm, hp, vn, sm, heightGrid } from "./sets_mat";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const D = MOUTHD, GX = D.gate[0], GY = D.gate[1], GZ = D.gate[2], GA = D.gateW / 2, GB = (D.gateW * 0.75) / 2;
const TAU = Math.PI * 2;
/** the level spots (x, z, flat radius, blend): the hero alarm box, the burglar's kneel spot + his lane, the field alarms */
const FLAT: [number, number, number, number][] = [
  [ALARM_BOX_L[0], ALARM_BOX_L[2], 0.62, 0.5], [BURGLAR_L[0], BURGLAR_L[2], 0.42, 0.4], [-0.9, -0.05, 0.4, 0.4], [-1.6, 0.1, 0.4, 0.4],
  ...Array.from({ length: ALARM_N }, (_, i) => { const p = alarmPoint(i); return [p[0] - MOUTH[0], p[2] - MOUTH[2], 0.45, 0.45] as [number, number, number, number]; }),
];
/** 0 on a level spot .. 1 free to roll */
const freeK = (x: number, z: number) => { let k = 1; for (const [fx, fz, r, b] of FLAT) k = Math.min(k, sm((Math.hypot(x - fx, z - fz) - r) / b)); return k; };
/** the tongue's surface height (local) */
export const tongueY = (x: number, z: number) => {
  const ax = Math.abs(x), roll = (vn(x / 1.25 + 3.1, z / 1.4) - 0.5) * 0.16 + (vn(x / 0.55, z / 0.6 + 7) - 0.5) * 0.04;
  const groove = -0.045 * Math.exp(-((x / 0.2) ** 2)) * sm((4.6 - z) / 1.2);
  const k = freeK(x, z);
  let y = (roll + groove) * k;
  y -= 0.75 * sm((ax - 2.55) / 1.1);                      // the sides round down into the gum troughs
  y -= 0.55 * sm((z - 5.15) / 0.75);                      // the tip rounds down under the lower lip
  y -= 2.4 * sm((-10.4 - z) / 2.6);                       // the back dips into the throat
  return y;
};

// ---------------------------------------------------------------- textures
/** the tongue's paint: soft mottling, tiny papilla dots, wet streaks (1 tile = 2 m) */
const tongueTex = () => ctex("chMoTongue", 1024, 1024, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 120; i++) { const x = r() * 1024, y = r() * 1024, s = 30 + 90 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,236,240" : "214,120,140"},0.22)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  for (let i = 0; i < 2600; i++) { const x = r() * 1024, y = r() * 1024, s = 1.5 + 3 * r(); g.fillStyle = r() < 0.7 ? "rgba(255,220,228,0.7)" : "rgba(200,96,120,0.45)"; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.lineCap = "round";
  for (let i = 0; i < 40; i++) { const x = r() * 1024, y = r() * 1024, L = 40 + 120 * r(); g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3 + 4 * r(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * 0.5, y + (r() - 0.5) * 30, x + L, y + (r() - 0.5) * 20); g.stroke(); }
});
/** the face wall's skin: plain, with a faint warm mottle (no features) */
const skinTex = () => ctex("chMoSkin", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, s = 40 + 90 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,250,244" : "236,200,180"},0.18)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
});
/** the throat hole: a soft dark well (radial gradient to near black) */
const throatTex = () => ctex("chMoThroat", 512, 512, (g) => {
  const gr = g.createRadialGradient(256, 270, 20, 256, 256, 256);
  gr.addColorStop(0, "#12040a"); gr.addColorStop(0.45, "#2a0816"); gr.addColorStop(0.75, "#5a1830"); gr.addColorStop(1, "#a8485e");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
});

export class MouthShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root, r = rng(4101);
    R.position.set(...MOUTH);
    const b = new Bat(), nc = new Bat(), stip = new Bat();
    const plain = hm("chMoPlainV", { vertexColors: true, side: THREE.DoubleSide });
    const gloss = hp("chMoGlossV", { vertexColors: true, shininess: 60, specular: "#ffe8e8" });
    const tooth = hp("chMoTooth", { vertexColors: true, shininess: 90, specular: "#ffffff" });
    // ================================================== THE FACE WALL (BEAN's skin) with the elliptical LIPS GATE
    {
      const skin = hm("chMoSkinM", { map: skinTex(), vertexColors: true });
      const wall = shapeWall(rectPts(-14, 14, -6, 12), [ellPts(GX, GY, GA, GB, 96)], (u, v) => V3(u, v, GZ));
      const uv = wall.getAttribute("uv") as THREE.BufferAttribute, p = wall.getAttribute("position") as THREE.BufferAttribute;
      const cl = new Float32Array(p.count * 3), base = new THREE.Color("#ffe2c2"), rose = new THREE.Color("#ffc4b0"), c = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i); uv.setXY(i, x / 6, y / 6);
        const e = Math.hypot((x - GX) / GA, (y - GY) / GB);
        c.copy(base).lerp(rose, 0.55 * Math.exp(-((e - 1) ** 2) * 1.6)); cl.set([c.r, c.g, c.b], i * 3);
      }
      wall.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      const m = new THREE.Mesh(wall, skin); m.receiveShadow = true; m.castShadow = true; R.add(m);
      // the reveal behind the opening (skin -> inner-lip pink, so no gap shows at the rim from any dive angle)
      const ring0 = ellPts(GX, GY, GA, GB, 96), ring1 = ellPts(GX, GY, GA * 1.5, GB * 1.6, 96);
      const funnel = (a: THREE.Vector2[], c2: THREE.Vector2[], za: number, zb: number) => {
        const pos: number[] = [];
        for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; for (const [P, z] of [[a[i], za], [a[j], za], [c2[j], zb], [a[i], za], [c2[j], zb], [c2[i], zb]] as [THREE.Vector2, number][]) pos.push(P.x, P.y, z); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
      };
      b.add(funnel(ring0, ring1, GZ - 0.02, GZ - 0.9), plain, undefined, "#e07a8a");
      // THE LIPS: a glossy rosy tube round the opening (the drawing's lip stroke: 0.07 W) + a soft highlight ridge on top
      const lipPts = ellPts(GX, GY, GA, GB, 120).map((q) => V3(q.x, q.y, GZ + 0.05));
      const lipC = new THREE.CatmullRomCurve3(lipPts, true);
      b.add(new THREE.TubeGeometry(lipC, 240, 0.13, 14, true), hp("chMoLip", { color: "#d8606a", shininess: 55, specular: "#ffd8d8" }), undefined, "#ffffff");
      // the UPPER TEETH (the drawing's white band across 0.72 W at the top of the opening)
      for (let i = 0; i < 6; i++) {
        const x = -1.05 + i * 0.42, w = i === 2 || i === 3 ? 0.4 : 0.37;
        b.rbox(tooth, w, 0.75, 0.22, 0.08, TRS(x, 2.38 + 0.375, GZ - 0.18), "#fff8ec", 3);
      }
      b.add(new THREE.BoxGeometry(2.8, 0.5, 0.5), plain, TRS(0, 3.05, GZ - 0.3), "#f08a98");          // the gum above them (hidden)
      // the lower lip's inside + the chin floor (closes the gap under the tongue tip)
      b.box(plain, -GA - 0.4, -1.2, GZ - 0.6, GA + 0.4, GY - GB - 0.02, GZ - 0.05, "#e47a8c");
    }
    // ================================================== THE TONGUE LANDSCAPE (+ the gum floor out to the cheeks)
    {
      const xs: number[] = []; for (let x = -6; x <= 6 + 1e-6; x += 0.06) xs.push(+x.toFixed(3));
      const zs: number[] = []; for (let z = GZ - 0.4; z >= -14.5; z -= 0.08) zs.push(+z.toFixed(3));
      const fill = new THREE.Color(TONGUE_PAL.fill), papC = new THREE.Color(TONGUE_PAL.papilla), floor = new THREE.Color("#c8607a"), deep = new THREE.Color("#8a2a48");
      const g = heightGrid(xs, zs, tongueY, (x, z, y, c) => {
        const ax = Math.abs(x), n = vn(x * 2.2, z * 2.2);
        c.copy(fill).lerp(papC, 0.18 * n);
        c.lerp(floor, sm((ax - 2.7) / 0.8));                                                    // the gum trough
        c.multiplyScalar(1 - 0.18 * Math.exp(-((x / 0.16) ** 2)) * sm((4.6 - z) / 1.2));     // the groove reads darker
        c.lerp(deep, sm((-y - 0.6) / 1.8) * 0.8);                                               // into the throat
      }, 2);
      const m = new THREE.Mesh(g, hp("chMoTongueM", { map: tongueTex(), vertexColors: true, shininess: 38, specular: "#7a5a60" }));
      m.receiveShadow = true; m.castShadow = true; R.add(m);
      // PAPILLAE: soft round bumps, sparse + inked (fungiform: lighter, they throw the long low-sun shadows) over a dense
      // un-inked stipple of tiny ones (texture, no grit); never on the level spots
      const hemi = new THREE.SphereGeometry(1, 12, 6, 0, TAU, 0, Math.PI / 2);
      for (let i = 0; i < 1700; i++) {
        const x = (r() - 0.5) * 5.4, z = GZ - 0.6 - r() * 16.2, k = freeK(x, z);
        if (k < 0.7 || Math.abs(x) > 2.7) continue;
        const big = r() < 0.1, rad = big ? 0.032 + 0.02 * r() : 0.018 + 0.014 * r(), y = tongueY(x, z);
        (big ? b : stip).add(hemi, gloss, TRS(x, y - rad * 0.25, z, r() * 3, 0, 0, [rad, rad * (big ? 1.05 : 0.7), rad]), big ? (r() < 0.5 ? "#ffa8b6" : "#ffb4c0") : (r() < 0.5 ? "#f8a0ae" : "#ffb0bc"));
      }
      // the V of big circumvallate papillae at the back
      for (let i = 0; i < 9; i++) { const s = i - 4, x = s * 0.42, z = -8.6 - Math.abs(s) * -0.28 - 0.0, y = tongueY(x, z); b.add(hemi, gloss, TRS(x, y - 0.03, z + Math.abs(s) * 0.3, 0, 0, 0, [0.16, 0.12, 0.16]), "#ffb0c0"); b.torus(gloss, 0.19, 0.03, TRS(x, y + 0.005, z + Math.abs(s) * 0.3, 0, Math.PI / 2), "#d8708a"); }
    }
    // ================================================== THE MOLARS on gum ridges (both sides) + front teeth by the gate
    {
      const gum = hp("chMoGum", { vertexColors: true, shininess: 40, specular: "#ffd8e0" });
      for (const s of [-1, 1]) {
        const pts: THREE.Vector3[] = []; for (let z = 5.6; z >= -11.6; z -= 0.8) pts.push(V3(s * (3.95 + 0.1 * Math.sin(z * 0.4)), -0.15, z));
        b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.85, 16, false), gum, TRS(0, 0, 0, 0, 0, 0, 1), "#f08896");
        for (let k = 0; k < 11; k++) {
          const z = 4.7 - k * 1.52, w = 1.45 - (k < 2 ? 0.25 : 0), h = 1.55 + 0.15 * r() - (k < 2 ? 0.25 : 0), d = 1.3 - (k < 2 ? 0.3 : 0), x = s * (4.0 + 0.08 * (r() - 0.5));
          const yaw = (r() - 0.5) * 0.12, tilt = s * (0.06 + 0.06 * r());
          const M = TRS(x, 0.25 + h / 2, z, yaw, 0, -tilt);
          b.rbox(tooth, w, h, d, 0.32, M, k % 2 ? "#fff8ec" : "#fffaf2", 4);
          for (const [cx, cz] of [[-0.3, -0.28], [0.3, -0.28], [-0.3, 0.28], [0.3, 0.28]]) b.add(new THREE.SphereGeometry(0.3, 12, 8), tooth, M.clone().multiply(TRS(cx * w / 1.45, h / 2 - 0.12, cz * d / 1.3, 0, 0, 0, [1, 0.55, 1])), "#fffbf4");
        }
      }
    }
    // ================================================== THE PALATE (a ridged vault overhead) + the cheeks
    {
      const prof: [number, number][] = [];
      for (let i = 0; i <= 28; i++) { const u = -1 + (2 * i) / 28, x = u * 6.2, y = 4.6 - 4.4 * Math.pow(Math.abs(u), 2.4); prof.push([x, Math.max(0.0, y)]); }
      const pal = sweepZ(prof, GZ - 0.2, -13.2, 40);
      const pp = pal.getAttribute("position") as THREE.BufferAttribute, cl = new Float32Array(pp.count * 3), c = new THREE.Color(), top = new THREE.Color("#f2a0ae"), side = new THREE.Color("#d86a84");
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), z = pp.getZ(i); c.copy(top).lerp(side, sm(Math.abs(x) / 5.5)).multiplyScalar(1 - 0.25 * sm((-z - 6) / 6)); cl.set([c.r, c.g, c.b], i * 3); }
      pal.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      const pm = new THREE.Mesh(pal, hm("chMoPalate", { vertexColors: true, side: THREE.DoubleSide })); pm.receiveShadow = true; R.add(pm);
      // the rugae: soft transverse ridges on the front of the palate + the midline raphe
      for (let k = 0; k < 6; k++) {
        const z = 4.4 - k * 0.75, pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 12; i++) { const u = -1 + (2 * i) / 12, x = u * (1.6 - k * 0.12), y = 4.6 - 4.4 * Math.pow(Math.abs(x / 6.2), 2.4) - 0.03; pts.push(V3(x, y, z + 0.25 * Math.cos(u * 2) * (u < 0 ? 1 : 1))); }
        nc.tube(plain, pts, 0.07, 24, "#f8b4c0", 8);
      }
      // (qa) the midline raphe is gone: seen end-on along the dive it inked into a thin 'wire' hanging from the top of the frame
    }
    // ================================================== THE THROAT: the arches, the UVULA, the dark well
    {
      const arch = hp("chMoArch", { vertexColors: true, shininess: 30, specular: "#ffc8d0" });
      for (const [z, rr, col] of [[-11.2, 2.6, "#e07890"], [-12.0, 2.2, "#c85a76"]] as [number, number, string][]) b.add(new THREE.TorusGeometry(rr, 0.35, 12, 40, Math.PI), arch, TRS(0, 1.6, z, 0, 0, 0, [1.25, 1.1, 1]), col);
      b.lathe(arch, [[0.001, -0.62], [0.16, -0.58], [0.22, -0.4], [0.2, -0.1], [0.14, 0.3], [0.12, 0.9], [0.001, 0.95]], TRS(0, 3.75, -11.4), 20, "#f08aa0");
      const back = shapeWall(rectPts(-7, 7, -3, 5.5), [], (u, v) => V3(u, v, -13.1));
      const bm = new THREE.Mesh(back, hm("chMoBack", { color: "#6a2038" })); R.add(bm);
      const well = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: throatTex(), fog: true }));
      well.position.set(0, 1.1, -13.05); well.scale.set(2.6, 2.1, 1); R.add(well);
    }
    b.build(R, true); nc.build(R, false); stip.build(R, false, NOINK);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static: the alarm lights are lightfx + body */ }
}
