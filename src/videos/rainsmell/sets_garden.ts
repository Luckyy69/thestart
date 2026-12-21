// OWNER: agent a (sets). THE HILLSIDE VEGETABLE GARDEN (local to GARDEN; every shot): a golden-hour allotment with a storm rolling in, lit by
// the world rig + lightfx (see sets_layout GARDEND). A NEW LOCATION: not the Slowtime park, not the Callname boardwalk, not a street, not an
// interior: ONE garden on ONE hillside, ONE valley, ONE storm bank.
//   THE GROUND    one painted height field: the flat garden shoulder (SOIL_Y, FLAT within SOIL_FLAT_R of BEAN / PAL / every camera) with an
//                 oval of dry dusty warm-brown SOIL (painted detail: soft mottling, round pebbles + clods) in a ring of soft grass; past
//                 HILL_EDGE_Z the hillside DROPS into a valley, then the far side rolls up into round hills (warm haze, fields, round
//                 trees). THE SOIL darkens in round DAMP patches that spread with rainAt(t).damp (shader; grass only a touch).
//   THE BEDS      chunky ROUNDED raised beds (RAISED_BEDS [x, z, w, d], BED_H): two fat rounded planks per side, crumbly dark soil + round
//                 clods inside (the crops are props'); never thin rails, never posts sticking up.
//   THE SHED      a small teal garden shed with a red BARREL-VAULT roof, its arched front facing the lens: a ROUND window, a round-topped
//                 door (no handle, no text), soft boards; nothing leaning on it.
//   THE DOME      a round glass GREENHOUSE dome (glass + soft rounded ribs + round rings, round green plants inside; glints in lightfx).
//   THE VALLEY    round hedge bushes along the edge (a gap for the view), round trees, the VILLAGE of rounded cottages + a round church
//                 dome on the far slope (NO text, no poles, no wires).
//   THE SKY       sets_rn_sky (THE SUN DISC + THE STORM BANK: three painted layers).
//   THE RAIN      sets_rn_rain (ROUND drops, splash rings + crowns, THE FIRST DROPS, THE DUST PUFFS).
// The crops are props'; BEAN + PAL cast's; the scent swirls + head drops fx's; glows, pools + the bank's gold rim glow lightfx's.
import * as THREE from "three";
import { GARDEN, RN_PAL, dusk, stormAt, sunCoverAt, rainAt, dustAt } from "./story";
import { headAt, castOn } from "./cast";
import { GARDEND } from "./sets_layout";
import { hm, vn, heightGrid, spread } from "./sets_mat";
import { Bat, TRS } from "./sets_kit";
import { ctex } from "../bridge/paint";
import { GardenSky } from "./sets_rn_sky";
import { RainField, Splashes, DustPuffs, FirstDrops } from "./sets_rn_rain";

