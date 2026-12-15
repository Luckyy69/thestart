// OWNER: agent a (sets). THE EYE CINEMA (local to EYE; shot 2, look "cinema"). World-lit (bridge two-tone: the look's lit / shade colours
// + the world "sun" = the warm key through THE LENS WINDOW, EYE_KEY 90 / 18), with a gentle emissive lift on the velvet so the plum shade
// never goes murky. A COSY CARTOON CAMERA-OBSCURA CINEMA (a CLOSED room; never an eyeball: no veins, no retina, no anatomy):
//   - plum-red QUILTED VELVET walls (quiltTex: tufted diamonds + brass buttons) over a dark-wood WAINSCOT with a gold dado rail, a gold
//     picture rail, a chunky gold-and-cream CORNICE, a soft rose ceiling with a big gold ROSETTE + two gold ceiling bands;
//   - a warm honey plank floor with a red RUNNER (gold edges) down the middle aisle;
//   - THE BACK WALL: a gold PROSCENIUM (two fluted pillars + a top beam) round the screen area, a dark plum stage backing behind the screen
//     (the screen + picture + its frame are body's: the area SCREEN_C +- SCREEN_W/2 x SCREEN_H/2 stays EMPTY), PLEATED VELVET CURTAINS
//     drawn to both sides (gold clasp medallions, no ropes / tassels / cords: QA tube shapes) and a scalloped PELMET with a gold edge;
//   - the side walls: little gold SHELL SCONCES (warm frosted bulbs: the visible practical light sources; lightfx adds their blooms);
//   - THE FRONT WALL: the round LENS WINDOW OPENING (LENSWIN_C, r LENSWIN_R) with a short velvet reveal; behind it a warm golden glow
//     plane (what shows if the glass is ever clear). THE ring + glass + park view are body's.
//   Keep clear: the "LENS" plate (body), the seat rows (props), Brainy's desk + Brainy, THE TURN's camera path, the watermark corner
//   (inWatermarkEye: sconces / medallions there are dropped).
import * as THREE from "three";
import { EYE } from "./story";
import { EYED, inWatermarkEye, inWatermarkEyeHeld } from "./sets_layout";
import { Bat, TRS, flat, wallZ, wallX, shapeWall, ellPts, rectPts, funnel, curtain } from "./sets_kit";
import { hm, hp, um } from "./sets_mat";
import { quiltTex, pleatTex, cinemaFloorTex, runnerTex, cinemaCeilTex, rosetteTex, beyondTex, wainTex, repT } from "./sets_udtex";

const H = EYED;
const W = (x: number, y: number, z: number) => new THREE.Vector3(EYE[0] + x, EYE[1] + y, EYE[2] + z);
let SCON: [number, number, number][] | null = null;
/** THE SHELL SCONCES (LOCAL wall x, bulb y, z; the ones that would show in the watermark corner are dropped): lightfx blooms their bulbs */
export const eyeSconces = () => {
  if (!SCON) {
    SCON = [];
    for (const x of [H.x0, H.x1]) for (const z of [-1.9, 0.6, 2.25]) if (!inWatermarkEye(W(x + (x < 0 ? 0.1 : -0.1), 2.1, z), 0.3)) SCON.push([x, 2.06, z]);
  }
  return SCON;
};

