// OWNER: sets agent. 1704: the candle-lit baroque ANATOMY ROOM at DUSK (shot 5), local to BOLOGNA = (2000,0,0).
// Cosy-creepy-funny: diagonal terracotta + cream tiles, dark walnut wainscot, ochre limewash, stone pilasters, a shallow
// barrel VAULT with tie beams. The back wall (a lunette) holds the round OCULUS (OCULUS_AT, stone surround + keystones,
// a wrought-iron rose: a ring + 8 spokes) full of a deep crimson-orange low SUN over the silhouettes of a generic old
// Italian town (domes, a campanile, roofs, cypresses, swallows): vector geometry + an analytic sky shader, so it stays
// razor sharp at the portal 1 landing (~0.6 m, fov 50). Above it the date stone (props). Left: a framed ear ENGRAVING
// and a giant wooden anatomical EAR MODEL on a pedestal (gag). Right: a crimson velvet DRAPE and the anatomy SKELETON
// wearing its own little powdered wig (gag). Candles at CANDLES (side table with the quill + inkwell, a jar cabinet,
// the reading stand's arm, two tall torcheres), bookcases of old leather books + labelled jars, the patient's
// three-legged STOOL, the READING STAND (the book on it is props').
// Light: its OWN shader rig: the crimson dusk sun through the oculus (round aperture), 5 flickering candle lights
// (candleFlicker), a crimson glow round the oculus, deep indigo shade; "reveal": every candle but REVEAL_CANDLE snuffs.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { BOLOGNA, Look, SPLAT_L } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, LSet, lset, imat, setLights, setAperture, ellPts, shapeWall, rectPts, sweepZ, curtain, uvPlane, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import { ROOM_B, BACK_Z, OCULUS_R, STOOL_AT, STAND_AT, CANDLES, worldSun, rigAt } from "./sets_layout";
import { candleK, REVEAL_CANDLE } from "./lightfx_candle";

const B = ROOM_B, O = BOLOGNA;
const L = (p: number[]) => v3(p[0] - O[0], p[1] - O[1], p[2] - O[2]);
/** the vault: springs at y SPRING on the side walls, crown at ROOM_B.h; circle (centre y VC, radius VR) */
const SPRING = 3.2, VR = (B.x1 ** 2 + (B.h - SPRING) ** 2) / (2 * (B.h - SPRING)), VC = B.h - VR;
const vaultY = (x: number) => VC + Math.sqrt(Math.max(0, VR * VR - x * x));
const OC = { x: 0, y: 2.1 }; // the oculus centre (local; == OCULUS_L)
const WAIN = 1.1; // the walnut wainscot height

type Rig = { au: C3; ad: C3; sun: C3; occ: C3; fill: C3; sky: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // THE TURN: dusk; a low crimson sun through the oculus, warm candle pools, deep indigo shade
  bologna: { au: [0.07, 0.07, 0.19], ad: [0.09, 0.045, 0.05], sun: [3.8, 1.25, 0.65], occ: [0.55, 0.16, 0.1], fill: [0.035, 0.04, 0.1], sky: 1 },
  // "He invented it...": the room drops to ONE candle (the stand's), the oculus dims, the shade goes near-black
  reveal: { au: [0.012, 0.012, 0.04], ad: [0.015, 0.008, 0.012], sun: [1.2, 0.32, 0.18], occ: [0.07, 0.02, 0.015], fill: [0.004, 0.005, 0.016], sky: 0.5 },
};