const H = GARDEND, P = RN_PAL;
const col = (h: string) => new THREE.Color(h);
const hex = (c: THREE.Color) => "#" + c.getHexString();
const hsh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- THE GROUND (height + colour)
/** the plateau edge (z) along x: a soft wavy line round HILL_EDGE_Z */
const edgeZ = (x: number) => H.hillEdgeZ - 1.1 * vn(x * 0.12 + 3, 1.7) + 0.6 * Math.sin(x * 0.05);
/** the ground height (local): flat garden shoulder, a drop past the edge, the valley floor, the far slope rising into round hills */
export const groundH = (x: number, z: number) => {
  const ez = edgeZ(x);
  let y = 0;
  // the shoulder: dead flat round the garden, a soft roll of grass further out (falling away to the sides: a hill shoulder)
  const rr = Math.hypot(x / 15, (z + 1) / 11);
  y += 0.35 * (vn(x * 0.18, z * 0.18) - 0.5) * sm(1, 1.5, rr);
  y -= 0.12 * Math.max(0, Math.abs(x) - 17) ** 1.15 * sm(-4, 4, ez - z + 6);
  if (z < ez) {
    const s = ez - z;
    y -= 13 * (1 - Math.exp(-s / 9)) + 0.03 * s;                          // the drop into the valley
    y += 24 * sm(30, 190, s) + 7 * sm(140, 300, s);                       // the far slope + the far round hills
    y += (5 * vn(x / 26, z / 26) - 2.5) * sm(25, 70, s) + (9 * vn(x / 60 + 7, z / 60) - 4) * sm(120, 220, s);
  }
  return y;
};
/** 0..1 soil (the dusty garden oval with a soft wavy rim) */
const soilK = (x: number, z: number) => {
  const r = Math.hypot(x / 8.6, (z + 1.6) / 6.9) + 0.07 * (vn(x * 0.9, z * 0.9) - 0.5);
  return 1 - sm(0.9, 1.0, r);
};
const GR = [col(P.grass), col(P.grassDk), col(P.grassHi), col("#a8c860"), col("#c8d27a"), col("#7ab858")];
const SO = [col(P.soil), col(P.soilHi), col(P.soilDk)];
const groundCol = (x: number, z: number, y: number, c: THREE.Color) => {
  const s = soilK(x, z), n1 = vn(x * 0.35 + 11, z * 0.35), n2 = vn(x * 0.07, z * 0.07 + 5), n3 = vn(x * 1.6, z * 1.6);
  // grass: soft patches; far away: patchwork fields in warm greens + straw
  const far = sm(-20, -60, z), field = Math.floor(vn(x * 0.03 + 2, z * 0.045) * 6) % 6;
  c.copy(GR[0]).lerp(GR[2], 0.35 * n1).lerp(GR[1], 0.3 * n2 * (1 - far)).lerp(GR[field], 0.65 * far);
  // the drop faces (just under the edge): a touch deeper green
  c.lerp(GR[1], 0.35 * sm(-0.5, -6, y) * (1 - far));
  // the soil oval: dusty warm brown, lighter dusty patches
  const so = SO[0].clone().lerp(SO[1], 0.45 * n1).lerp(SO[2], 0.18 * n3);
  c.lerp(so, s);
};
/** the painted detail: SOIL (soft mottling, round pebbles + clods) */
const soilDetail = () => ctex("rnSoilDet", 512, 512, (g, r) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const x = r() * 512, y = r() * 512, rad = 10 + 40 * r(), v = r() < 0.5 ? 255 : 196;
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); gr.addColorStop(0, `rgba(${v},${v},${v},0.22)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  // round clods (darker, a light top) + round pebbles (pale)
  for (let i = 0; i < 70; i++) {
    const x = 12 + r() * 488, y = 12 + r() * 488, rad = 3 + 6 * r(), peb = r() < 0.45;
    g.fillStyle = peb ? "rgba(170,160,150,0.6)" : "rgba(110,100,95,0.5)"; g.beginPath(); g.ellipse(x + rad * 0.15, y + rad * 0.35, rad * 0.9, rad * 0.5, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = peb ? "rgba(255,250,240,0.9)" : "rgba(150,140,130,0.55)"; g.beginPath(); g.ellipse(x, y, rad, rad * 0.8, 0, 0, Math.PI * 2); g.fill();
    if (!peb) { g.fillStyle = "rgba(255,245,230,0.5)"; g.beginPath(); g.ellipse(x - rad * 0.2, y - rad * 0.3, rad * 0.45, rad * 0.3, 0, 0, Math.PI * 2); g.fill(); }
  }
});
/** the painted detail: GRASS (soft round dabs) */
const grassDetail = () => ctex("rnGrassDet", 512, 512, (g, r) => {
  g.fillStyle = "#ececec"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = 10 + r() * 492, y = 10 + r() * 492, w = 3 + 5 * r(), h = 4 + 6 * r(), v = r() < 0.5 ? 255 : 205;
    g.fillStyle = `rgba(${v},${v},${v},0.35)`; g.beginPath(); g.ellipse(x, y, w, h, (r() - 0.5) * 0.6, 0, Math.PI * 2); g.fill();
  }
});
/** the ground material: two-tone (world rig) + the painted detail blended by the soil mask + THE DAMP patches (uDamp) */
const groundMat = () => {
  const m = hm("rnGround", { color: "#ffffff", vertexColors: true });
  const base = m.onBeforeCompile, sd = soilDetail(), gd = grassDetail();
  const uDamp = { value: 0 };
  m.userData.uDamp = uDamp;
  m.onBeforeCompile = (sh, rr) => {
    base.call(m, sh, rr);
    sh.uniforms.uSoilD = { value: sd }; sh.uniforms.uGrassD = { value: gd }; sh.uniforms.uDamp = uDamp;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 aSoil; attribute vec2 aDuv; varying vec2 vSoil; varying vec2 vDuv;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSoil = aSoil; vDuv = aDuv;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D uSoilD; uniform sampler2D uGrassD; uniform float uDamp; varying vec2 vSoil; varying vec2 vDuv;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        {
          float fade = clamp(1.0 - (gl_FragCoord.z / gl_FragCoord.w) / 60.0, 0.0, 1.0);
          vec3 dS = texture2D(uSoilD, vDuv / 2.6).rgb, dG = texture2D(uGrassD, vDuv / 1.8).rgb;
          vec3 det = mix(dG, dS, vSoil.x) / 0.9;
          diffuseColor.rgb *= mix(vec3(1.0), det, 0.85 * fade);
          float wet = clamp(uDamp * 1.7 - vSoil.y * 0.75, 0.0, 1.0);
          wet = smoothstep(0.0, 0.35, wet);
          diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.9, 0.92, 0.95), vec3(0.52, 0.43, 0.45), vSoil.x), wet);
        }`);
  };
  m.customProgramCacheKey = () => "rnGround2";
  return m;
};

