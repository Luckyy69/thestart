// OWNER: agent a (sets). The SEVEN place shells, premium painted cartoon worlds (inked by the ink pass; lit by the world rig per look):
//   THE ISLE    a tiny snowy island dome (drifts, snowy rocks, an icy shore, a few snowy pines) in a glossy ICY SEA (shallows -> deep, ripples,
//               ice floes), far snowy mountain islands on the horizon (a clear gap where the low sun sits), THE STORE (generic blue big-box:
//               cladding, the white "STORE" band, an entrance bay with glass doors + a snowy canopy; its windows glow in the sunset).
//   THE MAP     sets_pb_map.ts (real coastlines, a painted relief canvas).
//   THE DEN     wallpaper + a teal wainscot, warm planks, a rug, the sunny open WINDOW (a painted view, curtains, a sill plant), a book shelf,
//               a framed poster WITHOUT text, a big leafy plant, warm fairy lights along the wall top.
//   MIAMI       cream terrace tiles, a SOLID parapet (stucco base + aqua glass in a thick white frame, no posts near him), tall palms rising
//               from below, the turquoise ocean, sailboats, two hazy pastel skyline clusters (a clear gap behind him).
//   KODIAK      snowy ground, THE RUNWAY (asphalt, edge lines, centre dashes, snow banks, edge lights), a tiny generic terminal, the sea, snowy
//               mountains across the water, snowy pines.
//   THE HANGAR  an arched corrugated hangar (steel ribs, daylight windows high up), a polished floor, THE STAGE (dark glossy top, gold trim,
//               a red pleated skirt with warm bulbs), a starry blue backdrop with red drapes, a lamp truss, speaker stacks, festive bunting.
//   THE TOWN    a snowy square, THE STORE, little snowy wooden houses with warm windows, snowy pines, big snowy mountains.
// NO logos, NO text except "STORE", no posts / sticks near the characters, no hard light-shaft lines.
import * as THREE from "three";
import {
  ISLE, MAP, DEN, MIAMI, KODIAK, HANGAR, TOWN, V3, ISLE_C, SEA_Y, STORE_C, STORE_W, STORE_H, STORE_D, DEN_BACK_Z, DEN_X0, DEN_X1, DEN_H, DEN_WIN,
  MIA_PARAPET_Z, MIA_PARAPET_H, RUNWAY_Z, RUNWAY_W, HG_W, HG_H, HG_BACK_Z, STAGE_C, STAGE_W, STAGE_H, STAGE_D, TOWN_STORE_C, TOWN_STORE_W,
  TOWN_STORE_H, storeGlowAt, ISLE_SUN_BEARING, ISLE_SET_BEARING,
} from "./story";
import { hm, hp, um, vn, sm, rep2, leafGeo, leafAt } from "./sets_mat";
import { Bat, TRS, lump, flat, wallZ, wallX, curtain, clean } from "./sets_kit";
import { rng, ctex } from "../bridge/paint";
import {
  P, TAU, V, VC, VC2, discBearing, angD, wallpaper, floorPlanks, terraceTiles, corrugated, runwayTex, skirtTex, backdropTex, posterTex, windowView,
  SNOW, addPeaks, addPine, addRock, addFloe, addPalm, seaDisc, ripples, snowGround, lin, buildStore, addHouse, towerFace,
} from "./sets_pb_kit";
import { buildMap } from "./sets_pb_map";

type U = (id: number, t: number, f: number, cam?: THREE.Camera) => void;
abstract class Shell { root = new THREE.Group(); constructor(o: V3) { this.root.position.set(...o); } update: U = () => {}; }
const mesh = (g: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], cast = false) => {
  const o = new THREE.Mesh(geo, m); o.receiveShadow = true; o.castShadow = cast; g.add(o); return o;
};
const tint = (g: THREE.BufferGeometry, hex: string) => {
  const c = new THREE.Color(hex), a = g.getAttribute("color") as THREE.BufferAttribute;
  for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * c.r, a.getY(i) * c.g, a.getZ(i) * c.b);
  return g;
};
/** mountains on a ring segment round (cx, cz): n peaks, distances d0..d1, heights h0..h1, none near the sun bearings (a clear sky gap) */
const ringPeaks = (cx: number, cz: number, n: number, a0: number, a1: number, d0: number, d1: number, h0: number, h1: number, seed: number, gaps: number[], gapW = 16) => {
  const r = rng(seed), L: [number, number, number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + r() * 0.8)) / n, d = d0 + (d1 - d0) * r();
    let h = h0 + (h1 - h0) * r();
    const gd = Math.min(...gaps.map((q) => angD(a, q)));
    if (gd < gapW) continue;
    h *= sm((gd - gapW) / 12) * 0.55 + 0.45;
    const rad = (a * Math.PI) / 180;
    L.push([cx + Math.cos(rad) * d, cz + Math.sin(rad) * d, Math.min(h * (1.2 + r() * 0.5), d * 0.42), h, seed * 13 + i]);
  }
  return L;
};