export class EyeShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...EYE); this.root.add(g);
    const x0 = H.x0, x1 = H.x1, bz = H.backZ, fz = H.frontZ, ce = H.ceil, Lz = fz - bz, DADO = 0.85;
    // ---- materials ----
    const lift = new THREE.Color("#3a1020");
    const quiltM = hm("udEyQuilt", { map: repT(quiltTex(), 1 / 0.6, 1 / 0.6), emissive: lift, side: THREE.DoubleSide });
    const wainM = hm("udEyWain", { map: repT(wainTex(), 1 / 0.8, 1 / 0.95), emissive: new THREE.Color("#200a04"), side: THREE.DoubleSide });
    const floorM = hm("udEyFloor", { map: cinemaFloorTex() });
    const runnerM = hm("udEyRunner", { map: repT(runnerTex(), 1 / 0.9, 1) });
    const ceilM = hm("udEyCeil", { map: cinemaCeilTex(), side: THREE.DoubleSide, emissive: new THREE.Color("#4a2026") });
    const goldM = hp("udEyGold", { color: "#e8b84a", shininess: 70, specular: "#fff0b0", emissive: new THREE.Color("#3a2408") });
    const creamM = hm("udEyCream", { color: "#f4dcc0", emissive: new THREE.Color("#2a1a10") });
    const pleatM = hm("udEyPleat", { map: repT(pleatTex(), 1 / 0.5, 1), vertexColors: true, emissive: new THREE.Color("#2a0610"), side: THREE.DoubleSide });
    const backM = hm("udEyBacking", { color: "#3a1028" });
    const bulbM = um("udEyBulb", { color: new THREE.Color(1.6, 1.3, 0.85) });
    const rosM = hm("udEyRosette", { map: rosetteTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color("#3a2408") });
    const B = new Bat(), BS = new Bat();   // B = the shell (no sun shadows); BS = small fittings (cast)

    // ---------------- floor + runner ----------------
    B.add(flat(x0, bz, x1, fz, 0), floorM);
    B.add(flat(-0.45, bz + 0.35, 0.45, fz, 0.004), runnerM);
    // ---------------- the back wall: wainscot + quilt, the proscenium opening backed in dark plum ----------------
    B.add(wallZ(x0, x1, 0, DADO, bz), wainM);
    B.add(wallZ(x0, x1, DADO, ce, bz), quiltM);
    { const p = new THREE.PlaneGeometry(2.6, 2.05); B.add(p, backM, TRS(0, 0.9 + 2.05 / 2, bz + 0.02)); }
    // the side walls
    for (const x of [x0, x1]) { B.add(wallX(x, bz, fz, 0, DADO), wainM); B.add(wallX(x, bz, fz, DADO, ce), quiltM); }
    // ---------------- THE FRONT WALL with the round LENS WINDOW opening ----------------
    const lw = H.lensWin, R = H.lensWinR + 0.01;
    const toF = (u: number, v: number) => new THREE.Vector3(-u, v, fz);              // u = -x (the wall faces -z: ccw seen from inside)
    { const hole = ellPts(-lw[0], lw[1], R, R, 64);
      B.add(shapeWall(rectPts(-x1, -x0, DADO, ce), [hole], toF), quiltM);
      B.add(wallZ(x0, x1, 0, DADO, fz), wainM); }
    // the reveal (a short velvet tunnel out to the glow plane) + the warm glow beyond
    { const a = ellPts(-lw[0], lw[1], R, R, 64), b = ellPts(-lw[0], lw[1], R, R, 64);
      B.add(funnel(a, b, 0, 0.22, (u, v, d) => new THREE.Vector3(-u, v, fz + d)), hm("udEyReveal", { color: "#6a1a34", side: THREE.DoubleSide, emissive: new THREE.Color("#4a1a20") }));
      const gp = new THREE.CircleGeometry(R + 0.05, 48); gp.rotateY(Math.PI);
      B.add(gp, um("udEyBeyond", { map: beyondTex() }), TRS(lw[0], lw[1], fz + 0.24)); }
    // ---------------- the ceiling + rosette + gold bands ----------------
    { const cg = new THREE.PlaneGeometry(x1 - x0, Lz); cg.rotateX(Math.PI / 2); B.add(cg, ceilM, TRS((x0 + x1) / 2, ce, (bz + fz) / 2)); }
    { const rg = new THREE.PlaneGeometry(1.0, 1.0); rg.rotateX(Math.PI / 2); B.add(rg, rosM, TRS(0, ce - 0.006, 0.2)); }
    for (const z of [-1.4, 1.8]) B.rbox(goldM, x1 - x0 - 0.3, 0.05, 0.07, 0.02, TRS(0, ce - 0.025, z));
    // ---------------- trims: cornice, picture rail, dado rail, skirting ----------------
    const corn = (len: number, mx: THREE.Matrix4) => { B.rbox(creamM, len, 0.16, 0.16, 0.05, mx); };
    corn(x1 - x0, TRS(0, ce - 0.08, bz + 0.08)); corn(x1 - x0, TRS(0, ce - 0.08, fz - 0.08));
    for (const x of [x0, x1]) corn(Lz, MMy(TRS(x + (x < 0 ? 0.08 : -0.08), ce - 0.08, (bz + fz) / 2), Math.PI / 2));
    const rail = (len: number, y: number, mx: (y: number) => THREE.Matrix4, h = 0.05) => B.rbox(goldM, len, h, 0.04, 0.015, mx(y));
    for (const y of [DADO, ce - 0.32]) {
      rail(x1 - x0, y, (yy) => TRS(0, yy, bz + 0.02)); rail(x1 - x0, y, (yy) => TRS(0, yy, fz - 0.02));
      for (const x of [x0, x1]) rail(Lz, y, (yy) => MMy(TRS(x + (x < 0 ? 0.02 : -0.02), yy, (bz + fz) / 2), Math.PI / 2));
    }
    for (const z of [bz + 0.02, fz - 0.02]) B.rbox(hm("udEySkirt", { color: "#3a1a10" }), x1 - x0, 0.12, 0.04, 0.012, TRS(0, 0.06, z));
    // ---------------- THE CURTAINS (pleated, drawn to both sides, in front of the pillars) + the PELMET ----------------
    for (const s of [-1, 1]) {
      const xa = s < 0 ? x0 + 0.02 : 1.24, xb = s < 0 ? -1.24 : x1 - 0.02;
      B.add(curtain(xa, xb, 0.02, 2.96, bz + 0.3, 0.045, 18, s * 3.1), pleatM);
      // a gold clasp medallion where the curtain is gathered (a flat disc + a boss: no rope)
      const cx = s * 1.42, cp = W(cx, 1.15, bz + 0.38);
      if (!inWatermarkEye(cp, 0.12)) { BS.cyl(goldM, 0.085, 0.085, 0.03, 20, TRS(cx, 1.15, bz + 0.36, 0, Math.PI / 2)); BS.sph(goldM, TRS(cx, 1.15, bz + 0.38, 0, 0, 0, [0.045, 0.045, 0.03]), 12); }
    }
    { // the scalloped pelmet: a box + a row of half-disc scallops with a gold edge
      B.rbox(pleatM, x1 - x0 - 0.04, 0.34, 0.12, 0.03, TRS(0, ce - 0.17 - 0.16, bz + 0.38));
      for (let i = 0; i < 9; i++) {
        const x = x0 + 0.27 + i * ((x1 - x0 - 0.54) / 8);
        const sc = new THREE.CircleGeometry(0.27, 24, Math.PI, Math.PI); B.add(sc, pleatM, TRS(x, ce - 0.5, bz + 0.445));
        if (!inWatermarkEyeHeld(W(x, ce - 0.6, bz + 0.45), 0.3)) { const ed = new THREE.RingGeometry(0.255, 0.29, 24, 1, Math.PI, Math.PI); BS.add(ed, goldM, TRS(x, ce - 0.5, bz + 0.448)); }
      }
      B.rbox(goldM, x1 - x0 - 0.04, 0.05, 0.05, 0.015, TRS(0, ce - 0.17, bz + 0.45));
    }
    // ---------------- THE SHELL SCONCES (side walls; warm frosted bulbs) ----------------
    const shell = new THREE.SphereGeometry(1, 14, 8, -Math.PI / 2, Math.PI, 0, Math.PI / 2);   // a half-dome opening up (+y), back on the wall
    for (const [x, , z] of eyeSconces()) {
      const s = x < 0 ? 1 : -1;
      const ry = s > 0 ? Math.PI : 0;   // the dome's x<=0 half bulges into the room, its flat cut on the wall
      BS.add(shell, goldM, MM2(TRS(x, 1.98, z, ry), new THREE.Matrix4().makeScale(0.13, 0.2, 0.17).premultiply(new THREE.Matrix4().makeRotationX(Math.PI))));
      BS.torus(goldM, 0.16, 0.014, MM2(TRS(x, 1.98, z, ry), new THREE.Matrix4().makeScale(0.81, 1, 1.06).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2))), undefined, Math.PI, 8);
      BS.rbox(goldM, 0.05, 0.12, 0.12, 0.02, TRS(x + s * 0.02, 1.84, z));
      BS.sph(bulbM, TRS(x + s * 0.1, 2.06, z, 0, 0, 0, [0.06, 0.075, 0.06]), 14);
    }
    B.build(g, false);
    BS.build(g, true);
  }
  update(_id: number, _t: number, _f: number) { /* the shell is still; the light life is lightfx's */ }
}
/** a matrix rotated about its own y (keeps the position) */
const MMy = (m: THREE.Matrix4, ry: number) => m.multiply(new THREE.Matrix4().makeRotationY(ry));
const MM2 = (a: THREE.Matrix4, b: THREE.Matrix4) => a.multiply(b);
