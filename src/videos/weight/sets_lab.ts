// OWNER: agent a (sets). THE FAT LAB inside BEAN (local to LAB, sets_layout LABD; shots 8 + 9 "lab": ONE camera timeline 509-689, seamless
// at 628; THE TUMMY IRIS opens onto it 495-509, so it is fully valid from 495: nothing here depends on the frame except slow glows).
// A cosy pink lab inside the body (nostril's NOSE HQ shell, re-dressed), lit by the WORLD rig: the shell casts NO sun shadow (the warm
// morning light comes down from above-behind-right, as if poured down the windpipe and through the soft ceiling), so the floor + the
// table top glow warm, the walls facing the lens sit in a soft mauve shade (the yellow blob pops against it) and the cast throw their
// shadows toward the camera:
//   THE ROOM: warm pink plaster walls over a honey WAINSCOT (cap rail at 0.9), a scalloped frieze under the cornice, soft fleshy round
//     PILASTERS (brass rivets, brass capitals), soft transverse "tummy" VAULTS + honey beams, a soft pink + cream checker floor.
//     Dressing: a PIN-BOARD of wordless charts (a drawn blob -> C+O trios diagram, squiggles, a bar chart) left of the blob, brass
//     SCONCES flanking the blob's calm wall, high wall shelves of glass flasks at both far sides, brass gauges, an air duct.
//   Behind THE FAT BLOB (C8lab: x -1.5 .. 0.8, y 0.9 .. 2.6 on the back wall): calm plain plaster. The watermark corner (the top-left of
//     the frames: the back wall's upper left, y > 3.2) stays plain plaster + frieze.
//   THE WINDPIPE (PIPE_L base, radius PIPE_R): a BIG ribbed tube rising from the floor through the ceiling at the back right: its BACK
//     half is a soft opaque pink lining (the trios rising inside read against it), its FRONT half CLEAR glass wrapped by cream-pink
//     CARTILAGE C-RINGS every 0.25 m (open at the back, like the real thing), brass collars at the floor + the ceiling. An arched DOOR
//     opening at its base faces the camera (PIPE_DOOR: 0.84 m wide (+-44 deg of the front), 1.45 m tall; body adds the brass door frame,
//     the CO2 board + the EXIT sign on the glass front). lightfx pours the golden sun DOWN it + out of the door across the floor.
// Rig: lab. LABD's camera space stays EMPTY.
import * as THREE from "three";
import { LAB } from "./story";
import { LABD } from "./sets_layout";
import { Bat, TRS, wallZ, wallX } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import * as TX from "./sets_wtex";
import { rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const D = LABD, BZ = D.backZ, X0 = -D.halfW, X1 = D.halfW, H = D.h, FZ = 3.2, WAIN = 0.9;
const PX = D.pipe[0], PZ = D.pipe[2], PR = D.pipeR;
/** the windpipe's door opening (half angle from the front, height) */
export const PIPE_DOOR = { half: (44 * Math.PI) / 180, h: 1.45 };
/** LAB-local glow points for lightfx: the brass sconces' globes, the flask shelves' centres */
export const LAB_SCONCES: [number, number, number][] = [[-1.25, 2.95, BZ + 0.2], [0.62, 2.95, BZ + 0.2]];
export const LAB_SHELVES: [number, number, number][] = [[-3.05, 2.85, BZ + 0.16], [3.2, 2.85, BZ + 0.16]];
/** the vault crown rise over the springing line (H) + the bay depth */
const VR = 0.4, BAY = 2.0;
const vaultY = (z: number) => H + VR * Math.sin((Math.PI * ((((z - BZ) % BAY) + BAY) % BAY)) / BAY);

export class LabShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...LAB);
    const B = new Bat();
    const plain = hm("wtLbPlain", { vertexColors: true }), brass = hp("wtLbBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const gloss = hp("wtLbGloss", { vertexColors: true, shininess: 60, specular: "#ffffff" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material) => { const ms = new THREE.Mesh(g, m); ms.castShadow = false; ms.receiveShadow = true; R.add(ms); return ms; };
    const scaleUV = (g: THREE.BufferGeometry, su: number, sv: number) => { const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / su, u.getY(i) / sv); return g; };
    const wallM = hm("wtLbWall", { map: rep2(TX.plasterTex("w", "#f6b4b2"), 1, 1), side: THREE.DoubleSide });
    const wainM = hm("wtLbWain", { map: rep2(TX.wainTex(), 1, 1), side: THREE.DoubleSide });
    // ================================================== the FLOOR (checker), the walls (plaster over the wainscot), the frieze
    {
      const fl = new THREE.PlaneGeometry(X1 - X0, FZ - BZ).rotateX(-Math.PI / 2).translate(0, 0, (BZ + FZ) / 2);
      const u = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), -p.getZ(i));
      addM(fl, hm("wtLbFloor", { map: rep2(TX.labTileTex(), 1, 1) }));
      addM(scaleUV(wallZ(X0, X1, WAIN, H + VR, BZ), 2, 2), wallM);
      addM(scaleUV(wallZ(X0, X1, 0, WAIN, BZ), 1.2, 0.9), wainM);
      for (const sd of [-1, 1]) {
        addM(scaleUV(wallX(sd * X1, BZ, FZ, WAIN, H + VR), 2, 2), wallM);
        addM(scaleUV(wallX(sd * X1, BZ, FZ, 0, WAIN), 1.2, 0.9), wainM);
        B.box(plain, sd * (X1 - 0.05), WAIN - 0.01, BZ, sd * X1, WAIN + 0.05, FZ, "#9a5a2a");
        B.box(plain, sd * (X1 - 0.03), 0, BZ, sd * X1, 0.1, FZ, "#7a4220");
      }
      B.box(plain, X0, WAIN - 0.01, BZ, X1, WAIN + 0.05, BZ + 0.05, "#9a5a2a");            // the cap rail
      B.box(plain, X0, 0, BZ, X1, 0.1, BZ + 0.03, "#7a4220");                               // the skirting
      const fr = new THREE.PlaneGeometry(X1 - X0, 0.22).translate(0, H - 0.3, BZ + 0.012), fu = fr.getAttribute("uv") as THREE.BufferAttribute, fp = fr.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) fu.setXY(i, fp.getX(i) / 1.6, fu.getY(i));
      addM(fr, hm("wtLbFrieze", { map: rep2(TX.friezeTex(), 1, 1) }));
      B.box(plain, X0, H - 0.17, BZ, X1, H - 0.1, BZ + 0.06, "#a86a32");                     // the cornice beam over the frieze
      B.box(plain, X0, H - 0.44, BZ, X1, H - 0.41, BZ + 0.03, "#d8a83a");                    // a gold bead under it
    }
    // ================================================== the VAULTS (transverse barrels) + honey beams
    {
      const nz = Math.round((FZ - BZ) / 0.1), g = new THREE.PlaneGeometry(X1 - X0, FZ - BZ, 8, nz).rotateX(Math.PI / 2).translate(0, 0, (BZ + FZ) / 2);
      const p = g.getAttribute("position") as THREE.BufferAttribute, u = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { p.setY(i, vaultY(p.getZ(i))); u.setXY(i, p.getX(i) / 2, p.getZ(i) / 2); }
      g.computeVertexNormals();
      addM(g, hm("wtLbVault", { map: rep2(TX.plasterTex("v", "#f8c4c0"), 1, 1), side: THREE.DoubleSide }));
      for (let z = BZ + BAY; z < FZ - 0.1; z += BAY) B.box(plain, X0, H - 0.14, z - 0.09, X1, H + 0.04, z + 0.09, "#a86a32");
    }
    // ================================================== soft fleshy PILASTERS (rounded, brass rivets + capitals), the duct, gauges
    {
      const fleshM = hm("wtLbFlesh", { color: "#e8848e" });
      for (const x of [-2.35, 2.95]) {
        const g = new THREE.CylinderGeometry(0.2, 0.22, H - 0.5 - WAIN, 20, 1, false, -Math.PI / 2, Math.PI);
        const m = addM(g, fleshM); m.position.set(x, WAIN + (H - 0.5 - WAIN) / 2, BZ + 0.002);
        B.cyl(brass, 0.26, 0.3, 0.12, 20, TRS(x, H - 0.48, BZ + 0.02), "#d8a83a");
        B.cyl(brass, 0.27, 0.27, 0.06, 20, TRS(x, WAIN + 0.08, BZ + 0.02), "#c8982a");
        for (let y = 1.25; y < H - 0.7; y += 0.45) B.sph(brass, TRS(x, y, BZ + 0.21, 0, 0, 0, 0.026), 8, "#e0b850");
      }
      // a brass air duct high along the back wall (left of the pipe), bends down into the wainscot at the far left
      B.cyl(brass, 0.08, 0.08, 3.2, 14, TRS(-2.1, 3.55, BZ + 0.16, 0, 0, Math.PI / 2), "#c8982a");
      for (const x of [-3.4, -2.9, -1.3, -0.8]) B.cyl(brass, 0.1, 0.1, 0.06, 14, TRS(x, 3.55, BZ + 0.16, 0, 0, Math.PI / 2), "#e0b850");
      B.torus(brass, 0.22, 0.08, TRS(-3.7, 3.33, BZ + 0.16, 0, 0, Math.PI / 2), "#c8982a", Math.PI / 2, 12);
      B.cyl(brass, 0.08, 0.08, 2.3, 14, TRS(-3.92, 2.2, BZ + 0.16), "#c8982a");
      // two wordless gauges low on the wall, left of the table (small, never behind a face)
      for (const [x, y, v] of [[-3.0, 1.45, 0], [-2.7, 1.2, 1]] as [number, number, number][]) {
        const gg = new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), hm("wtLbGauge" + v, { map: TX.gaugeTex(v) })); gg.position.set(x, y, BZ + 0.062); gg.receiveShadow = true; R.add(gg);
        B.cyl(brass, 0.15, 0.15, 0.05, 28, TRS(x, y, BZ + 0.03, 0, Math.PI / 2), "#c8982a");
      }
    }
    // ================================================== the PIN-BOARD of wordless charts (left of the blob) + the brass SCONCES
    {
      const pb = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.765), hm("wtLbChart", { map: TX.chartTex() })); pb.position.set(-1.75, 2.15, BZ + 0.045); pb.receiveShadow = true; R.add(pb);
      B.box(plain, -2.3, 1.75, BZ, -1.2, 2.55, BZ + 0.035, "#7a4a20");
      for (const [x, y, z] of LAB_SCONCES) {
        B.box(brass, x - 0.06, y - 0.2, BZ, x + 0.06, y - 0.02, BZ + 0.02, "#c8982a");
        B.rod(brass, new THREE.Vector3(x, y - 0.12, BZ + 0.02), new THREE.Vector3(x, y - 0.12, z - 0.02), 0.014, 8, "#c8982a");
        B.lathe(brass, [[0.02, 0], [0.09, 0.02], [0.13, 0.1], [0.12, 0.12], [0.08, 0.05], [0.02, 0.03]], TRS(x, y - 0.16, z), 20, "#d8a83a");
        B.sph(gloss, TRS(x, y - 0.03, z, 0, 0, 0, [0.085, 0.1, 0.085]), 16, "#fff4d8");
      }
    }
    // ================================================== the FLASK SHELVES high at both far sides (glass, coloured liquids)
    {
      const glassM = hp("wtLbGlass", { color: "#d8f0f4", shininess: 90, specular: "#ffffff" });
      const LIQ = ["#b070ff", "#40e0ff", "#a0ff50", "#ff70c0", "#60a0ff", "#ffd040"];
      const q = rng(6601);
      for (const [cx, y] of [[-3.05, 2.55], [-3.05, 3.05], [3.2, 2.55], [3.2, 3.05]]) {
        B.box(glassM, cx - 0.62, y - 0.02, BZ, cx + 0.62, y + 0.02, BZ + 0.28, "#d8f0f4");
        for (const s of [-1, 1]) B.box(brass, cx + s * 0.5 - 0.015, y - 0.16, BZ, cx + s * 0.5 + 0.015, y - 0.02, BZ + 0.24, "#c8982a");
        for (let k = 0; k < 5; k++) {
          const x = cx - 0.48 + k * 0.24 + (q() - 0.5) * 0.05, c = LIQ[Math.floor(q() * LIQ.length)], z = BZ + 0.14;
          if (k % 2) { B.sph(gloss, TRS(x, y + 0.11, z, 0, 0, 0, 0.09), 14, c); B.cyl(glassM, 0.025, 0.03, 0.12, 10, TRS(x, y + 0.24, z), "#e8f8fa"); }
          else { B.cyl(gloss, 0.05, 0.05, 0.16 + q() * 0.08, 14, TRS(x, y + 0.1, z), c); B.cyl(glassM, 0.055, 0.055, 0.04, 14, TRS(x, y + 0.22, z), "#e8f8fa"); }
        }
      }
    }
    // ================================================== THE WINDPIPE
    {
      const top = vaultY(PZ) + 0.2, DH = PIPE_DOOR.h, dh = PIPE_DOOR.half;
      // the BACK half: an opaque soft pink lining with gentle vertical folds (the trios rising inside read against it)
      const lin = new THREE.CylinderGeometry(PR - 0.01, PR - 0.01, top, 40, 24, true, Math.PI / 2, Math.PI);
      {
        const p = lin.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z), k = 1 - 0.035 * (0.5 + 0.5 * Math.cos(a * 9)); p.setXYZ(i, x * k, p.getY(i), z * k); }
        lin.computeVertexNormals();
      }
      const lm = addM(lin, hm("wtLbLining", { map: rep2(TX.plasterTex("p", "#f8b4a4"), 1, 1), side: THREE.DoubleSide })); lm.position.set(PX, top / 2, PZ);
      // the FRONT half: clear glass (NOINK, no depth write), with the door opening cut out below DH
      const glassM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.82, 0.86), transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const gl = (y0: number, y1: number, a0: number, a1: number) => {
        const g = new THREE.CylinderGeometry(PR, PR, y1 - y0, 40, 1, true, a0, a1 - a0), m = new THREE.Mesh(g, glassM);
        m.position.set(PX, (y0 + y1) / 2, PZ); m.layers.set(NOINK); m.renderOrder = 6; R.add(m);
      };
      gl(DH, top, -Math.PI / 2, Math.PI / 2); gl(0, DH, -Math.PI / 2, -dh); gl(0, DH, dh, Math.PI / 2);
      // a soft gloss streak down the glass (two thin bright bands: it reads as glass at phone size)
      const hiM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.2, 1.15), transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, fog: false });
      for (const [a, w] of [[-0.62, 0.07], [-0.48, 0.025]]) { const g = new THREE.CylinderGeometry(PR + 0.004, PR + 0.004, top - DH - 0.1, 6, 1, true, a, w), m = new THREE.Mesh(g, hiM); m.position.set(PX, (top + DH) / 2, PZ); m.layers.set(NOINK); m.renderOrder = 7; R.add(m); }
      // the CARTILAGE C-RINGS: flat cream-pink bands every 0.28 m, open 60 deg at the back (below the door top only the side + back
      // arcs), each a short open cylinder 2.5 cm proud of the glass with a rounded lip (a soft torus) top + bottom
      const ringC = "#fbdcd2", RR = PR + 0.025, BH = 0.075;
      const band = (y: number, a0: number, a1: number) => {
        B.add(new THREE.CylinderGeometry(RR, RR, BH, 32, 1, true, a0, a1 - a0), gloss, TRS(PX, y, PZ), ringC);
        for (const dy of [-BH / 2, BH / 2]) { const L = a1 - a0; B.torus(gloss, RR, 0.012, TRS(PX, y + dy, PZ, a0 + L / 2 - Math.PI / 2, -Math.PI / 2, -L / 2), ringC, L, 6); }
      };
      for (let y = 0.32; y < top - 0.05; y += 0.28) {
        if (y > DH + 0.08) band(y, -(150 * Math.PI) / 180, (150 * Math.PI) / 180);
        else { band(y, dh + 0.05, (150 * Math.PI) / 180); band(y, -(150 * Math.PI) / 180, -dh - 0.05); }
      }
      // the soft lintel band over the door opening (a thicker pink ring arc) + brass collars at the floor + the ceiling
      B.torus(plain, RR + 0.01, 0.06, TRS(PX, DH + 0.02, PZ, -Math.PI / 2, -Math.PI / 2, -(110 * Math.PI) / 360), "#e8848e", (110 * Math.PI) / 180, 12);
      for (const s of [-1, 1]) { const a0 = dh + 0.08, L = Math.PI - a0; B.torus(brass, RR + 0.02, 0.05, TRS(PX, 0.05, PZ, -Math.PI / 2 + s * (a0 + L / 2), -Math.PI / 2, -L / 2), "#c8982a", L, 10); }
      B.torus(brass, RR + 0.03, 0.07, TRS(PX, H - 0.05, PZ, 0, Math.PI / 2), "#c8982a", Math.PI * 2, 12);
      // the floor inside the pipe (a warm disc, a hair proud of the tiles) + the bright morning sky at its top (unlit, facing down)
      const fd = new THREE.Mesh(new THREE.CircleGeometry(PR - 0.02, 40).rotateX(-Math.PI / 2), hm("wtLbPipeFloor", { color: "#f8d8b8" })); fd.position.set(PX, 0.004, PZ); fd.receiveShadow = true; R.add(fd);
      const sky = new THREE.Mesh(new THREE.CircleGeometry(PR, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: TX.pipeSkyTex(), fog: false, color: new THREE.Color(1.4, 1.3, 1.15) }));
      sky.position.set(PX, top - 0.02, PZ); sky.layers.set(NOINK); R.add(sky);
    }
    B.build(R, false);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static: the light that moves is lightfx's */ }
}
