// OWNER: agent a (sets). THE MEMORY LIBRARY (local to LIBRARY; shot 4: looks "dim" -> "construction"). World-lit (bridge two-tone: the
// work-lamp key LIB_KEY 100 / 40 from the front); the shell never casts sun shadows (a closed room), the shelf CARCASSES do (soft contact
// shade on the wall behind them).
//   THE ROOM: a cosy ROUND room: the back wall curves into the side walls through big rounded corners; warm honey WOOD WAINSCOT panels
//     (1 m, a cream cap rail) under soft lilac plaster, a cream crown trim, warm floorboards, a big round pink star RUG, ONE seamless STAR VAULT
//     ceiling (a soft cove rising into a shallow dome: deep lilac -> indigo crown, painted gold stars round the crown only: the cove + the
//     watermark corner stay plain); two ROUND WINDOWS high on the back wall (a starry night, a crescent) flanking THE "MEMORY CENTER" plate (body's).
//   THE THREE SHELF CARCASSES (SHELF_X, SHELF_W x SHELF_H x SHELF_D, front at SHELF_Z): warm honey wood, a deep warm back panel, rounded
//     side posts, a kick plinth, SHELF_ROWS boards (top face at SHELF_Y0 + r * SHELF_ROW_H, reaching 0.02 m short of the items' line) + a
//     top cap, an ARCHED CREST with a little carved gold star on each (the middle crest stays under the plate). The rows are EMPTY: the
//     folders + polaroids, the slide + the blanking are body's.
//   NO anatomy, nothing organ-like, no pipes, no cables. The dome's glow follows the look (dusky -> warm as the work-lamps clunk on).
import * as THREE from "three";
import { LIBRARY, libAt } from "./story";
import { LIBRARYD } from "./sets_layout";
import { Bat, TRS, flat } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { lilacTex, panelTex, boardsTex, domeTex, rugTex, shelfWoodTex, nightWinTex, repT } from "./sets_bmtex";

const H = LIBRARYD;
const WAIN = 1.0, CORNER_R = 1.3, DOME = { zc: 1.6, rx: 3.3, rz: 4.4, h: 1.4 };
/** the wall's plan line (local xz), front-left -> round the back -> front-right */
const planPts = () => {
  const P: THREE.Vector2[] = [], R = CORNER_R;
  P.push(new THREE.Vector2(H.x0, H.frontZ), new THREE.Vector2(H.x0, H.backZ + R));
  for (let i = 1; i < 12; i++) { const a = Math.PI - (i / 12) * (Math.PI / 2); P.push(new THREE.Vector2(H.x0 + R + Math.cos(a) * R, H.backZ + R - Math.sin(a) * R)); }
  P.push(new THREE.Vector2(H.x0 + R, H.backZ), new THREE.Vector2(H.x1 - R, H.backZ));
  for (let i = 1; i < 12; i++) { const a = Math.PI / 2 - (i / 12) * (Math.PI / 2); P.push(new THREE.Vector2(H.x1 - R + Math.cos(a) * R, H.backZ + R - Math.sin(a) * R)); }
  P.push(new THREE.Vector2(H.x1, H.backZ + R), new THREE.Vector2(H.x1, H.frontZ));
  return P;
};
/** a vertical strip along the plan line from y0 to y1, pushed `inset` m into the room, facing the room centre; uv (arc length, y) */
const strip = (P: THREE.Vector2[], y0: number, y1: number, inset = 0) => {
  const pos: number[] = [], uv: number[] = [];
  const nrm = (i: number) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], tx = b.x - a.x, tz = b.y - a.y, l = Math.hypot(tx, tz) || 1; return new THREE.Vector2(-tz / l, tx / l); };
  let s = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const na = nrm(i), nb = nrm(i + 1), a = P[i].clone().addScaledVector(na, inset), b = P[i + 1].clone().addScaledVector(nb, inset), L = P[i].distanceTo(P[i + 1]);
    const q = [[a.x, y0, a.y, s, y0], [b.x, y0, b.y, s + L, y0], [b.x, y1, b.y, s + L, y1], [a.x, y0, a.y, s, y0], [b.x, y1, b.y, s + L, y1], [a.x, y1, a.y, s, y1]];
    for (const v of q) { pos.push(v[0], v[1], v[2]); uv.push(v[3], v[4]); }
    s += L;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  return g;
};

