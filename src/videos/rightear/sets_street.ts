// OWNER: agent a (sets). THE STREET outside the club (local to STREET; shots 1 + 4, look "golden" = THE LOOP). World-lit (bridge two-tone: the
// look's lit / shade colours + the world sun's shadow map), so cast, props and set agree.
//   THE CLUB FACADE (FACADE_Z, x FACADE_X0..FACADE_X1, FACADE_H): plum brick (reBrickTex) on a cream stone plinth, a cream string course + a
//     cornice, cream quoins at the corner, a big round-topped dark-glass DOOR at CLUB_DOOR (a soft violet glow inside), a little rounded
//     canopy over it, THE WORDLESS NEON MUSIC NOTE above it (CLUB_NEON: pink tubes, breathing on cyc; lightfx halos it), round warm windows
//     upstairs (kept ABOVE C1hook's frame), wordless gig posters right of the door. The facade faces AWAY from the sun = BLUE SHADE.
//   THE PAVEMENT (sandstone flags) + the kerb at KERB_Z + the road; at the CORNER (FACADE_X0, screen-left) an open SIDE AVENUE runs away
//     (-z): pavements + kerbs both sides, building rows (painted facades), round trees, lamp posts, string lights across it, a little plaza
//     with low trees, THE FAR SKYLINE (a hazy strip at 350 m, kept LOW). THE SUN LINE (bearing 240 / el 7 from the cameras) is kept OPEN:
//     every building / tree is clipped below it (sunClear), so THE SUN DISC + the long shadows across the pavement both read.
//   Two parked scooters (no brands) on the pavement right of the door (off the pair's frames).
//   Keep clear: BEAN + THE FRIEND, THE ARROW SIGN + its pole (body's), the hook band in C1hook (plain brick / the string course behind the
//     letters), the watermark corner (inWatermark: dressing there is dropped).
// THE LOOP: every idle is a pure function of cyc(f) (equal at 0 and 709).
import * as THREE from "three";
import { STREET, RE_PAL, cyc, cycSin, STREET_SUN_EL } from "./story";
import { STREETD, inWatermark } from "./sets_layout";
import { Bat, TRS, V3, rectPts, shapeWall } from "./sets_kit";
import { hm, hp, rimMat, rep2 } from "./sets_mat";
import { facadeHD, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_retex";

const H = STREETD;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(STREET[0] + x, STREET[1] + y, STREET[2] + z);
const FZ = H.facadeZ, FX0 = H.facadeX0, FX1 = H.facadeX1, FH = H.facadeH;
/** the side avenue: near-side pavement AV_P0..FX0, road AV_R0..AV_P0, far-side pavement AV_F..AV_R0, far-side building fronts at AV_F */
const AV_P0 = -4.0, AV_R0 = -11.0, AV_F = -14.0;
/** the street cameras' mean eye (the sun line starts here) */
const EYE = new THREE.Vector3(0, 1.42, 4.0);
const SB = (H.sunBearing * Math.PI) / 180, SUN_H = new THREE.Vector3(Math.cos(SB), 0, Math.sin(SB));
/** the max height a thing at (x, z) (half width w) may have so it never sits in front of the low sun from the street cameras */
export const sunClear = (x: number, z: number, w = 1) => {
  const dx = x - EYE.x, dz = z - EYE.z, d = Math.hypot(dx, dz);
  const along = dx * SUN_H.x + dz * SUN_H.z, side = Math.abs(dx * SUN_H.z - dz * SUN_H.x) - w;
  if (along <= 0) return 1e9;
  const ang = (Math.atan2(Math.max(0, side), along) * 180) / Math.PI;
  if (ang > 9) return 1e9;
  return EYE.y + d * Math.tan(((STREET_SUN_EL - 4.5) * Math.PI) / 180);
};

export class StreetShell {
  root = new THREE.Group();
  private neonM: THREE.MeshLambertMaterial;
  private bulbs: { m: THREE.Mesh; ph: number }[] = [];
  private bulbMs: THREE.MeshLambertMaterial[] = [];
  constructor() {
    const R = this.root, r = rng(2409);
    R.position.set(...STREET);
    const B = new Bat(), D = new Bat(), N = new Bat();
    const drop = (x: number, y: number, z: number, rad: number) => inWatermark(W(x, y, z), rad);
    const cream = hm("reCream", { color: C("#fff0dc") });
    const brass = hp("reBrass", { color: C("#e0b048"), shininess: 60 });
    // ================================================== THE GROUND: road everywhere, pavements, kerbs
    {
      const asph = hm("reAsphM", { map: rep2(T.reAsphaltTex(), 0.25, 0.25), color: C("#ffffff") });
      const g = new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2); g.translate(0, -0.12, -300);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      const m = new THREE.Mesh(g, asph); m.receiveShadow = true; R.add(m);
      const pave = hm("rePaveM", { map: rep2(T.rePavingTex(), 0.5, 0.5), color: C("#ffe8cc") });
      B.box(pave, AV_P0, -0.3, FZ - 0.2, 40, 0, H.kerbZ);                       // the club pavement (round the corner)
      B.box(pave, AV_P0, -0.3, -120, FX0 + 0.5, 0, FZ - 0.2);                   // the avenue's near-side pavement
      B.box(pave, AV_F - 30, -0.3, -24, AV_R0, 0, H.kerbZ);                     // the far-side pavement + the little plaza
      const kerbM = hm("reKerbM", { color: C(RE_PAL.kerb) });
      B.box(kerbM, AV_P0, -0.12, H.kerbZ, 40, 0.03, H.kerbZ + 0.22);
      B.box(kerbM, AV_P0 - 0.22, -0.12, -120, AV_P0, 0.03, H.kerbZ + 0.22);
      B.box(kerbM, AV_R0, -0.12, -24, AV_R0 + 0.22, 0.03, H.kerbZ + 0.22);
      B.box(kerbM, AV_F - 30, -0.12, H.kerbZ, AV_R0 + 0.22, 0.03, H.kerbZ + 0.22);
      // the plaza lawn (beyond the far-side row: low, so the sun stays open)
      B.box(hm("reLawn", { color: C("#8ac86a") }), AV_F - 30, 0, -70, AV_R0 - 0.6, 0.05, -25);
      // the road's painted cream lines (dashes down the avenue + a zebra at the corner)
      const lineM = hm("reLine", { color: C("#fff4dc") });
      for (let z = -4; z > -110; z -= 3.2) B.box(lineM, (AV_R0 + AV_P0) / 2 - 0.06, -0.12, z - 1.4, (AV_R0 + AV_P0) / 2 + 0.06, -0.11, z);
      for (let x = AV_R0 + 0.4; x < AV_P0 - 0.3; x += 0.9) B.box(lineM, x, -0.12, H.kerbZ + 0.6, x + 0.5, -0.11, H.kerbZ + 2.6);
    }
    // ================================================== THE CLUB FACADE
    {
      const brick = hm("reBrickM", { map: rep2(T.reBrickTex(), 0.5, 1), color: C("#ffffff") });
      const depth = 10;
      // the brick front with the door hole (shapeWall in (x, y))
      const dw = 1.1, dTop = 1.85, dR = dw / 2, dx = H.door[0];
      const doorPts: THREE.Vector2[] = [new THREE.Vector2(dx - dR, 0.45), new THREE.Vector2(dx + dR, 0.45), new THREE.Vector2(dx + dR, dTop)];
      for (let k = 1; k < 24; k++) { const a = (k / 24) * Math.PI; doorPts.push(new THREE.Vector2(dx + Math.cos(a) * dR, dTop + Math.sin(a) * dR)); }
      doorPts.push(new THREE.Vector2(dx - dR, dTop));
      B.add(shapeWall(rectPts(FX0, FX1, 0.45, FH), [doorPts], (u, v) => V3(u, v, FZ)), brick);
      B.box(brick, FX0, 0, FZ - depth, FX1, FH, FZ - 0.1);                   // the body (its side wall faces the avenue)
      B.box(brick, FX0, 0, FZ - 0.1, FX0 + 0.1, FH, FZ - 0.002);
      B.box(hm("reRoof", { color: C("#6a4a5a") }), FX0 - 0.05, FH, FZ - depth, FX1, FH + 0.05, FZ);
      // the cream stone plinth (with the door gap), the string course, the cornice, the corner quoins
      const plM = hm("rePlinth", { color: C("#f4dcc0") });
      B.box(plM, FX0 - 0.03, 0, FZ - 0.1, dx - dR - 0.1, 0.45, FZ + 0.06); B.box(plM, dx + dR + 0.1, 0, FZ - 0.1, FX1, 0.45, FZ + 0.06);
      B.box(cream, FX0 - 0.04, 3.05, FZ - 0.1, FX1, 3.2, FZ + 0.07);
      B.box(cream, FX0 - 0.08, FH - 0.28, FZ - 0.1, FX1, FH - 0.12, FZ + 0.14); B.box(cream, FX0 - 0.1, FH - 0.12, FZ - 0.1, FX1, FH + 0.04, FZ + 0.18);
      for (let y = 0.45, k = 0; y < FH - 0.3; y += 0.3, k++) {
        const w = k % 2 ? 0.22 : 0.34;
        if (drop(FX0 + 0.12, y + 0.15, FZ, 0.2)) continue;   // the watermark corner stays plain brick
        B.box(cream, FX0 - 0.03, y + 0.02, FZ - w, FX0 + 0.02, y + 0.28, FZ);
        B.box(cream, FX0 - 0.03, y + 0.02, FZ - 0.02, FX0 + w, y + 0.28, FZ + 0.03);
      }
      // THE DOOR: dark violet glass leaves (round-topped), a cream arch frame, two little round porthole lights
      const glassM = hp("reDoorGlass", { color: C(RE_PAL.door), emissive: C("#3a1a6a"), shininess: 80, specular: "#b8a0ff" });
      D.add(shapeWall(doorPts, [], (u, v) => V3(u, v, FZ - 0.08)), glassM);
      const revM = hm("reDoorRev", { color: C("#4a2a5a") });
      D.box(revM, dx - dR, 0.45, FZ - 0.09, dx - dR + 0.02, dTop, FZ - 0.01);
      D.box(revM, dx + dR - 0.02, 0.45, FZ - 0.09, dx + dR, dTop, FZ - 0.01);
      D.box(revM, dx - dR, 0.43, FZ - 0.09, dx + dR, 0.45, FZ + 0.0);
      D.torus(cream, dR + 0.05, 0.05, TRS(dx, dTop, FZ + 0.02), undefined, Math.PI, 8);
      for (const s of [-1, 1]) D.box(cream, dx + s * (dR + 0.05) - 0.05, 0.45, FZ - 0.02, dx + s * (dR + 0.05) + 0.05, dTop, FZ + 0.07);
      D.box(hm("reDoorSplit", { color: C("#1a1030") }), dx - 0.012, 0.45, FZ - 0.07, dx + 0.012, dTop + dR - 0.02, FZ - 0.05);
      const portM = hm("rePortGlow", { color: C("#d8b8ff"), emissive: C("#8a5ad8") });
      for (const s of [-1, 1]) { D.cyl(portM, 0.11, 0.11, 0.02, 20, TRS(dx + s * 0.27, 1.5, FZ - 0.06, 0, Math.PI / 2)); D.torus(brass, 0.12, 0.018, TRS(dx + s * 0.27, 1.5, FZ - 0.05)); }
      // the little rounded canopy over the door (coral, a scalloped cream edge): below the neon note
      D.rbox(hm("reCanopy", { color: C("#ff7a8a") }), 1.6, 0.08, 0.55, 0.035, TRS(dx, 2.47, FZ + 0.27));
      for (let k = 0; k < 9; k++) D.sph(cream, TRS(dx - 0.72 + k * 0.18, 2.42, FZ + 0.55, 0, 0, 0, [0.07, 0.05, 0.03]), 10);
      for (const s of [-1, 1]) D.rod(brass, V3(dx + s * 0.7, 2.75, FZ + 0.02), V3(dx + s * 0.7, 2.5, FZ + 0.48), 0.012, 6);
      // THE WORDLESS NEON MUSIC NOTE (a pair of beamed eighth notes; pink tubes: lightfx adds the halo)
      this.neonM = new THREE.MeshLambertMaterial({ color: C("#ffd0f0"), emissive: C(RE_PAL.clubNeon), emissiveIntensity: 1.4 });
      const [nx, ny, nz] = H.neon, tr = 0.022;
      const head = (cx: number, cy: number) => N.torus(this.neonM, 0.065, tr, TRS(cx, cy, nz, 0, 0, 0.45, [1.2, 0.85, 1]), undefined, Math.PI * 2, 8);
      head(nx - 0.13, ny - 0.17); head(nx + 0.13, ny - 0.12);
      N.rod(this.neonM, V3(nx - 0.055, ny - 0.15, nz), V3(nx - 0.055, ny + 0.17, nz), tr, 8);
      N.rod(this.neonM, V3(nx + 0.205, ny - 0.1, nz), V3(nx + 0.205, ny + 0.22, nz), tr, 8);
      N.rod(this.neonM, V3(nx - 0.055, ny + 0.17, nz), V3(nx + 0.205, ny + 0.22, nz), tr * 1.4, 8);
      N.rod(this.neonM, V3(nx - 0.055, ny + 0.09, nz), V3(nx + 0.205, ny + 0.14, nz), tr, 8);
      D.rbox(hm("reNeonBack", { color: C("#2a1a3a") }), 0.62, 0.62, 0.03, 0.08, TRS(nx, ny + 0.02, FZ + 0.02));
      // round warm windows upstairs (above C1hook's frame top)
      const winM = hm("reWinWarm", { color: C("#ffe0a8"), emissive: C("#a86a20") });
      for (const x of [-0.2, 1.7, 3.6, 5.5, 7.4]) {
        if (drop(x, 4.35, FZ, 0.5)) continue;
        D.cyl(winM, 0.3, 0.3, 0.02, 28, TRS(x, 4.35, FZ + 0.005, 0, Math.PI / 2));
        D.torus(cream, 0.33, 0.05, TRS(x, 4.35, FZ + 0.03), undefined, Math.PI * 2, 8);
        D.box(cream, x - 0.012, 4.05, FZ + 0.01, x + 0.012, 4.65, FZ + 0.03); D.box(cream, x - 0.3, 4.338, FZ + 0.01, x + 0.3, 4.362, FZ + 0.03);
      }
      // wordless gig posters right of the door
      [[3.1, 0], [3.75, 1], [4.4, 2]].forEach(([x, k]) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.78), hm("rePosterM" + k, { map: T.rePosterTex(k) }));
        m.position.set(x, 1.5, FZ + 0.012); m.rotation.z = (k - 1) * 0.03; m.receiveShadow = true; R.add(m);
      });
    }
    // ================================================== THE AVENUE BUILDINGS (painted facades; clipped below the sun line)
    {
      const pal = [["#f6c8a0", "#5aa8a0"], ["#f0a8a8", "#6a8ac8"], ["#ffe0a8", "#d86a5a"], ["#c8d8a8", "#a86a8a"], ["#f8d0d8", "#4a9ab8"], ["#e8c0e8", "#d8a03a"]];
      let k = 0;
      // near side (fronts face -x at x = FX0), behind the club
      for (let z = FZ - 10.4; z > -110; ) {
        const w = 6 + r() * 4, zc = z - w / 2, hh = Math.min(8 + r() * 6, sunClear(FX0 - 1, zc, w / 2));
        if (hh > 3) this.house(B, R, FX0, zc, w, hh, -1, pal[k % pal.length], k);
        k++; z -= w + 0.05;
      }
      // far side (fronts face +x at x = AV_F): only down to z -12 (the sun line passes beyond), then the plaza
      for (let z = H.kerbZ - 0.4; z > -12; ) {
        const w = 5 + r() * 2.5, zc = z - w / 2, hh = Math.min(8 + r() * 5, sunClear(AV_F, zc, w / 2));
        if (hh > 3) this.house(B, R, AV_F, zc, w, hh, 1, pal[k % pal.length], k);
        k++; z -= w + 0.05;
      }
      // far-off blocks at the avenue's end + across the plaza (low: under the sun line)
      for (const [x, z, w, d] of [[-7.5, -118, 9, 6], [-24, -80, 14, 6], [-40, -64, 10, 8], [-52, -100, 14, 8]] as [number, number, number, number][]) {
        const hh = Math.min(10, sunClear(x, z, w / 2));
        if (hh < 2.5) continue;
        B.box(hm("reFarBlock", { color: C("#e8b0b8") }), x - w / 2, 0, z - d / 2, x + w / 2, hh, z + d / 2);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), hm("reFarFac" + x, { map: facadeHD("reFar" + x, w, hh, { wall: "#e8b0b8", shutter: "#8a7ac8" }) }));
        m.position.set(x, hh / 2, z + d / 2 + 0.012); m.receiveShadow = true; R.add(m);
      }
    }
    // ================================================== TREES (round painted crowns, backlit rims) + LAMP POSTS + STRING LIGHTS
    {
      const trunkM = hm("reTrunk", { color: C("#8a5a3a") });
      const leafM = rimMat("reLeaf", { color: C("#6ac05a"), rim: 1.1, trans: 0.4, rimCol: "#ffd08a", transCol: "#d8ff70" });
      const tree = (x: number, z: number, s: number) => {
        const top = Math.min(4.2 * s, sunClear(x, z, 1.4 * s));
        if (top < 2.2 || drop(x, top - 1, z, 1.6 * s)) return;
        const k = top / (4.2 * s);
        B.cyl(trunkM, 0.08 * s, 0.12 * s, 2.0 * s * k, 8, TRS(x, s * k, z));
        for (const [ox, oy, oz, rr] of [[0, 2.9, 0, 1.0], [-0.55, 2.5, 0.2, 0.7], [0.5, 2.55, -0.15, 0.75], [0.1, 3.4, 0.1, 0.7]] as [number, number, number, number][])
          B.sph(leafM, TRS(x + ox * s, oy * s * k, z + oz * s, 0, 0, 0, rr * s * Math.min(1, k + 0.15)), 16);
      };
      for (const z of [-15, -22, -29, -36]) tree(AV_P0 + 0.9, z, 1);
      tree(AV_R0 - 0.9, -4.5, 1); tree(AV_R0 - 0.9, -10.5, 0.95);
      for (const [x, z, s] of [[-19, -30, 0.75], [-24, -40, 0.7], [-16, -46, 0.7], [-30, -52, 0.7]] as [number, number, number][]) tree(x, z, s);
      // lamp posts (mint iron, a round warm globe)
      const postM = rimMat("reLampM", { color: C("#3a8a7a"), rim: 1.0, trans: 0, rimCol: "#ffc890" });
      const globeM = hm("reGlobe", { color: C("#fff2c8"), emissive: C("#8a5a20") });
      for (const [x, z] of [[AV_P0 + 0.45, -8], [AV_P0 + 0.45, -26], [AV_R0 - 0.45, -6], [6.5, H.kerbZ - 0.35]] as [number, number][]) {
        if (drop(x, 3, z, 0.4)) continue;
        B.lathe(postM, [[0, 0], [0.11, 0], [0.11, 0.1], [0.07, 0.3], [0.05, 0.6], [0.04, 3.1], [0.06, 3.2], [0, 3.22]], TRS(x, 0, z), 14);
        D.sph(globeM, TRS(x, 3.42, z, 0, 0, 0, 0.2), 16);
        B.lathe(postM, [[0, 0.06], [0.16, 0], [0.13, -0.03], [0, -0.01]], TRS(x, 3.6, z), 14);
      }
      // STRING LIGHTS: a festoon of round bulbs along the club facade under the cornice, right of the door (off the hook band + the sun)
      const cordM = hm("reCord", { color: C("#3a2a3a") });
      const cols = ["#ffe08a", "#ff9ac8", "#8ae0ff", "#c8ff8a"];
      this.bulbMs = cols.map((c) => new THREE.MeshLambertMaterial({ color: C("#ffffff"), emissive: C(c), emissiveIntensity: 1 }));
      const bg = new THREE.SphereGeometry(0.07, 10, 8);
      let bi = 0;
      for (let xa = 2.7; xa < FX1 - 1.5; xa += 1.6) {
        const xb = xa + 1.6, y0 = 4.85, zc = FZ + 0.12;
        const at = (u: number) => V3(xa + (xb - xa) * u, y0 - 0.32 * 4 * u * (1 - u), zc);
        const pts: THREE.Vector3[] = []; for (let k = 0; k <= 12; k++) pts.push(at(k / 12));
        D.tube(cordM, pts, 0.008, 24, undefined, 5);
        for (let k = 1; k < 5; k++) {
          const p = at(k / 5);
          if (drop(p.x, p.y, p.z, 0.15)) continue;
          const m = new THREE.Mesh(bg, this.bulbMs[bi % 4]); m.position.set(p.x, p.y - 0.08, p.z); m.frustumCulled = false; R.add(m);
          this.bulbs.push({ m, ph: (bi * 0.37) % 1 }); bi++;
        }
      }
    }
    // ================================================== SCOOTERS (two, parked right of the door; rounded, no brands)
    {
      const tyre = hm("reTyre", { color: C("#2a2430") }), chrome = hp("reChrome", { color: C("#d8dce4"), shininess: 80 });
      const sc = (x: number, z: number, col: string) => {
        const body = hp("reScoot" + col, { color: C(col), shininess: 60 });
        for (const s of [-1, 1]) D.torus(tyre, 0.16, 0.06, TRS(x + s * 0.5, 0.22, z), undefined, Math.PI * 2, 8);
        D.rbox(body, 0.7, 0.22, 0.32, 0.1, TRS(x - 0.12, 0.42, z));
        D.rbox(body, 0.18, 0.7, 0.3, 0.08, TRS(x + 0.42, 0.62, z, 0, 0, -0.25));
        D.rbox(hm("reSeat", { color: C("#4a2a3a") }), 0.45, 0.08, 0.26, 0.04, TRS(x - 0.15, 0.58, z));
        D.rod(chrome, V3(x + 0.5, 0.95, z - 0.25), V3(x + 0.5, 0.95, z + 0.25), 0.02, 6);
        D.sph(hm("reLamp2", { color: C("#fff4c8"), emissive: C("#5a4a20") }), TRS(x + 0.56, 0.9, z, 0, 0, 0, 0.06), 10);
      };
      sc(3.2, H.kerbZ - 0.55, "#7ad8c0"); sc(4.6, H.kerbZ - 0.55, "#ffd86a");
    }
    // ================================================== THE FAR SKYLINE (a hazy strip at 350 m, bearings 190..300, kept low under the sun)
    {
      const tex = T.reSkylineTex().clone(); tex.wrapS = THREE.RepeatWrapping; tex.needsUpdate = true;
      const Rr = 350, b0 = (190 * Math.PI) / 180, b1 = (300 * Math.PI) / 180, n = 64, pos: number[] = [], uv: number[] = [], idx: number[] = [];
      for (let i = 0; i <= n; i++) {
        const b = b0 + ((b1 - b0) * i) / n, x = EYE.x + Math.cos(b) * Rr, z = EYE.z + Math.sin(b) * Rr;
        pos.push(x, -2, z, x, 28, z); uv.push((i / n) * 2, 0, (i / n) * 2, 1);
      }
      for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.5; R.add(m);
    }
    B.build(R, true); D.build(R, true); N.build(R, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** a painted house on the avenue: a box body + its facade texture on the avenue face (dir -1: faces -x; +1: faces +x) */
  private house(B: Bat, R: THREE.Group, x: number, zc: number, w: number, hh: number, dir: number, pal: string[], k: number) {
    const depth = 8, xa = dir < 0 ? x : x - depth, xb = dir < 0 ? x + depth : x;
    B.box(hm("reHouse" + pal[0], { color: C(pal[0]) }), xa, 0, zc - w / 2, xb, hh, zc + w / 2);
    B.box(hm("reHouseCap" + pal[1], { color: C(pal[1]) }), xa - 0.1, hh, zc - w / 2 - 0.1, xb + 0.1, hh + 0.25, zc + w / 2 + 0.1);
    const tex = facadeHD("re" + k + pal[0], w, hh, { wall: pal[0], shutter: pal[1], door: true, brick: k % 3 === 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), hm("reFac" + k, { map: tex }));
    m.position.set(x + dir * 0.012, hh / 2, zc); m.rotation.y = (dir * Math.PI) / 2; m.receiveShadow = true; m.castShadow = false; R.add(m);
  }
  update(_id: number, _t: number, f: number, _cam?: THREE.Camera) {
    // the neon note breathes softly (loop-safe)
    this.neonM.emissiveIntensity = 1.35 + 0.15 * cycSin(f, 2);
    // the string-light bulbs twinkle gently (loop-safe: whole cycles per loop)
    for (const b of this.bulbs) { const s = 0.5 + 0.5 * Math.sin(2 * Math.PI * (cyc(f, 1) + b.ph * 3)); b.m.scale.setScalar(0.9 + 0.2 * s); }
    for (let i = 0; i < this.bulbMs.length; i++) this.bulbMs[i].emissiveIntensity = 1.0 + 0.25 * cycSin(f, 2, i * 0.25);
  }
}
