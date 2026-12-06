// OWNER: agent a (sets). THE PUPPET THEATRE inside BEAN's forearm (local to THEATRE, sets_layout THD; shots 3-4 "stage" (ONE camera
// timeline 219-459, seamless at 365; the FOREARM IRIS opens onto it 204-219, so it is fully valid from 204), 5 THE TURN "stage" -> "spot"
// (469-481), 8-9 "spot" (ONE camera timeline 682-900, seamless at 762)). Static (no state): every frame of every shot is the same set.
// Lit by the WORLD rig (two-tone + the world sun's shadow map). The hall's walls, ceiling, proscenium wall + house floor do NOT cast: the
// "sun" here is a STAGE LIGHT, shaped by lightfx's GOBO (lightfx_place TheatreFx: an invisible shadow-only cut-out in front of the
// light): in "stage" it is the low warm FLOOD from the stage-left wings lighting the whole stage house (the house stays in blue shade),
// in THE TURN it irises down onto the ring puppet and rises to the SPOTLIGHT's angle, in "spot" it is the hard round SPOT POOL.
//   THE HALL: warm pink MUSCLE-FIBRE drapery on the side + back walls (soft vertical folds: a plush fabric wall, cute, never anatomical),
//     a dark plum ceiling with two long ivory BONE beams overhead (the radius + the ulna, rounded knobbly ends), gold sconces, a wine
//     house carpet with a gold trellis, two short runs of plush seats far left / far right (never between the camera + the stage).
//   THE PROSCENIUM: two red + gold fluted COLUMNS at x +-PCX (outside the PALM balcony + the TENDONS sign), a gold header with a red
//     scalloped valance HIGH above the bridge's line of sight, red velvet CURTAINS swagged from the header + tied back HIGH to the
//     columns (their falls hug the columns: nothing hangs in the opening), red velvet masking LEGS in the wings, the proscenium wall.
//     The SPOTLIGHT's bracket: an iron pipe arm from the left column out to SPOT_L (body hangs the fixture's yoke under its clamp).
//   THE STAGE: a honey-plank deck (STAGE_Y; it runs into the wings), a gold nosing, the cream + gold + red APRON panels (body puts the
//     footlights along STAGE_FRONT), the deep blue STAR-VELVET backdrop (soft folds, a gold fringe) behind the puppets, hung under the
//     bridge (the ivory strings read against it).
//   THE BRIDGE ("FOREARM": the puppeteers' gallery, deck BRIDGE_Y, z BRIDGE_Z, x +-BRIDGE_HW): a plank deck on two posts, a gold-trimmed
//     fascia, a front RAIL (cap RAIL_Y, turned balusters: props hang the "FOREARM" sign 7 cm in front of it), a low back rail, a ladder,
//     two little LANTERNS on the post tops (lightfx glows), a red scalloped booth PELMET above.
//   THE PALM BALCONY (PALM_L): a little box on the stage-right side of the opening (floor y PALM_L, gold-railed parapet whose FRONT face
//     sits 2 cm behind props' "PALM" sign), carried on a gold corbel bracket from the right column.
//   THE WING FLOOD (the visible cause of "stage"): a lamp housing on a stand in the stage-left wing.
import * as THREE from "three";
import { THEATRE, STAGE_FRONT, STAGE_Y, RAIL_Y, SPOT_L, PALMSIGN_L, PALMSIGN_W } from "./story";
import { THD } from "./sets_layout";
import { Bat, TRS, wallZ } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import * as TX from "./sets_ftex";