// ============================================================================ THE ISLE
export class IsleShell extends Shell {
  private mats: THREE.MeshLambertMaterial[];
  constructor() {
    super(ISLE);
    const g = this.root, b = new Bat();
    // ---- the island: a snowy dome with drifts + an icy, ragged shore
    const [icx, , icz] = ISLE_C;
    const isleH = (x: number, z: number) => {
      const dx = x - icx, dz = z - icz, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
      const dd = d * (1 + 0.075 * (vn(Math.cos(a) * 1.8 + 4, Math.sin(a) * 1.8 + 2) - 0.5) * 2);
      const edge = sm((dd - 12.6) / 3.6);
      const keepSuit = sm((Math.hypot(x - 0.1, z - 0.2) - 1.8) / 1.6), keepStore = x > -7.6 && x < 7.6 && z > -21.2 && z < -10.6 ? 0 : 1;
      const drift = (0.34 * (vn(x * 0.32 + 9, z * 0.32 + 4) - 0.35) + 0.12 * vn(x * 1.1, z * 1.1)) * keepSuit * keepStore;
      return (1 - edge) * drift + edge * (SEA_Y - 0.6);
    };
    mesh(g, snowGround(lin(-19.5, 19.5, 78), lin(-26, 14, 80), isleH, (_x, _z, y, c) => { if (y < -0.12) c.lerp(new THREE.Color("#a8dcee"), sm((-0.12 - y) / 0.5) * 0.85); }), SNOW());
    // snowy rocks on the shore + a few snowy pines beside the store
    const r = rng(7);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU + r() * 0.4, d = 14.9 + r() * 0.8;
      addRock(b, icx + Math.cos(a) * d, SEA_Y - 0.2, icz + Math.sin(a) * d, 0.55 + r() * 0.6, 30 + i);
    }
    for (const [x, z, s] of [[-9.4, -15.5, 1.5], [-10.6, -18.4, 1.2], [9.6, -17.6, 1.35], [10.6, -14.6, 0.95]]) addPine(b, x, -0.05, z, s, x * 7);
    // ---- THE STORE
    this.mats = buildStore(b, g, STORE_C, STORE_W, STORE_H, STORE_D, "isle");
    // ---- THE ICY SEA: shallows -> deep -> horizon (fog), painted ripples, glossy
    const seaCol = (R: number) => (R < 16.5 ? "#9ee2f0" : R < 18.5 ? "#62bede" : R < 22 ? "#3c94cc" : R < 60 ? "#2c72b2" : "#3a80bc");
    mesh(g, seaDisc(icx, icz, SEA_Y, [14, 16.5, 18.5, 22, 28, 40, 60, 100, 170, 280, 450, 700, 1100, 2000], seaCol),
      hp("pbIsleSea", { vertexColors: true, map: rep2(ripples(), 1, 1), shininess: 30, specular: "#1c2e40" }));
    for (let i = 0; i < 30; i++) {
      const a = r() * TAU, d = 19 + r() * 70;
      addFloe(b, icx + Math.cos(a) * d, SEA_Y, icz + Math.sin(a) * d, 0.6 + r() * (d > 40 ? 3 : 1.6), 60 + i);
    }
    // ---- far snowy mountain islands on the horizon (a clear gap round the icy + sunset suns)
    const gaps = [ISLE_SUN_BEARING, ISLE_SET_BEARING];
    addPeaks(b, ringPeaks(0, -6, 26, 185, 355, 300, 520, 22, 70, 3, gaps, 18), SEA_Y - 2, 0.42, "#5468a8", "#2e3e78");
    addPeaks(b, ringPeaks(0, -6, 12, 15, 175, 420, 620, 20, 50, 5, gaps, 18), SEA_Y - 2, 0.42, "#5468a8", "#2e3e78");
    b.build(g, true);
  }
  update: U = (_id, t) => {
    const k = storeGlowAt(t);
    this.mats[0].emissive.setRGB(1.0, 0.6, 0.26).multiplyScalar(0.85 * k);
    this.mats[1].emissive.setRGB(1.0, 0.6, 0.25).multiplyScalar(0.3 * k);
  };
}

// ============================================================================ THE MAP
export class MapShell extends Shell {
  constructor() { super(MAP); buildMap(this.root); }
}