/** an ear outline (local metres, ~0.62 tall, the helix on the left, the lobe at the bottom), as a closed curve */
const earCurve = () => {
  const s = new THREE.Shape();
  s.moveTo(0.03, -0.31);
  s.bezierCurveTo(-0.2, -0.3, -0.25, 0.2, -0.02, 0.31);
  s.bezierCurveTo(0.17, 0.36, 0.25, 0.1, 0.13, 0.0);
  s.bezierCurveTo(0.1, -0.03, 0.16, -0.1, 0.13, -0.17);
  s.bezierCurveTo(0.11, -0.25, 0.09, -0.31, 0.03, -0.31);
  return s;
};
/** the town silhouette layers behind the oculus: closed outlines (local x, y) */
const townShapes = (far: boolean): THREE.Shape[] => {
  const out: THREE.Shape[] = [];
  const poly = (pts: number[][]) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); out.push(s); return s; };
  if (far) {
    // far: rolling roofs, a big DOME with a lantern, a slim tower
    const base = 1.55, pts: number[][] = [[-3, 0], [-3, base + 0.1]];
    let x = -3;
    const r = (k: number) => 0.5 + 0.5 * Math.sin(k * 12.9898 + 3.1);
    for (let k = 0; x < 3; k++) { const w = 0.25 + r(k) * 0.3, h = base + 0.05 + r(k + 7) * 0.22; pts.push([x, h], [x + w * 0.5, h + 0.12], [x + w, h]); x += w; }
    pts.push([3, base], [3, 0]);
    poly(pts);
    const dome = new THREE.Shape(); const dx = 0.95, dy = base + 0.18;
    dome.moveTo(dx - 0.45, 0); dome.lineTo(dx - 0.45, dy + 0.15); dome.lineTo(dx - 0.36, dy + 0.15); dome.absarc(dx, dy + 0.15, 0.36, Math.PI, 0, true);
    dome.lineTo(dx + 0.45, dy + 0.15); dome.lineTo(dx + 0.45, 0); dome.closePath(); out.push(dome);
    poly([[dx - 0.06, dy + 0.48], [dx + 0.06, dy + 0.48], [dx + 0.06, dy + 0.62], [dx, dy + 0.72], [dx - 0.06, dy + 0.62]]);
    poly([[-1.55, 0], [-1.55, 2.35], [-1.47, 2.46], [-1.39, 2.35], [-1.39, 0]]);
    poly([[1.9, 0], [1.9, 2.15], [2.0, 2.28], [2.1, 2.15], [2.1, 0]]);
  } else {
    // near: a jumble of tiled roofs + chimneys, a CAMPANILE (belfry arch cut through), two cypresses, a small dome
    const pts: number[][] = [[-3, 0], [-3, 1.62], [-2.4, 1.62], [-2.1, 1.78], [-1.8, 1.62], [-1.3, 1.62], [-1.3, 1.7], [-1.22, 1.7], [-1.22, 1.62],
      [-0.8, 1.62], [-0.55, 1.74], [-0.3, 1.6], [0.05, 1.6], [0.3, 1.72], [0.55, 1.58], [0.62, 1.58], [0.62, 1.66], [0.69, 1.66], [0.69, 1.58],
      [1.1, 1.58], [1.4, 1.75], [1.7, 1.58], [3, 1.58], [3, 0]];
    poly(pts);
    const t = new THREE.Shape(), tx = -0.62, tw = 0.13, top = 2.38;
    t.moveTo(tx - tw, 0); t.lineTo(tx - tw, top); t.lineTo(tx - tw - 0.025, top); t.lineTo(tx, top + 0.24); t.lineTo(tx + tw + 0.025, top); t.lineTo(tx + tw, top); t.lineTo(tx + tw, 0); t.closePath();
    const hole = new THREE.Path(); hole.moveTo(tx - 0.06, top - 0.24); hole.lineTo(tx + 0.06, top - 0.24); hole.lineTo(tx + 0.06, top - 0.1); hole.absarc(tx, top - 0.1, 0.06, 0, Math.PI, false); hole.closePath();
    t.holes.push(hole); out.push(t);
    poly([[tx - tw - 0.02, top - 0.27], [tx + tw + 0.02, top - 0.27], [tx + tw + 0.02, top - 0.25], [tx - tw - 0.02, top - 0.25]]);
    for (const [cx, h, w] of [[0.28, 2.18, 0.075], [0.42, 2.02, 0.06], [-1.95, 2.1, 0.07]]) {
      const c = new THREE.Shape(); c.moveTo(cx - w, 1.6); c.bezierCurveTo(cx - w * 1.4, 1.8, cx - w * 0.6, h - 0.15, cx, h); c.bezierCurveTo(cx + w * 0.6, h - 0.15, cx + w * 1.4, 1.8, cx + w, 1.6); c.closePath(); out.push(c);
    }
    const d = new THREE.Shape(), ddx = 1.25, ddy = 1.7; d.moveTo(ddx - 0.2, 1.5); d.lineTo(ddx - 0.2, ddy); d.absarc(ddx, ddy, 0.2, Math.PI, 0, true); d.lineTo(ddx + 0.2, 1.5); d.closePath(); out.push(d);
    poly([[ddx - 0.025, ddy + 0.18], [ddx + 0.025, ddy + 0.18], [ddx, ddy + 0.3]]);
    // three swallows (little ticks) high in the sky
    for (const [bx, by, s] of [[0.32, 2.62, 1], [0.48, 2.7, 0.8], [-0.2, 2.78, 0.7]]) poly([[bx - 0.05 * s, by + 0.02 * s], [bx, by], [bx + 0.05 * s, by + 0.025 * s], [bx, by + 0.008 * s]]);
  }
  return out;
};

