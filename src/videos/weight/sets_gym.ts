// OWNER: agent a (sets). THE GYM (local to GYM, sets_layout GYMD; shot 11 "gym", HARD CUT in at 751).
// A bright, generic, friendly gym hall (NO brand, NO logos, NO real chain's colours), lit by the WORLD rig: the shell CASTS, so the low
// sun (looks: from screen-LEFT, a little behind BEAN, 11 deg) gets in ONLY through the TALL WINDOWS in the LEFT wall: long golden
// window patches + mullion bars stretch across the floor to screen-right, the rest of the hall sits in a cool blue shade:
//   honey sprung-wood floor (planks across) with painted court lines (a centre line + an arc behind the treadmill, partial, low
//   contrast), painted block walls (cream above a soft teal dado + a coral stripe), four TALL WINDOWS along the left wall (a real hole
//   each: deep reveals, white frames, a transom + mullions that cast; a bright painted outside: a pale sky, a warm sun glow, a hedge),
//   wooden WALL BARS flanking the sign (x +-1.4 .. +-2.0: gym dressing, never behind the sign), a plain cream truss + long ceiling lamps.
//   THE BACK WALL behind BEAN: calm + plain round the big SIGN (props: GYMSIGN_L, GYMSIGN_W x GYMSIGN_H: "GYM" -> the banner); the
//   top-centre / right of C11gym (the upper back wall + the ceiling) stays calm for the FOLLOW badge; the watermark corner holds
//   nothing readable. Props own the sign, the banner + the floor dressing; body the treadmill. GYMD's camera space stays EMPTY.
import * as THREE from "three";
import { GYM } from "./story";
import { GYMD } from "./sets_layout";
import { Bat, TRS, wallZ, wallX } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import * as TX from "./sets_wtex";
import { NOINK } from "../bridge/ink";

const D = GYMD, BZ = D.backZ, X0 = -D.halfW, X1 = D.halfW, H = D.h, FZ = 3.4, DADO = 1.2, WT = 0.25;
/** the tall left windows (z centre each, half width, sill + head heights) */
export const GYM_WINS = { zc: [-2.55, -1.05, 0.45, 1.95], hw: 0.5, y0: 0.45, y1: 3.55, x: X0 };