// ============================================================================ THE DEN
/** the fairy-light bulbs along the back wall top (local; lightfx glows them) */
export const DEN_BULBS: V3[] = Array.from({ length: 15 }, (_, i) => {
  const u = i / 14, x = DEN_X0 + 0.15 + (DEN_X1 - DEN_X0 - 0.3) * u, seg = (u * 4) % 1;
  return [x, DEN_H - 0.18 - 0.14 * Math.sin(seg * Math.PI), DEN_BACK_Z + 0.07] as V3;
});
export class DenShell extends Shell {
  constructor() {
    super(DEN);
    const g = this.root, b = new Bat();
    const [wx, wy, ww, wh] = DEN_WIN, wx0 = wx - ww / 2, wx1 = wx + ww / 2, wy0 = wy - wh / 2, wy1 = wy + wh / 2, BZ = DEN_BACK_Z;
    // floor planks + a round rug
    mesh(g, flat(DEN_X0, BZ, DEN_X1, 5, 0), hm("pbDenFloor", { map: rep2(floorPlanks(), 0.62, 0.62) }));
    const rugT = ctex("pbRug", 512, 512, (q) => {
      ["#e8703a", "#ffd07a", "#3aa8a0", "#f4e8d0", "#e8703a", "#2a6a8a"].forEach((c, i) => { q.fillStyle = c; q.beginPath(); q.arc(256, 256, 256 - i * 40, 0, TAU); q.fill(); });
      q.strokeStyle = "rgba(255,255,255,0.5)"; q.lineWidth = 6; q.setLineDash([14, 12]); q.beginPath(); q.arc(256, 256, 236, 0, TAU); q.stroke();
    });
    const rug = new THREE.CircleGeometry(1, 64); rug.rotateX(-Math.PI / 2); rug.scale(1.7, 1, 1.15); rug.translate(0, 0.006, -0.7);
    mesh(g, rug, hm("pbRugM", { map: rugT, polygonOffset: true, polygonOffsetFactor: -1 }));
    // walls: wallpaper above a teal wainscot (the back wall has the window hole), a warm ceiling
    const wp = hm("pbDenWall", { map: rep2(wallpaper(), 0.55, 0.55), side: THREE.DoubleSide });
    mesh(g, wallZ(DEN_X0, DEN_X1, 0, DEN_H, BZ, [[wx0, wx1, wy0, wy1]]), wp);
    mesh(g, wallX(DEN_X0, BZ, 5, 0, DEN_H), wp);
    mesh(g, wallX(DEN_X1, BZ, 5, 0, DEN_H), wp);
    mesh(g, flat(DEN_X0, BZ, DEN_X1, 5, DEN_H), hm("pbDenCeil", { color: "#fff0dc", side: THREE.DoubleSide }));
    const teal = "#4aa894", tealDk = "#2f7a6c", trim = "#fff4e4";
    b.box(VC(), DEN_X0, 0, BZ, DEN_X1, 0.86, BZ + 0.04, teal);
    b.box(VC(), DEN_X0, 0.84, BZ, DEN_X1, 0.92, BZ + 0.08, trim);
    for (let x = DEN_X0 + 0.35; x < DEN_X1 - 0.3; x += 0.62) b.box(VC(), x, 0.14, BZ + 0.04, x + 0.42, 0.72, BZ + 0.06, tealDk);
    for (const xw of [DEN_X0, DEN_X1 - 0.04]) { b.box(VC(), xw, 0, BZ, xw + 0.04, 0.86, 5, teal); b.box(VC(), xw - 0.02, 0.84, BZ, xw + 0.06, 0.92, 5, trim); }
    b.box(VC(), DEN_X0, DEN_H - 0.1, BZ, DEN_X1, DEN_H, BZ + 0.08, trim);
    // THE WINDOW (open: the ticket flies in): a chunky white frame, a cross mullion, a deep sill + a little plant, curtains on a rail, the view
    const fr = 0.09;
    b.box(VC(), wx0 - fr, wy1, BZ - 0.12, wx1 + fr, wy1 + fr, BZ + 0.06, "#ffffff");
    b.box(VC(), wx0 - fr, wy0 - fr, BZ - 0.12, wx0, wy1, BZ + 0.06, "#ffffff");
    b.box(VC(), wx1, wy0 - fr, BZ - 0.12, wx1 + fr, wy1, BZ + 0.06, "#ffffff");
    b.box(VC(), wx0 - fr - 0.06, wy0 - fr, BZ - 0.12, wx1 + fr + 0.06, wy0, BZ + 0.2, "#ffffff");
    b.box(VC(), wx - 0.025, wy + 0.17, BZ - 0.1, wx + 0.025, wy1, BZ - 0.06, "#ffffff");
    b.box(VC(), wx0, wy + 0.12, BZ - 0.1, wx1, wy + 0.17, BZ - 0.06, "#ffffff");
    b.cyl(VC(), 0.07, 0.055, 0.12, 14, TRS(wx1 - 0.16, wy0 + 0.06, BZ + 0.1), "#e8703a");
    b.add(lump(0.08, 0.1, 0.08, 4, 0.2, 10), VC(), TRS(wx1 - 0.16, wy0 + 0.12, BZ + 0.1), "#4aa85a");
    const view = new THREE.PlaneGeometry(ww * 2.4, wh * 2.4); view.translate(wx, wy, BZ - 0.9);
    mesh(g, view, um("pbWinViewM", { map: windowView(), fog: false }));
    b.box(VC(), wx0 - 0.5, wy1 + 0.18, BZ + 0.1, wx1 + 0.5, wy1 + 0.22, BZ + 0.14, "#c88a4a");
    for (const [x0, x1, s] of [[wx0 - 0.5, wx0 - 0.08, 2], [wx1 + 0.08, wx1 + 0.5, 5]]) {
      b.add(tint(curtain(x0, x1, wy0 - 0.38, wy1 + 0.18, BZ + 0.16, 0.035, 34, s), "#e85a4a"), VC2());
      b.add(new THREE.TorusGeometry(0.06, 0.02, 6, 16), VC(), TRS((x0 + x1) / 2, wy0 + 0.05, BZ + 0.2), "#ffd23a");
    }
    // THE SHELF (two boards + books + a cactus + a tiny framed picture)
    const sx0 = 0.82, sx1 = 2.38, r = rng(21), bookC = ["#e8503a", "#3a7ab0", "#ffd23a", "#4aa85a", "#8a4ab0", "#ff8a5a", "#2a4a6a", "#f4f0e4"];
    for (const sy of [1.62, 2.12]) {
      b.box(VC(), sx0, sy - 0.04, BZ, sx1, sy, BZ + 0.26, "#c8945a");
      b.box(VC(), sx0 + 0.08, sy - 0.14, BZ, sx0 + 0.12, sy - 0.04, BZ + 0.2, "#8a5a3a"); b.box(VC(), sx1 - 0.12, sy - 0.14, BZ, sx1 - 0.08, sy - 0.04, BZ + 0.2, "#8a5a3a");
      let x = sx0 + 0.06;
      while (x < sx1 - 0.08) {
        if (r() < 0.14 && x < sx1 - 0.4) {
          x += 0.06;
          if (sy > 2) { b.cyl(VC(), 0.07, 0.06, 0.1, 12, TRS(x + 0.08, sy + 0.05, BZ + 0.13), "#e8703a"); b.add(lump(0.05, 0.16, 0.05, 9, 0.1, 10), VC(), TRS(x + 0.08, sy + 0.1, BZ + 0.13), "#4aa85a"); }
          else { b.box(VC(), x, sy, BZ + 0.1, x + 0.2, sy + 0.24, BZ + 0.14, "#ffffff"); b.box(VC(), x + 0.03, sy + 0.03, BZ + 0.14, x + 0.17, sy + 0.21, BZ + 0.15, "#7ac4f4"); }
          x += 0.26; continue;
        }
        const w = 0.04 + r() * 0.04, h = 0.18 + r() * 0.14;
        b.box(VC(), x, sy, BZ + 0.04, x + w, sy + h, BZ + 0.22, bookC[Math.floor(r() * bookC.length)]);
        x += w + 0.008;
      }
    }
    // a framed POSTER (no text)
    const poster = (x: number, y: number, w: number, h: number, k: number) => {
      b.box(VC(), x - w / 2 - 0.04, y - h / 2 - 0.04, BZ, x + w / 2 + 0.04, y + h / 2 + 0.04, BZ + 0.035, "#2a1c3a");
      const pg = new THREE.PlaneGeometry(w, h); pg.translate(x, y, BZ + 0.037); mesh(g, pg, hm("pbPosterM" + k, { map: posterTex(k) }));
    };
    poster(1.6, 1.08, 0.42, 0.56, 0);
    // the big leafy PLANT in the corner (a terracotta pot + broad leaves)
    const pz = BZ + 0.45, px = DEN_X1 - 0.42;
    b.lathe(VC(), [[0, 0], [0.2, 0], [0.26, 0.42], [0.29, 0.46], [0, 0.46]], TRS(px, 0, pz), 20, "#d8703a");
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU, up = 0.55 + (0.4 * ((k * 37) % 10)) / 10, dir = V(Math.cos(a) * 0.6, up, Math.sin(a) * 0.6).normalize();
      const stemTop = V(px, 0.46, pz).add(dir.clone().multiplyScalar(0.18 + 0.12 * (k % 3)));
      b.add(clean(leafGeo(0.5 + 0.1 * (k % 3), 0.3, 8, 0.3, 0.3, 0), new THREE.Color(k % 2 ? "#3a9a4a" : "#52b45a")), VC2(), leafAt(stemTop, dir, V(0, 1, 0.3)));
    }
    // the fairy lights: a drooping string + little bulbs
    for (let i = 0; i < DEN_BULBS.length - 1; i++) b.rod(VC(), V(...DEN_BULBS[i]), V(...DEN_BULBS[i + 1]), 0.006, 4, "#3a2a1a");
    for (const [x, y, z] of DEN_BULBS) b.sph(VC(), TRS(x, y - 0.03, z + 0.02, 0, 0, 0, [0.026, 0.036, 0.026]), 8, "#fff2b0");
    b.build(g, true);
  }
}

