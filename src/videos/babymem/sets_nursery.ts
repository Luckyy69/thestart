// OWNER: agent a (sets). THE NURSERY (local to NURSERY; shot 3, look "nursery"). World-lit (bridge two-tone): the low window sun (bearing
// 282 / el 24, from behind the back wall) only gets in through THE WINDOW (the back wall casts): a warm sun patch on the floor + the mat
// while the room sits in cool, softly bounced shade (the other shell parts never cast). The feathered sun PATCHES are lightfx (NurseryFx).
//   THE ROOM: cream polka-dot walls, a minty beadboard WAINSCOT (0.9 m, a rounded cap rail), a pastel STAR FRIEZE band at picture-rail
//     height, a soft peach skirting, honey floorboards, a cream ceiling; closed on all four sides (the front wall behind every camera).
//   THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) on the back wall: a chunky white frame with a cross bar + a deep sill, a wooden curtain pole
//     with round finials, two SHORT butter curtains TIED BACK (soft gathered folds, never hanging tubes), and OUTSIDE: the painted golden
//     garden + THE LOW SUN DISC (viewTex, unlit: the room's visible source).
//   Keep clear: the mat + baby + toys + puppy, the cabinet + board, the dream bubble, the crib, the watermark corner.
import * as THREE from "three";
import { NURSERY } from "./story";
import { NURSERYD } from "./sets_layout";
import { Bat, TRS, wallZ, wallX, flat } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { nuWallTex, friezeTex, wainTex, boardsTex, viewTex, curtainTex, repT } from "./sets_bmtex";

const H = NURSERYD;
const WAIN_H = 0.9, FRIEZE_Y0 = 2.08, FRIEZE_Y1 = 2.33;