export class GymShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...GYM);
    const B = new Bat(), BN = new Bat();
    const plain = hm("wtGmPlain", { vertexColors: true }), gloss = hp("wtGmGloss", { vertexColors: true, shininess: 50, specular: "#ffffff" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const scaleUV = (g: THREE.BufferGeometry, su: number, sv: number) => { const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / su, u.getY(i) / sv); return g; };
    const blockM = hm("wtGmBlock", { map: rep2(TX.blockTex("c", "#f8f0dc", "rgba(170,150,120,0.22)"), 1, 1), side: THREE.DoubleSide });
    const dadoM = hm("wtGmDado", { map: rep2(TX.blockTex("t", "#74c2ba", "rgba(30,90,90,0.25)"), 1, 1), side: THREE.DoubleSide });
    const W = GYM_WINS, holes = W.zc.map((z) => [z - W.hw, z + W.hw, W.y0, W.y1]);
    // ---------------- the FLOOR (honey boards + painted court lines), the CEILING
    {
      const fl = new THREE.PlaneGeometry(X1 - X0, FZ - BZ).rotateX(-Math.PI / 2).translate(0, 0, (BZ + FZ) / 2);
      const u = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 2.4, -p.getZ(i) / 2.4);
      addM(fl, hp("wtGmFloor", { map: rep2(TX.gymFloorTex(), 1, 1), shininess: 40, specular: "#806040" }), false);
      // court lines: a straight line across behind the treadmill + a big arc (flat ribbons 2 mm proud, receive only)
      const lineM = hm("wtGmLine", { color: "#f4f0e4" }), arcM = hm("wtGmLine2", { color: "#e8604a" });
      BN.box(lineM, X0, 0.002, -2.75, X1, 0.004, -2.68);
      const arc = new THREE.RingGeometry(1.6, 1.67, 64, 1, Math.PI, Math.PI).rotateX(-Math.PI / 2); arc.translate(0, 0.004, -2.72);
      BN.add(arc, arcM);
      BN.box(lineM, -3.2, 0.002, -3.4, -3.13, 0.004, 3.0); BN.box(lineM, 3.13, 0.002, -3.4, 3.2, 0.004, 3.0);
      addM(new THREE.PlaneGeometry(X1 - X0 + 0.4, FZ - BZ + 0.4).rotateX(Math.PI / 2).translate(0, H, (BZ + FZ) / 2), hm("wtGmCeil", { color: "#f2ecdf", side: THREE.DoubleSide }));
    }
    // ---------------- the WALLS: blocks over the teal dado + the coral stripe; the LEFT wall has the tall window holes
    {
      addM(scaleUV(wallZ(X0, X1, DADO, H, BZ), 1.6, 1.6), blockM);
      addM(scaleUV(wallZ(X0, X1, 0, DADO, BZ), 1.6, 1.6), dadoM);
      addM(scaleUV(wallX(X1, BZ, FZ, DADO, H), 1.6, 1.6), blockM); addM(scaleUV(wallX(X1, BZ, FZ, 0, DADO), 1.6, 1.6), dadoM);
      addM(scaleUV(wallX(X0, BZ, FZ, DADO, H, holes), 1.6, 1.6), blockM); addM(scaleUV(wallX(X0, BZ, FZ, 0, DADO, holes), 1.6, 1.6), dadoM);
      // the left wall's outer face (it CASTS: the windows are the only way in) + the window reveals
      addM(wallX(X0 - WT, BZ - 0.3, FZ + 0.3, 0, H + 0.3, holes), hm("wtGmOuter", { color: "#d8ccb0", side: THREE.DoubleSide }));
      const rev = "#efe4c8";
      for (const z of W.zc) {
        B.box(plain, X0 - WT, W.y0 - 0.01, z - W.hw, X0 - 0.002, W.y0, z + W.hw, rev); B.box(plain, X0 - WT, W.y1, z - W.hw, X0 - 0.002, W.y1 + 0.01, z + W.hw, rev);
        B.box(plain, X0 - WT, W.y0, z - W.hw - 0.01, X0 - 0.002, W.y1, z - W.hw, rev); B.box(plain, X0 - WT, W.y0, z + W.hw, X0 - 0.002, W.y1, z + W.hw + 0.01, rev);
        // the white frame: perimeter, a transom, two mullions (they cast the bars across the floor)
        const fx0 = X0 - 0.16, fx1 = X0 - 0.12, fw = 0.05;
        B.box(gloss, fx0, W.y0, z - W.hw, fx1, W.y0 + fw, z + W.hw, "#fbf6ee"); B.box(gloss, fx0, W.y1 - fw, z - W.hw, fx1, W.y1, z + W.hw, "#fbf6ee");
        B.box(gloss, fx0, W.y0 + fw, z - W.hw, fx1, W.y1 - fw, z - W.hw + fw, "#fbf6ee"); B.box(gloss, fx0, W.y0 + fw, z + W.hw - fw, fx1, W.y1 - fw, z + W.hw, "#fbf6ee");
        B.box(gloss, fx0 - 0.003, W.y1 - 0.75, z - W.hw + fw, fx1 + 0.003, W.y1 - 0.71, z + W.hw - fw, "#fbf6ee");
        for (const k of [-1, 1]) B.box(gloss, fx0 - 0.002, W.y0 + fw, z + k * 0.17 - 0.018, fx1 + 0.002, W.y1 - 0.75, z + k * 0.17 + 0.018, "#fbf6ee");
        B.rbox(gloss, 0.14, 0.04, 2 * W.hw + 0.1, 0.01, TRS(X0 + 0.06, W.y0 - 0.02, z), "#fbf6ee", 2);                     // the sill
      }
      // trims: skirting, the coral stripe over the dado (both proud), a cornice
      const stripe = "#f07a5a";
      B.box(plain, X0, DADO, BZ, X1, DADO + 0.12, BZ + 0.012, stripe); B.box(plain, X1 - 0.012, DADO, BZ, X1, DADO + 0.12, FZ, stripe);
      B.box(plain, X0, DADO, BZ, X0 + 0.012, DADO + 0.12, FZ, stripe);
      B.box(plain, X0, 0, BZ, X1, 0.1, BZ + 0.02, "#3a7a76"); B.box(plain, X1 - 0.02, 0, BZ, X1, 0.1, FZ, "#3a7a76"); B.box(plain, X0, 0, BZ, X0 + 0.02, 0.1, FZ, "#3a7a76");
      B.box(plain, X0, H - 0.1, BZ, X1, H, BZ + 0.06, "#e8dcc0");
    }
    // ---------------- the OUTSIDE past the left windows (unlit, NOINK; bright + sharp)
    {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.4).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: TX.gymOutTex(), fog: false, color: new THREE.Color(1.2, 1.15, 1.1) }));
      m.position.set(X0 - 2.2, 2.0, -0.3); m.layers.set(NOINK); R.add(m);
    }
    // ---------------- WALL BARS flanking the sign (wooden ladders, two each side), the ceiling truss + long lamps
    {
      for (const s of [-1, 1]) for (const k of [0, 1]) {
        const xa = s * (1.45 + k * 0.32), xb = xa + s * 0.28, x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), z = BZ + 0.12;
        B.box(plain, x0, 0, z - 0.03, x0 + 0.05, 2.55, z + 0.03, "#c8884a"); B.box(plain, x1 - 0.05, 0, z - 0.03, x1, 2.55, z + 0.03, "#c8884a");
        for (let y = 0.2; y < 2.5; y += 0.16) B.rod(gloss, new THREE.Vector3(x0 + 0.05, y, z), new THREE.Vector3(x1 - 0.05, y, z), 0.016, 8, "#e0a860");
        for (const y of [0.3, 2.3]) B.box(plain, x0 + 0.01, y - 0.03, BZ, x1 - 0.01, y + 0.03, z - 0.03, "#a86a32");
      }
      for (const z of [-2.2, 0.2]) {
        B.box(plain, X0, H - 0.32, z - 0.08, X1, H - 0.18, z + 0.08, "#efe6d2");
        for (const x of [-2.4, 0, 2.4]) {
          B.rod(plain, new THREE.Vector3(x, H - 0.18, z), new THREE.Vector3(x, H - 0.45, z), 0.008, 6, "#6a6a72");
          B.rbox(gloss, 1.2, 0.08, 0.2, 0.03, TRS(x, H - 0.5, z), "#f4f2ec", 2);
        }
      }
    }
    B.build(R, true);
    BN.build(R, false);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static */ }
}