// ============================================================================ MIAMI
export class MiamiShell extends Shell {
  constructor() {
    super(MIAMI);
    const g = this.root, b = new Bat(), r = rng(31);
    const Z = MIA_PARAPET_Z, H = MIA_PARAPET_H;
    mesh(g, flat(-7, Z, 7, 7, 0), hm("pbMiaFloor", { map: rep2(terraceTiles(), 0.9, 0.9) }));
    // THE SOLID PARAPET: a stucco base, an aqua glass band in a thick frame, a rounded white cap (frame posts only far out of the frame)
    b.box(VC(), -7, 0, Z - 0.3, 7, 0.52, Z, "#fff8ee");
    b.box(VC(), -7, 0.0, Z - 0.02, 7, 0.08, Z + 0.04, "#e8d8c0");
    const glassT = ctex("pbMiaGlass", 512, 128, (q) => {
      const gr = q.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "#c8f4ff"); gr.addColorStop(1, "#6ac8e0"); q.fillStyle = gr; q.fillRect(0, 0, 512, 128);
      q.fillStyle = "rgba(255,255,255,0.55)"; for (let x = 20; x < 512; x += 120) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x + 30, 0); q.lineTo(x - 10, 128); q.lineTo(x - 40, 128); q.fill(); }
    });
    const gg = new THREE.PlaneGeometry(14, H - 0.62); gg.translate(0, 0.52 + (H - 0.62) / 2, Z - 0.15);
    mesh(g, gg, hm("pbMiaGlassM", { map: rep2(glassT, 3, 1) }));
    b.rbox(VC(), 14, 0.14, 0.4, 0.06, TRS(0, H - 0.03, Z - 0.15), "#ffffff");
    for (const x of [-6.6, -3.4, 3.4, 6.6]) b.box(VC(), x - 0.09, 0.5, Z - 0.24, x + 0.09, H - 0.08, Z - 0.06, "#ffffff");
    // low round bushes in pots at the frame edges (no sticks)
    for (const [x, z] of [[-2.2, Z + 0.45], [2.3, Z + 0.5]]) {
      b.lathe(VC(), [[0, 0], [0.28, 0], [0.34, 0.42], [0, 0.42]], TRS(x, 0, z), 20, "#e8703a");
      b.add(lump(0.42, 0.42, 0.42, 3 + x, 0.18, 14, false), VC(), TRS(x, 0.72, z), "#3aa85a");
      for (let k = 0; k < 4; k++) b.sph(VC(), TRS(x + Math.cos(k * 1.7) * 0.3, 0.9 + 0.1 * Math.sin(k), z + Math.sin(k * 1.7) * 0.3, 0, 0, 0, 0.07), 8, k % 2 ? "#ff6a9a" : "#ffd23a");
    }
    // tall PALMS rising from the street below (crowns framing him, trunks at the frame edges)
    for (const [x, z, h, dx, dz, s] of [[-7.2, -16, 15, 0.3, 0.05, 1], [7.6, -17.5, 15.5, -0.28, 0.05, 2], [-11, -24, 14, 0.12, 0, 3], [11.5, -26, 14.5, -0.12, 0, 4]]) addPalm(b, x, -9, z, h, dx, dz, 50 + s);
    // THE OCEAN (turquoise near -> deep teal) + sailboats
    mesh(g, seaDisc(0, -40, -30, [0, 30, 80, 160, 300, 600, 1200, 2000], (R) => (R < 40 ? "#2ac0d8" : R < 170 ? "#1aa8cc" : "#2a90c0")),
      hp("pbMiaSea", { vertexColors: true, map: rep2(ripples(), 0.4, 0.4), shininess: 30, specular: "#6a5a40" }));
    for (const [x, z, s] of [[-26, -110, 1], [34, -160, 1.3], [-60, -200, 1.6]]) {
      b.add(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1.6, 0, 0), V(0, 3.2, 0)]), VC2(), TRS(x, -29.4, z, 0.3, 0, 0, s), "#ffffff");
      b.rbox(VC(), 2.6, 0.4, 0.8, 0.15, TRS(x + 0.6 * s, -29.7, z, 0.3, 0, 0, s), "#f4f0e8");
    }
    // the far SKYLINE (two pastel clusters on a sandy shore, a clear gap in the middle where the sun sits low)
    b.box(VC(), -260, -30.4, -246, 260, -29.2, -228, "#ead6a8");
    b.box(VC(), -260, -29.2, -252, 260, -28.6, -240, "#5aa85a");
    const walls = ["#f8d8c0", "#fde4b8", "#f4c8d8", "#cfe8f0", "#ffffff", "#e8d8f8"];
    for (let i = 0; i < 26; i++) {
      const side = i % 2 ? 1 : -1, x = side * (46 + r() * 96), w = 8 + r() * 10, h = 26 + r() * 52 * (1 - Math.abs(x) / 220), z = -238 - r() * 12, wall = walls[Math.floor(r() * walls.length)];
      const bg = new THREE.BoxGeometry(w, h, w * 0.8); bg.translate(x, -29 + h / 2, z); mesh(g, bg, hm(`pbTowerM_${wall}_${i % 3}`, { map: towerFace(wall, i % 3) }));
      if (r() < 0.6) b.box(VC(), x - w * 0.32, -29 + h, z - w * 0.25, x + w * 0.32, -29 + h + 3 + r() * 4, z + w * 0.25, wall);
    }
    b.build(g, true);
  }
}