export class NurseryShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...NURSERY); this.root.add(g);
    const B = new Bat();
    const wx0 = H.window[0] - H.windowW / 2, wx1 = H.window[0] + H.windowW / 2, wy0 = H.window[1] - H.windowH / 2, wy1 = H.window[1] + H.windowH / 2;
    const wallM = hm("bmNWall", { map: repT(nuWallTex(), 1, 1) });
    const wainM = hm("bmNWain", { map: repT(wainTex("Mint", "#bfe6d4", "#8cc4ac", "#e4f6ec"), 1, 1 / WAIN_H) });
    const friezeM = hm("bmNFrieze", { map: repT(friezeTex(), 0.5, 1 / (FRIEZE_Y1 - FRIEZE_Y0)) });
    const floorM = hm("bmNFloor", { map: repT(boardsTex("Nu", [236, 186, 128]), 0.5, 0.5) });
    const ceilM = hm("bmNCeil", { color: "#fff4e4" });
    const trimM = hm("bmNTrim", { vertexColors: true });
    // ---- floor + ceiling ----
    B.add(flat(H.x0, H.backZ, H.x1, H.frontZ, 0), floorM);
    const ceil = flat(H.x0, H.backZ, H.x1, H.frontZ, H.ceil); ceil.rotateX(Math.PI); ceil.translate(0, 2 * H.ceil, H.backZ + H.frontZ);
    B.add(ceil, ceilM);
    // ---- the back wall (window hole) + side walls + the front wall: the plaster above the wainscot, the wainscot below ----
    const hole = [[wx0, wx1, wy0, wy1]], BW = new Bat();
    BW.add(wallZ(H.x0 - 0.3, H.x1 + 0.3, WAIN_H, H.ceil + 0.3, H.backZ, hole), wallM);   // the back wall CASTS: the sun only gets in through the window
    BW.add(wallZ(H.x0 - 0.3, H.x1 + 0.3, 0, WAIN_H, H.backZ + 0.004), wainM);
    BW.build(g, true);
    B.add(flipX(wallX(H.x0, H.backZ, H.frontZ, WAIN_H, H.ceil)), wallM);
    B.add(wallX(H.x1, H.backZ, H.frontZ, WAIN_H, H.ceil), wallM);
    B.add(flipX(wallX(H.x0 + 0.004, H.backZ, H.frontZ, 0, WAIN_H)), wainM);
    B.add(wallX(H.x1 - 0.004, H.backZ, H.frontZ, 0, WAIN_H), wainM);
    const front = wallZ(H.x0, H.x1, 0, H.ceil, H.frontZ); front.rotateY(Math.PI); front.translate(0, 0, 2 * H.frontZ);
    B.add(front, wallM);
    // ---- the frieze band (back + sides) ----
    B.add(wallZ(H.x0, H.x1, FRIEZE_Y0, FRIEZE_Y1, H.backZ + 0.006), friezeM);
    B.add(flipX(wallX(H.x0 + 0.006, H.backZ, H.frontZ, FRIEZE_Y0, FRIEZE_Y1)), friezeM);
    B.add(wallX(H.x1 - 0.006, H.backZ, H.frontZ, FRIEZE_Y0, FRIEZE_Y1), friezeM);
    // ---- the wainscot cap rail + the skirting (rounded) along the three walls ----
    const runs: [number, number, number, number][] = [[H.x0, H.backZ, H.x1, H.backZ], [H.x0, H.backZ, H.x0, H.frontZ], [H.x1, H.backZ, H.x1, H.frontZ]];
    for (const [ax, az, bx, bz] of runs) {
      const L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(bx - ax, bz - az) + Math.PI / 2, nx = ax === bx ? (ax < 0 ? 1 : -1) : 0, nz = ax === bx ? 0 : 1;
      const cx = (ax + bx) / 2 + nx * 0.025, cz = (az + bz) / 2 + nz * 0.025;
      B.rbox(trimM, L, 0.06, 0.05, 0.02, TRS(cx, WAIN_H + 0.01, cz, ry), "#f4fbf6");
      B.rbox(trimM, L, 0.12, 0.04, 0.015, TRS(cx - nx * 0.005, 0.06, cz - nz * 0.005, ry), "#ffc8b4");
    }
    // ---- THE WINDOW: frame, cross bar, sill, pole + finials, tied-back curtains, the painted view ----
    const z0 = H.backZ, fw = 0.09;
    B.box(trimM, wx0 - fw, wy1, z0 - 0.08, wx1 + fw, wy1 + fw, z0 + 0.05, "#ffffff");
    B.box(trimM, wx0 - fw, wy0 - fw, z0 - 0.08, wx0, wy1, z0 + 0.05, "#ffffff");
    B.box(trimM, wx1, wy0 - fw, z0 - 0.08, wx1 + fw, wy1, z0 + 0.05, "#ffffff");
    B.box(trimM, wx0 - 0.14, wy0 - 0.08, z0 - 0.08, wx1 + 0.14, wy0, z0 + 0.14, "#ffffff");                      // the deep sill
    B.box(trimM, H.window[0] - 0.025, wy0, z0 - 0.05, H.window[0] + 0.025, wy1, z0 - 0.02, "#ffffff");         // the cross bar
    B.box(trimM, wx0, H.window[1] - 0.025, z0 - 0.05, wx1, H.window[1] + 0.025, z0 - 0.02, "#ffffff");
    const poleY = wy1 + 0.17;
    B.cyl(trimM, 0.022, 0.022, H.windowW + 0.75, 10, TRS(H.window[0], poleY, z0 + 0.1, 0, 0, Math.PI / 2), "#c88a56");
    for (const s of [-1, 1]) { B.sph(trimM, TRS(H.window[0] + s * (H.windowW / 2 + 0.4), poleY, z0 + 0.1, 0, 0, 0, 0.05), 12, "#ffd070"); B.box(trimM, H.window[0] + s * (H.windowW / 2 + 0.3) - 0.015, poleY - 0.01, z0, H.window[0] + s * (H.windowW / 2 + 0.3) + 0.015, poleY + 0.02, z0 + 0.1, "#c88a56"); }
    const curM = hm("bmNCurtain", { map: repT(curtainTex(), 2, 2), vertexColors: true, side: THREE.DoubleSide });
    for (const s of [-1, 1]) {
      // a gathered panel: a lathe profile (wide at the pole, pinched at the tie-back, a soft flare at the hem), flattened against the wall
      const hgt = poleY - (wy0 + 0.05), prof: [number, number][] = [];
      for (let i = 0; i <= 12; i++) { const v = i / 12, y = -v * hgt, w = 0.2 - 0.12 * Math.sin(Math.PI * Math.min(1, v / 0.72)) * (v < 0.72 ? 1 : 0) + (v > 0.72 ? 0.06 * ((v - 0.72) / 0.28) : 0); prof.push([Math.max(0.06, w), y]); }
      const cx = H.window[0] + s * (H.windowW / 2 + 0.14);
      B.lathe(curM, prof, TRS(cx, poleY - 0.02, z0 + 0.11, 0, 0, 0, [1, 1, 0.35]), 18, "#ffffff");
      B.torus(trimM, 0.085, 0.022, TRS(cx, poleY - 0.72 * (poleY - wy0 - 0.05) - 0.02, z0 + 0.11, 0, Math.PI / 2, 0, [1, 0.6, 1]), "#ff9ab4");
    }
    B.build(g, true);   // the whole shell casts (closed room: light only through the window)
    // the view outside (unlit: the golden garden + THE LOW SUN DISC)
    const view = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.0), um("bmNView", { map: viewTex(), fog: false }));
    view.position.set(H.window[0] + 0.1, H.window[1] + 0.1, z0 - 0.9); g.add(view);
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
/** flip a wall geometry's winding (wallX with z0 < z1 faces -x: the LEFT wall must face +x) */
function flipX(gm: THREE.BufferGeometry) {
  const p = gm.getAttribute("position") as THREE.BufferAttribute, u = gm.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i += 3) {
    for (const a of [p, u]) { const n = a.itemSize, t = Array.from({ length: n }, (_, k) => a.getComponent(i + 1, k)); for (let k = 0; k < n; k++) { a.setComponent(i + 1, k, a.getComponent(i + 2, k)); a.setComponent(i + 2, k, t[k]); } }
  }
  gm.computeVertexNormals();
  return gm;
}
