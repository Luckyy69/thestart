// OWNER: agent a (sets). THE SPARE-PARTS GARAGE (local to GARAGE; shot 4: looks "garage" -> "shop" 586-606). A CLOSED, cosy cartoon
// pit-stop workshop (no medical gear, nothing anatomical): lit by the WORLD rig (two-tone + the sun's shadow map: the walls + the closed
// roller door keep the low sun OUT until THE TURN; then it pours through the opening onto the floor toward the lens).
//   SHELL: painted concrete floor (2 m slabs, a yellow bay line pair, a hazard-striped door threshold, an oil stain), cream block walls over a
//     BLUE DADO with a black / white pit-crew CHEQUER band, a cream board ceiling (lit, no dark bands) with two pale beams near the FRONT
//     only (out of C4door), a front wall behind every camera.
//   THE DOOR OPENING (doorX, doorW x doorH) cut in the back wall with a steel frame + hazard-striped jamb edges; body's roller door fills it
//     and rolls up into its drum above it. THE OUTSIDE beyond: a sunny forecourt, two yellow bollards, a low brick wall, a lawn, round trees
//     OFF the sun line, far hills, gold clouds; the LOW SUN (looks SUN_BEARING.garage / SUN_EL.garage) sits inside the opening from C4door.
//   THE BUTTON MOUNT: a steel back plate under body's button + a conduit running up the wall to a junction box beside the door drum.
//   DRESSING: the HANGING BULB (enamel shade, a warm lit bulb = the visible source in the dark; its halo + floor pool are lightfx's), a
//     pegboard tool wall (left wall), wordless posters, unlit strip-lamp housings (front), a PVC STRIP CURTAIN doorway in the right wall (the
//     nurse's zip-in side, story NURSE_PATH starts outside it: the strips flap as she bursts through 688-700).
// Keep clear: the button, the shelf + sign + hammock (body's), the stool + tyre stack (props'), the crew paths. Nothing busy in the
// watermark corner of C4door / C4hammock / C4fix (inWatermarkOf([4])).
import * as THREE from "three";
import { GARAGE, SP_PAL, clamp01 } from "./story";
import { GARAGED, inWatermarkOf } from "./sets_layout";
import { SUN_BEARING, SUN_EL } from "./looks";
import { Bat, TRS, V3 } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { rng, grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_sptex";

const H = GARAGED;
const MC = new Map<string, THREE.Material>();
const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
const C = (h: string) => new THREE.Color(h);
const WG = (x: number, y: number, z: number) => new THREE.Vector3(GARAGE[0] + x, GARAGE[1] + y, GARAGE[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([4], WG(x, y, z), rad, true);
/** the hanging bulb (local) + the strip-curtain doorway (right wall) */
export const BULB_L = new THREE.Vector3(0.95, 2.58, -1.05);
export const SIDE_DOOR = { z0: -2.35, z1: -0.95, h: 2.15 };
const SB = THREE.MathUtils.degToRad(SUN_BEARING.garage), SE = THREE.MathUtils.degToRad(SUN_EL.garage);
const SUN_V = new THREE.Vector3(Math.cos(SB) * Math.cos(SE), Math.sin(SE), Math.sin(SB) * Math.cos(SE));
const CAM4 = new THREE.Vector3(0.2, 1.55, 2.9);
const onSunLine = (c: THREE.Vector3, rad: number) => { const d = c.clone().sub(CAM4), L = d.length(); return d.angleTo(SUN_V) < Math.atan(rad / L) + THREE.MathUtils.degToRad(4); };

export class GarageShell {
  root = new THREE.Group();
  private strips: THREE.Mesh[] = [];
  constructor() {
    const R = this.root, r = rng(777);
    R.position.set(...GARAGE);
    const B = new Bat(), N = new Bat();
    const xc = (H.x0 + H.x1) / 2, zc = (H.backZ + H.frontZ) / 2, Wd = H.x1 - H.x0, Ld = H.frontZ - H.backZ;
    const d0 = H.doorX - H.doorW / 2, d1 = H.doorX + H.doorW / 2, bz = H.backZ, t = H.wallT;
    // ================================================== FLOOR (concrete slabs) + painted lines + the oil stain
    {
      const fm = hm("sgFloor", { map: rep2(T.concreteTex(), 1, 1), vertexColors: true });
      const g = new THREE.PlaneGeometry(Wd, Ld, 1, 1); g.rotateX(-Math.PI / 2); g.translate(xc, 0, zc);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2, -p.getZ(i) / 2);
      B.add(g, fm, undefined, "#c8d0e0");
      const lineM = hm("sgLine", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      for (const x of [-2.35, 0.95]) B.add(new THREE.PlaneGeometry(0.09, 6.6).rotateX(-Math.PI / 2), lineM, TRS(x, 0.004, zc + 0.25), "#ffcc1e");
      // the threshold: yellow / black hazard chevrons inside the door opening
      for (let i = 0; i < 12; i++) {
        const x = d0 + 0.1 + i * 0.2; if (x > d1 - 0.1) break;
        B.add(new THREE.PlaneGeometry(0.1, 0.32).rotateX(-Math.PI / 2), lineM, TRS(x, 0.005, bz + 0.22, 0, 0, 0), i % 2 ? "#2a2232" : "#ffcc1e");
      }
      for (const [x, z, s] of [[0.15, 0.2, 1.3], [-2.2, 2.6, 0.8]]) {
        const om = hm("sgOil", { map: T.oilTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2), om); m.position.set(x, 0.006, z); m.receiveShadow = true; R.add(m);
      }
    }
    // ================================================== WALLS: cream blocks over a BLUE DADO + the CHEQUER band; the door opening; strip doorway
    const blockM = hm("sgBlock", { map: rep2(T.blockTex()), vertexColors: true });
    const DADO = 1.0, BAND = 0.16;
    /** a wall face as boxes (world metres in UV so the blocks tile 2 m) */
    const wall = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
      if (y0 < DADO) B.box(blockM, x0, y0, z0, x1, Math.min(DADO, y1), z1, "#7c9ae8");
      if (y1 > DADO + BAND) B.box(blockM, x0, Math.max(y0, DADO + BAND), z0, x1, y1, z1, SP_PAL.garageWall);
      if (y0 < DADO + BAND && y1 > DADO) B.box(blockM, x0, Math.max(y0, DADO), z0, x1, Math.min(y1, DADO + BAND), z1, "#fbf6ec");
    };
    // back wall: left of the door, right of the door, the lintel
    wall(H.x0, 0, bz - t, d0, H.ceil, bz); wall(d1, 0, bz - t, H.x1, H.ceil, bz); wall(d0, H.doorH, bz - t, d1, H.ceil, bz);
    // side walls (the right one with the strip-curtain doorway), the front wall
    wall(H.x0 - t, 0, bz - t, H.x0, H.ceil, H.frontZ + t);
    wall(H.x1, 0, bz - t, H.x1 + t, H.ceil, SIDE_DOOR.z0); wall(H.x1, 0, SIDE_DOOR.z1, H.x1 + t, H.ceil, H.frontZ + t); wall(H.x1, SIDE_DOOR.h, SIDE_DOOR.z0, H.x1 + t, H.ceil, SIDE_DOOR.z1);
    wall(H.x0 - t, 0, H.frontZ, H.x1 + t, H.ceil, H.frontZ + t);
    // the chequer band: a printed strip on the inner faces (thin, polygon-offset)
    {
      const cm = hm("sgCheck", { map: rep2(T.checkTex(), 1, 1), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const strip = (len: number, M0: THREE.Matrix4) => { const g = new THREE.PlaneGeometry(len, BAND); const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 2); B.add(g, cm, M0, "#ffffff"); };
      strip(d0 - H.x0, TRS((H.x0 + d0) / 2, DADO + BAND / 2, bz + 0.002, 0));
      strip(H.x1 - d1, TRS((H.x1 + d1) / 2, DADO + BAND / 2, bz + 0.002, 0));
      strip(H.frontZ - bz, TRS(H.x0 + 0.002, DADO + BAND / 2, zc, Math.PI / 2));
      strip(SIDE_DOOR.z0 - bz, TRS(H.x1 - 0.002, DADO + BAND / 2, (bz + SIDE_DOOR.z0) / 2, -Math.PI / 2));
      strip(H.frontZ - SIDE_DOOR.z1, TRS(H.x1 - 0.002, DADO + BAND / 2, (H.frontZ + SIDE_DOOR.z1) / 2, -Math.PI / 2));
    }
    // a skirting kerb (dark blue) along the walls' foot
    const kerbM = hm("sgKerb", { color: C("#3a4a8a") });
    B.box(kerbM, H.x0, 0, bz, d0, 0.08, bz + 0.03); B.box(kerbM, d1, 0, bz, H.x1, 0.08, bz + 0.03);
    B.box(kerbM, H.x0, 0, bz, H.x0 + 0.03, 0.08, H.frontZ); B.box(kerbM, H.x1 - 0.03, 0, bz, H.x1, 0.08, SIDE_DOOR.z0); B.box(kerbM, H.x1 - 0.03, 0, SIDE_DOOR.z1, H.x1, 0.08, H.frontZ);
    // ================================================== THE DOOR OPENING's steel frame (+ hazard-striped jamb edges)
    {
      const steel = hm("sgSteel", { color: C("#8a94a8") }), hz = hm("sgHaz", { vertexColors: true });
      B.box(steel, d0 - 0.1, 0, bz, d0, H.doorH + 0.1, bz + 0.06); B.box(steel, d1, 0, bz, d1 + 0.1, H.doorH + 0.1, bz + 0.06);
      B.box(steel, d0 - 0.1, H.doorH, bz, d1 + 0.1, H.doorH + 0.1, bz + 0.06);
      for (const x of [d0 - 0.1, d1 + 0.04]) for (let i = 0; i < 6; i++) B.box(hz, x, 0.02 + i * 0.16, bz + 0.06, x + 0.06, 0.1 + i * 0.16, bz + 0.068, i % 2 ? "#2a2232" : "#ffcc1e");
      // the jamb return faces (the wall's thickness inside the opening)
      B.box(steel, d0, 0, bz - t, d0 + 0.02, H.doorH, bz); B.box(steel, d1 - 0.02, 0, bz - t, d1, H.doorH, bz);
    }
    // ================================================== THE BUTTON MOUNT: a back plate under body's button + a conduit to a junction box
    {
      const [bx, by] = [H.button[0], H.button[1]], steel = hm("sgPlate", { color: C("#b8c0d0") }), pipe = hm("sgPipe", { color: C("#9aa4b8") });
      B.box(steel, bx - 0.17, by - 0.2, bz, bx + 0.17, by + 0.2, bz + 0.012);
      for (const [px, py] of [[-0.13, -0.16], [0.13, -0.16], [-0.13, 0.16], [0.13, 0.16]]) B.cyl(pipe, 0.012, 0.012, 0.01, 8, TRS(bx + px, by + py, bz + 0.016, 0, Math.PI / 2));
      B.rod(pipe, V3(bx, by + 0.2, bz + 0.03), V3(bx, H.doorH + 0.32, bz + 0.03), 0.018, 8);
      B.rod(pipe, V3(bx, H.doorH + 0.32, bz + 0.03), V3(d1 + 0.14, H.doorH + 0.32, bz + 0.03), 0.018, 8);
      B.box(steel, d1 + 0.04, H.doorH + 0.22, bz, d1 + 0.24, H.doorH + 0.42, bz + 0.07);
      B.cyl(hm("sgLampG", { color: C("#4ad86a"), emissive: C("#1a6a2a") }), 0.022, 0.022, 0.02, 12, TRS(d1 + 0.14, H.doorH + 0.32, bz + 0.08, 0, Math.PI / 2));
    }
    // ================================================== CEILING (cream boards, lit) + two pale beams + unlit strip lamps (FRONT half only)
    {
      const cm = hm("sgCeil", { map: rep2(T.ceilTex()), vertexColors: true });
      const g = new THREE.PlaneGeometry(Wd + 2 * t, Ld + 2 * t); g.rotateX(Math.PI / 2); g.translate(xc, H.ceil, zc);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2, p.getZ(i) / 2);
      B.add(g, cm, undefined, "#fff8ec");
      B.box(cm, H.x0 - t, H.ceil, bz - t, H.x1 + t, H.ceil + 0.1, H.frontZ + t, "#fff8ec");
      const beam = hm("sgBeam", { color: C("#e8dccc") });
      for (const z of [0.9, 2.9]) B.box(beam, H.x0, H.ceil - 0.18, z - 0.09, H.x1, H.ceil, z + 0.09);
      const hous = hm("sgStrip", { color: C("#dfe4ee") }), diff = hm("sgDiff", { color: C("#f4f6fa"), emissive: C("#3a3e48") });
      for (const x of [-1.6, 1.4]) { B.box(hous, x - 0.09, H.ceil - 0.1, 1.4, x + 0.09, H.ceil - 0.02, 2.6); B.box(diff, x - 0.07, H.ceil - 0.105, 1.45, x + 0.07, H.ceil - 0.1, 2.55); }
    }
    // ================================================== THE HANGING BULB (enamel shade + a warm lit bulb on a cord)
    {
      const shade = hm("sgShade", { color: C("#2e8a6a"), side: THREE.DoubleSide }), inner = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.35, 0.9), side: THREE.BackSide });
      const { x, y, z } = BULB_L;
      B.rod(hm("sgCord", { color: C("#2a2232") }), V3(x, H.ceil, z), V3(x, y + 0.2, z), 0.008, 6);
      B.cyl(hm("sgRose", { color: C("#e8e0d0") }), 0.05, 0.05, 0.03, 12, TRS(x, H.ceil - 0.015, z));
      B.lathe(shade, [[0.03, 0.2], [0.05, 0.16], [0.12, 0.08], [0.2, 0.0], [0.205, -0.01]], TRS(x, y, z), 24);
      const lin = new THREE.Mesh(new THREE.LatheGeometry([[0.03, 0.2], [0.05, 0.16], [0.12, 0.08], [0.195, 0.0]].map(([a, b]) => new THREE.Vector2(a, b)), 24), inner);
      lin.position.set(x, y - 0.005, z); lin.layers.set(NOINK); R.add(lin);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.8, 1.1), fog: false }));
      bulb.position.set(x, y + 0.04, z); bulb.layers.set(NOINK); R.add(bulb);
    }
    // ================================================== LEFT WALL: the PEGBOARD tool wall + posters; BACK-LEFT: a poster
    {
      const pz0 = -2.55, pz1 = -0.55, py0 = 0.98, py1 = 2.0, pm = hm("sgPeg", { map: rep2(T.pegTex(), 2, 1), vertexColors: true });
      if (!corner(H.x0 + 0.03, (py0 + py1) / 2, (pz0 + pz1) / 2, 0.6)) {
        const g = new THREE.BoxGeometry(0.02, py1 - py0, pz1 - pz0); const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i));
        B.add(g, pm, TRS(H.x0 + 0.012, (py0 + py1) / 2, (pz0 + pz1) / 2), "#ffffff");
        B.box(hm("sgPegFrame", { color: C("#8a5a3a") }), H.x0, py0 - 0.03, pz0 - 0.03, H.x0 + 0.03, py1 + 0.03, pz1 + 0.03);
        const tm = hm("sgTools", { map: T.toolsTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
        B.add(new THREE.PlaneGeometry(1.9, 0.95), tm, TRS(H.x0 + 0.03, (py0 + py1) / 2, (pz0 + pz1) / 2, Math.PI / 2), "#ffffff");
      }
      const post = (k: 0 | 1 | 2, x: number, y: number, z: number, yaw: number, w = 0.5) => {
        if (corner(x, y, z, w * 0.8)) return;
        B.add(new THREE.PlaneGeometry(w, w * 1.375), hm("sgPoster" + k, { map: T.posterTex(k) }), TRS(x, y, z, yaw), "#ffffff");
      };
      post(1, H.x0 + 0.01, 1.62, 0.55, Math.PI / 2, 0.5); post(0, (H.x0 + d0) / 2, 1.75, bz + 0.005, 0, 0.55); post(2, H.x0 + 0.01, 1.62, 1.6, Math.PI / 2, 0.48);
    }
    // ================================================== RIGHT WALL: THE STRIP-CURTAIN DOORWAY (+ the dim store-room behind it)
    {
      const steel = hm("sgSteel", { color: C("#8a94a8") }), { z0, z1, h } = SIDE_DOOR;
      B.box(steel, H.x1 - 0.02, 0, z0 - 0.08, H.x1 + t + 0.02, h + 0.08, z0); B.box(steel, H.x1 - 0.02, 0, z1, H.x1 + t + 0.02, h + 0.08, z1 + 0.08);
      B.box(steel, H.x1 - 0.02, h, z0, H.x1 + t + 0.02, h + 0.08, z1);
      // the store room: a small closed box (dim, cool) so nothing ever shows a void through the strips
      const sr = hm("sgStore", { color: C("#9aa4c8") });
      B.box(sr, H.x1 + t, -0.01, z0 - 0.6, H.x1 + t + 1.6, 0, z1 + 0.6); B.box(sr, H.x1 + t + 1.6, 0, z0 - 0.6, H.x1 + t + 1.7, h + 0.4, z1 + 0.6);
      B.box(sr, H.x1 + t, h + 0.4, z0 - 0.6, H.x1 + t + 1.7, h + 0.5, z1 + 0.6); B.box(sr, H.x1 + t, 0, z0 - 0.7, H.x1 + t + 1.7, h + 0.4, z0 - 0.6); B.box(sr, H.x1 + t, 0, z1 + 0.6, H.x1 + t + 1.7, h + 0.4, z1 + 0.7);
      const sm = new THREE.MeshLambertMaterial({ color: C("#b8d8e8"), transparent: true, opacity: 0.82, side: THREE.DoubleSide });
      const n = 7, sw = (z1 - z0) / n;
      for (let i = 0; i < n; i++) {
        const g = new THREE.PlaneGeometry(sw * 1.08, h - 0.02); g.translate(0, -(h - 0.02) / 2, 0);
        const m = new THREE.Mesh(g, sm); m.position.set(H.x1 + 0.03, h, z0 + sw * (i + 0.5)); m.rotation.order = "YXZ"; m.rotation.y = Math.PI / 2; m.layers.set(NOINK); R.add(m); this.strips.push(m);
      }
    }
    // ================================================== THE OUTSIDE: forecourt, bollards, low brick wall, lawn, trees off the sun line, hills, clouds
    {
      const fc = hm("sgFore", { map: rep2(T.forecourtTex()), vertexColors: true });
      const g = new THREE.PlaneGeometry(60, 60); g.rotateX(-Math.PI / 2); g.translate(H.doorX, -0.01, bz - t - 30);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      N.add(g, fc, undefined, "#ffffff");
      const lawn = hm("sgLawn", { map: rep2(grassHD(), 1, 1), vertexColors: true });
      const lg = new THREE.PlaneGeometry(900, 900, 1, 1); lg.rotateX(-Math.PI / 2); lg.translate(0, -0.03, -460);
      const lu = lg.getAttribute("uv") as THREE.BufferAttribute, lp = lg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < lp.count; i++) lu.setXY(i, lp.getX(i) / 4, -lp.getZ(i) / 4);
      N.add(lg, lawn, undefined, "#c8e8a0");
      const bm = hm("sgBrick", { map: rep2(T.brickTex()), vertexColors: true }), cap = hm("sgCap", { color: C("#e8dcc8") });
      const wz = bz - 7.5;
      N.box(bm, -14, 0, wz - 0.2, 14, 0.75, wz + 0.2, "#ffffff"); N.box(cap, -14.05, 0.75, wz - 0.25, 14.05, 0.82, wz + 0.25);
      const yel = hm("sgBollard", { color: C("#ffcc1e") });
      for (const x of [d0 - 0.5, d1 + 0.5]) { N.cyl(yel, 0.1, 0.11, 0.85, 16, TRS(x, 0.425, bz - t - 0.6)); N.sph(yel, TRS(x, 0.85, bz - t - 0.6, 0, 0, 0, 0.1), 12); for (const yy of [0.45, 0.62]) N.cyl(hm("sgBollK", { color: C("#2a2232") }), 0.112, 0.112, 0.06, 16, TRS(x, yy, bz - t - 0.6)); }
      // a potted shrub by the wall + a spare tyre leaning outside (sunlit dressing seen through the opening)
      N.cyl(hm("sgPot", { color: C("#d0703a") }), 0.26, 0.2, 0.42, 16, TRS(d1 + 1.4, 0.21, bz - t - 1.2));
      N.sph(hm("sgShrub", { color: C("#4e9a3a") }), TRS(d1 + 1.4, 0.68, bz - t - 1.2, 0, 0, 0, [0.36, 0.32, 0.36]), 16);
      N.torus(hm("sgTyreO", { color: C(SP_PAL.tyre) }), 0.3, 0.11, TRS(d0 - 1.1, 0.4, bz - t - 0.35, 0.2, 0, 0.25), undefined, Math.PI * 2, 12);
      const veg = new Batch();
      const tree = (x: number, z: number, h: number, seed: number, kind: "round" | "fat" | "tall" = "round") => {
        const c = new THREE.Vector3(x, h * 0.62, z); if (onSunLine(c, h * 0.45)) return;
        addVeg(veg, kind, x, 0, z, h, seed, 1);
      };
      tree(-6.5, bz - 11, 6.5, 41); tree(-3.2, bz - 14, 7.5, 42, "fat"); tree(4.0, bz - 12, 6.8, 43); tree(8.5, bz - 10, 6.0, 44, "tall"); tree(-10, bz - 16, 7.0, 45);
      tree(1.6, bz - 22, 7.5, 46, "fat"); tree(-1.0, bz - 30, 8, 47); tree(12, bz - 20, 7, 48); tree(-14, bz - 24, 8, 49, "tall");
      for (let i = 0; i < 30; i++) { const x = -60 + 120 * (i / 29) + (r() - 0.5) * 3, z = bz - 45 - 15 * r(); tree(x, z, 6 + 4 * r(), 60 + i, r() < 0.3 ? "tall" : "round"); }
      veg.build(R, true);
      // far hills (off the sun line) + gold clouds
      const hill = hm("sgHill", { color: C("#a8c890") });
      for (const [x, z, s, h] of [[-90, -260, 120, 26], [120, -300, 140, 30], [-260, -380, 160, 34]]) {
        const sg = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2); sg.scale(s, h, s * 0.6); sg.translate(x, -2, z);
        const c = new THREE.Vector3(x, h * 0.5, z); if (onSunLine(c, s * 0.5)) continue;
        N.add(sg, hill, undefined, "#ffffff");
      }
      [[250, 4, 420], [276, 6, 380], [242, 9, 360], [290, 10, 420], [258, 14, 300]].forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2000;
        if (Math.abs(bd - SUN_BEARING.garage) < 7 && Math.abs(el - SUN_EL.garage) < 6) return;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([4], WG(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(271 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.set(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d); m.lookAt(0, m.position.y, 0); m.scale.set(w, w, 1);
        m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    B.build(R, true); N.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // the strip curtain: still, then THE NURSE bursts through (688-700): the strips swing out + settle (damped)
    const u = f - 690, k = u < 0 ? 0 : Math.exp(-u / 14) * Math.sin(u * 0.55) * clamp01(u / 2);
    this.strips.forEach((m, i) => m.rotation.set(-0.6 * k * (0.7 + 0.3 * Math.sin(i * 1.7)), Math.PI / 2, 0));
  }
}