export class LibraryShell {
  root = new THREE.Group();
  private domeM: THREE.MeshBasicMaterial; private winM: THREE.MeshBasicMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...LIBRARY); this.root.add(g);
    const B = new Bat(), S = new Bat();
    this.domeM = um("bmBDome", { map: domeTex(), side: THREE.DoubleSide, fog: false }) as THREE.MeshBasicMaterial;
    const P = planPts();
    // (the plan runs front-left -> back -> front-right: its left normal (-tz, tx) points INTO the room)
    const lilacM = hm("bmBLilac", { map: repT(lilacTex(), 1, 1) });
    const panelM = hm("bmBPanel", { map: repT(panelTex(), 0.5, 1 / WAIN) });
    const trimM = hm("bmBTrim", { vertexColors: true });
    // ---- the walls: plaster above the wainscot, the wood panels below, cap rail + crown + skirting strips ----
    B.add(strip(P, WAIN, H.ceil), lilacM);
    B.add(strip(P, 0, WAIN, 0.006), panelM);
    B.add(strip(P, WAIN - 0.01, WAIN + 0.06, 0.03), trimM, undefined, "#f8ead0");
    B.add(strip(P, H.ceil - 0.16, H.ceil, 0.03), trimM, undefined, "#f8ead0");
    B.add(strip(P, 0, 0.12, 0.025), trimM, undefined, "#7a3e2a");
    // the front wall (behind every camera)
    { const fw = new THREE.PlaneGeometry(H.x1 - H.x0, H.ceil); fw.rotateY(Math.PI); fw.translate((H.x0 + H.x1) / 2, H.ceil / 2, H.frontZ); B.add(fw, lilacM); }
    // ---- the floor + THE RUG ----
    B.add(flat(H.x0, H.backZ, H.x1, H.frontZ, 0), hm("bmBFloor", { map: repT(boardsTex("Lb", [214, 150, 96], 0.14), 0.5, 0.5) }));
    { const rug = new THREE.PlaneGeometry(4.4, 4.0); rug.rotateX(-Math.PI / 2); rug.translate(0, 0.008, -0.45);
      const rm = new THREE.Mesh(rug, hm("bmBRug", { map: rugTex(), alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      rm.receiveShadow = true; rm.frustumCulled = false; g.add(rm); }
    // ---- THE STAR VAULT: one seamless ceiling surface (a soft cove rising into a shallow dome over the room; no seam, no rim line) ----
    { const nx = 56, nz = 72, pos: number[] = [], uv: number[] = [], idx: number[] = [];
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = H.x0 - 0.1 + ((H.x1 - H.x0 + 0.2) * i) / nx, z = H.backZ - 0.1 + ((H.frontZ - H.backZ + 0.2) * j) / nz;
        const e = (x / DOME.rx) ** 2 + ((z - DOME.zc) / DOME.rz) ** 2, k = Math.max(0, 1 - e), y = H.ceil + DOME.h * k * k * (3 - 2 * k);
        pos.push(x, y, z); uv.push(0.5 + x / (2.4 * DOME.rx), 0.5 - (z - DOME.zc) / (2.4 * DOME.rz));
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a2 = j * (nx + 1) + i, b2 = a2 + 1, c2 = a2 + nx + 1, d2 = c2 + 1; idx.push(a2, b2, c2, b2, d2, c2); }
      const vg = new THREE.BufferGeometry(); vg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); vg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); vg.setIndex(idx); vg.computeVertexNormals();
      const vault = new THREE.Mesh(vg, this.domeM); vault.frustumCulled = false; g.add(vault); }
    // ---- two ROUND WINDOWS high on the back wall (a starry night) ----
    this.winM = um("bmBNightWin", { map: nightWinTex(), fog: false }) as THREE.MeshBasicMaterial;
    for (const x of [H.shelfX[0], H.shelfX[2]]) {
      const c = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), this.winM); c.position.set(x, 3.62, H.backZ + 0.012); g.add(c);
      B.torus(trimM, 0.32, 0.045, TRS(x, 3.62, H.backZ + 0.02), "#f8ead0", Math.PI * 2, 12);
    }
    // ---- THE THREE SHELF CARCASSES ----
    const woodM = hm("bmBShelf", { map: repT(shelfWoodTex(), 1, 1), vertexColors: true });
    const starM = hm("bmBStar", { vertexColors: true });
    const zF = H.shelfZ, zB = H.shelfZ - H.shelfD, wood = "#e0a060", woodDk = "#a8603a", back = "#7c4636";
    const starShape = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 0.035 : 0.075; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return s; })();
    for (const cx of H.shelfX) {
      const x0 = cx - H.shelfW / 2, x1 = cx + H.shelfW / 2;
      S.box(woodM, x0, 0, zB, x1, H.shelfH, zB + 0.03, back);                                                         // the back panel
      for (const s of [-1, 1]) S.rbox(woodM, 0.08, H.shelfH + 0.04, H.shelfD + 0.04, 0.03, TRS(cx + s * (H.shelfW / 2 + 0.04), (H.shelfH + 0.04) / 2, (zB + zF) / 2 + 0.02), wood, 3);
      S.box(woodM, x0, 0, zF - 0.04, x1, H.shelfY0 - 0.04, zF + 0.01, woodDk);                                       // the kick plinth
      for (let r = 0; r <= H.shelfRows; r++) {
        const y = Math.min(H.shelfY0 + r * H.shelfRowH, H.shelfH);
        S.rbox(woodM, H.shelfW, 0.045, H.shelfD + 0.02, 0.012, TRS(cx, y - 0.0225, (zB + zF + 0.02) / 2), r === H.shelfRows ? wood : "#eab070", 2);
      }
      S.rbox(woodM, H.shelfW + 0.24, 0.07, H.shelfD + 0.1, 0.03, TRS(cx, H.shelfH + 0.035, (zB + zF) / 2 + 0.02), wood, 3);   // the top cap
      // the arched crest + its carved gold star
      const cr = new THREE.Shape(); cr.moveTo(-H.shelfW / 2, 0); cr.lineTo(H.shelfW / 2, 0); cr.quadraticCurveTo(H.shelfW / 2, 0.06, H.shelfW * 0.32, 0.1);
      cr.quadraticCurveTo(0.08, 0.15, 0, 0.24); cr.quadraticCurveTo(-0.08, 0.15, -H.shelfW * 0.32, 0.1); cr.quadraticCurveTo(-H.shelfW / 2, 0.06, -H.shelfW / 2, 0);
      const cg = new THREE.ExtrudeGeometry(cr, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 10 });
      S.add(cg, woodM, TRS(cx, H.shelfH + 0.07, zF - 0.12), wood);
      S.add(new THREE.ExtrudeGeometry(starShape, { depth: 0.015, bevelEnabled: false }), starM, TRS(cx, H.shelfH + 0.07 + 0.11, zF - 0.12 + 0.064), "#ffd060");
    }
    B.build(g, false);
    S.build(g, true);
  }
  update(id: number, t: number, _f: number) {
    // the dome + the night windows follow the look: dusky blue in "dim", warmer + brighter as the work-lamps clunk on (libAt.lamps)
    const L = libAt(id, t).lamps;
    this.domeM.color.setRGB(0.66 + 0.38 * L, 0.66 + 0.3 * L, 0.92 + 0.1 * L);
    this.winM.color.setRGB(0.95, 0.95, 1.0);
  }
}