// ============================================================================ KODIAK
/** the runway edge lights (local; lightfx glows them) */
export const RUNWAY_LIGHTS: V3[] = [];
for (let x = -150; x <= 150; x += 12) for (const s of [-1, 1]) RUNWAY_LIGHTS.push([x, 0.22, RUNWAY_Z + s * (RUNWAY_W / 2 + 0.8)]);
export class KodiakShell extends Shell {
  constructor() {
    super(KODIAK);
    const g = this.root, b = new Bat(), r = rng(41), RZ = RUNWAY_Z, RW = RUNWAY_W;
    // snowy ground: flat round the runway, drifts beyond, the shore dips under the sea at z ~ -78
    const zs = [...lin(-92, -50, 14), ...lin(-48, -12, 6).slice(1), ...lin(-12, 44, 22).slice(1)];
    const kH = (x: number, z: number) => {
      const off = Math.max(0, Math.abs(z - RZ) - RW / 2 - 3);
      const drift = (0.9 * (vn(x * 0.05 + 2, z * 0.07) - 0.3) + 0.25 * vn(x * 0.3, z * 0.3)) * sm(off / 10);
      return drift - sm((-z - 70) / 10) * 3.2;
    };
    mesh(g, snowGround(lin(-240, 240, 96), zs, kH, (_x, _z, y, c) => { if (y < -0.3) c.lerp(new THREE.Color("#9ad0e8"), sm((-0.3 - y) / 1.2) * 0.8); }), SNOW());
    // THE RUNWAY: asphalt + markings (u along x), snow banks along its edges, edge lights
    const rg = new THREE.PlaneGeometry(400, RW, 1, 1); rg.rotateX(-Math.PI / 2); rg.translate(0, 0.03, RZ);
    const uv = rg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * (400 / 64));
    mesh(g, rg, hm("pbRunwayM", { map: runwayTex(), polygonOffset: true, polygonOffsetFactor: -1 }));
    for (let x = -196; x < 196; x += 9 + r() * 4) for (const s of [-1, 1]) b.add(lump(3.5 + r() * 2, 0.4 + r() * 0.3, 1.0, 70 + x, 0.2, 12), VC(), TRS(x, 0, RZ + s * (RW / 2 + 2.2)), "#f6f9ff");
    for (const [x, y, z] of RUNWAY_LIGHTS) { b.box(VC(), x - 0.1, 0, z - 0.1, x + 0.1, y - 0.06, z + 0.1, "#3a4050"); b.sph(VC(), TRS(x, y - 0.04, z, 0, 0, 0, 0.09), 8, "#ffe08a"); }
    // a tiny generic TERMINAL far left (no text) with a small control cab
    b.box(VC(), -46, 0, -60, -28, 4.2, -52, "#e8eef6");
    b.box(VC(), -45.5, 1.2, -51.98, -28.5, 2.8, -51.9, "#5a9ad0");
    b.rbox(VC(), 18.6, 0.4, 8.6, 0.15, TRS(-37, 4.4, -56), "#f6f9ff");
    b.box(VC(), -44, 4.2, -59, -41, 8, -56, "#e8eef6");
    b.box(VC(), -44.4, 8, -59.4, -40.6, 9.6, -55.6, "#4a8ac8");
    b.rbox(VC(), 4.4, 0.4, 4.4, 0.15, TRS(-42.5, 9.8, -57.5), "#f6f9ff");
    // the SEA beyond the shore + snowy mountains across the water (a clear gap round the low sun)
    mesh(g, seaDisc(0, -60, -1.5, [0, 40, 100, 200, 400, 800, 1400, 2000], (R) => (R < 60 ? "#3a88c4" : "#2c74b4")),
      hp("pbKdSea", { vertexColors: true, map: rep2(ripples(), 0.3, 0.3), shininess: 30, specular: "#1c2e40" }));
    const sb = discBearing(8);
    addPeaks(b, ringPeaks(0, 0, 22, 195, 345, 230, 330, 45, 95, 8, [sb], 12), -1.5, 0.36, "#4a64a8", "#2a3a78");
    addPeaks(b, [[-120, -120, 60, 38, 81], [-170, -140, 70, 46, 82], [130, -150, 70, 40, 83]], -1.5, 0.42, "#3a6a8a", "#1e4a62");
    // foreground snowy rocks + a couple of pines at the frame edges (the foreground snow reads as a place, not a blank)
    for (const [x, z, sc] of [[9.2, 12, 0.7], [10.2, 10.5, 0.45], [3.4, 13, 0.5], [6, 3, 0.6], [-1.2, -4, 0.55], [9.5, -6, 0.5], [0.5, 6, 0.35]]) addRock(b, x, -0.15, z, sc, x * 5 + z);
    for (const [x, z, sc] of [[12.6, 6, 1.7], [14.5, 2, 2.2], [-4, -2, 1.8], [-6.5, -6, 2.2]]) addPine(b, x, 0, z, sc, x * 11);
    // snowy pines (left + right of the runway, never near the plane's door)
    for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, x = side * (26 + r() * 70), z = -6 - r() * 10 + (side > 0 ? 18 : 0); if (side < 0 && z > -14) continue; addPine(b, x, 0, z, 1.6 + r() * 1.4, i * 3); }
    b.build(g, true);
  }
}

