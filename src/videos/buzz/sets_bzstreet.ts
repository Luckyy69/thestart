// OWNER: agent a (sets). THE BUS STOP STREET (local to STOP; shots 1, 3, 4). A full, closed, lived-in cartoon CITY STREET at golden hour,
// lit by the WORLD rig (bridge two-tone + the world sun's shadow map: the cast, the props + the set agree; "dusk" re-lights it at once):
//   THE NEAR PAVEMENT (flagstones) from the terrace fronts (x = FRONT_L) to the granite KERB at KERB_X, a little BUILD-OUT round the
//     streetlamp's foot; THE ROAD beyond (asphalt, a dashed centre line, a cream edge line, a yellow bus-stop box along the kerb); THE FAR
//     PAVEMENT + kerb.
//   THE LEFT TERRACE (behind the shelter, faces +x): brick + cream shop fronts (painted shopfronts with warm interiors, round ICON badges:
//     a cup, a loaf, a pot, a fish, scissors, a cake: NO words, NO logos), striped awnings + scalloped valances, flats above (sash windows,
//     chimneys, pitched roofs). It runs down -z for ~90 m, stepping LOWER toward the far end.
//   THE RIGHT TERRACE across the road (faces -x, in BLUE shade): z > CROSS_Z1 only. Beyond it A CROSS STREET (CROSS_Z1..CROSS_Z0) and a
//     low PARK (a hedge, round trees, all kept OFF the sun's sight line) so THE LOW SUN at the far end (story STOP_SUN_BEARING 284 / EL 5:
//     a little right of the vanishing point) sits in OPEN SKY over LOW rooftops in C1queue + C3turn, and the right terrace never shades the
//     queue (its shadow would fall at z < CROSS_Z1 - 40).
//   THE FAR END (FAR_Z): a low row of cottages across the street (<= 5 m: under the sun), a round tower (no clock, no words) left of the
//     vanishing point, far trees.
//   PLANE TREES along both kerbs (the near ones only beyond z -15: the sun's sight line stays clear), their long shadows toward the lens.
//   THE SHELTER carcass (teal frame, pale glass, a thin roof with a fascia, a wooden bench, the near-end AD PANEL frame: body draws the
//     gauge in it), THE BUS-STOP POLE + the round red FLAG (a plain white bus glyph) + the arrival-board HOUSING (body draws the face), THE
//     STREETLAMP post + its curved arm + hood (body draws the bulb, lightfx the glow + pool).
//   THE SKY: a few far gold cumulus (never in C1hook's frame, never in the watermark corner) + THE CLOUD (story cloudAt: a big cartoon
//     cumulus with a bold ink outline + a gold LINING, between the lens and the sun disc; it swallows the disc 372-396, slides off 662-686).
//   DUSK (fkAt lamp: golden 0 -> dusk 1): the shop windows + a few flats' windows light up warm (emissive masks), the far clouds cool.
// The watermark corner (inWatermark) gets no lit window. Nothing here moves except the cloud + the dusk windows (both pure functions of t).
import * as THREE from "three";
import { STOP, cloudAt, smooth } from "./story";
import { STOPD, worldSun, inWatermarkOf } from "./sets_layout";
import { fkAt } from "./lightfx";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { stoneHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_bztex";

const D = STOPD, KX = D.kerbX, RY = D.roadY, TAU = Math.PI * 2;
/** the left terrace fronts (x), the far kerb (x), the right terrace fronts (x) */
export const FRONT_L = -3.4, KERB_FAR = 8.6, FRONT_R = 11.0;
/** the cross street on the right (z range): the sun's sight line passes over it */
export const CROSS_Z1 = -28, CROSS_Z0 = -37;
/** the far end row (z) */
export const FAR_Z = -92;
const WM = (x: number, y: number, z: number, r: number) => inWatermarkOf([1, 3, 4], new THREE.Vector3(STOP[0] + x, STOP[1] + y, STOP[2] + z), r);

type House = { z0: number; z1: number; h: number; wall: string; brick?: boolean; roof: string; shop?: T.Shop; door?: number; awn?: [string, string]; px?: number };
const SHOPS = (fascia: string, icon: T.Shop["icon"], door: "L" | "R", interior: string) => ({ fascia, icon, door, interior });
/** LEFT TERRACE (x = FRONT_L, faces +x): z1 = near end, z0 = far end */
const LEFT: House[] = [
  { z0: 9.0, z1: 18, h: 8.4, wall: "#c86a4a", brick: true, roof: "#7a6a7a", door: 0.5 },
  { z0: 2.0, z1: 9.0, h: 8.2, wall: "#f4e4c8", roof: "#c8604a", shop: { x0: 1.0, x1: 6.0, ...SHOPS("#2f7a5a", "cup", "R", "#ffcf8a") }, awn: ["#2f8a6a", "#fff4dc"] },
  { z0: -5.4, z1: 2.0, h: 8.8, wall: "#c4704e", brick: true, roof: "#6a6a80", shop: { x0: 1.0, x1: 6.4, ...SHOPS("#c8303a", "loaf", "L", "#ffd890") }, awn: ["#e0303a", "#fff4dc"] },
  { z0: -12.0, z1: -5.4, h: 8.0, wall: "#f0d8a8", roof: "#c8604a", shop: { x0: 0.8, x1: 5.8, ...SHOPS("#3a5aa8", "fish", "R", "#d8f0ff") }, awn: ["#3a6ad8", "#fff4dc"] },
  { z0: -19.0, z1: -12.0, h: 8.6, wall: "#b8604a", brick: true, roof: "#7a6a7a", shop: { x0: 1.0, x1: 6.0, ...SHOPS("#e8a83a", "pot", "L", "#ffe0a0") }, awn: ["#ffb83a", "#fff4dc"] },
  { z0: -26.0, z1: -19.0, h: 7.6, wall: "#e8c8d0", roof: "#8a7a8a", shop: { x0: 1.0, x1: 6.0, ...SHOPS("#a83a6a", "cake", "R", "#ffd0e0") }, awn: ["#e05a8a", "#fff4dc"] },
  { z0: -34.0, z1: -26.0, h: 7.8, wall: "#c86a4a", brick: true, roof: "#6a6a80", shop: { x0: 1.2, x1: 6.8, ...SHOPS("#2a6a8a", "scissors", "L", "#e0f0ff") } },
  { z0: -42.0, z1: -34.0, h: 7.0, wall: "#f4e4c8", roof: "#c8604a", door: 0.4 },
  { z0: -50.0, z1: -42.0, h: 6.6, wall: "#d8a080", brick: true, roof: "#7a6a7a", door: 0.6 },
  { z0: -60.0, z1: -50.0, h: 6.0, wall: "#e8d0a8", roof: "#c8604a", door: 0.3 },
  { z0: -72.0, z1: -60.0, h: 5.6, wall: "#d0b0c0", roof: "#8a7a8a", door: 0.5 },
  { z0: -88.0, z1: -72.0, h: 5.0, wall: "#f0d0a0", roof: "#c8604a", door: 0.5 },
];
/** RIGHT TERRACE (x = FRONT_R, faces -x): z0 = far end, z1 = near end (only z > CROSS_Z1) */
const RIGHT: House[] = [
  { z0: 8.0, z1: 18, h: 8.6, wall: "#f0d890", roof: "#c8604a", door: 0.5 },
  { z0: 0.0, z1: 8.0, h: 9.2, wall: "#c86a4a", brick: true, roof: "#6a6a80", shop: { x0: 1.4, x1: 6.6, ...SHOPS("#5a3a8a", "cup", "L", "#ffd890") }, awn: ["#7a4aa8", "#fff4dc"] },
  { z0: -8.0, z1: 0.0, h: 8.4, wall: "#a8c8b8", roof: "#c8604a", shop: { x0: 1.4, x1: 6.6, ...SHOPS("#c84a3a", "loaf", "R", "#ffe0a0") }, awn: ["#e0603a", "#fff4dc"] },
  { z0: -17.0, z1: -8.0, h: 9.0, wall: "#d0785a", brick: true, roof: "#7a6a7a", door: 0.5 },
  { z0: CROSS_Z1, z1: -17.0, h: 8.0, wall: "#f4e4c8", roof: "#8a7a8a", shop: { x0: 2.0, x1: 8.0, ...SHOPS("#2f7a5a", "pot", "L", "#ffe8b0") }, awn: ["#2f8a6a", "#fff4dc"] },
];

export class StreetShell {
  root = new THREE.Group();
  private cloud: THREE.Mesh; private cloudRim: THREE.Mesh; private cloudMat: THREE.MeshBasicMaterial; private rimMat: THREE.MeshBasicMaterial;
  private lit: THREE.MeshLambertMaterial[] = []; private sky: THREE.Mesh[] = [];
  constructor() {
    const R = this.root, G = new THREE.Group(); G.position.set(...STOP); R.add(G);
    const near = new Bat(), nearNC = new Bat(), veg = new Batch();
    const plain = hm("bzStPlainV", { vertexColors: true }), gloss = hp("bzStGlossV", { vertexColors: true, shininess: 60, specular: "#fff0d8" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; G.add(ms); return ms; };
    // ================================================== THE GROUND: the road plane, pavements, kerbs, markings
    {
      const asph = hm("bzStAsph", { map: rep2(T.asphaltTex(), 1, 1), vertexColors: true });
      const g = new THREE.PlaneGeometry(420, 420, 1, 1).rotateX(-Math.PI / 2).translate(10, RY, -90);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      near.add(g, asph, undefined, "#ffffff");
      const flag = hm("bzStFlag", { map: rep2(stoneHD("bzStFlagHD", ["#d8cab6", "#cfc0aa", "#e0d4c0", "#c8b8a2"], "#9a8c7a"), 1 / 2.4, 1 / 2.4) });
      const kerb = hm("bzStKerb", { vertexColors: true });
      const pave = (x0: number, x1: number, z0: number, z1: number, kx: number, ks: number) => {
        near.box(flag, x0, RY, z0, x1, 0, z1);
        near.box(kerb, kx, RY, z0, kx + ks * 0.18, 0.012, z1, "#e8e0d4");
        near.box(plain, kx + ks * 0.18, RY, z0, kx + ks * 0.48, RY + 0.006, z1, "#6a6476");   // the gutter
      };
      pave(FRONT_L - 0.3, KX, -90, 20, KX - 0.18, 1);
      // the streetlamp's build-out (its foot stands on the pavement, not the road)
      const [lx, , lz] = D.lamp;
      near.box(flag, KX, RY, lz - 0.7, lx + 0.35, 0, lz + 0.7);
      near.box(kerb, lx + 0.17, RY, lz - 0.7, lx + 0.35, 0.012, lz + 0.7, "#e8e0d4");
      for (const s of [-1, 1]) near.box(kerb, KX - 0.18, RY, lz + s * 0.7 - 0.09, lx + 0.35, 0.012, lz + s * 0.7 + 0.09, "#e8e0d4");
      // the far pavement: near the right terrace, then (beyond the cross street) the park's pavement
      pave(KERB_FAR, FRONT_R + 0.3, CROSS_Z1, 20, KERB_FAR, -1);
      pave(KERB_FAR, KERB_FAR + 2.6, -90, CROSS_Z0, KERB_FAR, -1);
      for (const z of [CROSS_Z1, CROSS_Z0]) near.box(kerb, KERB_FAR, RY, z - 0.09, FRONT_R + 0.3, 0.012, z + 0.09, "#e8e0d4");
      // markings: the dashed centre line, a cream edge line, the yellow bus-stop box along the kerb, a zebra-free side road mouth
      const line = hm("bzStLine", { vertexColors: true }), yl = hm("bzStYellow", { vertexColors: true }), cx = (KX + KERB_FAR) / 2;
      for (let z = 16; z > -88; z -= 4.5) near.box(line, cx - 0.06, RY + 0.002, z - 2.4, cx + 0.06, RY + 0.006, z, "#f4ecd8");
      for (const [z0, z1] of [[-90, CROSS_Z0 - 0.5], [CROSS_Z1 + 0.5, 20]] as [number, number][]) near.box(line, KERB_FAR - 0.42, RY + 0.002, z0, KERB_FAR - 0.34, RY + 0.006, z1, "#f4ecd8");
      near.box(yl, KX + 0.32, RY + 0.002, -9.5, KX + 0.42, RY + 0.007, 3.0, "#ffc83a");
      for (const z of [-9.5, 3.0]) near.box(yl, KX + 0.06, RY + 0.002, z - 0.05, KX + 0.42, RY + 0.007, z + 0.05, "#ffc83a");
      for (let k = 0; k < 6; k++) near.box(line, KERB_FAR + 0.6 + k * 0.42, RY + 0.002, CROSS_Z0 + 1.2, KERB_FAR + 0.84 + k * 0.42, RY + 0.006, CROSS_Z1 - 1.2, "#f4ecd8");
      // drain grates
      for (const z of [-2.6, -12.4, 6.2]) {
        near.box(plain, KX + 0.2, RY + 0.004, z - 0.28, KX + 0.52, RY + 0.009, z + 0.28, "#2e2c38");
        for (let k = 0; k < 6; k++) near.box(plain, KX + 0.23, RY + 0.009, z - 0.24 + k * 0.09, KX + 0.49, RY + 0.013, z - 0.21 + k * 0.09, "#6a6676");
      }
    }
    // ================================================== THE TERRACES (painted facades + cornices + pitched roofs + chimneys + awnings)
    const capM = hm("bzStCape", { color: "#fbf0dc" }), chimM = hm("bzStChim", { color: "#b8684a" });
    const row = (list: House[], sd: number) => list.forEach((c, i) => {
      const w = c.z1 - c.z0, zc = (c.z0 + c.z1) / 2, fx = sd < 0 ? FRONT_L : FRONT_R, Dp = 7, key = (sd < 0 ? "L" : "R") + i;
      const q = T.rng(5200 + i * 17 + (sd < 0 ? 0 : 300));
      // world z of a texture u (u from the facade's left edge as seen from the street)
      const zOf = (u: number) => (sd < 0 ? c.z1 - u : c.z0 + u);
      const wins: T.Win[] = [], n = Math.max(1, Math.round(w / 2.3)), pitch = w / n, floors = c.h > 8.0 ? [3.6, 6.0] : c.h > 6.2 ? [3.5] : [2.9];
      const dk = !c.shop && c.door !== undefined ? Math.min(n - 1, Math.round(c.door * (n - 1))) : -1;
      for (let k = 0; k < n; k++) {
        const u = pitch * (k + 0.5);
        for (const y of floors) if (y + 1.4 < c.h - 0.5) wins.push({ x: u, y, w: 0.9, h: 1.35, lit: q() < 0.45 && !WM(fx, y + 0.6, zOf(u), 0.7) });
        if (!c.shop && k !== dk && c.h > 5.4) wins.push({ x: u, y: 0.95, w: 0.9, h: 1.25, lit: q() < 0.35 && !WM(fx, 1.5, zOf(u), 0.7) });
      }
      const door = dk >= 0 ? { x: pitch * (dk + 0.5), w: 1.0, h: 2.2, col: ["#c84a3a", "#3a6aa8", "#3f8a7a", "#e8a83a", "#5a3a8a"][i % 5] } : undefined;
      const def: T.FacDef = { wall: c.wall, brick: c.brick, trim: "#fff6e8", glass: "#4a5a98", wins, door, shop: c.shop, plinth: c.shop ? undefined : "rgba(90,70,70,0.32)", band: c.shop ? 3.15 : undefined, lintel: c.brick ? "#f0e0c8" : undefined };
      const px = c.px ?? (c.z1 > -40 ? 100 : 60);
      const tex = T.facadeTex(key, w, c.h, def, px), lit = T.litTex(key, w, c.h, def);
      const facM = hm("bzStFac" + key, { map: tex, emissive: "#ffffff", emissiveMap: lit, emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
      this.lit.push(facM);
      addM(new THREE.PlaneGeometry(w, c.h).translate(0, c.h / 2, 0).rotateY(sd < 0 ? Math.PI / 2 : -Math.PI / 2).translate(fx, 0, zc), facM);
      // the party walls (gables) + the back (closed for the sun's shadow map)
      const side = hm("bzStSide" + key, { color: c.brick ? "#b8684a" : c.wall, side: THREE.DoubleSide }), ry = c.h + 2.4, ox = sd < 0 ? -1 : 1;
      for (const z of [c.z0, c.z1]) {
        near.add(new THREE.PlaneGeometry(Dp, c.h).translate(0, c.h / 2, 0), side, TRS(fx + (ox * Dp) / 2, 0, z));
        const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute([fx, c.h, z, fx + (ox * Dp) / 2, ry, z, fx + ox * Dp, c.h, z], 3)); tg.computeVertexNormals();
        near.add(tg, side);
      }
      near.box(side, fx + ox * (Dp - 0.1), 0, c.z0, fx + ox * Dp, c.h, c.z1);
      // the eaves cornice (+ dentils) + the roof (ridge parallel to the street) + a chimney stack with pots
      near.box(capM, fx - ox * 0.2, c.h - 0.26, c.z0 - 0.05, fx, c.h, c.z1 + 0.05, "#fbf0dc");
      for (let z = c.z0 + 0.15; z < c.z1 - 0.1; z += 0.32) near.box(capM, fx - ox * 0.12, c.h - 0.38, z - 0.05, fx, c.h - 0.26, z + 0.05, "#f4e4cc");
      const roof = hm("bzStRoof" + key, { map: rep2(T.roofTile(c.roof), 0.5, 0.6), side: THREE.DoubleSide }), e = 0.35;
      for (const [xa, xb] of [[fx - ox * e, fx + (ox * Dp) / 2], [fx + ox * (Dp + e), fx + (ox * Dp) / 2]]) {
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([xa, c.h - 0.15, c.z1 + e, xa, c.h - 0.15, c.z0 - e, xb, ry, c.z0 - e, xb, ry, c.z1 + e], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, w + 2 * e, 0, w + 2 * e, 4.4, 0, 4.4], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
      }
      const chz = c.z0 + w * (0.3 + 0.4 * q()), chx = fx + ox * (Dp * 0.3);
      near.box(chimM, chx - 0.3, c.h, chz - 0.3, chx + 0.3, ry + 0.9, chz + 0.3, "#b8684a");
      near.box(capM, chx - 0.36, ry + 0.9, chz - 0.36, chx + 0.36, ry + 1.02, chz + 0.36, "#d8c8b0");
      for (const k of [-0.13, 0.13]) near.cyl(plain, 0.07, 0.08, 0.3, 10, TRS(chx + k, ry + 1.17, chz), "#c8603a");
      // window boxes on the first floor (3D blooms catch the low sun)
      for (const wn of wins) if (wn.y > 2.5 && wn.y < 4 && q() < 0.5) {
        const zz = zOf(wn.x), y = wn.y - 0.14;
        if (WM(fx, y, zz, 0.6)) continue;
        near.box(plain, fx, y - 0.18, zz - wn.w / 2 - 0.08, fx - ox * 0.22, y, zz + wn.w / 2 + 0.08, "#8a5a3a");
        for (let k = 0; k < 10; k++) {
          const a = (q() - 0.5) * (wn.w + 0.1), b = q() * 0.14;
          near.sph(plain, TRS(fx - ox * (0.05 + b), y + 0.04 + q() * 0.07, zz + a, 0, 0, 0, 0.065), 8, ["#4e9a38", "#5fa83e", "#3f8a34"][k % 3]);
          if (k % 2 === 0) near.sph(plain, TRS(fx - ox * (0.06 + b), y + 0.12 + q() * 0.08, zz + a, 0, 0, 0, 0.045), 8, ["#e8304a", "#ff6a9a", "#ffd23a", "#f8f0f8"][k % 4]);
        }
      }
      // the shop AWNING: striped canvas sloping out from the fascia + a scalloped valance + side cheeks + iron arms
      if (c.shop && c.awn) {
        const ua = c.shop.x0 + 0.1, ub = c.shop.x1 - 0.1, za = Math.min(zOf(ua), zOf(ub)), zb = Math.max(zOf(ua), zOf(ub)), L = zb - za;
        const xi = fx - ox * 0.03, xo = fx - ox * 1.05, y1 = 2.95, y0 = 2.42, sag = 0.05;
        const aM = hm("bzStAwnM" + c.awn[0], { map: T.awningTex(c.awn[0], c.awn[1]), side: THREE.DoubleSide }), vM = hm("bzStValM" + c.awn[0], { map: T.valTex(c.awn[0], c.awn[1]), side: THREE.DoubleSide, alphaTest: 0.5 });
        const pos: number[] = [], uv: number[] = [], idx: number[] = [], nz = 24, nx = 5, rep = 2.4;
        for (let j = 0; j <= nx; j++) for (let k = 0; k <= nz; k++) {
          const a = j / nx, z = za + (L * k) / nz, x = xi + (xo - xi) * a, y = y1 + (y0 - y1) * a - sag * Math.sin(Math.PI * a);
          pos.push(x, y, z); uv.push((z - za) / rep, 1 - a);
        }
        for (let j = 0; j < nx; j++) for (let k = 0; k < nz; k++) { const a = j * (nz + 1) + k, b = a + 1, cc = a + nz + 1, d = cc + 1; idx.push(a, cc, b, b, cc, d); }
        const ag = new THREE.BufferGeometry(); ag.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ag.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ag.setIndex(idx); ag.computeVertexNormals();
        addM(ag, aM);
        const vg = new THREE.PlaneGeometry(L, 0.3).rotateY(sd < 0 ? Math.PI / 2 : -Math.PI / 2).translate(xo - ox * 0.005, y0 - 0.14, (za + zb) / 2);
        const vu = vg.getAttribute("uv") as THREE.BufferAttribute; for (let k = 0; k < vu.count; k++) vu.setX(k, vu.getX(k) * (L / rep));
        addM(vg, vM);
        for (const z of [za, zb]) {
          const cg = new THREE.BufferGeometry();
          cg.setAttribute("position", new THREE.Float32BufferAttribute([xi, y1, z, xo, y0, z, xo, y0 - 0.28, z, xi, y1 - 0.5, z], 3));
          cg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 0.56, 0.4, 0.56, 0.2, 0, 0.6], 2)); cg.setIndex([0, 1, 2, 0, 2, 3]); cg.computeVertexNormals();
          addM(cg, aM);
        }
        for (const z of [za + 0.12, zb - 0.12]) nearNC.rod(plain, V3(xi, 2.2, z), V3(xo + ox * 0.04, y0 + 0.02, z), 0.014, 6, "#2a2a32");
      }
    });
    row(LEFT, -1); row(RIGHT, 1);
    // the cross-street corner: the right terrace's end gable is a full flank wall (painted plain), the park railings + hedge beyond
    {
      const parkG = hm("bzStGrass", { vertexColors: true });
      near.box(parkG, KERB_FAR + 2.6, RY, -90, 60, RY + 0.02, CROSS_Z0, "#6aa848");
      const iron = hm("bzStIron", { vertexColors: true });
      for (let z = CROSS_Z0 - 0.3; z > -88; z -= 0.22) near.box(iron, KERB_FAR + 2.5, 0, z - 0.015, KERB_FAR + 2.53, 0.95, z + 0.015, "#26323a");
      near.box(iron, KERB_FAR + 2.48, 0.9, -88, KERB_FAR + 2.56, 0.96, CROSS_Z0 - 0.3, "#26323a");
      for (let z = CROSS_Z0 - 2; z > -86; z -= 4.2) addVeg(veg, "hedge", KERB_FAR + 3.4, RY, z, 1.1, 7100 + z * 3, 1);
      // park trees, all well RIGHT of the sun's sight line (the disc stays in open sky)
      ([[19, -46, 7.5, "round"], [25, -58, 8, "fat"], [31, -70, 7, "round"], [44, -84, 6, "round"], [40, -60, 9, "tall"], [36, -48, 7.5, "round"]] as [number, number, number, "round" | "fat" | "tall"][])
        .forEach(([x, z, h, k], i) => addVeg(veg, k, x, RY, z, h, 7300 + i, 1));
      // the cross street's far side: a low brick wall + the side of a low corner cottage (short: under the sun line)
      near.box(hm("bzStCrossWall", { color: "#c87a5a" }), FRONT_R + 4, RY, CROSS_Z0 - 0.4, 60, 0.9, CROSS_Z0 - 0.1);
    }
    // ================================================== THE FAR END: a low cottage row across the street, a round tower (left), far trees
    {
      const cols = ["#e8c8a8", "#d8b8c8", "#f0d8a8", "#c8d0b8", "#e8b8a0", "#d0c0d8", "#f0c8a0", "#c8b8d8"];
      for (let i = 0; i < 12; i++) {
        const x0 = -30 + i * 5.6, h = 3.8 + ((i * 37) % 4) * 0.35;
        const def: T.FacDef = { wall: cols[i % cols.length], trim: "#fff6e8", glass: "#6a7ab0", wins: [{ x: 1.4, y: 1.0, w: 0.8, h: 1.1, lit: i % 3 === 0 }, { x: 4.2, y: 1.0, w: 0.8, h: 1.1, lit: i % 4 === 1 }], door: { x: 2.8, w: 0.9, h: 2.0, col: "#3a6aa8" }, plinth: "rgba(90,70,70,0.3)" };
        const m = hm("bzStFar" + i, { map: T.facadeTex("far" + i, 5.6, h, def, 40), emissive: "#ffffff", emissiveMap: T.litTex("far" + i, 5.6, h, def, 20), emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
        this.lit.push(m);
        addM(new THREE.PlaneGeometry(5.6, h).translate(x0 + 2.8, h / 2 + RY, FAR_Z), m);
        const roof = hm("bzStFarR" + i, { map: rep2(T.roofTile(["#c8604a", "#8a7a8a", "#d0704e"][i % 3]), 0.5, 0.6), side: THREE.DoubleSide });
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([x0 - 0.1, h + RY, FAR_Z + 0.3, x0 + 5.7, h + RY, FAR_Z + 0.3, x0 + 5.7, h + RY + 1.6, FAR_Z - 2.5, x0 - 0.1, h + RY + 1.6, FAR_Z - 2.5], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 5.8, 0, 5.8, 3, 0, 3], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
      }
      const tw = hm("bzStTower", { color: "#f0dcc0" }), tr = hm("bzStTowerR", { color: "#5a6ab8" });
      near.cyl(tw, 2.0, 2.3, 17, 24, TRS(-12, 8.5, -104));
      near.cyl(tw, 2.4, 2.4, 0.5, 24, TRS(-12, 17.2, -104));
      near.add(new THREE.ConeGeometry(2.7, 6, 24), tr, TRS(-12, 20.4, -104));
      near.sph(gloss, TRS(-12, 23.6, -104, 0, 0, 0, 0.32), 12, "#e8c050");
      for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; near.box(plain, -12 + Math.cos(a) * 2.05 - 0.28, 12.5, -104 + Math.sin(a) * 2.05 - 0.28, -12 + Math.cos(a) * 2.05 + 0.28, 14.2, -104 + Math.sin(a) * 2.05 + 0.28, "#5a6aa8"); }
      for (let i = 0; i < 9; i++) addVeg(veg, i % 2 ? "round" : "fat", -34 + i * 4.6, RY, -97 - (i % 3) * 2, 5.5 + (i % 3), 9100 + i, 2);
      // the left terrace's far gable closes onto the far row (no void)
      near.box(hm("bzStFarFill", { color: "#e0c0a0" }), -40, RY, -92.2, FRONT_L, 5.2, -88);
    }
    // ================================================== PLANE TREES along both kerbs (none near the sun's sight line, none in the corner)
    {
      const pits = hm("bzStPit", { vertexColors: true });
      const tree = (x: number, z: number, h: number, s: number) => {
        if (WM(x, h * 0.7, z, h * 0.35)) return;
        addVeg(veg, "round", x, 0, z, h, s, 0);
        near.box(pits, x - 0.45, 0.002, z - 0.45, x + 0.45, 0.008, z + 0.45, "#6a5a4a");
        nearNC.torus(pits, 0.42, 0.02, TRS(x, 0.02, z, 0, Math.PI / 2), "#26323a");
      };
      [-15.5, -24, -32.5, -41, -49.5, -58, -66.5].forEach((z, i) => tree(0.85, z, 6.2 + (i % 2) * 0.5, 8200 + i));
      [11, 2.5, -6.0, -14.5, -23.5].forEach((z, i) => tree(KERB_FAR + 1.1, z, 6.8 + (i % 2) * 0.6, 8300 + i));
    }
    // ================================================== THE SHELTER carcass (teal frame, pale glass, roof + fascia, bench, the ad panel frame)
    {
      const X0 = D.shelterX0, X1 = D.shelterX1, Z0 = D.shelterZ0, Z1 = D.shelterZ1, Hh = D.shelterH;
      const teal = hp("bzStTeal", { vertexColors: true, shininess: 50, specular: "#d8fff8" });
      const glass = hm("bzStGlass", { color: "#d8ecff", transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
      const post = (x: number, z: number) => near.box(teal, x - 0.04, 0, z - 0.04, x + 0.04, Hh, z + 0.04, "#2aa8a0");
      const nb = 3;
      for (let k = 0; k <= nb; k++) post(X0, Z0 + ((Z1 - Z0) * k) / nb);
      post(X1, Z0); post(X1, Z1);
      // the back glass (panes between the posts) + a frosted dot band; the far end glass
      for (let k = 0; k < nb; k++) {
        const za = Z0 + ((Z1 - Z0) * k) / nb + 0.04, zb = Z0 + ((Z1 - Z0) * (k + 1)) / nb - 0.04;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(zb - za, Hh - 0.35).rotateY(Math.PI / 2), glass); m.position.set(X0, 0.2 + (Hh - 0.35) / 2, (za + zb) / 2); m.renderOrder = 1; G.add(m);
        for (let z = za + 0.08; z < zb - 0.05; z += 0.16) nearNC.box(plain, X0 - 0.004, 1.42, z - 0.04, X0 + 0.004, 1.5, z + 0.04, "#f4faff");
        near.box(teal, X0 - 0.03, 0.15, za, X0 + 0.03, 0.2, zb, "#1a7a74");
      }
      { const m = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0 - 0.08, Hh - 0.35), glass); m.position.set((X0 + X1) / 2, 0.2 + (Hh - 0.35) / 2, Z0); m.renderOrder = 1; G.add(m); }
      // the roof: a thin slab tilted back + a deep teal fascia on the open front + a cream soffit
      near.box(teal, X0 - 0.12, Hh, Z0 - 0.12, X1 + 0.16, Hh + 0.06, Z1 + 0.12, "#2aa8a0");
      near.box(teal, X1 + 0.08, Hh - 0.14, Z0 - 0.12, X1 + 0.16, Hh + 0.08, Z1 + 0.12, "#1a8a84");
      near.box(plain, X0 - 0.1, Hh - 0.01, Z0 - 0.1, X1 + 0.08, Hh, Z1 + 0.1, "#e8f4f0");
      near.box(teal, X0 - 0.06, Hh - 0.08, Z0, X1 + 0.08, Hh, Z0 + 0.06, "#1a8a84"); near.box(teal, X0 - 0.06, Hh - 0.08, Z1 - 0.06, X1 + 0.08, Hh, Z1, "#1a8a84");
      // (cam pass) the bench is props_bzstop BENCH (the sets' placeholder bench dropped)
      // THE NEAR END: the ad panel's frame (body draws the face at AD_C: the frame bars stay OUTSIDE its rectangle) + a cream backing
      const [ax, ay] = D.ad, aw = D.adW / 2, ah = D.adH / 2, fz0 = Z1 - 0.05, fz1 = Z1 + 0.025;
      near.box(plain, X0 + 0.04, 0.2, Z1 - 0.06, X1 - 0.04, Hh - 0.02, Z1 - 0.03, "#f4ecd8");
      near.box(teal, ax - aw - 0.07, ay - ah - 0.07, fz0, ax - aw, ay + ah + 0.07, fz1, "#2aa8a0");
      near.box(teal, ax + aw, ay - ah - 0.07, fz0, ax + aw + 0.07, ay + ah + 0.07, fz1, "#2aa8a0");
      near.box(teal, ax - aw, ay + ah, fz0, ax + aw, ay + ah + 0.07, fz1, "#2aa8a0");
      near.box(teal, ax - aw, ay - ah - 0.07, fz0, ax + aw, ay - ah, fz1, "#2aa8a0");
    }
    // ================================================== THE BUS-STOP POLE + THE FLAG + the arrival-board HOUSING
    {
      const [px, , pz] = D.busPole, fy = D.busFlag[1], fr = D.busFlagR, steel = hp("bzStSteel", { vertexColors: true, shininess: 60 });
      near.cyl(steel, 0.035, 0.04, fy + fr + 0.04, 12, TRS(px, (fy + fr + 0.04) / 2, pz), "#8a94a8");
      near.cyl(steel, 0.06, 0.07, 0.08, 12, TRS(px, 0.04, pz), "#5a6478");
      near.sph(steel, TRS(px, fy + fr + 0.05, pz, 0, 0, 0, 0.04), 10, "#5a6478");
      const fm = hm("bzStFlagM", { map: T.flagTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
      for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(fr + 0.012, 48), fm); m.position.set(px, fy, pz + s * 0.045); if (s < 0) m.rotation.y = Math.PI; m.castShadow = true; m.receiveShadow = true; G.add(m); }
      near.cyl(plain, fr + 0.012, fr + 0.012, 0.08, 48, TRS(px, fy, pz, 0, Math.PI / 2), "#241726");
      // the board housing: a dark box BEHIND the face (body draws the face at BOARD9_C z + 0.01), a little hood on top, two clamps
      const [bx, by, bz] = D.board9, bw = D.boardW / 2 + 0.04, bh = D.boardH / 2 + 0.04;
      near.box(steel, bx - bw, by - bh, bz - 0.12, bx + bw, by + bh, bz - 0.015, "#2a2a3a");
      near.box(steel, bx - bw - 0.03, by + bh, bz - 0.14, bx + bw + 0.03, by + bh + 0.04, bz + 0.05, "#3a3a4e");
      for (const y of [by - 0.12, by + 0.12]) near.box(steel, px - 0.06, y - 0.025, pz - 0.06, px + 0.06, y + 0.025, bz - 0.11, "#5a6478");
    }
    // ================================================== THE STREETLAMP: post, collar, the curved arm, the hood over the bulb (body's)
    {
      const [lx, , lz] = D.lamp, [hx, hy] = D.lampHead, iron = hp("bzStLampIron", { vertexColors: true, shininess: 40 });
      near.cyl(iron, 0.11, 0.14, 0.5, 14, TRS(lx, 0.25, lz), "#22483c");
      near.cyl(iron, 0.06, 0.085, hy - 0.4, 12, TRS(lx, 0.5 + (hy - 0.4) / 2 - 0.25, lz), "#2a5a4a");
      for (const y of [0.55, 2.4]) near.torus(iron, 0.085, 0.022, TRS(lx, y, lz, 0, Math.PI / 2), "#22483c");
      const sd = Math.sign(hx - lx) || -1;   // (cam pass) the arm reaches toward the head on either side of the post
      const arm = [V3(lx, hy - 0.3, lz), V3(lx, hy + 0.05, lz), V3(lx + sd * 0.08, hy + 0.2, lz), V3(lx + sd * 0.28, hy + 0.26, lz), V3(hx - sd * 0.08, hy + 0.22, lz), V3(hx, hy + 0.14, lz)];
      near.tube(iron, arm, 0.035, 30, "#2a5a4a", 8);
      near.sph(iron, TRS(lx, hy + 0.06, lz, 0, 0, 0, 0.06), 10, "#22483c");
      // the hood (a shallow cone + a finial) right over LAMP_HEAD: the bulb hangs under it
      near.add(new THREE.ConeGeometry(0.24, 0.16, 20, 1, true), iron, TRS(hx, hy + 0.05, lz), "#2a5a4a");
      near.cyl(iron, 0.24, 0.24, 0.03, 20, TRS(hx, hy - 0.03, lz), "#22483c");
      near.sph(iron, TRS(hx, hy + 0.16, lz, 0, 0, 0, 0.035), 8, "#22483c");
    }
    // the near end (behind every camera): a cross row closing the street
    near.box(hm("bzStNearEnd", { color: "#e8c8a0" }), -14, RY, 19.6, 24, 9, 20.2);
    near.build(G, true); nearNC.build(G, false); veg.build(G, true);
    // ================================================== FAR SKY CLOUDS (painted billboards, NOINK): off C1hook's frame, off the corner, off the sun
    {
      const q = T.rng(4711);
      const list: [number, number, number][] = [[-42, 14, 300], [-26, 22, 260], [34, 12, 320], [48, 20, 280], [-58, 9, 340], [62, 15, 300]];
      list.forEach(([azd, eld, w], i) => {
        const az = THREE.MathUtils.degToRad(azd), el = THREE.MathUtils.degToRad(eld), d = 2300 + 400 * q();
        const p = new THREE.Vector3(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), -Math.cos(az) * d * Math.cos(el));
        if (WM(p.x, p.y, p.z, w * 0.55)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(80 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(p); m.rotation.y = -az; m.scale.set(i % 2 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; G.add(m); this.sky.push(m);
      });
    }
    // ================================================== THE CLOUD (+ its gold lining): placed per frame along the sun (cloudAt)
    this.cloudMat = new THREE.MeshBasicMaterial({ map: T.bigCloudTex(), transparent: true, depthWrite: false, fog: false });
    this.rimMat = new THREE.MeshBasicMaterial({ map: T.cloudRimTex(), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
    this.cloud = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), this.cloudMat); this.cloudRim = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), this.rimMat);
    for (const [m, o] of [[this.cloudRim, 2], [this.cloud, 3]] as [THREE.Mesh, number][]) { m.renderOrder = o; m.frustumCulled = false; m.layers.set(NOINK); R.add(m); }
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    // DUSK: the warm windows light up (fkAt lamp: golden 0 .. dusk 1, following the LOOK ramps exactly); the far clouds cool
    const K = fkAt(id, f), dusk = K.lamp;
    for (const m of this.lit) m.emissiveIntensity = 0.06 + 0.85 * dusk;
    const cc = new THREE.Color("#ffffff").lerp(new THREE.Color("#9a90c8"), dusk);
    for (const m of this.sky) (m.material as THREE.MeshBasicMaterial).color.copy(cc);
    // THE CLOUD: 800 m out along the frozen sun (in front of the 900 m disc), its centre `slide` disc diameters to the side, a touch above
    const C = cloudAt(id, t), s = worldSun(id), right = new THREE.Vector3(-s.z, 0, s.x).normalize(), Dd = 800, dd = 2 * Dd * Math.tan((2.8 * Math.PI) / 180);
    const on = C.slide > -2.9 && !!cam;
    this.cloud.visible = this.cloudRim.visible = on;
    if (!on || !cam) return;
    const up = new THREE.Vector3().crossVectors(right, s).normalize();
    for (const m of [this.cloud, this.cloudRim]) {
      m.position.copy(cam.position).addScaledVector(s, Dd).addScaledVector(right, C.slide * dd * 1.1).addScaledVector(up, dd * 0.12);
      m.scale.set(dd * 3.3, dd * 3.3, 1); m.quaternion.copy(cam.quaternion);
    }
    this.cloudRim.position.addScaledVector(s, 2);
    // backlit while it hides the sun: the body cools + darkens a little, the gold lining glows (by cover); lit warm-white before
    const cover = smooth(C.cover * 1.15);
    this.cloudMat.color.copy(new THREE.Color("#fff4ec").lerp(new THREE.Color("#b4a8d8"), 0.75 * cover));
    this.rimMat.color.setScalar(0.15 + 1.05 * cover);
  }
}