export class Bologna {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = []; flames: THREE.Mesh[] = []; flameMats: THREE.MeshBasicMaterial[] = []; skyMat: THREE.ShaderMaterial; townMats: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root, S = this.S;
    R.position.set(...O);
    const b = new Bat(), fu = new Bat(), cs = new Bat(), nk = new Bat();
    const tiles = imat(S, { map: TX.tileTex(), spec: 60, specK: 0.35 }), lime = imat(S, { map: TX.limeTex(), rep: [0.8, 0.8] });
    const wain = imat(S, { map: TX.walnutPanelTex(), rep: [1 / 0.7, 1 / WAIN], spec: 50, specK: 0.3 });
    const grain = TX.grainTex(), walnut = imat(S, { map: grain, spec: 60, specK: 0.35 }), stone = imat(S, { map: TX.blockTex(), rep: [1.2, 1.2] });
    const brass = imat(S, { spec: 80, specK: 1.3, rim: 0.3 }), iron = imat(S, { spec: 70, specK: 0.6 }), wax = imat(S, { spec: 30, specK: 0.3, self: [0.12, 0.09, 0.05], rim: 0.3 });
    const glass = imat(S, { spec: 120, specK: 1.4, self: [0.05, 0.06, 0.05], rim: 0.5 }), gloss = imat(S, { spec: 80, specK: 0.5 }), velvet = imat(S, { map: TX.velvetTex(), col: "#a8182a", rim: 0.45 });
    const paint = imat(S, { spec: 50, specK: 0.35, rim: 0.2 });
    const WAL = "#6a3a1e", WALD = "#3a1e0e", OCHRE = "#e8c89a", STONE = "#e8dcc4", GOLD = "#d8a83a";
    // ---------------- floor, walls, vault ----------------
    b.add(flat(B.x0, B.z0, B.x1, B.z1, 0), tiles);
    const lun = (z: number, holes: THREE.Vector2[][]) => {
      const pts: THREE.Vector2[] = [new THREE.Vector2(B.x0, WAIN), new THREE.Vector2(B.x1, WAIN)];
      for (let k = 0; k <= 24; k++) { const x = B.x1 - (k / 24) * (B.x1 - B.x0); pts.push(new THREE.Vector2(x, vaultY(x))); }
      return shapeWall(pts, holes, (u, v) => v3(u, v, z));
    };
    const hull = new Bat(); // the back wall (with the REAL oculus hole) casts into the world shadow map
    hull.add(lun(BACK_Z, [ellPts(OC.x, OC.y, OCULUS_R, OCULUS_R, 64)]), lime, undefined, OCHRE);
    hull.add(shapeWall(rectPts(B.x0, B.x1, 0, WAIN), [], (u, v) => v3(u, v, BACK_Z)), wain);
    b.add(lun(B.z1, []), lime, undefined, OCHRE); b.add(shapeWall(rectPts(B.x0, B.x1, 0, WAIN), [], (u, v) => v3(u, v, B.z1)), wain);
    for (const x of [B.x0, B.x1]) {
      b.add(shapeWall(rectPts(B.z0, B.z1, WAIN, SPRING), [], (u, v) => v3(x, v, u)), lime, undefined, OCHRE);
      b.add(shapeWall(rectPts(B.z0, B.z1, 0, WAIN), [], (u, v) => v3(x, v, u)), wain);
    }
    { // the vault (lime, a little lighter) + painted ribs + walnut tie beams
      const prof: [number, number][] = [];
      for (let k = 0; k <= 28; k++) { const x = B.x0 + (k / 28) * (B.x1 - B.x0); prof.push([x, vaultY(x)]); }
      b.add(sweepZ(prof, B.z0, B.z1, 1), lime, undefined, "#f0dcc0");
      for (const z of [-2.0, -0.3, 1.5]) {
        fu.add(sweepZ(prof.map(([x, y]) => [x * 0.999, y - 0.03]), z - 0.09, z + 0.09), stone, undefined, "#d8c8a8");
        cs.box(walnut, B.x0, SPRING - 0.16, z - 0.09, B.x1, SPRING + 0.02, z + 0.09, WALD);
        for (const s of [-1, 1]) cs.box(walnut, s * B.x1 - 0.12 * s, SPRING - 0.5, z - 0.08, s * B.x1, SPRING - 0.14, z + 0.08, WALD); // corbels
      }
    }
    // cornice, wainscot cap rail, skirting (all four walls)
    const rails = (y0: number, y1: number, d: number, col: string, mat: THREE.Material) => {
      fu.box(mat, B.x0, y0, BACK_Z, B.x1, y1, BACK_Z + d, col); fu.box(mat, B.x0, y0, B.z1 - d, B.x1, y1, B.z1, col);
      fu.box(mat, B.x0, y0, B.z0, B.x0 + d, y1, B.z1, col); fu.box(mat, B.x1 - d, y0, B.z0, B.x1, y1, B.z1, col);
    };
    rails(WAIN - 0.03, WAIN + 0.04, 0.05, "#4a2410", walnut); rails(0, 0.12, 0.03, WALD, walnut); rails(SPRING - 0.08, SPRING + 0.02, 0.1, STONE, stone);
    // ---------------- back wall: pilasters, the OCULUS (surround, keystones, iron rose), the view ----------------
    for (const x of [-1.9, 1.9]) {
      cs.box(stone, x - 0.2, WAIN + 0.04, BACK_Z, x + 0.2, SPRING - 0.1, BACK_Z + 0.1, STONE);
      cs.box(stone, x - 0.25, SPRING - 0.26, BACK_Z, x + 0.25, SPRING - 0.1, BACK_Z + 0.15, "#f0e4cc");   // capital
      cs.box(walnut, x - 0.24, 0, BACK_Z, x + 0.24, WAIN + 0.04, BACK_Z + 0.12, WAL);                  // plinth (walnut)
    }
    {
      const z = BACK_Z;
      cs.add(new THREE.RingGeometry(OCULUS_R, OCULUS_R + 0.2, 64, 1), stone, TRS(OC.x, OC.y, z + 0.012), "#efe2c8");          // surround face
      cs.torus(stone, OCULUS_R + 0.2, 0.028, TRS(OC.x, OC.y, z + 0.008), "#e0d0b0", Math.PI * 2, 10);                          // outer moulding
      cs.torus(stone, OCULUS_R + 0.01, 0.028, TRS(OC.x, OC.y, z + 0.012), "#e8d8bc", Math.PI * 2, 10);                         // inner lip
      for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + Math.PI / 2; cs.box(stone, -0.07, -0.1, -0.02, 0.07, 0.1, 0.05, "#f4e8d0", TRS(OC.x + Math.cos(a) * (OCULUS_R + 0.16), OC.y + Math.sin(a) * (OCULUS_R + 0.16), z + 0.02, 0, 0, a + Math.PI / 2)); }
      b.add(new THREE.CylinderGeometry(OCULUS_R, OCULUS_R, 0.42, 64, 1, true), stone, TRS(OC.x, OC.y, z - 0.21, 0, Math.PI / 2), "#c8b498"); // the reveal (wall depth)
      // the wrought-iron rose (ring + 8 spokes) set back in the reveal; the centre stays clear (the portal landing)
      const zr = z - 0.3;
      fu.torus(iron, 0.2, 0.012, TRS(OC.x, OC.y, zr), "#1e1a1e", Math.PI * 2, 8);
      fu.torus(iron, OCULUS_R - 0.005, 0.014, TRS(OC.x, OC.y, zr), "#1e1a1e", Math.PI * 2, 8);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; fu.rod(iron, v3(OC.x + Math.cos(a) * 0.2, OC.y + Math.sin(a) * 0.2, zr), v3(OC.x + Math.cos(a) * OCULUS_R, OC.y + Math.sin(a) * OCULUS_R, zr), 0.009, 6, "#1e1a1e"); }
      // the view: an analytic dusk sky (gradient + the low crimson sun disc) + two layers of town silhouettes
      this.skyMat = new THREE.ShaderMaterial({
        uniforms: { uK: { value: 1 }, uSun: { value: new THREE.Vector2(-0.24, 2.18) } },
        vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: `uniform float uK; uniform vec2 uSun; varying vec3 vP;
          void main(){
            float y = vP.y;
            vec3 c = mix(vec3(1.0, 0.62, 0.3), vec3(0.95, 0.3, 0.22), smoothstep(1.6, 2.4, y));
            c = mix(c, vec3(0.45, 0.16, 0.3), smoothstep(2.4, 3.3, y)); c = mix(c, vec3(0.16, 0.08, 0.22), smoothstep(3.3, 4.4, y));
            float d = length(vP.xy - uSun);
            c += vec3(1.0, 0.45, 0.2) * 0.55 * exp(-d * 2.2);                                 // the warm haze round the sun
            float disc = 1.0 - smoothstep(0.37, 0.385, d);
            vec3 sc = mix(vec3(3.2, 2.5, 1.5), vec3(2.6, 1.0, 0.45), smoothstep(0.0, 0.37, d));  // hot core, crimson rim
            c = mix(c, sc, disc);
            for (int i = 0; i < 3; i++) { float yy = uSun.y - 0.12 - float(i) * 0.09; float band = 1.0 - smoothstep(0.008, 0.018, abs(y - yy)); c = mix(c, vec3(0.85, 0.28, 0.28), band * disc * 0.55); } // thin cloud bars across the disc
            gl_FragColor = vec4(c * uK, 1.0);
          }`,
        fog: false,
      });
      const skyG = new THREE.PlaneGeometry(9, 6); skyG.translate(0, 2.4, 0); // the shader reads vP.y == room y
      const sky = new THREE.Mesh(skyG, this.skyMat); sky.position.set(0, 0, z - 3.4); sky.layers.set(NOINK); sky.frustumCulled = false; R.add(sky);
      for (const [far, dz, col] of [[true, 2.3, "#8a3a5e"], [false, 1.35, "#3a1630"]] as [boolean, number, string][]) {
        const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(col), fog: false }); this.townMats.push(m);
        for (const sh of townShapes(far)) { const g = new THREE.ShapeGeometry(sh, 12); const ms = new THREE.Mesh(g, m); ms.position.set(0, 0, z - dz); ms.frustumCulled = false; R.add(ms); }
      }
    }
    // ---------------- left: the ear ENGRAVING + the anatomical EAR MODEL on its pedestal ----------------
    {
      const ex = -1.15, ey = 2.5;
      cs.rbox(paint, 0.56, 0.68, 0.04, 0.012, TRS(ex, ey, BACK_Z + 0.02), GOLD, 2);
      cs.rbox(paint, 0.5, 0.62, 0.044, 0.008, TRS(ex, ey, BACK_Z + 0.022), "#8a5a1e", 2);
      b.add(new THREE.PlaneGeometry(0.44, 0.55), imat(S, { map: TX.engravingTex(), self: [0.05, 0.04, 0.03] }), TRS(ex, ey, BACK_Z + 0.046));
      const px = -1.2, pz = -2.45;
      cs.lathe(walnut, [[0.001, 0], [0.2, 0], [0.2, 0.06], [0.16, 0.1], [0.12, 0.14], [0.1, 0.3], [0.12, 0.55], [0.09, 0.8], [0.12, 0.88], [0.16, 0.92], [0.16, 0.96], [0.001, 0.96]], TRS(px, 0, pz), 20, WAL);
      fu.rbox(paint, 0.16, 0.06, 0.012, 0.004, TRS(px, 0.45, pz + 0.105, 0, -0.08), GOLD, 2);       // a brass plaque
      fu.rod(brass, v3(px, 0.96, pz), v3(px + 0.02, 1.08, pz), 0.014, 8, "#c89a3a");
      const em = MM(TRS(px + 0.02, 1.4, pz + 0.02, 0.3), TRS(0, 0, 0, 0, 0, 0.12));
      const ext = new THREE.ExtrudeGeometry(earCurve(), { depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelSegments: 3, curveSegments: 24 });
      cs.add(ext, paint, MM(em, TRS(0, 0, -0.05)), "#f0a088");
      // the rolled HELIX rim, the antihelix ridge, the concha (dark), the tragus
      const P = (x: number, y: number, z = 0.05) => v3(x, y, z).applyMatrix4(em);
      cs.tube(paint, [P(0.02, -0.27), P(-0.15, -0.2), P(-0.2, 0.05), P(-0.13, 0.25), P(0.0, 0.3), P(0.13, 0.24), P(0.16, 0.1), P(0.1, 0.02)], 0.035, 48, "#f4ac94", 10);
      cs.tube(paint, [P(0.0, -0.12, 0.06), P(-0.08, 0.0, 0.06), P(-0.06, 0.14, 0.06), P(0.04, 0.19, 0.06)], 0.022, 30, "#f6b8a0", 8);
      cs.add(new THREE.CircleGeometry(0.075, 24), paint, MM(em, TRS(0.03, -0.06, 0.055, 0, 0, 0, [1, 1.25, 1])), "#7a2a2a");
      cs.sph(paint, MM(em, TRS(0.1, -0.1, 0.06, 0, 0, 0, [0.04, 0.05, 0.03])), 10, "#f4ac94");
    }
    // ---------------- right: the velvet DRAPE + the SKELETON (in its own little powdered wig) ----------------
    {
      fu.add(curtain(0.82, 1.7, 0.1, 3.05, BACK_Z + 0.09, 0.05, 15, 2.2), velvet, undefined);
      fu.add(curtain(0.78, 1.74, 2.82, 3.12, BACK_Z + 0.16, 0.035, 22, 0.7), velvet, undefined);              // the valance
      fu.rod(brass, v3(0.7, 3.12, BACK_Z + 0.12), v3(1.85, 3.12, BACK_Z + 0.12), 0.02, 10, GOLD);
      fu.torus(paint, 0.07, 0.018, TRS(1.25, 1.25, BACK_Z + 0.16, 0, 0.3), GOLD, Math.PI * 2, 8);             // the tie-back
      fu.add(new THREE.ConeGeometry(0.04, 0.14, 10), paint, TRS(1.22, 1.12, BACK_Z + 0.18), GOLD);           // tassel
      const sx = 1.22, sz = -2.42;
      cs.cyl(iron, 0.16, 0.18, 0.04, 20, TRS(sx, 0.02, sz), "#2a2228");
      cs.rod(iron, v3(sx, 0.04, sz), v3(sx, 1.86, sz - 0.02), 0.014, 8, "#2a2228");
      cs.rod(iron, v3(sx, 1.86, sz - 0.02), v3(sx, 1.86, sz + 0.06), 0.01, 6, "#2a2228");
      nk.add(new THREE.PlaneGeometry(0.86, 1.72), imat(S, { map: TX.skeletonTex(), cut: true, self: [0.06, 0.05, 0.04] }), TRS(sx, 0.98, sz + 0.07, -0.12));
    }
    // ---------------- CANDLES: side table, jar cabinet, the stand's arm, two torcheres ----------------
    const candle = (p: THREE.Vector3, h: number, r = 0.018) => { // the candle top sits 0.03 below the flame point
      const top = p.y - 0.03;
      cs.cyl(wax, r, r * 1.05, h, 14, TRS(p.x, top - h / 2, p.z), "#f6ecd4");
      for (let k = 0; k < 3; k++) { const a = k * 2.1 + p.x; fu.add(new THREE.CapsuleGeometry(0.005, 0.02 + (k % 2) * 0.02, 3, 6), wax, TRS(p.x + Math.cos(a) * r, top - 0.02 - (k % 2) * 0.01, p.z + Math.sin(a) * r), "#f8f0dc"); } // drips
      fu.rod(iron, v3(p.x, top - 0.002, p.z), v3(p.x, top + 0.012, p.z), 0.0018, 4, "#1a1a1a");                    // wick
      return top - h;
    };
    const stick = (x: number, y0: number, z: number, y1: number) => cs.lathe(brass, [[0.001, 0], [0.07, 0], [0.07, 0.012], [0.03, 0.03], [0.018, 0.06], [0.024, (y1 - y0) * 0.5], [0.016, y1 - y0 - 0.03], [0.04, y1 - y0 - 0.012], [0.04, y1 - y0], [0.001, y1 - y0]], TRS(x, y0, z), 18, "#d8a840");
    const C0 = L(CANDLES[0]), C1 = L(CANDLES[1]), C2 = L(CANDLES[2]), C3_ = L(CANDLES[3]), C4 = L(CANDLES[4]);
    { // [0] the side table (left, behind the doctor): candlestick, books, the QUILL + inkwell, a mortar
      const tx = C0.x, tz = C0.z, ty = 0.78;
      cs.rbox(walnut, 0.62, 0.04, 0.44, 0.01, TRS(tx, ty - 0.02, tz), WAL, 2);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs.lathe(walnut, [[0.001, 0], [0.025, 0], [0.02, 0.1], [0.03, 0.2], [0.018, 0.5], [0.025, 0.74], [0.001, 0.74]], TRS(tx + sx * 0.26, 0, tz + sz * 0.17), 10, WALD);
      cs.box(walnut, tx - 0.27, ty - 0.12, tz - 0.18, tx + 0.27, ty - 0.04, tz + 0.18, WALD);
      const bot = candle(C0, 0.12); stick(C0.x, ty, C0.z, bot);
      let y = ty; ([[0.24, 0.05, "#6a2418"], [0.22, 0.06, "#2a3a2a"], [0.2, 0.045, "#7a4a20"]] as [number, number, string][]).forEach(([w, h, c], i) => { cs.rbox(gloss, w, h, 0.16, 0.008, TRS(tx + 0.16, y + h / 2, tz - 0.02, 0.3 * Math.sin(i * 2)), c, 2); y += h; });
      cs.lathe(glass, [[0.001, 0], [0.035, 0], [0.04, 0.03], [0.02, 0.05], [0.018, 0.06], [0.001, 0.06]], TRS(tx - 0.16, ty, tz + 0.1), 16, "#1a1a3a");   // inkwell
      const q0 = v3(tx - 0.16, ty + 0.05, tz + 0.1), q1 = v3(tx - 0.08, ty + 0.3, tz + 0.04);
      fu.rod(paint, q0, q1, 0.004, 5, "#f4f0e4");
      fu.add(new THREE.SphereGeometry(1, 10, 6), paint, MM(TRS(q1.x - 0.02, q1.y - 0.06, q1.z + 0.015, 0, 0, -0.3), TRS(0, 0, 0, 0, 0, 0, [0.025, 0.11, 0.006])), "#fbfaf4"); // the feather
      cs.lathe(stone, [[0.001, 0], [0.05, 0], [0.06, 0.05], [0.055, 0.06], [0.001, 0.02]], TRS(tx - 0.02, ty, tz - 0.13), 14, "#a89a88");
      fu.rod(stone, v3(tx - 0.02, ty + 0.03, tz - 0.13), v3(tx + 0.03, ty + 0.12, tz - 0.1), 0.01, 6, "#b8aa98");
    }
    { // [1] the jar cabinet (right): candlestick + labelled jars (CERUMEN = earwax)
      const tx = C1.x, tz = C1.z, ty = 0.8;
      cs.box(walnut, tx - 0.32, 0, tz - 0.22, tx + 0.32, ty - 0.04, tz + 0.2, WAL);
      cs.rbox(walnut, 0.7, 0.04, 0.48, 0.01, TRS(tx, ty - 0.02, tz), WALD, 2);
      for (const sx of [-1, 1]) fu.rbox(walnut, 0.26, 0.6, 0.012, 0.005, TRS(tx + sx * 0.15, 0.4, tz + 0.205), "#7a4422", 2);
      for (const sx of [-1, 1]) fu.sph(brass, TRS(tx + sx * 0.035, 0.45, tz + 0.215, 0, 0, 0, 0.012), 8, GOLD);
      const bot = candle(C1, 0.14); stick(C1.x, ty, C1.z, bot);
      ([[-0.2, 0.1, 0.07, 0.2, "#6a8a2a", "CERUMEN"], [0.17, 0.08, 0.06, 0.16, "#8a2a3a", "AQUA AURIS"], [0.06, -0.1, 0.05, 0.12, "#3a6a8a", "?"]] as [number, number, number, number, string, string][]).forEach(([dx, dz, r, h, c, lab]) => {
        cs.lathe(glass, [[0.001, 0], [r, 0], [r, h * 0.85], [r * 0.7, h * 0.92], [r * 0.7, h], [0.001, h]], TRS(tx + dx, ty, tz + dz), 18, "#d8e8e0");
        fu.cyl(paint, r * 0.92, r * 0.92, h * 0.6, 16, TRS(tx + dx, ty + h * 0.32, tz + dz), c);
        fu.cyl(paint, r * 0.78, r * 0.78, 0.02, 14, TRS(tx + dx, ty + h + 0.01, tz + dz), "#8a5a3a");
        fu.add(new THREE.PlaneGeometry(r * 1.4, r * 0.85), imat(S, { map: TX.labelTex(lab), self: [0.05, 0.04, 0.03] }), TRS(tx + dx, ty + h * 0.45, tz + dz + r + 0.002));
      });
    }
    { // [2] the READING STAND (walnut, a flat top at STAND_AT; the book is props') + its candle arm
      const sx = STAND_AT[0] - O[0], sz = STAND_AT[2] - O[2], top = STAND_AT[1] - O[1];
      // the FLAT top (y 0.84) is centred under props' 0.54 x 0.36 folio (BOOK_AT x = SPLAT x - 0.15), the column stays at STAND_AT
      const bx = SPLAT_L[0] - 0.15 + 0.03;
      cs.rbox(walnut, 0.7, 0.035, 0.46, 0.01, TRS(bx, top - 0.0175, sz), WAL, 2);
      cs.box(walnut, bx - 0.33, top - 0.07, sz - 0.2, bx + 0.33, top - 0.035, sz + 0.2, WALD);
      cs.box(walnut, bx - 0.35, top - 0.004, sz + 0.2, bx + 0.35, top + 0.025, sz + 0.235, WALD);   // a book ledge (front lip)
      cs.lathe(walnut, [[0.001, 0.06], [0.05, 0.06], [0.04, 0.12], [0.055, 0.2], [0.035, 0.4], [0.045, 0.6], [0.03, top - 0.07], [0.001, top - 0.07]], TRS(sx, 0, sz), 16, WAL);
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; cs.rod(walnut, v3(sx, 0.1, sz), v3(sx + Math.cos(a) * 0.26, 0.01, sz + Math.sin(a) * 0.26), 0.022, 8, WALD); }
      const bot = candle(C2, 0.07, 0.016);
      cs.rod(iron, v3(sx - 0.02, 0.55, sz), v3(C2.x, 0.55, C2.z), 0.008, 6, "#2a2228");
      cs.rod(iron, v3(C2.x, 0.55, C2.z), v3(C2.x, bot - 0.035, C2.z), 0.008, 6, "#2a2228");
      cs.sph(iron, TRS(C2.x, 0.55, C2.z, 0, 0, 0, 0.014), 8, "#2a2228");
      cs.lathe(brass, [[0.001, 0], [0.045, 0.0], [0.05, 0.012], [0.02, 0.02], [0.02, 0.035], [0.001, 0.035]], TRS(C2.x, bot - 0.035, C2.z), 16, "#d8a840"); // the drip pan + cup
    }
    for (const C of [C3_, C4]) { // [3] [4] tall iron TORCHERES by the back corners
      cs.cyl(iron, 0.08, 0.09, 0.03, 16, TRS(C.x, 0.015, C.z), "#2a2228");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + Math.PI / 2; cs.rod(iron, v3(C.x, 0.25, C.z), v3(C.x + Math.cos(a) * 0.085, 0.03, C.z + Math.sin(a) * 0.085), 0.012, 6, "#2a2228"); }
      const bot = candle(C, 0.11, 0.03);
      cs.rod(iron, v3(C.x, 0.03, C.z), v3(C.x, bot - 0.015, C.z), 0.016, 8, "#2a2228");
      cs.cyl(brass, 0.08, 0.05, 0.03, 18, TRS(C.x, bot - 0.015, C.z), "#c89a3a");
      for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; cs.rod(iron, v3(C.x, 1.1, C.z), v3(C.x + Math.cos(a) * 0.07, 1.28, C.z + Math.sin(a) * 0.07), 0.006, 5, "#2a2228"); }
    }
    // ---------------- the patient's three-legged STOOL ----------------
    {
      const sx = STOOL_AT[0] - O[0], sy = STOOL_AT[1] - O[1], sz = STOOL_AT[2] - O[2];
      cs.cyl(walnut, 0.18, 0.17, 0.045, 24, TRS(sx, sy - 0.0225, sz), WAL);
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.3; cs.rod(walnut, v3(sx + Math.cos(a) * 0.09, sy - 0.04, sz + Math.sin(a) * 0.09), v3(sx + Math.cos(a) * 0.19, 0, sz + Math.sin(a) * 0.19), 0.022, 8, WALD); }
      for (let k = 0; k < 3; k++) { const a0 = (k / 3) * Math.PI * 2 + 0.3, a1 = a0 + (Math.PI * 2) / 3, h = 0.18; cs.rod(walnut, v3(sx + Math.cos(a0) * 0.155, h, sz + Math.sin(a0) * 0.155), v3(sx + Math.cos(a1) * 0.155, h, sz + Math.sin(a1) * 0.155), 0.01, 6, WALD); }
    }
    // ---------------- BOOKCASES (old leather books, jars, a skull-free curiosity or two) ----------------
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? B.x0 + 0.05 : 1.95 + 0.25, x1 = side < 0 ? -2.15 : B.x1 - 0.05, z0 = BACK_Z, z1 = BACK_Z + 0.24, top = 2.7, pitch = 0.42;
      cs.box(walnut, x0, 0, z0, x1, top + 0.08, z0 + 0.02, WALD);
      for (const x of [x0, x1]) cs.box(walnut, x - 0.025, 0, z0, x + 0.025, top + 0.08, z1, WAL);
      cs.box(walnut, x0 - 0.04, top + 0.06, z0, x1 + 0.04, top + 0.14, z1 + 0.04, WAL);
      for (let r = 0; r * pitch + 0.12 < top - 0.1; r++) {
        const y = 0.12 + r * pitch;
        cs.box(walnut, x0 + 0.025, y - 0.025, z0, x1 - 0.025, y, z1, WAL);
        const w = x1 - x0 - 0.06, u0 = ((r * 0.37 + side * 0.21 + 1) % 1) * (1 - w / 4);
        nk.add(uvPlane(w, 0.375 * 0.92, u0, u0 + w / 4), imat(S, { map: TX.oldSpinesTex((r + (side > 0 ? 3 : 0)) % 4, r === 2 ? ["DE AURE", "BILE", "LEECHES"] : []), cut: true, spec: 40, specK: 0.15 }), TRS((x0 + x1) / 2, y + 0.375 * 0.46, z1 - 0.06));
      }
      // two jars on the top + a brass globe-ish thing
      for (const [k, dx] of [[0, 0.15], [1, 0.45]]) cs.lathe(glass, [[0.001, 0], [0.06, 0], [0.065, 0.14], [0.04, 0.17], [0.04, 0.2], [0.001, 0.2]], TRS(x0 + dx, top + 0.14, (z0 + z1) / 2), 16, k ? "#a8d0a0" : "#e8c0a0");
    }
    b.build(R); fu.build(R, false); nk.build(R, false, NOINK);
    this.casters = [...cs.build(R, true), ...hull.build(R, true)];
    // ---------------- the flames (emissive teardrops, NOINK; they flicker + snuff in "reveal") ----------------
    const fg = new THREE.LatheGeometry([[0.0, -0.022], [0.009, -0.016], [0.013, -0.004], [0.01, 0.012], [0.004, 0.03], [0.0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
    const cg = new THREE.LatheGeometry([[0.0, -0.016], [0.006, -0.01], [0.006, 0.0], [0.003, 0.012], [0.0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 10);
    const cm = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 3.0, 2.2), fog: false });
    for (const C of CANDLES) {
      const fm = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 1.55, 0.45), fog: false }); this.flameMats.push(fm);
      const p = L(C), m = new THREE.Mesh(fg, fm), c = new THREE.Mesh(cg, cm);
      m.position.copy(p); m.add(c); c.position.y = -0.004; c.renderOrder = 1;
      for (const o of [m, c]) { o.layers.set(NOINK); o.frustumCulled = false; }
      R.add(m); this.flames.push(m);
    }
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.bologna as Rig), sun = worldSun(id);
    const W = (x: number, y: number, z: number) => v3(x + O[0], y + O[1], z + O[2]);
    S.u.uMapK.value = 1;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: W(OC.x, OC.y, BACK_Z - 0.3), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: OCULUS_R, hh: OCULUS_R, bays: 1, pier: 0, arch: "oval", cols: 0, rows: 0, bar: 0 });
    setAperture(S, 1, null);
    (S.u.uBl.value as number[]).fill(0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((Lf) => Lf.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...O);
    (S.u.uBA0.value as THREE.Vector3).set(B.x0, 0, BACK_Z); (S.u.uBA1.value as THREE.Vector3).set(B.x1, B.h, B.z1);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.7; S.u.uTT.value = t; S.u.uFogCap.value = 0.35; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const lights: LDef[] = CANDLES.map((C, i) => { const k = candleK(id, t, i); return { p: W(C[0] - O[0], C[1] - O[1] + 0.06, C[2] - O[2] + 0.04), c: [0.95 * k, 0.56 * k, 0.22 * k] as C3, r: i === REVEAL_CANDLE ? 1.25 : 1.1 }; });
    lights.push({ p: W(OC.x, OC.y, BACK_Z + 0.35), c: rg.occ, r: 1.1 });                       // the crimson glow round the oculus
    lights.push({ p: W(0, 2.6, -1.6), c: [rg.occ[0] * 0.35, rg.occ[1] * 0.3, rg.occ[2] * 0.35], r: 2.4 }); // its spill into the room
    lights.push({ p: W(0.2, 1.8, 2.6), c: rg.fill, r: 4.0 });                                  // a cool fill from the front
    setLights(S, lights, rg.au, rg.ad);
    this.flames.forEach((m, i) => {
      // the flame card follows lightfx's candleK (the reveal dims the others to an ember: shrink + dim, never a pop)
      const ck = candleK(id, t, i), k = Math.min(1.15, 0.35 + 0.65 * ck);
      m.visible = ck > 0.01;
      m.scale.set(k, k * (0.9 + 0.1 * ck), k);
      this.flameMats[i].color.setRGB(3.0 * Math.min(1.2, ck), 1.55 * Math.min(1.2, ck) * (0.75 + 0.25 * ck), 0.45 * Math.min(1.2, ck));
      m.rotation.z = 0.06 * Math.sin(t * (3.1 + i) + i * 1.7);
    });
    this.skyMat.uniforms.uK.value = rg.sky;
  }
}