// ============================================================================ THE HANGAR
/** the truss lamps (local; their lens positions + colours: lightfx glows + pools) */
export const HG_LAMPS: { p: V3; c: string }[] = [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2].map((x, i) => ({ p: [x, 5.05, -6.4] as V3, c: ["#ff4a8a", "#ffc83a", "#3ac8ff"][i % 3] }));
export class HangarShell extends Shell {
  constructor() {
    super(HANGAR);
    const g = this.root, b = new Bat(), A = HG_W / 2, Bh = HG_H, z0 = HG_BACK_Z, z1 = 22;
    // the polished floor + yellow safety lines
    mesh(g, flat(-A, z0, A, z1, 0), hp("pbHgFloor", { color: "#7a849a", shininess: 30, specular: "#5a6478" }));
    for (const x of [-9.5, 9.5]) b.box(VC(), x - 0.08, 0, z0, x + 0.08, 0.008, z1, "#ffd23a");
    // the arched corrugated skin (inward normals; lighter low, darker up top)
    const nu = 48, nz = 2, pos: number[] = [], nrm: number[] = [], uvs: number[] = [], cl: number[] = [], idx: number[] = [];
    let arc = 0, prev: [number, number] | null = null;
    for (let i = 0; i <= nu; i++) {
      const th = (i / nu) * Math.PI, x = A * Math.cos(th), y = Bh * Math.sin(th);
      if (prev) arc += Math.hypot(x - prev[0], y - prev[1]);
      prev = [x, y];
      const n = new THREE.Vector2(-Math.cos(th) / A, -Math.sin(th) / Bh).normalize(), c = new THREE.Color("#b4bfd4").lerp(new THREE.Color("#4e5870"), sm(y / Bh));
      for (let j = 0; j <= nz; j++) { const z = z0 + ((z1 - z0) * j) / nz; pos.push(x, y, z); nrm.push(n.x, n.y, 0); uvs.push(z / 0.9, arc / 3); cl.push(c.r, c.g, c.b); }
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j, b2 = a + 1, c2 = a + nz + 1, d = c2 + 1; idx.push(a, c2, b2, b2, c2, d); }
    const skin = new THREE.BufferGeometry(); skin.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); skin.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
    skin.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); skin.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); skin.setIndex(idx);
    mesh(g, skin, hm("pbHgSkin", { map: corrugated(), vertexColors: true, side: THREE.DoubleSide }));
    // steel ribs + daylight windows high in every bay
    const ell = (k: number) => Array.from({ length: 33 }, (_, i) => { const th = (i / 32) * Math.PI; return V(A * k * Math.cos(th), Bh * k * Math.sin(th), 0); });
    for (let z = z0 + 0.3; z < z1; z += 4) b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ell(0.985)), 64, 0.17, 6, false).translate(0, 0, z), VC(), undefined, "#3a4458");
    const winM = um("pbHgWin", { color: "#d8f0ff", side: THREE.DoubleSide });
    for (let z = z0 + 2.3; z < z1 - 2; z += 4) for (const th of [0.62, Math.PI - 0.62]) {
      const k = 0.972, x = A * k * Math.cos(th), y = Bh * k * Math.sin(th);
      const t = V(-A * Math.sin(th), Bh * Math.cos(th), 0).normalize(), n = V(-Math.cos(th) / A, -Math.sin(th) / Bh, 0).normalize();
      const w = new THREE.PlaneGeometry(2.6, 1.4); w.applyMatrix4(new THREE.Matrix4().makeBasis(V(0, 0, 1), t, n).setPosition(x, y, z)); mesh(g, w, winM);
    }
    // the back wall: a half-ellipse with big door panels + a window band
    const bw = new THREE.Shape(); bw.moveTo(-A, 0); for (let i = 0; i <= 32; i++) { const th = (i / 32) * Math.PI; bw.lineTo(-A * Math.cos(th), Bh * Math.sin(th)); }
    mesh(g, new THREE.ShapeGeometry(bw).translate(0, 0, z0 + 0.02), hm("pbHgBack", { color: "#7c88a0" }));
    for (let i = 0; i < 6; i++) { const x = -10.5 + i * 3.5; b.box(VC(), x + 0.06, 0, z0 + 0.03, x + 3.44, 7.4, z0 + 0.18, i % 2 ? "#8894ac" : "#7e8aa2"); b.box(VC(), x + 0.4, 5.9, z0 + 0.18, x + 3.1, 6.9, z0 + 0.2, "#cfe8ff"); }
    // THE STAGE: a glossy dark top, a gold trim, a red pleated skirt with warm bulbs, side steps
    const [sx, , sz] = STAGE_C, SW = STAGE_W, SH = STAGE_H, SD = STAGE_D;
    mesh(g, new THREE.BoxGeometry(SW, SH, SD).translate(sx, SH / 2, sz - SD / 2), hp("pbStageTop", { color: "#3a3050", shininess: 60, specular: "#8a7aa8" }), true);
    b.box(VC(), sx - SW / 2 - 0.03, SH - 0.06, sz - 0.03, sx + SW / 2 + 0.03, SH + 0.01, sz + 0.05, "#ffc83a");
    const sk = new THREE.PlaneGeometry(SW, SH - 0.08); sk.translate(sx, (SH - 0.08) / 2, sz + 0.052);
    const skU = sk.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < skU.count; i++) skU.setX(i, skU.getX(i) * 2);
    mesh(g, sk, hm("pbSkirtM", { map: skirtTex(), emissiveMap: skirtTex(true), emissive: "#ffb060", emissiveIntensity: 1.2 }));
    for (const s of [-1, 1]) {
      const xa = sx + s * (SW / 2), xb = sx + s * (SW / 2 + 0.6);
      b.box(VC(), Math.min(xa, xb), 0, sz - 1.6, Math.max(xa, xb), SH * 0.5, sz - 0.4, "#3a3050");
      b.box(VC(), Math.min(xa, xb), SH * 0.5 - 0.03, sz - 1.6, Math.max(xa, xb), SH * 0.5, sz - 0.4, "#ffc83a");
    }
    // the starry backdrop + a red scalloped valance + red drapes
    const bdz = sz - SD - 0.5;
    mesh(g, new THREE.PlaneGeometry(9.4, 5.2).translate(sx, SH + 2.6, bdz), hm("pbBackdropM", { map: backdropTex() }));
    b.box(VC(), sx - 4.9, SH + 5.1, bdz - 0.1, sx + 4.9, SH + 5.6, bdz + 0.1, "#c8303a");
    for (let i = 0; i < 14; i++) b.sph(VC(), TRS(sx - 4.55 + i * 0.7, SH + 5.08, bdz + 0.05, 0, 0, 0, [0.36, 0.22, 0.08]), 12, "#c8303a");
    b.box(VC(), sx - 4.9, SH + 5.6, bdz - 0.1, sx + 4.9, SH + 5.7, bdz + 0.12, "#ffc83a");
    for (const s of [-1, 1]) b.add(tint(curtain(-0.6, 0.6, 0, SH + 5.6, 0, 0.09, 12, s * 3), "#c8303a"), VC2(), TRS(sx + s * 5.0, 0, bdz + 0.2));
    // THE LAMP TRUSS (a box truss, cans hanging under it) + its ceiling hangers
    const tz = -6.4, ty = 5.6, tw = 0.24;
    for (const [dy, dz] of [[0, 0], [tw, 0], [0, tw], [tw, tw]]) b.rod(VC(), V(-5.4, ty + dy, tz + dz - tw / 2), V(5.4, ty + dy, tz + dz - tw / 2), 0.035, 6, "#c8ccd8");
    for (let x = -5.4; x < 5.3; x += 0.48) for (const dz of [-tw / 2, tw / 2]) b.rod(VC(), V(x, ty, tz + dz), V(x + 0.48, ty + tw, tz + dz), 0.018, 4, "#c8ccd8");
    for (const x of [-4.8, 4.8]) b.rod(VC(), V(x, ty + tw, tz), V(x, Bh * Math.sin(Math.acos(x / A)) - 0.3, tz), 0.02, 4, "#3a4458");
    for (const L of HG_LAMPS) {
      const [x, y, z] = L.p, M = TRS(x, y + 0.2, z, 0, -0.45, 0);
      b.add(new THREE.CylinderGeometry(0.15, 0.19, 0.38, 14), VC(), M, "#22202a");
      b.add(new THREE.CircleGeometry(0.15, 16).rotateX(Math.PI / 2).translate(0, -0.195, 0), VC(), M, L.c);
      b.rod(VC(), V(x, y + 0.36, z), V(x, ty, z), 0.02, 4, "#22202a");
    }
    // speaker stacks at the stage sides
    for (const s of [-1, 1]) {
      const x = sx + s * (SW / 2 + 1.35);
      for (const [y0, h] of [[0, 1.1], [1.1, 0.8]]) {
        b.rbox(VC(), 0.95, h - 0.04, 0.75, 0.05, TRS(x, y0 + h / 2, sz - 0.9), "#1e1c26");
        b.add(new THREE.CylinderGeometry(h * 0.28, h * 0.28, 0.04, 18).rotateX(Math.PI / 2), VC(), TRS(x, y0 + h / 2, sz - 0.5), "#5a5a6a");
        b.add(new THREE.CylinderGeometry(h * 0.12, h * 0.12, 0.05, 14).rotateX(Math.PI / 2), VC(), TRS(x, y0 + h / 2, sz - 0.49), "#9a9aaa");
      }
    }
    // festive BUNTING strings across the hangar
    const flagC = ["#ff4a6a", "#ffd23a", "#3ac8ff", "#4ad07a", "#ffffff", "#ff8a3a"];
    for (const [bz, by] of [[-3.5, 7.4], [1, 7.9], [6, 8.2]]) {
      const n = 26, pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) { const u = i / n; pts.push(V(-A * 0.82 + 2 * A * 0.82 * u, by - 1.3 * Math.sin(u * Math.PI), bz)); }
      b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.015, 4, false), VC(), undefined, "#e8e0d0");
      for (let i = 0; i < n; i++) { const p = pts[i].clone().lerp(pts[i + 1], 0.5); b.add(new THREE.BufferGeometry().setFromPoints([V(-0.22, 0, 0), V(0.22, 0, 0), V(0, -0.5, 0)]), VC2(), TRS(p.x, p.y, p.z), flagC[i % flagC.length]); }
    }
    b.build(g, true);
  }
}