const D = THD, HW = D.halfW, H = D.h, BZ = D.backZ, FZ = 6.0, SF = STAGE_FRONT, DY = STAGE_Y;
/** the proscenium: column centre x (+-), half width, its front + back faces (z), the header bottom (y) */
export const PCX = 2.75, PCW = 0.15, PZ1 = SF + 0.1, PZ0 = SF - 0.2, HDR = 4.45;
/** the deck's extent (it runs into the wings) */
const DX = PCX - PCW, DZ0 = BZ;
/** the backdrop plane + the bridge's front fascia (z) */
export const BACKDROP_Z = D.bridgeZ + 0.27;
/** THEATRE-local light practicals for lightfx: the bridge lanterns, the hall sconces, the wing flood lamp's lens + its aim */
export const TH_LANTERNS: [number, number, number][] = [-1, 1].map((s) => [s * (D.bridgeHW + 0.12), RAIL_Y + 0.36, D.bridgeZ]);
export const TH_SCONCES: [number, number, number][] = [[-HW + 0.12, 2.7, 0.6], [-HW + 0.12, 2.7, 2.8], [HW - 0.12, 2.7, 0.6], [HW - 0.12, 2.7, 2.8]];
export const TH_FLOOD: [number, number, number] = [-3.55, 1.9, -1.25];

/** a plush DRAPE: a w x h plane with soft vertical folds (amplitude a, fold pitch p), uv in metres (u across / su, v up / sv),
 *  vertex colours darken the troughs; built in its own (x across, y up, z out) frame, then placed by the matrix */
const drape = (w: number, h: number, a: number, p: number, su: number, sv: number, seed: number, mx: THREE.Matrix4) => {
  const nx = Math.max(16, Math.round(w * 14)), g = new THREE.PlaneGeometry(w, h, nx, 4);
  const pos = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), ph = (x / p) * Math.PI * 2 + seed + 0.7 * Math.sin(x * 1.3 + seed), s = Math.sin(ph);
    pos.setZ(i, a * s * (0.9 + 0.1 * Math.sin(y * 0.8 + seed)));
    uv.setXY(i, (x + w / 2) / su, (y + h / 2) / sv);
    const c = 0.66 + 0.34 * (0.5 + 0.5 * s); col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.applyMatrix4(mx); g.computeVertexNormals();
  return g;
};