// ---------------------------------------------------------------- the shed's board texture (soft vertical boards, no text)
const shedTex = () => ctex("rnShedPl", 256, 256, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#eef2f6" : "#fbfdff"; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = "rgba(120,150,170,0.5)"; g.fillRect(i * 32, 0, 3, 256); }
});

export class GardenShell {
  root = new THREE.Group();
  private sky = new GardenSky();
  private rain: RainField; private splash: Splashes; private dust: DustPuffs; private first: FirstDrops;
  private ground: THREE.MeshLambertMaterial;
  private o = new THREE.Vector3();
  constructor() {
    const R = this.root, B = new Bat();
    R.position.set(GARDEN[0], GARDEN[1], GARDEN[2]); this.o.copy(R.position);
    R.add(this.sky.root);
    const M = (k: string, o: THREE.MeshLambertMaterialParameters = {}) => hm("rn" + k, { color: "#ffffff", vertexColors: true, ...o });
    // ---------------- THE GROUND
    this.ground = groundMat();
    const xs = spread(13, 0.32, 260, 1.09, 14), zs: number[] = [];
    for (let z = 30; z > -12; z -= z > 12 ? 1.2 : 0.3) zs.push(z);
    for (let z = -12, s = 0.35; z > -360; s = Math.min(9, s * 1.08), z -= s) zs.push(z);   // descending z: the faces point UP
    const gg = heightGrid(xs, zs, groundH, groundCol, 1);
    const pos = gg.getAttribute("position") as THREE.BufferAttribute, aS = new Float32Array(pos.count * 2), aD = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); aS[i * 2] = soilK(x, z); aS[i * 2 + 1] = vn(x * 0.55 + 4, z * 0.55); aD[i * 2] = x; aD[i * 2 + 1] = -z; }
    gg.setAttribute("aSoil", new THREE.BufferAttribute(aS, 2)); gg.setAttribute("aDuv", new THREE.BufferAttribute(aD, 2));
    const ground = new THREE.Mesh(gg, this.ground); ground.receiveShadow = true; ground.frustumCulled = false; R.add(ground);

    // ---------------- THE RAISED BEDS (two fat rounded planks per side, dark crumbly soil + round clods)
    const bedM = M("Bed"), soilM = M("BedSoil");
    H.beds.forEach(([x, z, w, d], bi) => {
      const t = 0.12, ph = H.bedH / 2;
      for (let k = 0; k < 2; k++) {
        const y = ph * k + ph / 2, c = (j: number) => hex(col(P.plank).lerp(col(j % 2 ? P.plankHi : P.plankDk), 0.18 + 0.2 * hsh(bi * 9 + j + k * 4, 3)));
        B.rbox(bedM, w, ph - 0.012, t, 0.05, TRS(x, y, z + d / 2 - t / 2), c(0), 3);
        B.rbox(bedM, w, ph - 0.012, t, 0.05, TRS(x, y, z - d / 2 + t / 2), c(1), 3);
        B.rbox(bedM, t, ph - 0.012, d - 2 * t + 0.02, 0.05, TRS(x + w / 2 - t / 2, y, z), c(2), 3);
        B.rbox(bedM, t, ph - 0.012, d - 2 * t + 0.02, 0.05, TRS(x - w / 2 + t / 2, y, z), c(3), 3);
      }
      B.rbox(soilM, w - 2 * t + 0.02, 0.1, d - 2 * t + 0.02, 0.04, TRS(x, H.bedH - 0.05, z), P.soilC);
      for (let j = 0; j < 9; j++) {
        const cx = x + (hsh(bi * 31 + j, 1) - 0.5) * (w - 0.4), cz = z + (hsh(bi * 31 + j, 2) - 0.5) * (d - 0.4), r = 0.035 + 0.03 * hsh(j, bi);
        B.sph(soilM, TRS(cx, H.bedH - 0.005, cz, 0, 0, 0, [r, r * 0.6, r]), 8, j % 3 ? P.soilDk : "#5a3a24");
      }
    });

    // ---------------- THE SHED (arched front toward the lens)
    const [sx, , sz] = H.shed, sr = H.shedR, sw = sr * 1.55, sh = sr * 1.1, sd = sr * 1.35;
    const shedM = hm("rnShedW", { color: "#ffffff", vertexColors: true, map: shedTex() }), roofM = M("Roof", { side: THREE.DoubleSide });
    B.rbox(shedM, sw, sh, sd, 0.06, TRS(sx, sh / 2, sz), P.shed, 3);
    // the barrel roof: an open half shell with a little overhang + two rounded eave bands + the two arched gables
    const rr = sw / 2 + 0.1;
    B.add(new THREE.CylinderGeometry(rr, rr, sd + 0.3, 28, 1, true, Math.PI / 2, Math.PI), roofM, TRS(sx, sh, sz, 0, Math.PI / 2), P.shedRoof);
    for (const ez of [sz + sd / 2 + 0.12, sz - sd / 2 - 0.12]) B.torus(roofM, rr + 0.02, 0.05, TRS(sx, sh, ez), P.shedRoofDk, Math.PI, 8);
    for (const zz of [sz + sd / 2 + 0.002, sz - sd / 2 - 0.002]) B.add(new THREE.CircleGeometry(sw / 2, 28, 0, Math.PI), shedM, TRS(sx, sh, zz, zz > sz ? 0 : Math.PI), P.shed);
    // the round window up in the arch + the round-topped door (no handle) + a low step
    const fz = sz + sd / 2;
    B.torus(M("Trim"), 0.2, 0.05, TRS(sx, sh + 0.3, fz + 0.03), "#fff4dc", Math.PI * 2, 12);
    B.add(new THREE.CircleGeometry(0.2, 24), M("WinGl"), TRS(sx, sh + 0.3, fz + 0.025), P.shedWin);
    B.rbox(M("Trim"), 0.6, 0.72, 0.06, 0.03, TRS(sx + 0.3, 0.4, fz + 0.02), P.shedDk, 2);
    B.add(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 20, 1, false, Math.PI / 2, Math.PI), M("Trim"), TRS(sx + 0.3, 0.76, fz + 0.02, 0, Math.PI / 2), P.shedDk);
    B.rbox(M("Bed"), sw + 0.2, 0.1, 0.4, 0.04, TRS(sx, 0.05, fz + 0.2), P.plankDk, 2);

    // ---------------- THE GREENHOUSE DOME (glass + soft rounded ribs + round plants inside)
    const [gx, , gz] = H.greenhouse, gr = H.greenhouseR;
    const glass = new THREE.MeshPhongMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.45, depthWrite: false, shininess: 80, specular: "#ffffff" });
    const gm = new THREE.Mesh(new THREE.SphereGeometry(gr, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), glass);
    gm.position.set(gx, 0, gz); gm.renderOrder = 3; R.add(gm);
    const rib = M("Rib");
    for (let i = 0; i < 4; i++) B.torus(rib, gr, 0.045, TRS(gx, 0, gz, (i * Math.PI) / 4), P.glassRib, Math.PI, 10);
    B.torus(rib, gr, 0.08, TRS(gx, 0.05, gz, 0, Math.PI / 2), P.glassRib, Math.PI * 2, 10);
    B.torus(rib, gr * 0.72, 0.045, TRS(gx, gr * 0.69, gz, 0, Math.PI / 2), P.glassRib, Math.PI * 2, 10);
    for (let j = 0; j < 7; j++) { const a = j * 0.9, r2 = 0.25 + 0.2 * hsh(j, 9); B.sph(M("Leaf"), TRS(gx + Math.cos(a) * gr * 0.5, r2 * 0.8, gz + Math.sin(a) * gr * 0.45, 0, 0, 0, r2), 12, j % 2 ? P.grassDk : P.cabbage); }

    // ---------------- round hedge bushes along the edge (a gap for the view), round trees, grass tufts
    const leafM = M("Leaf");
    const bush = (x: number, z: number, s: number, c: string, i: number) => {
      const y = groundH(x, z);
      B.sph(leafM, TRS(x, y + s * 0.55, z, 0, 0, 0, [s, s * 0.85, s * 0.9]), 14, c);
      B.sph(leafM, TRS(x - s * 0.65, y + s * 0.38, z + 0.1, 0, 0, 0, [s * 0.7, s * 0.62, s * 0.7]), 12, hex(col(c).lerp(col(P.grassHi), 0.2)));
      B.sph(leafM, TRS(x + s * 0.7, y + s * 0.34, z + 0.05, 0, 0, 0, [s * 0.62, s * 0.55, s * 0.62]), 12, hex(col(c).lerp(col(P.grassDk), 0.3 + 0.2 * hsh(i, 4))));
    };
    const HEDGE: [number, number, number][] = [[-13, -8.6, 1.1], [-10.4, -9.1, 0.95], [-8.0, -9.4, 0.8], [8.6, -9.4, 0.85], [11, -8.9, 1.05], [13.6, -8.3, 1.2], [-11.5, -2, 0.9], [-12.6, 2.5, 1.1], [11.8, -3, 1.0], [12.8, 2, 1.2], [-8.8, -7.3, 0.6], [9.2, -6.2, 0.62]];
    HEDGE.forEach(([x, z, s], i) => bush(x, z, s, i % 2 ? P.grassDk : "#6aae4a", i));
    const tree = (x: number, z: number, s: number, i: number) => {
      const y = groundH(x, z);
      B.cyl(M("Bark"), s * 0.14, s * 0.2, s * 0.9, 10, TRS(x, y + s * 0.45, z), "#8a5a3a");
      B.sph(leafM, TRS(x, y + s * 1.45, z, 0, 0, 0, [s, s * 0.9, s]), 16, i % 2 ? "#6aae4a" : "#7ab850");
      B.sph(leafM, TRS(x + s * 0.5, y + s * 1.15, z + s * 0.2, 0, 0, 0, s * 0.62), 12, "#8ac85a");
      B.sph(leafM, TRS(x - s * 0.55, y + s * 1.2, z + s * 0.15, 0, 0, 0, s * 0.58), 12, "#5a9a40");
    };
    const TREES: [number, number, number][] = [[-9.5, -11.5, 1.6], [-15, -6, 2.0], [10.5, -12, 1.5], [16, -5, 2.1], [-7, -16, 1.4], [-22, -30, 3.2], [24, -34, 3.4], [-4, -40, 2.6], [14, -46, 3.0], [-30, -60, 4], [36, -70, 4.2]];
    TREES.forEach(([x, z, s], i) => tree(x, z, s, i));
    // far round trees on the valley + the far slope (small round blobs)
    for (let i = 0; i < 70; i++) {
      const x = -70 + 150 * hsh(i, 21), z = -60 - 170 * hsh(i, 22), s = 1.6 + 2.4 * hsh(i, 23) + Math.max(0, -z - 100) * 0.02;
      if (Math.abs(x - 4) < 24 && z < -95 && z > -142) continue;   // keep the village clear
      const y = groundH(x, z);
      B.sph(leafM, TRS(x, y + s * 0.8, z, 0, 0, 0, [s, s * 0.9, s]), 10, ["#6aae4a", "#5a9a40", "#7ab858", "#8ac060"][i % 4]);
    }
    // round grass tufts at the soil's rim (small, soft: two little round lumps)
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2 + 0.3 * hsh(i, 5), r2 = 1.0 + 0.08 * (hsh(i, 6) - 0.5), x = Math.cos(a) * 8.6 * r2, z = -1.6 + Math.sin(a) * 6.9 * r2;
      if (z > 2.5 || z < H.hillEdgeZ + 0.8) continue;
      const s = 0.12 + 0.08 * hsh(i, 7), y = groundH(x, z);
      B.sph(leafM, TRS(x, y + s * 0.4, z, 0, 0, 0, [s, s * 0.8, s]), 8, P.grassHi);
      B.sph(leafM, TRS(x + s * 0.8, y + s * 0.3, z + 0.05, 0, 0, 0, [s * 0.7, s * 0.6, s * 0.7]), 8, P.grass);
    }

    // ---------------- THE VILLAGE on the far slope (round-roofed cottages, a round church dome, round trees; no text, no poles)
    const VX = H.village[0], VZ = -118;
    for (let i = 0; i < 18; i++) {
      const x = VX - 22 + 44 * hsh(i, 31), z = VZ + 10 - 22 * hsh(i, 32), y = groundH(x, z), s = 1.7 + 0.8 * hsh(i, 33), ry = 0.3 * (hsh(i, 34) - 0.5);
      const wc = [P.houseA, P.houseB, P.houseC, P.houseD][i % 4], rc = i % 3 ? P.roofA : P.roofB;
      B.rbox(M("House"), 2 * s, 1.5 * s, 1.7 * s, 0.25 * s, TRS(x, y + 0.6 * s, z, ry), wc, 2);
      // a barrel roof along the house's length (x)
      B.add(new THREE.CylinderGeometry(s * 0.98, s * 0.98, 2.15 * s, 18, 1, false, Math.PI / 2, Math.PI), M("House"), TRS(x, y + 1.32 * s, z, ry + Math.PI / 2, Math.PI / 2), rc);
    }
    { const x = VX + 6, z = VZ - 4, y = groundH(x, z);
      B.cyl(M("House"), 2.4, 2.6, 6, 20, TRS(x, y + 3, z), P.houseC);
      B.sph(M("House"), TRS(x, y + 6, z, 0, 0, 0, [2.6, 2.6, 2.6]), 18, "#7ab8c8");
      B.sph(M("House"), TRS(x, y + 8.9, z, 0, 0, 0, 0.6), 10, "#ffd25a"); }
    for (let i = 0; i < 14; i++) { const x = VX - 24 + 48 * hsh(i, 41), z = VZ + 12 - 26 * hsh(i, 42), y = groundH(x, z), s = 1.6 + hsh(i, 43); B.sph(leafM, TRS(x, y + s, z, 0, 0, 0, s), 10, i % 2 ? "#6aae4a" : "#8ac060"); }
    B.build(R, true);

    // ---------------- THE RAIN + THE DUST
    this.rain = new RainField(R); this.splash = new Splashes(R); this.dust = new DustPuffs(R); this.first = new FirstDrops(R);
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = dusk(t), St = stormAt(t), Sc = sunCoverAt(t), Rn = rainAt(t), Du = dustAt(t);
    this.sky.update(this.o, cam, { edge: St.edge, rise: St.rise, boil: St.boil, gold: St.gold, rim: Sc.rim, cover: Sc.k, dusk: D });
    (this.ground.userData.uDamp as { value: number }).value = Rn.damp;
    // (cam pass) no drop between the lens and a face (they read as tears): the live head centres guard a face-sized cone each
    this.rain.set(f, Rn.k, D, Rn.k > 0.002 ? (["bean", "pal"] as const).map((w) => [headAt(id, t, w), castOn(id, t, w) ? 0.34 : 0] as [number[], number]) : []);
    this.splash.set(f, Rn.k);
    const tint = col("#ffffff").lerp(col("#dcd8f4"), D);
    this.dust.set(cam, Du.k, Du.ph, tint);
    this.first.set(cam, f, id === 3, Rn.damp, tint);
  }
}