// ============================================================================ THE TOWN
export class TownShell extends Shell {
  constructor() {
    super(TOWN);
    const g = this.root, b = new Bat(), r = rng(61);
    const tH = (x: number, z: number) => { const sq = Math.max(0, Math.hypot(x / 1.4, z + 6) - 10); return (0.5 * (vn(x * 0.15 + 1, z * 0.15 + 5) - 0.3) + 0.15 * vn(x * 0.6, z * 0.6)) * sm(sq / 6); };
    mesh(g, snowGround(lin(-70, 70, 70), lin(-70, 16, 43), tH, (x, z, _y, c) => { const d = Math.hypot(x / 1.3, z + 4); if (d < 9) c.lerp(new THREE.Color("#dce4f4"), 0.5 * (1 - sm((d - 7) / 2))); }), SNOW());
    const mats: THREE.MeshLambertMaterial[] = [];
    buildStore(b, g, TOWN_STORE_C, TOWN_STORE_W, TOWN_STORE_H, 8, "town");
    // snowy wooden houses round the square (warm windows)
    const H: [number, number, number, string, string][] = [
      [-10.5, -6, 0.75, P.houseA, "#5a3a3a"], [-15, -13.5, 0.4, P.houseC, "#3a4a6a"], [-19.5, -3, 1.0, P.houseD, "#5a3a3a"], [-12.5, 3.5, 1.25, "#f4e8d0", "#7a3a2a"],
      [10.5, -6.5, -0.75, P.houseB, "#5a3a3a"], [15.5, -13, -0.4, "#f4c8a0", "#3a4a6a"], [19.5, -2.5, -1.0, P.houseA, "#2a3a5a"], [12.8, 3.8, -1.25, P.houseC, "#5a3a3a"],
    ];
    H.forEach(([x, z, ry, wall, roof], i) => addHouse(b, g, x, z, ry, 4.2 + (i % 3) * 0.5, 3.0 + (i % 2) * 0.5, 4.4, wall, roof, 90 + i, mats));
    // snowy pines + snow lumps
    for (const [x, z, s] of [[-9.4, -18.5, 1.8], [-11.5, -21, 2.2], [9.6, -19, 2], [12, -22, 2.4], [-23, -10, 2.4], [23, -9, 2.2], [-26, -20, 2.8], [26, -19, 2.6], [-6, -27, 2.2], [7, -28, 2.4], [-30, 2, 2.6], [30, 3, 2.6]]) addPine(b, x, 0, z, s, x * 3 + z);
    for (let i = 0; i < 10; i++) { const a = r() * TAU, d = 11 + r() * 8; b.add(lump(0.8 + r(), 0.35 + r() * 0.3, 0.7 + r() * 0.6, 100 + i, 0.2, 12), VC(), TRS(Math.cos(a) * d, 0, Math.sin(a) * d - 4), "#f6f9ff"); }
    // big snowy mountains behind (a clear gap round the low sun)
    const sb = discBearing(10);
    addPeaks(b, ringPeaks(0, 0, 24, 200, 340, 240, 340, 80, 150, 12, [sb], 10), 0, 0.4, "#4a5ea8", "#2a3a78");
    addPeaks(b, ringPeaks(0, 0, 12, 215, 325, 120, 160, 26, 46, 13, [sb], 10), 0, 0.5, "#3a6a8a", "#1e4a62");
    b.build(g, true);
  }
}