export class TheatreShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...THEATRE);
    const B = new Bat(), NC = new Bat();   // B casts (stage furniture), NC never casts (the hall shell: the gobo shapes the light)
    const plain = hm("fgTPlain", { vertexColors: true }), gold = hp("fgTGold", { vertexColors: true, shininess: 60, specular: "#fff0b0" });
    const wood = hm("fgTWood", { vertexColors: true }), iron = hp("fgTIron", { vertexColors: true, shininess: 40, specular: "#c0c8d8" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = false) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const muscleM = hm("fgTMuscleM", { map: rep2(TX.tMuscleTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true });
    const redM = hm("fgTRedM", { map: rep2(TX.tRedVelvetTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true });
    const GOLD = "#e8b84a", GOLDK = "#c8902a", RED = "#c8243a", INK = "#3a1a24";

    // ================================================================ THE HALL (never casts)
    {
      // the house floor (carpet) in front of the stage + the stage-house floor in the wings (dark boards, under the deck's sides)
      const cf = new THREE.PlaneGeometry(2 * HW, FZ - SF).rotateX(-Math.PI / 2).translate(0, 0, (SF + FZ) / 2);
      const cu = cf.getAttribute("uv") as THREE.BufferAttribute, cp = cf.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < cp.count; i++) cu.setXY(i, cp.getX(i), -cp.getZ(i));
      addM(cf, hm("fgTCarpet", { map: rep2(TX.tCarpetTex(), 1, 1) }));
      addM(new THREE.PlaneGeometry(2 * HW, SF - BZ).rotateX(-Math.PI / 2).translate(0, -0.002, (BZ + SF) / 2), hm("fgTWingFloor", { color: "#4a3030" }));
      // the walls: muscle drapery (left, right, back) + the ceiling (dark plum) + the front wall behind the cameras
      for (const sd of [-1, 1]) addM(drape(FZ - BZ, H, 0.06, 0.55, 1, 2, 3 + sd, TRS(sd * (HW - 0.06), H / 2, (BZ + FZ) / 2, sd * -Math.PI / 2)), muscleM);
      addM(drape(2 * HW, H, 0.06, 0.55, 1, 2, 7, TRS(0, H / 2, BZ + 0.06)), muscleM);
      addM(new THREE.PlaneGeometry(2 * HW + 0.4, FZ - BZ + 0.4).rotateX(Math.PI / 2).translate(0, H, (BZ + FZ) / 2), hm("fgTCeil", { color: "#5a2a44", side: THREE.DoubleSide }));
      addM(wallZ(-HW, HW, 0, H, FZ), hm("fgTFront", { color: "#6a2a3a", side: THREE.DoubleSide }));
      // a gold dado rail + a wine skirting round the house walls (proud of the drape's crests)
      for (const sd of [-1, 1]) {
        NC.box(gold, sd * (HW - 0.14), 1.05, SF, sd * (HW - 0.0), 1.1, FZ, GOLD);
        NC.box(plain, sd * (HW - 0.14), 0, BZ, sd * HW, 0.16, FZ, "#4a1a2a");
      }
      NC.box(plain, -HW, 0, BZ, HW, 0.16, BZ + 0.14, "#4a1a2a");
      // the two BONE beams overhead (the radius + the ulna): long ivory shafts with knobbly ends, on gold straps
      const boneM = hm("fgTBoneM", { map: rep2(TX.tBoneTex(), 1, 1) });
      // (QA fix C25) the bones run over the STAGE HOUSE only (behind the proscenium header): from the house cameras they never show as
      // grey pipes cut by the top edge
      const BE = SF - 0.35;
      for (const [bx, r] of [[-1.25, 0.15], [1.25, 0.13]] as [number, number][]) {
        const g = new THREE.CylinderGeometry(r, r * 1.08, BE - BZ - 0.6, 20, 1, true).rotateX(Math.PI / 2).translate(bx, H - 0.38, (BZ + BE) / 2);
        const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 1.0, u.getY(i) * (BE - BZ) * 0.5);
        addM(g, boneM);
        for (const ez of [BZ + 0.3, BE - 0.3]) {
          const kn = new THREE.SphereGeometry(1, 18, 12);
          for (const [dx, dy, s] of [[-r * 0.6, 0, r * 1.25], [r * 0.6, 0.02, r * 1.15]] as [number, number, number][]) { const k2 = kn.clone(); k2.scale(s, s * 0.95, s * 1.1); k2.translate(bx + dx, H - 0.38 + dy, ez); addM(k2, boneM); }
        }
        for (let z = BZ + 1.2; z < BE - 0.8; z += 2.2) NC.box(gold, bx - r - 0.02, H - 0.38 - 0.02, z - 0.04, bx + r + 0.02, H, z + 0.04, GOLDK);
      }
      // gold SCONCES on the house walls (a shell plate + a cream tulip shade; lightfx glows)
      for (const [x, y, z] of TH_SCONCES) {
        const s = Math.sign(x);
        NC.cyl(gold, 0.1, 0.1, 0.03, 18, TRS(x - s * 0.0, y - 0.05, z, 0, 0, Math.PI / 2), GOLD);
        NC.rod(gold, new THREE.Vector3(x, y - 0.1, z), new THREE.Vector3(x - s * 0.16, y - 0.02, z), 0.012, 8, GOLD);
        NC.lathe(gold, [[0.001, 0], [0.03, 0], [0.07, 0.1], [0.075, 0.11], [0.001, 0.11]], TRS(x - s * 0.17, y - 0.03, z), 16, "#fff2d0");
      }
      // two short runs of PLUSH SEATS far left + far right of the house (two rows each; never between the camera + the stage)
      const seatM = hm("fgTSeat", { vertexColors: true });
      for (const sd of [-1, 1]) for (let row = 0; row < 3; row++) for (let k = 0; k < 2; k++) {
        const x = sd * (3.15 + k * 0.55), z = 1.2 + row * 0.95;
        B.rbox(seatM, 0.5, 0.42, 0.12, 0.05, TRS(x, 0.62, z + 0.22), RED, 2);
        B.rbox(seatM, 0.48, 0.12, 0.42, 0.04, TRS(x, 0.42, z), "#b01c32", 2);
        for (const ax of [-0.27, 0.27]) B.rbox(gold, 0.06, 0.5, 0.48, 0.02, TRS(x + ax, 0.3, z + 0.03), GOLDK, 2);
      }
    }

    // ================================================================ THE PROSCENIUM
    {
      // the proscenium WALL (house side; never casts) left + right of the columns + above the header
      for (const sd of [-1, 1]) NC.box(plain, sd * (PCX + PCW), 0, PZ0 + 0.02, sd * HW, H, PZ1 - 0.04, "#7a1a2c");
      NC.box(plain, -HW, HDR + 0.5, PZ0 + 0.02, HW, H, PZ1 - 0.04, "#7a1a2c");
      // the two fluted COLUMNS (red shafts, gold bases + capitals + flutes)
      for (const sd of [-1, 1]) {
        const cx = sd * PCX, cz = (PZ0 + PZ1) / 2;
        B.box(gold, cx - PCW - 0.04, 0, PZ0 - 0.04, cx + PCW + 0.04, 0.3, PZ1 + 0.04, GOLDK);                         // plinth
        B.box(gold, cx - PCW - 0.02, 0.3, PZ0 - 0.02, cx + PCW + 0.02, 0.38, PZ1 + 0.02, GOLD);
        B.box(plain, cx - PCW, 0.38, PZ0, cx + PCW, HDR - 0.25, PZ1, RED);                                           // shaft
        for (let k = -2; k <= 2; k++) B.box(gold, cx + k * 0.055 - 0.008, 0.45, PZ1, cx + k * 0.055 + 0.008, HDR - 0.32, PZ1 + 0.012, GOLD); // flutes
        B.box(gold, cx - PCW - 0.03, HDR - 0.25, PZ0 - 0.03, cx + PCW + 0.03, HDR - 0.12, PZ1 + 0.03, GOLD);           // capital
        B.box(gold, cx - PCW - 0.06, HDR - 0.12, PZ0 - 0.05, cx + PCW + 0.06, HDR, PZ1 + 0.05, GOLDK);
        for (const k of [-1, 1]) B.sph(gold, TRS(cx + k * (PCW + 0.02), HDR - 0.2, PZ1 + 0.03, 0, 0, 0, 0.05), 12, GOLD); // volutes
        void cz;
      }
      // the HEADER (gold frame round a red band, a sunburst crest at the centre: no words) + its scalloped red VALANCE
      B.box(gold, -PCX - PCW - 0.06, HDR, PZ0 - 0.05, PCX + PCW + 0.06, HDR + 0.5, PZ1 + 0.02, GOLDK);
      B.box(plain, -PCX + 0.1, HDR + 0.1, PZ1 + 0.02, PCX - 0.1, HDR + 0.4, PZ1 + 0.04, RED);
      for (const y of [HDR + 0.08, HDR + 0.42]) B.box(gold, -PCX + 0.06, y - 0.02, PZ1 + 0.02, PCX - 0.06, y + 0.02, PZ1 + 0.06, GOLD);
      B.cyl(gold, 0.2, 0.2, 0.04, 24, TRS(0, HDR + 0.25, PZ1 + 0.06, 0, Math.PI / 2), GOLD);
      for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; B.rod(gold, new THREE.Vector3(Math.cos(a) * 0.2, HDR + 0.25 + Math.sin(a) * 0.2, PZ1 + 0.06), new THREE.Vector3(Math.cos(a) * 0.36, HDR + 0.25 + Math.sin(a) * 0.36 * 0.55, PZ1 + 0.05), 0.016, 6, GOLD, 0.004); }
      // valance: a row of red scallops hanging under the header (each a squashed half-disc, gold-edged)
      const sc = 0.4, n = Math.round((2 * (PCX - PCW)) / sc);
      for (let k = 0; k < n; k++) {
        const x = -(PCX - PCW) + (k + 0.5) * ((2 * (PCX - PCW)) / n);
        B.add(new THREE.CircleGeometry(sc / 2, 18, Math.PI, Math.PI), redM, TRS(x, HDR, PZ1 - 0.02, 0, 0, 0, [1, 0.62, 1]), "#ffffff");
        B.torus(gold, sc / 2, 0.012, TRS(x, HDR, PZ1 - 0.015, 0, 0, Math.PI, [1, 0.62, 1]), GOLD, Math.PI, 6);
        B.sph(gold, TRS(x, HDR - sc * 0.31 - 0.03, PZ1 - 0.015, 0, 0, 0, 0.022), 8, GOLD);
      }
      // the CURTAINS: a high swag from the header to a gold tie-back on each column at y TIE, then a fall hugging the column to the floor
      const TIE = 3.05;
      for (const sd of [-1, 1]) {
        const xin = sd * 1.55, xcol = sd * (PCX - PCW - 0.02);
        // the swag: a draped sheet whose bottom edge curves from (xin, HDR) down to the tie-back (xcol, TIE)
        const g = new THREE.PlaneGeometry(1, 1, 22, 10), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute, col = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i++) {
          const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5;                                     // u 0 inner .. 1 column; v 0 bottom edge .. 1 top
          const x = xin + (xcol - xin) * u, yb = HDR - (HDR - TIE) * Math.pow(u, 1.6), y = yb + (HDR + 0.02 - yb) * v;
          const fold = Math.sin(u * 9 + v * 2.5 + sd), z = PZ0 - 0.05 + 0.05 * fold * (1 - v * 0.6);
          p.setXYZ(i, x, y, z); uv.setXY(i, x * 1.0, y * 0.8);
          const c = 0.62 + 0.38 * (0.5 + 0.5 * fold); col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
        }
        g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
        addM(g, redM, true);
        // the fall: a narrow gathered drape hugging the column's inner face, floor to the tie-back (it widens a little below)
        const fw = 0.16;
        addM(drape(fw, TIE + 0.05, 0.03, 0.08, 1, 1.25, 2 + sd, TRS(xcol - sd * fw / 2, (TIE + 0.05) / 2, PZ0 - 0.04)), redM, true);
        // the gold tie-back rope + tassel
        B.torus(gold, 0.11, 0.022, TRS(xcol - sd * 0.08, TIE, PZ0 - 0.04, 0, Math.PI / 2), GOLD);
        B.lathe(gold, [[0.001, 0], [0.04, 0.02], [0.05, 0.14], [0.02, 0.2], [0.001, 0.2]], TRS(xcol - sd * 0.16, TIE - 0.28, PZ0 + 0.02), 12, GOLD);
      }
      // the masking LEGS in the wings (red velvet flats behind the opening's edges, upstage of the balcony + the TENDONS sign)
      for (const sd of [-1, 1]) {
        addM(drape(0.9, HDR + 0.3, 0.035, 0.18, 1, 1.25, 5 + sd, TRS(sd * (DX - 0.4), (HDR + 0.3) / 2 + DY, -1.75)), redM, true);
        addM(drape(0.9, HDR + 0.3, 0.035, 0.18, 1, 1.25, 8 + sd, TRS(sd * (DX - 0.35), (HDR + 0.3) / 2 + DY, -2.85)), redM, true);
      }
      // THE SPOTLIGHT'S BRACKET: an iron pipe arm from the left column out to above SPOT_L, a wall plate, a hanging clamp stub
      const ay = SPOT_L[1] + 0.34, az = SPOT_L[2] - 0.02;
      B.box(iron, -PCX - 0.1, ay - 0.12, PZ1, -PCX + 0.1, ay + 0.12, PZ1 + 0.03, "#3a3a48");
      B.rod(iron, new THREE.Vector3(-PCX, ay, az), new THREE.Vector3(SPOT_L[0] - 0.05, ay, az), 0.025, 10, "#3a3a48");
      B.rod(iron, new THREE.Vector3(-PCX + 0.05, ay - 0.3, PZ1 + 0.01), new THREE.Vector3(-PCX + 0.4, ay - 0.02, az), 0.015, 8, "#3a3a48");
      B.box(iron, SPOT_L[0] - 0.05, ay - 0.06, az - 0.05, SPOT_L[0] + 0.05, ay + 0.04, az + 0.05, "#2a2a36");
      B.rod(iron, new THREE.Vector3(SPOT_L[0], ay - 0.06, az), new THREE.Vector3(SPOT_L[0], SPOT_L[1] + 0.2, az), 0.018, 8, "#2a2a36");
      B.sph(iron, TRS(SPOT_L[0] - 0.05, ay, az, 0, 0, 0, 0.03), 8, "#3a3a48");
    }

    // ================================================================ THE STAGE
    {
      // the deck (honey planks across x) + its sides; the apron face (cream + gold + red panels); the gold nosing (below the deck top)
      const top = new THREE.PlaneGeometry(2 * DX, SF - DZ0).rotateX(-Math.PI / 2).translate(0, DY, (DZ0 + SF) / 2);
      const tu = top.getAttribute("uv") as THREE.BufferAttribute, tp = top.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) tu.setXY(i, tp.getX(i) / 1.6, -tp.getZ(i) / 1.6);
      addM(top, hm("fgTPlank", { map: rep2(TX.tPlankTex(), 1, 1) }));
      const ap = new THREE.PlaneGeometry(2 * DX, DY).translate(0, DY / 2, SF);
      const au = ap.getAttribute("uv") as THREE.BufferAttribute, apo = ap.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < apo.count; i++) au.setXY(i, apo.getX(i) / 1.6, apo.getY(i) / DY);
      addM(ap, hm("fgTApron", { map: rep2(TX.tApronTex(), 1, 1) }), true);
      B.box(gold, -DX, DY - 0.05, SF, DX, DY - 0.006, SF + 0.03, GOLD);
      for (const sd of [-1, 1]) B.box(plain, sd * DX - 0.01, 0, DZ0, sd * DX + 0.01, DY - 0.01, SF, "#6a3a2a");
      // the BACKDROP: deep blue star velvet with soft folds, hung under the bridge (deck to the bridge's underside) + a gold fringe
      const bw = 2 * (D.bridgeHW + 0.25), bh = D.bridgeY - 0.12 - DY;
      addM(drape(bw, bh, 0.035, 0.32, 1, 1, 11, TRS(0, DY + bh / 2, BACKDROP_Z)), hm("fgTBlueM", { map: rep2(TX.tBlueVelvetTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true }), true);
      for (let k = 0; k < 34; k++) { const x = -bw / 2 + (k + 0.5) * (bw / 34); B.box(gold, x - 0.012, D.bridgeY - 0.24, BACKDROP_Z + 0.04, x + 0.012, D.bridgeY - 0.12, BACKDROP_Z + 0.05, GOLD); }
      B.box(gold, -bw / 2, D.bridgeY - 0.14, BACKDROP_Z + 0.035, bw / 2, D.bridgeY - 0.11, BACKDROP_Z + 0.055, GOLDK);
    }

    // ================================================================ THE BRIDGE (the puppeteers' gallery)
    {
      const by = D.bridgeY, bz = D.bridgeZ, hw = D.bridgeHW, fz = bz + 0.35, zb = bz - 0.38;
      // the plank deck + the gold-trimmed fascia (its face 2 cm in front of the backdrop's top)
      B.box(wood, -hw - 0.2, by - 0.1, zb, hw + 0.2, by, fz, "#b07a48");
      for (let k = 0; k < 7; k++) B.box(wood, -hw - 0.2, by - 0.002, zb + k * 0.105 + 0.1, hw + 0.2, by + 0.004, zb + k * 0.105 + 0.105, "#7a4a28");
      B.box(plain, -hw - 0.2, by - 0.24, fz, hw + 0.2, by + 0.04, fz + 0.04, "#8a2034");
      for (const y of [by - 0.235, by + 0.01]) B.box(gold, -hw - 0.22, y, fz + 0.035, hw + 0.22, y + 0.035, fz + 0.065, GOLD);
      for (let k = -4; k <= 4; k++) B.sph(gold, TRS(k * 0.36, by - 0.1, fz + 0.05, 0, 0, 0, 0.022), 8, GOLD);
      // the two POSTS (on the deck, behind the puppets' line; never behind a puppet) + diagonal braces behind the backdrop
      for (const sd of [-1, 1]) {
        const x = sd * (hw + 0.12);
        B.box(wood, x - 0.06, DY, bz - 0.06, x + 0.06, RAIL_Y + 0.22, bz + 0.06, "#9a6a3e");
        B.box(gold, x - 0.08, RAIL_Y + 0.2, bz - 0.08, x + 0.08, RAIL_Y + 0.24, bz + 0.08, GOLD);
        B.rod(wood, new THREE.Vector3(x, DY + 0.4, bz - 0.04), new THREE.Vector3(x - sd * 0.7, by - 0.12, bz - 0.04), 0.03, 6, "#8a5a32");
      }
      // the front RAIL: a gold-capped handrail at RAIL_Y, turned balusters, a bottom rail (all >= 7 cm behind the FOREARM sign)
      const rz = bz + 0.33;
      B.box(wood, -hw - 0.12, RAIL_Y - 0.06, rz - 0.04, hw + 0.12, RAIL_Y, rz + 0.04, "#a8703e");
      B.box(gold, -hw - 0.14, RAIL_Y - 0.005, rz - 0.05, hw + 0.14, RAIL_Y + 0.025, rz + 0.05, GOLD);
      B.box(wood, -hw - 0.12, by + 0.02, rz - 0.035, hw + 0.12, by + 0.08, rz + 0.025, "#a8703e");
      const nb = 22;
      for (let k = 0; k <= nb; k++) {
        const x = -hw + (k / nb) * 2 * hw;
        B.lathe(wood, [[0.001, 0], [0.024, 0], [0.024, 0.05], [0.014, 0.1], [0.026, 0.35], [0.014, 0.62], [0.022, 0.78], [0.022, 0.84], [0.001, 0.84]], TRS(x, by + 0.08, rz - 0.005, 0, 0, 0, [1, (RAIL_Y - 0.06 - by - 0.08) / 0.84, 1]), 10, "#c08a52");
      }
      // the low back rail + the ladder (left end, behind the post)
      B.box(wood, -hw - 0.12, RAIL_Y - 0.36, zb + 0.02, hw + 0.12, RAIL_Y - 0.31, zb + 0.07, "#a8703e");
      for (const sd of [-1, 1]) B.box(wood, sd * (hw + 0.12) - 0.03, by, zb + 0.02, sd * (hw + 0.12) + 0.03, RAIL_Y - 0.31, zb + 0.07, "#9a6a3e");
      const lx = -hw - 0.45;
      for (const dx of [-0.17, 0.17]) B.box(wood, lx + dx - 0.025, DY, zb - 0.04, lx + dx + 0.025, by + 0.9, zb + 0.01, "#9a6a3e");
      for (let y = DY + 0.25; y < by + 0.85; y += 0.3) B.rod(wood, new THREE.Vector3(lx - 0.17, y, zb - 0.015), new THREE.Vector3(lx + 0.17, y, zb - 0.015), 0.016, 6, "#b07a48");
      // the two LANTERNS on the post tops (brass cage + a cream glass globe; lightfx glows)
      const glass = hm("fgTLampGl", { color: "#fff0c8", emissive: "#ffb860", emissiveIntensity: 0.85, vertexColors: true });
      for (const [x, y, z] of TH_LANTERNS) {
        B.cyl(gold, 0.05, 0.06, 0.04, 12, TRS(x, y - 0.1, z), GOLDK);
        B.sph(glass, TRS(x, y, z, 0, 0, 0, [0.075, 0.09, 0.075]), 14, "#ffffff");
        B.cyl(gold, 0.03, 0.06, 0.05, 12, TRS(x, y + 0.11, z), GOLDK);
        B.torus(gold, 0.03, 0.008, TRS(x, y + 0.16, z), GOLD);
      }
      // the booth PELMET above the bridge (red scallops on a gold board, hung from the ceiling on two rods)
      const py = 4.55, pz = bz + 0.05;
      B.box(gold, -hw - 0.35, py, pz - 0.03, hw + 0.35, py + 0.16, pz + 0.03, GOLDK);
      const ns = 9;
      for (let k = 0; k < ns; k++) {
        const x = -hw - 0.35 + (k + 0.5) * ((2 * hw + 0.7) / ns);
        B.add(new THREE.CircleGeometry(0.2, 16, Math.PI, Math.PI), redM, TRS(x, py, pz + 0.035, 0, 0, 0, [1, 0.6, 1]), "#ffffff");
        B.torus(gold, 0.2, 0.01, TRS(x, py, pz + 0.04, 0, 0, Math.PI, [1, 0.6, 1]), GOLD, Math.PI, 6);
      }
      for (const sd of [-1, 1]) B.rod(iron, new THREE.Vector3(sd * hw, py + 0.16, pz), new THREE.Vector3(sd * hw, H, pz), 0.012, 6, "#3a3a48");
    }

    // ================================================================ THE PALM BALCONY (stage-right of the opening, on a corbel)
    {
      const [px, py, pz] = D.palm, x0 = PALMSIGN_L[0] - PALMSIGN_W / 2 - 0.04, x1 = PCX - PCW - 0.2, zf = PALMSIGN_L[2] - 0.02, zb = pz - 0.3;
      // floor slab + the parapet box (front face at zf: the PALM sign hangs 2 cm in front of it), a gold cap rail, gold beading
      B.box(plain, x0, py - 0.1, zb, x1, py, zf, "#8a2034");
      B.box(plain, x0, py, zf - 0.05, x1, py + 0.42, zf, "#b8243a");
      for (const sd of [0, 1]) B.box(plain, sd ? x1 - 0.05 : x0, py, zb, sd ? x1 : x0 + 0.05, py + 0.42, zf, "#b8243a");
      B.box(gold, x0 - 0.02, py + 0.42, zb - 0.02, x1 + 0.01, py + 0.47, zf + 0.02, GOLD);
      B.box(gold, x0 - 0.02, py - 0.12, zf - 0.01, x1 + 0.01, py - 0.08, zf + 0.02, GOLD);
      // the corbel bracket under it (a gold scroll from the right column) + a hanging gold drop
      const g = new THREE.Shape(); g.moveTo(0, 0); g.lineTo(0.55, 0); g.quadraticCurveTo(0.2, -0.1, 0, -0.6); g.closePath();
      const cg = new THREE.ExtrudeGeometry(g, { depth: 0.08, bevelEnabled: false }); cg.translate(0, 0, -0.04);
      B.add(cg, gold, TRS(x1, py - 0.1, (zb + zf) / 2, Math.PI, 0, 0), GOLDK);
      B.lathe(gold, [[0.001, 0], [0.05, 0.02], [0.03, 0.12], [0.001, 0.16]], TRS((x0 + x1) / 2, py - 0.28, zf - 0.08, 0, Math.PI), 12, GOLD);
      void px;
    }

    // ================================================================ THE WING FLOOD (stage-left: the "stage" look's visible cause)
    {
      const [fx, fy, fz] = TH_FLOOD;
      B.rod(iron, new THREE.Vector3(fx, 0, fz), new THREE.Vector3(fx, fy - 0.1, fz), 0.025, 8, "#2a2a36");
      for (const a of [0, 2.1, 4.2]) B.rod(iron, new THREE.Vector3(fx, 0.35, fz), new THREE.Vector3(fx + Math.cos(a) * 0.35, 0, fz + Math.sin(a) * 0.35), 0.015, 6, "#2a2a36");
      B.box(iron, fx - 0.2, fy - 0.18, fz - 0.2, fx + 0.12, fy + 0.18, fz + 0.2, "#3a3a48");
      B.box(hm("fgTFloodGl", { color: "#fff2d0", emissive: "#ffc870", emissiveIntensity: 1.2, vertexColors: true }), fx + 0.12, fy - 0.14, fz - 0.16, fx + 0.14, fy + 0.14, fz + 0.16, "#ffffff");
    }

    B.build(R, true); NC.build(R, false);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static */ }
}
